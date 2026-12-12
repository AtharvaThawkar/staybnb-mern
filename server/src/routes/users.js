import { Router } from 'express';
import User from '../models/User.js';
import Listing from '../models/Listing.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/favorites', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate({ path: 'favorites', populate: { path: 'host', select: 'name' } });
    res.json({ listings: user.favorites });
  } catch (err) { next(err); }
});
router.post('/favorites/:listingId', protect, async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.listingId);
    if (!listing) return res.status(404).json({ message: 'Stay not found.' });
    const user = await User.findById(req.user._id);
    const exists = user.favorites.some((id) => String(id) === String(listing._id));
    if (exists) user.favorites.pull(listing._id); else user.favorites.addToSet(listing._id);
    await user.save();
    res.json({ favorites: user.favorites, isFavorite: !exists, message: exists ? 'Removed from saved stays.' : 'Added to saved stays.' });
  } catch (err) { next(err); }
});
export default router;
