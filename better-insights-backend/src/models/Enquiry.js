import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, trim: true, maxlength: 30, default: "" },
    company: { type: String, trim: true, maxlength: 100, default: "" },
    services: { type: String, trim: true, maxlength: 100, default: "" },
    budget: { type: String, trim: true, maxlength: 100, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    tab: { type: String, trim: true, maxlength: 50, default: "project" },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);

