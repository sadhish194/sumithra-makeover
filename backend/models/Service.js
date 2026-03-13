const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     Service:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - category
 *         - price
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *           example: Bridal Makeup
 *         description:
 *           type: string
 *           example: Long-lasting, high-definition makeup tailored for the modern bride.
 *         category:
 *           type: string
 *           enum: [makeup, hair, skin, grooming, mehendi, saree]
 *           example: makeup
 *         price:
 *           type: number
 *           example: 8000
 *         duration:
 *           type: string
 *           example: 3 hours
 *         image:
 *           type: string
 *         isActive:
 *           type: boolean
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 */
const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["makeup", "hair", "skin", "grooming", "mehendi", "saree"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    duration: {
      type: String,
      default: "1 hour",
    },
    image: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
