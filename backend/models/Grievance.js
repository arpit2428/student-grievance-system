import mongoose from 'mongoose';

const grievanceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please provide a description']
    },
    category: {
      type: String,
      enum: ['Academic', 'Hostel', 'Transport', 'Other'],
      required: [true, 'Please select a category']
    },
    status: {
      type: String,
      enum: ['Pending', 'Resolved'],
      default: 'Pending'
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('Grievance', grievanceSchema);
