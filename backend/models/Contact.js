const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     Contact:
 *       type: object
 *       required:
 *         - name
 *         - phone
 *         - message
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *           example: Anita Reddy
 *         email:
 *           type: string
 *           example: anita@example.com
 *         phone:
 *           type: string
 *           example: "9988776655"
 *         subject:
 *           type: string
 *           example: Bridal Booking Enquiry
 *         message:
 *           type: string
 *           example: I would like to know more about your bridal packages.
 *         isRead:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 */
const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
      default: "General Inquiry",
    },
    message: {
      type: String,
      required: [true, "Message is required"],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    adminReply: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
