const mongoose = require('mongoose');

async function connectDB() {
  console.log("Mongo URI available:", !!process.env.MONGODB_URI);
  console.log("Environment variables:", Object.keys(process.env).filter(k => k.includes('MONGO')));

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing in .env');
  }

  const conn = await mongoose.connect(process.env.MONGODB_URI);
  console.log(`MongoDB connected: ${conn.connection.name}`);
}

module.exports = connectDB;