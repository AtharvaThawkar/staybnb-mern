import { Router } from 'express';
import Listing from '../models/Listing.js';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const listingFields = 'title description city country address pricePerNight maxGuests bedrooms bathrooms propertyType images amenities rating reviewCount host createdAt';

router.get('/', async (req, res, next) => {
  try {
    const { location, guests, minPrice, maxPrice, type, sort = 'recommended' } = req.query;
    const filter = {};
    if (location?.trim()) {
      const escaped = location.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [{ city: new RegExp(escaped, 'i') }, { country: new RegExp(escaped, 'i') }, { title: new RegExp(escaped, 'i') }];
    }
    if (guests) filter.maxGuests = { $gte: Math.max(1, Number(guests) || 1) };
    if (minPrice || maxPrice) filter.pricePerNight = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };
    if (type && type !== 'All stays') filter.propertyType = type;
    let query = Listing.find(filter).select(listingFields).populate('host', 'name avatar');
    if (sort === 'price-low') query = query.sort({ pricePerNight: 1 });
    else if (sort === 'price-high') query = query.sort({ pricePerNight: -1 });
    else if (sort === 'top-rated') query = query.sort({ rating: -1, reviewCount: -1 });
    else query = query.sort({ createdAt: -1 });
    const listings = await query.limit(60);
    res.json({ listings });
  } catch (err) { next(err); }
});

router.get('/mine', protect, async (req, res, next) => {
  try {
    const listings = await Listing.find({ host: req.user._id }).sort({ createdAt: -1 });
    res.json({ listings });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id).select(listingFields).populate('host', 'name avatar createdAt');
    if (!listing) return res.status(404).json({ message: 'This stay could not be found.' });
    res.json({ listing });
  } catch (err) { next(err); }
});

router.post('/', protect, async (req, res, next) => {
  try {
    const { title, description, city, country, pricePerNight, maxGuests, bedrooms, bathrooms, propertyType, images, amenities, address } = req.body;
    if (!title || !description || !city || !country || !pricePerNight || !maxGuests) return res.status(400).json({ message: 'Please fill in all required listing details.' });
    const listing = await Listing.create({
      title, description, city, country, address: address || '', pricePerNight: Number(pricePerNight), maxGuests: Number(maxGuests),
      bedrooms: Number(bedrooms || 1), bathrooms: Number(bathrooms || 1), propertyType: propertyType || 'Apartment',
      images: Array.isArray(images) ? images.filter(Boolean).slice(0, 8) : [], amenities: Array.isArray(amenities) ? amenities.filter(Boolean) : [], host: req.user._id
    });
    res.status(201).json({ listing });
  } catch (err) { next(err); }
});

router.put('/:id', protect, async (req, res, next) => {
  try {
    const listing = await Listing.findOne({ _id: req.params.id, host: req.user._id });
    if (!listing) return res.status(404).json({ message: 'Listing not found or you are not its host.' });
    const allowed = ['title', 'description', 'city', 'country', 'address', 'pricePerNight', 'maxGuests', 'bedrooms', 'bathrooms', 'propertyType', 'images', 'amenities'];
    allowed.forEach((field) => { if (req.body[field] !== undefined) listing[field] = req.body[field]; });
    await listing.save();
    res.json({ listing });
  } catch (err) { next(err); }
});

router.delete('/:id', protect, async (req, res, next) => {
  try {
    const listing = await Listing.findOne({ _id: req.params.id, host: req.user._id });
    if (!listing) return res.status(404).json({ message: 'Listing not found or you are not its host.' });
    const upcoming = await Booking.exists({ listing: listing._id, status: 'confirmed', checkOut: { $gt: new Date() } });
    if (upcoming) return res.status(409).json({ message: 'This listing has upcoming bookings and cannot be deleted yet.' });
    await listing.deleteOne();
    res.json({ message: 'Listing deleted.' });
  } catch (err) { next(err); }
});

export default router;
