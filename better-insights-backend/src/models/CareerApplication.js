import mongoose from "mongoose";

const careerApplicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    position: { type: String, required: true, trim: true, maxlength: 150 },
    department: { type: String, trim: true, maxlength: 100, default: "" },
    linkedin: { type: String, trim: true, maxlength: 300, default: "" },
    portfolio: { type: String, trim: true, maxlength: 300, default: "" },
    coverLetter: { type: String, trim: true, maxlength: 5000, default: "" },
    resumeFilename: { type: String, trim: true, default: "" },
    resumeSize: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const CareerApplication =
  mongoose.models.CareerApplication ||
  mongoose.model("CareerApplication", careerApplicationSchema);

