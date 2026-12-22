/*
Purpose of listing.js:

- Defines the structure of listing data using Mongoose Schema.
- Defines data types for each field.
- Makes the title field mandatory.
- Sets a default image URL if the image input is empty.
- Creates a Mongoose model to perform CRUD operations.
- Exports the model so it can be used in other files.

Schema = Structure of data
Model = Used to perform database operations
*/

// Import mongoose to work with MongoDB
const mongoose = require("mongoose");

// Create a schema to define the structure of a listing
const ListingSchema = new mongoose.Schema({
  // Title of the listing (mandatory field)
  title: {
    type: String,
    required: true,
  },

  // Description of the listing
  description: {
    type: String,
  },

  // Image URL of the listing
  image: {
    type: String,
    default:
      "https://tse3.mm.bing.net/th/id/OIP.Vp8Hb9y4pyAI-cX0FkQ-agAAAA?r=0&pid=Api&h=220&P=0", // Default image URL

    // Set a default image URL if the input is empty
    set: (v) =>
      v === ""
        ? "https://tse3.mm.bing.net/th/id/OIP.Vp8Hb9y4pyAI-cX0FkQ-agAAAA?r=0&pid=Api&h=220&P=0"
        : v,
  },

  // Price of the listing
  price: {
    type: Number,
  },

  // Location of the listing
  location: {
    type: String,
  },

  // Country of the listing
  country: {
    type: String,
  },
});

// Create a Mongoose model using the ListingSchema
const listing = mongoose.model("Listing", ListingSchema);

// Export the model to use it in other files
module.exports = listing;
