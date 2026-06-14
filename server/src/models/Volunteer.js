import mongoose from "mongoose";
import {
  AVAILABILITIES,
  INTERESTS,
  STATUSES,
} from "../constants/volunteer.js";

const volunteerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    city: { type: String, required: true, trim: true, maxlength: 80 },
    college: { type: String, required: true, trim: true, maxlength: 120 },
    interest: { type: String, required: true, enum: INTERESTS },
    availability: { type: String, required: true, enum: AVAILABILITIES },
    message: { type: String, required: true, trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: STATUSES,
      default: "Pending",
    },
  },
  { timestamps: true }
);

volunteerSchema.index({ createdAt: -1 });
volunteerSchema.index({ name: "text", city: "text", interest: "text" });

export default mongoose.model("Volunteer", volunteerSchema);
