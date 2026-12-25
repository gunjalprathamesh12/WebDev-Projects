// Import mongoose to connect with MongoDB
const mongoose = require("mongoose");

// Import sample data from data.js
const initData = require("./data.js");

// Import Listing model from models folder
const listing = require("../models/listing.js");

// Store the MongoDB database connection URL
const MONGODB_URI = "mongodb://127.0.0.1:27017/staynest";

// Create an async function to connect to MongoDB
async function main() {
  // Try to connect to the database
  try {
    // Wait until the database connection is established
    await mongoose.connect(MONGODB_URI);

    // Print a success message in the terminal
    console.log("Connected to MongoDB");
  } catch (error) {
    // Print the error if the connection fails
    console.error("Error connecting to MongoDB:", error);
  }
}

// Call the main function to connect to MongoDB
main();

// Create an async function to initialize the database
const initDB = async () => {
  // Delete all existing listings from the database
  await listing.deleteMany({});

  // Insert all sample listings from data.js into the database
  await listing.insertMany(initData.data);

  // Print a success message after inserting the data
  console.log("Database initialized with sample data");
};

// Call the initDB function to initialize the database
initDB();
