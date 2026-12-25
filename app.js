// Import Express to create the backend server
const express = require("express");
const Listing = require("./models/listing.js"); // Import the Listing model
const path = require("path");
// Create an Express application
const app = express();

// Import Mongoose to connect with MongoDB
const mongoose = require("mongoose");

// Define the port number on which the server will run
const port = 3000;

const MONGODB_URI = "mongodb://127.0.0.1:27017/staynest";
async function main() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}
main();

app.get("/listing", async (req, res) => {
  const listings = await Listing.find({});
  console.log(listings);
  res.send(listings);
});

// app.get("/listing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My new villa",
//     description: "A beautiful villa with a sea view",
//     price: 500000,
//     location: "California",
//     country: "USA",
//   });
//   await sampleListing.save();
//   console.log("Sample listing saved to the database");
//   res.send("Sample listing saved to the database");
// });
// Handle GET requests on the home route ("/")
app.get("/", (req, res) => {
  // Send a message as a response to the user
  res.send("Hello, this is the default route");
});

// Start the server and listen for incoming requests
app.listen(port, () => {
  // Display a message when the server starts successfully
  console.log(`Server is running on port ${port}`);
});
