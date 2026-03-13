const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     Offer:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - originalPrice
 *         - discountedPrice
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *           example: Complete Bridal Package
 *         description:
 *           type: string
 *           example: All-inclusive bridal makeup, hair, and mehendi package.
 *         services:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Bridal Makeup", "Hair Styling", "Mehendi"]
 *         originalPrice:
 *           type: number
 *           example: 25000
 *         discountedPrice:
 *           type: number
 *           example: 18000
 *         discountPercent:
 *           type: number
 *           example: 28
 *         validFrom:
 *           type: string
 *           format: date
 *         validTo:
 *           type: string
 *           format: date
 *         badge:
 *           type: string
 *           example: Best Value
 *         isActive:
 *           type: boolean
 */
const offerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Offer title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    services: [
      {
        type: String,
        trim: true,
      },
    ],
    originalPrice: {
      type: Number,
      required: [true, "Original price is required"],
      min: 0,
    },
    discountedPrice: {
      type: Number,
      required: [true, "Discounted price is required"],
      min: 0,
    },
    discountPercent: {
      type: Number,
      default: function () {
        if (this.originalPrice > 0) {
          return Math.round(
            ((this.originalPrice - this.discountedPrice) / this.originalPrice) *
              100
          );
        }
        return 0;
      },
    },
    validFrom: {
      type: Date,
      default: Date.now,
    },
    validTo: {
      type: Date,
    },
    badge: {
      type: String,
      trim: true,
      default: "",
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

module.exports = mongoose.model("Offer", offerSchema);
