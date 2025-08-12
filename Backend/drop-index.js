const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/user.model");

// Corrected local database URI
const MONGODB_URI = "mongodb://localhost:27017/ezygate";

const dropIndex = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("MongoDB Connected to", MONGODB_URI);

    const collections = await mongoose.connection.db
      .listCollections({ name: "users" })
      .toArray();

    if (collections.length > 0) {
      console.log("`users` collection found. Attempting to drop index...");
      await User.collection.dropIndex("emailOrPhone_1");
      console.log("Successfully dropped index: emailOrPhone_1");
    } else {
      console.log("`users` collection not found, skipping index drop.");
    }

    await mongoose.disconnect();
    console.log("MongoDB Disconnected");
  } catch (error) {
    console.error("Error during script execution:", error.message);
    // Disconnect even if there's an error
    await mongoose.disconnect();
    console.log("MongoDB Disconnected after error.");
    process.exit(1);
  }
};

dropIndex();
