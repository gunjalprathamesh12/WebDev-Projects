// Import Express to create the backend server
const express = require("express");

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
