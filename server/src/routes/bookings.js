import { Router } from 'express';
import Booking from '../models/Booking.js';
import Listing from '../models/Listing.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const populateDetails = [
  { path: 'listing', select: 'title city country images pricePerNight host', populate: { path: 'host', select: 'name' } },
  { path: 'guest', select: 'name email' }
];

router.post('/', protect, async (req, res, next) => {
  try {
    const { listingId, checkIn, checkOut, guests } = req.body;
    if (!listingId || !checkIn || !checkOut || !guests) return res.status(400).json({ message: 'Choose your dates and number of guests.' });
    const start = new Date(`${checkIn}T00:00:00.000Z`);
    const end = new Date(`${checkOut}T00:00:00.000Z`);
    const today = new Date(); today.setUTCHours(0, 0, 0, 0);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start < today || end <= start) return res.status(400).json({ message: 'Please choose valid future dates. Check-out must be after check-in.' });
    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ message: 'This stay is no longer available.' });
    if (String(listing.host) === String(req.user._id)) return res.status(400).json({ message: 'You cannot book your own property.' });
    if (Number(guests) > listing.maxGuests || Number(guests) < 1) return res.status(400).json({ message: `This stay accommodates 1 to ${listing.maxGuests} guests.` });
    const conflict = await Booking.findOne({ listing: listingId, status: 'confirmed', checkIn: { $lt: end }, checkOut: { $gt: start } });
    if (conflict) return res.status(409).json({ message: 'Those dates are already booked. Please select different dates.' });
    const nights = Math.round((end - start) / 86400000);
    const totalPrice = nights * listing.pricePerNight;
    const booking = await Booking.create({ guest: req.user._id, listing: listingId, checkIn: start, checkOut: end, guests: Number(guests), nights, totalPrice });
    await booking.populate(populateDetails);
    res.status(201).json({ booking, message: 'Your stay is confirmed!' });
  } catch (err) { next(err); }
});

router.get('/mine', protect, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ guest: req.user._id }).populate(populateDetails).sort({ checkIn: -1 });
    res.json({ bookings });
  } catch (err) { next(err); }
});

router.get('/host', protect, async (req, res, next) => {
  try {
    const hostedListings = await Listing.find({ host: req.user._id }).select('_id');
    const bookings = await Booking.find({ listing: { $in: hostedListings.map((item) => item._id) } }).populate(populateDetails).sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) { next(err); }
});

router.patch('/:id/cancel', protect, async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, guest: req.user._id }).populate('listing', 'title');
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });
    if (booking.status === 'cancelled') return res.status(400).json({ message: 'This booking is already cancelled.' });
    if (booking.checkIn <= new Date()) return res.status(400).json({ message: 'Bookings that have already started cannot be cancelled here.' });
    booking.status = 'cancelled';
    await booking.save();
    res.json({ booking, message: 'Booking cancelled.' });
  } catch (err) { next(err); }
});

export default router;
