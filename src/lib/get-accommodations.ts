import dbConnect from '@/lib/mongodb';
import Accommodation from '@/models/Accommodation';

export type HomeAccommodationItem = {
  _id: string;
  name: string;
  city: string;
  type: string;
  price: number;
  image: string;
  description: string;
  amenities: string[];
};

export async function getAccommodations(): Promise<HomeAccommodationItem[]> {
  try {
    await dbConnect();
    const docs = await Accommodation.find({}).sort({ createdAt: -1 }).lean();
    return docs.map((doc) => ({
      _id: String(doc._id),
      name: doc.name,
      city: doc.city,
      type: doc.type,
      price: Number(doc.price),
      image: doc.image,
      description: doc.description,
      amenities: Array.isArray(doc.amenities) ? doc.amenities : [],
    }));
  } catch {
    return [];
  }
}
