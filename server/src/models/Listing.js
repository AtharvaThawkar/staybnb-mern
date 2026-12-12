import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, maxlength: 2500 },
  city: { type: String, required: true, trim: true },
  country: { type: String, required: true, trim: true },
  address: { type: String, default: '' },
  pricePerNight: { type: Number, required: true, min: 1 },
  maxGuests: { type: Number, required: true, min: 1, max: 30 },
  bedrooms: { type: Number, default: 1, min: 0 },
  bathrooms: { type: Number, default: 1, min: 0 },
  propertyType: { type: String, enum: ['Apartment', 'House', 'Cabin', 'Villa', 'Loft', 'Guesthouse'], default: 'Apartment' },
  images: [{ type: String }],
  amenities: [{ type: String }],
  rating: { type: Number, default: 4.8, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

listingSchema.index({ city: 'text', country: 'text', title: 'text', description: 'text' });
export default mongoose.model('Listing', listingSchema);
