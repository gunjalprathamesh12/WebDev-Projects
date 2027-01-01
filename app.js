// Import Express
const express = require("express");

// Import Listing model
const Listing = require("./models/listing.js");

// Import path module
const path = require("path");

// Import Mongoose
const mongoose = require("mongoose");

// Import EJS Mate
const ejsMate = require("ejs-mate");

// Import method-override
const methodOverride = require("method-override");

// Create Express application
const app = express();

// Server port
const port = 3000;

// MongoDB connection URL
const MONGODB_URI = "mongodb://127.0.0.1:27017/staynest";

// Connect to MongoDB
async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
}

main().catch((error) => console.error(error));

// EJS configuration
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// INDEX ROUTE
app.get("/listings", async (req, res) => {
  const listings = await Listing.find({});

  res.render("listings/index.ejs", { listings });
});

// NEW LISTING ROUTE
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// CREATE LISTING ROUTE
app.post("/listings", async (req, res) => {
  let listing = req.body.listing;

  console.log("Submitted Listing:", listing);

  const newListing = new Listing(listing);

  await newListing.save();

  res.redirect("/listings");
});

// SHOW LISTING ROUTE
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;

  // Check requested ID
  console.log("Requested ID:", id);

  // Validate MongoDB ID
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send("Invalid Listing ID");
  }

  // Find listing
  const listing = await Listing.findById(id);

  // Check fetched data
  console.log("Found Listing:", listing);
  console.log("Image URL:", listing?.image);

  // Handle missing listing
  if (!listing) {
    return res.status(404).send("Listing not found");
  }

  // Render show page
  res.render("listings/show.ejs", { listing });
});

// EDIT LISTING ROUTE
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send("Invalid Listing ID");
  }

  const listing = await Listing.findById(id);

  if (!listing) {
    return res.status(404).send("Listing not found");
  }

  res.render("listings/edit.ejs", { listing });
});

// UPDATE LISTING ROUTE
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send("Invalid Listing ID");
  }

  const listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listing },
    { new: true, runValidators: true }
  );

  if (!listing) {
    return res.status(404).send("Listing not found");
  }

  res.redirect(`/listings/${id}`);
});

// DELETE LISTING ROUTE
app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send("Invalid Listing ID");
  }

  const deletedListing = await Listing.findByIdAndDelete(id);

  if (!deletedListing) {
    return res.status(404).send("Listing not found");
  }

  console.log("Deleted Listing:", deletedListing);

  res.redirect("/listings");
});

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("Welcome to StayNest");
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});