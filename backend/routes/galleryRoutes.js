const express = require("express");
const router = express.Router();
const {
  getGallery,
  getGalleryById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = require("../controllers/galleryController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

/**
 * @swagger
 * tags:
 *   name: Gallery
 *   description: Photo gallery management
 */

/**
 * @swagger
 * /api/gallery:
 *   get:
 *     summary: Get all gallery images
 *     tags: [Gallery]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [bridal, party, engagement, mehendi, hair, skin]
 *       - in: query
 *         name: isFeatured
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Gallery list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Gallery'
 */
router.get("/", getGallery);

/**
 * @swagger
 * /api/gallery/{id}:
 *   get:
 *     summary: Get gallery item by ID
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Gallery item
 *       404:
 *         description: Not found
 */
router.get("/:id", getGalleryById);

/**
 * @swagger
 * /api/gallery:
 *   post:
 *     summary: Upload a gallery image (Admin only)
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [image, category]
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               title:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [bridal, party, engagement, mehendi, hair, skin]
 *               tags:
 *                 type: string
 *                 description: Comma-separated tags
 *               isFeatured:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Gallery item added
 */
router.post("/", protect, authorize("admin"), upload.single("image"), createGalleryItem);

/**
 * @swagger
 * /api/gallery/{id}:
 *   put:
 *     summary: Update a gallery item (Admin only)
 *     tags: [Gallery]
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
 *         description: Gallery item updated
 */
router.put("/:id", protect, authorize("admin"), upload.single("image"), updateGalleryItem);

/**
 * @swagger
 * /api/gallery/{id}:
 *   delete:
 *     summary: Delete a gallery image (Admin only)
 *     tags: [Gallery]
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
 *         description: Gallery item deleted
 */
router.delete("/:id", protect, authorize("admin"), deleteGalleryItem);

module.exports = router;
