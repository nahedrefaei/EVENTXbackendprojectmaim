import mongoose from 'mongoose';

const connectDB = async (uri) => {
  if (!uri) throw new Error('MONGODB_URI missing');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { dbName: uri.split('/').pop() });
  console.log('MongoDB connected');
};

export default connectDB;
