const Contact = require("../models/Contact");

// @desc    Submit a contact inquiry
// @route   POST /api/contact
// @access  Public
const createInquiry = async (req, res) => {
  try {
    const inquiry = await Contact.create(req.body);
    res.status(201).json({
      success: true,
      message: "Thank you for reaching out! We will get back to you soon.",
      data: inquiry,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all contact inquiries
// @route   GET /api/contact
// @access  Private (Admin)
const getInquiries = async (req, res) => {
  try {
    const { isRead } = req.query;
    const filter = {};
    if (isRead !== undefined) filter.isRead = isRead === "true";

    const inquiries = await Contact.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single inquiry
// @route   GET /api/contact/:id
// @access  Private (Admin)
const getInquiryById = async (req, res) => {
  try {
    const inquiry = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!inquiry) {
      return res.status(404).json({ success: false, message: "Inquiry not found" });
    }
    res.status(200).json({ success: true, data: inquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update inquiry (mark read / add reply)
// @route   PUT /api/contact/:id
// @access  Private (Admin)
const updateInquiry = async (req, res) => {
  try {
    const inquiry = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!inquiry) {
      return res.status(404).json({ success: false, message: "Inquiry not found" });
    }
    res.status(200).json({ success: true, message: "Inquiry updated", data: inquiry });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete inquiry
// @route   DELETE /api/contact/:id
// @access  Private (Admin)
const deleteInquiry = async (req, res) => {
  try {
    const inquiry = await Contact.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: "Inquiry not found" });
    }
    res.status(200).json({ success: true, message: "Inquiry deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createInquiry, getInquiries, getInquiryById, updateInquiry, deleteInquiry };
