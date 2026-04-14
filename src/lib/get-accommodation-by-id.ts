import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import Accommodation from '@/models/Accommodation';
import type { HomeAccommodationItem } from '@/lib/get-accommodations';

export async function getAccommodationById(
  id: string
): Promise<HomeAccommodationItem | null> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  try {
    await dbConnect();
    const doc = await Accommodation.findById(id).lean();
    if (!doc) {
      return null;
    }
    return {
      _id: String(doc._id),
      name: doc.name,
      city: doc.city,
      type: doc.type,
      price: Number(doc.price),
      image: doc.image,
      description: doc.description,
      amenities: Array.isArray(doc.amenities) ? doc.amenities : [],
    };
  } catch {
    return null;
  }
}
