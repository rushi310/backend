
import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error('MONGODB_URI is missing in .env');
    }

    const connection = await mongoose.connect(mongoURI);

    console.log('MongoDB connected successfully');
    console.log(`Host: ${connection.connection.host}`);
    console.log(`Database: ${connection.connection.name}`);

  } catch (error) {
    console.error('MongoDB connection failed:', error);
    throw error;
  }
};

export default connectDB;
