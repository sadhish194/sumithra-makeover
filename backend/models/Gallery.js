const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     Gallery:
 *       type: object
 *       required:
 *         - imageUrl
 *         - category
 *       properties:
 *         _id:
 *           type: string
 *         imageUrl:
 *           type: string
 *           example: /uploads/gallery/bridal1.jpg
 *         title:
 *           type: string
 *           example: Bridal Look - South Indian Style
 *         category:
 *           type: string
 *           enum: [bridal, party, engagement, mehendi, hair, skin]
 *           example: bridal
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           example: ["bridal", "south-indian", "traditional"]
 *         isFeatured:
 *           type: boolean
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 */
const gallerySchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    title: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["bridal", "party", "engagement", "mehendi", "hair", "skin"],
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Gallery", gallerySchema);
