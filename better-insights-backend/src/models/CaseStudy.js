import mongoose from "mongoose";

const caseStudySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    summaryLine: { type: String, required: true, trim: true },
    clientName: { type: String, required: true, trim: true },
    displayName: { type: String, required: true, trim: true },
    clientLogo: { type: String, default: "" },
    industry: {
      type: String,
      required: true,
      enum: ["Education", "Healthcare", "Multi-Vertical", "SaaS", "Financial Services"],
    },
    need: { type: String, required: true, trim: true },
    platform: { type: String, required: true, trim: true },
    servicesDelivered: [{ type: String }],
    publishedDate: { type: String, default: "" },
    featuredVisual: { type: String, default: "" },
    supportingImages: [{ type: String }],
    systemDiagrams: [{ type: String }],
    challengeParagraph1: { type: String, default: "" },
    challengeParagraph2: { type: String, default: "" },
    howWeHelped: { type: String, default: "" },
    results: [
      {
        metric: { type: String, required: true },
        label: { type: String, required: true },
      },
    ],
    closingStatementPrefix: { type: String, default: "" },
    closingStatementHighlight: { type: String, default: "" },
    testimonial: {
      quote: { type: String, default: "" },
      name: { type: String, default: "" },
      designation: { type: String, default: "" },
      organisation: { type: String, default: "" },
    },
    permissionLevel: {
      type: String,
      enum: ["A", "B", "C"],
      default: "C",
      required: true,
    },
    approvalStatus: {
      type: String,
      enum: ["approved", "pending", "draft"],
      default: "pending",
      required: true,
    },
    featured: { type: Boolean, default: false },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    // Section 9.5 Internal Collection Checklist (never exposed publicly)
    collectionChecklist: {
      permissionAgreedInWriting: { type: Boolean, default: false },
      baselineNumbersCaptured: { type: Boolean, default: false },
      postGoLiveNumbersMeasured: { type: Boolean, default: false },
      beforeAfterDiagramsSaved: { type: Boolean, default: false },
      maskedScreenshotsCollected: { type: Boolean, default: false },
      clientQuoteCollected: { type: Boolean, default: false },
      finalDraftApprovedByClient: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

export const CaseStudy =
  mongoose.models.CaseStudy || mongoose.model("CaseStudy", caseStudySchema);

