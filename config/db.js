import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:");
    console.error(`📌 Error Message: ${error.message}`);

    // Detailed debug info
    if (error.name === 'MongoServerError') {
      console.error(`🔐 Authentication Issue: Please check username or password`);
    } else if (error.name === 'MongooseServerSelectionError') {
      console.error(`🌐 Server Selection Failed: Check IP whitelist or cluster status`);
    } else if (error.name === 'MongoNetworkError') {
      console.error(`🌍 Network Error: Could not reach MongoDB cluster`);
    }

    // Show full error stack (for debugging, optional)
    console.error("📄 Full Error:", error);

    process.exit(1);
  }
};
