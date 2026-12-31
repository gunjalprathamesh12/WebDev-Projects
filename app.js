// Import Express to create the backend server
const express = require("express");

// Import the Listing model to interact with the database
const Listing = require("./models/listing.js");

// Import path to manage folder and file paths
const path = require("path");

// Import Mongoose to connect with MongoDB
const mongoose = require("mongoose");

// Create an Express application
const app = express();

const ejsMate = require("ejs-mate");

const methodOverride = require("method-override");

// Define the port number for the server
const port = 3000;

// MongoDB database connection URL
const MONGODB_URI = "mongodb://127.0.0.1:27017/staynest";

// Connect to the MongoDB database
async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
}

// Handle database connection errors
main().catch((error) => console.error(error));

// Set EJS as the template engine

// Set the path of the views folder
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "/public")));

// Parse form data from incoming requests
app.use(express.urlencoded({ extended: true }));

// Index route - Fetch and display all listings
app.get("/listings", async (req, res) => {
  // Fetch all listings from the database
  const listings = await Listing.find({});
  // Render the index page and pass all listings
  res.render("listings/index.ejs", { listings });
});

//edit route
// Edit route - Display the form to edit a listing
app.get("/listings/:id/edit", async (req, res) => {
  // Extract the listing ID from the URL
  let { id } = req.params;

  // Find the listing using its ID
  const listing = await Listing.findById(id);

  // Render the edit form and pass the listing data
  res.render("listings/edit.ejs", { listing });
});

// Update route - Update an existing listing
app.put("/listings/:id", async (req, res) => {
  // Extract listing ID from URL
  let { id } = req.params;

  // Update the existing listing in MongoDB
  await Listing.findByIdAndUpdate(id, {
    ...req.body.listing,
  });
  // Redirect to listings page
  res.redirect(`/listings/${id}`);
});

app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let deletedlisting = await Listing.findByIdAndDelete(id);
  console.log(deletedlisting);
  res.redirect("/listings");
});

app.get("/listings/new", (req, res) => {
  // Render the form to create a new listing
  res.render("listings/new.ejs");
});

// Show route - Display details of a single listing
app.get("/listings/:id", async (req, res) => {
  // Extract the listing ID from the URL
  const { id } = req.params;

  // Find a single listing using its ID
  const listing = await Listing.findById(id);

  // Render the show page and pass the listing details
  res.render("listings/show.ejs", { listing });
});

app.post("/listings", async (req, res) => {
  // Get listing data from the form
  let listing = req.body.listing;

  // Display data in terminal
  console.log(listing);

  // Create a new listing
  const newListing = new Listing(listing);

  // Save data in MongoDB
  await newListing.save();

  // Redirect to listings page
  res.redirect("/listings");
});
// Home route - Handle GET requests on the home page
app.get("/", (req, res) => {
  res.send("Welcome to StayNest");
});

// Start the server on the specified port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
