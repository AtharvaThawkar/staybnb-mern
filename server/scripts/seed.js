import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../src/models/User.js';
import Listing from '../src/models/Listing.js';

dotenv.config();
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing. Put it in server/.env first.');

const image = (id, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const demoProperties = [
  { title: 'A bright hideaway above the city', city: 'Mumbai', country: 'India', pricePerNight: 6200, maxGuests: 3, bedrooms: 1, bathrooms: 1, propertyType: 'Apartment', rating: 4.94, reviewCount: 128, images: [image('photo-1600210492486-724fe5c67fb0'), image('photo-1600607687939-ce8a6c25118c'), image('photo-1600566753086-00f18fb6b3ea')], amenities: ['Wifi', 'Kitchen', 'Air conditioning', 'Workspace', 'City view'], description: 'Wake up above the bustle in this thoughtfully designed apartment. Warm natural textures, a sunny living space and a private balcony make it a calm base for exploring the city.' },
  { title: 'Minimalist beach house with a sea view', city: 'Goa', country: 'India', pricePerNight: 8900, maxGuests: 4, bedrooms: 2, bathrooms: 2, propertyType: 'House', rating: 4.98, reviewCount: 96, images: [image('photo-1499793983690-e29da59ef1c2'), image('photo-1510798831971-661eb04b3739'), image('photo-1600607687920-4e2a09cf159d')], amenities: ['Beach access', 'Wifi', 'Pool', 'Kitchen', 'Free parking'], description: 'A quiet coastal escape with open-plan living, breezy bedrooms and sunset views. Walk to the beach, spend the afternoon by the pool and let the sea set the pace.' },
  { title: 'The cedar cabin in the woods', city: 'Manali', country: 'India', pricePerNight: 5400, maxGuests: 4, bedrooms: 2, bathrooms: 1, propertyType: 'Cabin', rating: 4.91, reviewCount: 73, images: [image('photo-1449158743715-0a90ebb6d2d8'), image('photo-1449247709967-d4461a6a6103'), image('photo-1449158743715-0a90ebb6d2d8')], amenities: ['Mountain view', 'Fireplace', 'Wifi', 'Kitchen', 'Heating'], description: 'Tucked among cedar trees, this warm timber cabin is made for slow mornings and mountain air. Enjoy a reading nook, a cosy fireplace and trails right outside.' },
  { title: 'A little piece of old-world charm', city: 'Jaipur', country: 'India', pricePerNight: 4600, maxGuests: 2, bedrooms: 1, bathrooms: 1, propertyType: 'Guesthouse', rating: 4.87, reviewCount: 54, images: [image('photo-1616486338812-3dadae4b4ace'), image('photo-1618221195710-dd6b41faaea6'), image('photo-1600210492486-724fe5c67fb0')], amenities: ['Wifi', 'Air conditioning', 'Breakfast', 'Courtyard'], description: 'An intimate guesthouse in a restored haveli, full of handcrafted details and quiet corners. Discover the Pink City from a peaceful courtyard retreat.' },
  { title: 'Modern loft with a rooftop pool', city: 'Bengaluru', country: 'India', pricePerNight: 7100, maxGuests: 2, bedrooms: 1, bathrooms: 1, propertyType: 'Loft', rating: 4.9, reviewCount: 81, images: [image('photo-1600607687920-4e2a09cf159d'), image('photo-1600566753190-17f0baa2a6c3'), image('photo-1600566753086-00f18fb6b3ea')], amenities: ['Pool', 'Gym', 'Wifi', 'Workspace', 'Kitchen'], description: 'A polished urban loft with floor-to-ceiling windows and access to a rooftop pool. Ideal for a city break or a productive work-from-anywhere stay.' },
  { title: 'Palm courtyard villa', city: 'Udaipur', country: 'India', pricePerNight: 12500, maxGuests: 6, bedrooms: 3, bathrooms: 3, propertyType: 'Villa', rating: 4.99, reviewCount: 42, images: [image('photo-1613977257363-707ba9348227'), image('photo-1613977257363-707ba9348227'), image('photo-1600607687939-ce8a6c25118c')], amenities: ['Pool', 'Lake view', 'Kitchen', 'Wifi', 'Private patio'], description: 'A serene villa framed by palms and traditional details. Gather around the courtyard, cool off in the pool and enjoy an easy, unhurried stay.' },
  { title: 'Design-led apartment near the park', city: 'Pune', country: 'India', pricePerNight: 3900, maxGuests: 3, bedrooms: 1, bathrooms: 1, propertyType: 'Apartment', rating: 4.82, reviewCount: 39, images: [image('photo-1600210492486-724fe5c67fb0'), image('photo-1600607687939-ce8a6c25118c')], amenities: ['Wifi', 'Kitchen', 'Workspace', 'Lift'], description: 'A calm, design-forward apartment close to green spaces, cafes and the city centre. Thoughtful essentials make it comfortable for short visits and longer stays.' },
  { title: 'The glasshouse in the hills', city: 'Coonoor', country: 'India', pricePerNight: 9800, maxGuests: 4, bedrooms: 2, bathrooms: 2, propertyType: 'Cabin', rating: 4.96, reviewCount: 61, images: [image('photo-1449158743715-0a90ebb6d2d8'), image('photo-1510798831971-661eb04b3739'), image('photo-1449247709967-d4461a6a6103')], amenities: ['Valley view', 'Fireplace', 'Wifi', 'Breakfast', 'Garden'], description: 'A glass-fronted retreat surrounded by rolling tea country. Sip coffee to misty views, wander through the garden and unwind in the warmth of the fireplace.' },
  { title: 'Sunset studio by the water', city: 'Alibaug', country: 'India', pricePerNight: 5700, maxGuests: 2, bedrooms: 1, bathrooms: 1, propertyType: 'Apartment', rating: 4.88, reviewCount: 47, images: [image('photo-1499793983690-e29da59ef1c2'), image('photo-1510798831971-661eb04b3739')], amenities: ['Sea view', 'Wifi', 'Pool', 'Air conditioning'], description: 'A small, sunlit studio for two with a sweeping water view. Spend the day on the coast and return for a balcony sunset.' },
  { title: 'A courtyard home in the old city', city: 'Ahmedabad', country: 'India', pricePerNight: 4300, maxGuests: 5, bedrooms: 2, bathrooms: 2, propertyType: 'House', rating: 4.9, reviewCount: 33, images: [image('photo-1616486338812-3dadae4b4ace'), image('photo-1618221195710-dd6b41faaea6')], amenities: ['Courtyard', 'Wifi', 'Kitchen', 'Air conditioning'], description: 'A restored home with a leafy central courtyard and inviting indoor-outdoor spaces. A distinctive stay for guests who love architecture and local culture.' },
  { title: 'Lakeside escape with a private deck', city: 'Nainital', country: 'India', pricePerNight: 7600, maxGuests: 4, bedrooms: 2, bathrooms: 1, propertyType: 'Cabin', rating: 4.93, reviewCount: 52, images: [image('photo-1449247709967-d4461a6a6103'), image('photo-1449158743715-0a90ebb6d2d8')], amenities: ['Lake view', 'Deck', 'Wifi', 'Heating', 'Kitchen'], description: 'A relaxed lakeside cabin with a private deck and expansive mountain views. The perfect spot for board games, long breakfasts and fresh-air adventures.' },
  { title: 'A welcoming family home', city: 'Hyderabad', country: 'India', pricePerNight: 5100, maxGuests: 5, bedrooms: 2, bathrooms: 2, propertyType: 'House', rating: 4.85, reviewCount: 68, images: [image('photo-1600566753190-17f0baa2a6c3'), image('photo-1600607687939-ce8a6c25118c')], amenities: ['Wifi', 'Kitchen', 'Free parking', 'Washer', 'Workspace'], description: 'A comfortable, light-filled home with room for the whole family. Settle in with a full kitchen, generous living space and easy access to local favourites.' }
];

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const hostEmail = 'host@staybnb.demo';
  const guestEmail = 'demo@staybnb.com';
  const passwordHash = await bcrypt.hash('Demo1234', 12);
  const host = await User.findOneAndUpdate({ email: hostEmail }, { $set: { name: 'Alex Morgan', email: hostEmail, password: passwordHash } }, { upsert: true, new: true, runValidators: true });
  await User.findOneAndUpdate({ email: guestEmail }, { $set: { name: 'Demo Traveller', email: guestEmail, password: passwordHash } }, { upsert: true, new: true, runValidators: true });
  await Listing.deleteMany({});
  const listings = demoProperties.map((item) => ({ ...item, address: `${item.city}, ${item.country}`, host: host._id }));
  await Listing.insertMany(listings);
  console.log(`Seed complete: ${listings.length} stays created.`);
  console.log('Demo guest: demo@staybnb.com / Demo1234');
  console.log('Demo host: host@staybnb.demo / Demo1234');
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
