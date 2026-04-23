import express from 'express';
import Grievance from '../models/Grievance.js';
import { protect } from '../middleware/protect.js';

const router = express.Router();

// All grievance routes are protected
router.use(protect);

// Create grievance
router.post('/', async (req, res) => {
  try {
    const { title, description, category } = req.body;

    // Validation
    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description and category'
      });
    }

    const grievance = await Grievance.create({
      title,
      description,
      category,
      studentId: req.user.id
    });

    return res.status(201).json({
      success: true,
      message: 'Grievance submitted successfully',
      grievance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all grievances of logged-in user
router.get('/', async (req, res) => {
  try {
    const grievances = await Grievance.find({ studentId: req.user.id }).sort({
      createdAt: -1
    });

    return res.status(200).json({
      success: true,
      count: grievances.length,
      grievances
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Search grievances by title
router.get('/search', async (req, res) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a search query'
      });
    }

    // Case-insensitive regex search
    const grievances = await Grievance.find({
      studentId: req.user.id,
      title: { $regex: title, $options: 'i' }
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: grievances.length,
      grievances
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single grievance
router.get('/:id', async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({
        success: false,
        message: 'Grievance not found'
      });
    }

    // Check ownership
    if (grievance.studentId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this grievance'
      });
    }

    return res.status(200).json({
      success: true,
      grievance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update grievance
router.put('/:id', async (req, res) => {
  try {
    let grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({
        success: false,
        message: 'Grievance not found'
      });
    }

    // Check ownership
    if (grievance.studentId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this grievance'
      });
    }

    // Update fields
    const { title, description, category, status } = req.body;
    if (title) grievance.title = title;
    if (description) grievance.description = description;
    if (category) grievance.category = category;
    if (status) grievance.status = status;

    grievance = await grievance.save();

    return res.status(200).json({
      success: true,
      message: 'Grievance updated successfully',
      grievance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete grievance
router.delete('/:id', async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({
        success: false,
        message: 'Grievance not found'
      });
    }

    // Check ownership
    if (grievance.studentId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this grievance'
      });
    }

    await Grievance.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Grievance deleted successfully'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
