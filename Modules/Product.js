// const mongoose = require("mongoose");
// const { string, number } = require("joi");

// const ProductSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   price: { type: Number, required: true },
//   category: { type: String, required: true },
//   brand: { type: String, required: true },
//   colors: { type: [String] },
//   sku: { type: String, required: true, unique: true },
//   tags: { type: [String] },

//   description: {
//     stock: { type: Number, default: 0 },
//     weight: { type: String },
//     folded: { type: String },
//     frame: { type: String },
//     size: { type: String },
//     material: { type: String },
//     discount: { type: String },
//     status: {
//       type: String,
//       enum: ["active", "out_of_stock", "discontinued"],
//       default: "active",
//     },
//   },

//   photos: [{ type: String, required: true }],

// }, { timestamps: true });




// module.exports = mongoose.model("Product", ProductSchema);




const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    Category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    Subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subcategory",
      required: true,
    },
    brand: { type: String, required: true },

    colors: { type: [String], default: [] },  // array of strings, default empty
    sku: { type: String, required: true, unique: true },
    tags: { type: [String], default: [] },    // array of strings, default empty

    description: {
      stock: { type: Number, default: 0 },
      weight: { type: String },
      folded: { type: String },
      frame: { type: String },
      size: { type: String },
      material: { type: String },
      discount: { type: String },
      status: {
        type: String,
        enum: ["active", "out_of_stock", "discontinued"],
        default: "active",
      },
      Description: { type: String },
    },

    photos: [{ type: String, required: true }],  // array of photo URLs, required

  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
