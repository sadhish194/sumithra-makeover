const mongoose = require("mongoose");

/**
 * @swagger
 * components:
 *   schemas:
 *     Appointment:
 *       type: object
 *       required:
 *         - customerName
 *         - phone
 *         - service
 *         - appointmentDate
 *       properties:
 *         _id:
 *           type: string
 *         customerName:
 *           type: string
 *           example: Priya Sharma
 *         email:
 *           type: string
 *           example: priya@example.com
 *         phone:
 *           type: string
 *           example: "9876543210"
 *         service:
 *           type: string
 *           example: Bridal Makeup
 *         appointmentDate:
 *           type: string
 *           format: date
 *           example: "2024-06-15"
 *         appointmentTime:
 *           type: string
 *           example: "10:00 AM"
 *         message:
 *           type: string
 *           example: Please arrange home visit
 *         status:
 *           type: string
 *           enum: [pending, confirmed, completed, cancelled]
 *           example: pending
 *         createdAt:
 *           type: string
 *           format: date-time
 */
const appointmentSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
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
    service: {
      type: String,
      required: [true, "Service is required"],
      trim: true,
    },
    appointmentDate: {
      type: Date,
      required: [true, "Appointment date is required"],
    },
    appointmentTime: {
      type: String,
      default: "10:00 AM",
    },
    message: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    adminNotes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
