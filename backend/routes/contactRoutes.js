const express = require("express");
const router = express.Router();
const {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
} = require("../controllers/contactController");
const { protect, authorize } = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Contact inquiry form management
 */

/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit a contact inquiry
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, phone, message]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Anita Reddy
 *               email:
 *                 type: string
 *                 example: anita@example.com
 *               phone:
 *                 type: string
 *                 example: "9988776655"
 *               subject:
 *                 type: string
 *                 example: Bridal Package Enquiry
 *               message:
 *                 type: string
 *                 example: I would like to know more about your bridal packages.
 *     responses:
 *       201:
 *         description: Inquiry submitted successfully
 *       400:
 *         description: Validation error
 */
router.post("/", createInquiry);

/**
 * @swagger
 * /api/contact:
 *   get:
 *     summary: Get all contact inquiries (Admin only)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: isRead
 *         schema:
 *           type: boolean
 *         description: Filter by read status
 *     responses:
 *       200:
 *         description: List of inquiries
 */
router.get("/", protect, getInquiries);

/**
 * @swagger
 * /api/contact/{id}:
 *   get:
 *     summary: Get inquiry by ID (Admin only, marks as read)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Inquiry details
 *       404:
 *         description: Not found
 */
router.get("/:id", protect, getInquiryById);

/**
 * @swagger
 * /api/contact/{id}:
 *   put:
 *     summary: Update inquiry — mark read or add reply (Admin only)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isRead:
 *                 type: boolean
 *               adminReply:
 *                 type: string
 *     responses:
 *       200:
 *         description: Inquiry updated
 */
router.put("/:id", protect, authorize("admin"), updateInquiry);

/**
 * @swagger
 * /api/contact/{id}:
 *   delete:
 *     summary: Delete inquiry (Admin only)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Inquiry deleted
 */
router.delete("/:id", protect, authorize("admin"), deleteInquiry);

module.exports = router;
