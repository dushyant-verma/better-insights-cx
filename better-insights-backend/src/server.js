import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import multer from "multer";
import { Enquiry } from "./models/Enquiry.js";
import { Lead } from "./models/Lead.js";
import { CareerApplication } from "./models/CareerApplication.js";
import { CaseStudy } from "./models/CaseStudy.js";

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/betterinsights_cx";
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3001,http://localhost:3000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} not allowed by CORS`));
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

app.get("/api/health", (_req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  const dbState = states[mongoose.connection.readyState] || "unknown";
  res.json({
    status: "ok",
    service: "better-insights-backend",
    database: dbState,
    uptime: Math.round(process.uptime()),
  });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, company, services, budget, message, tab } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, email, and message are required." });
    }
    const enquiry = await Enquiry.create({ name, email, phone, company, services, budget, message, tab });
    return res.status(201).json({
      success: true,
      id: enquiry._id,
      message: "Thank you for reaching out! We have received your inquiry and will be in touch shortly.",
    });
  } catch (err) {
    console.error("[Backend /api/contact] Error:", err);
    return res.status(500).json({ success: false, message: "Failed to save enquiry." });
  }
});

app.post("/api/lead", async (req, res) => {
  try {
    const { name, email, phone, website, message } = req.body || {};
    if (!name || !email || !phone) {
      return res.status(400).json({ success: false, message: "Name, email, and phone are required." });
    }
    const lead = await Lead.create({ name, email, phone, website, message });
    return res.status(201).json({
      success: true,
      id: lead._id,
      message: "Marketing plan request received! Our strategy leads will review your brand and be in touch shortly.",
    });
  } catch (err) {
    console.error("[Backend /api/lead] Error:", err);
    return res.status(500).json({ success: false, message: "Failed to save lead." });
  }
});

app.post("/api/careers/apply", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, phone, position, department, linkedin, portfolio, coverLetter } = req.body || {};
    if (!name || !email || !phone || !position) {
      return res.status(400).json({ success: false, message: "Missing required application fields." });
    }
    const application = await CareerApplication.create({
      name,
      email,
      phone,
      position,
      department,
      linkedin,
      portfolio,
      coverLetter,
      resumeFilename: req.file?.originalname || req.body?.resumeFilename || "",
      resumeSize: req.file?.size || Number(req.body?.resumeSize) || 0,
    });
    return res.status(201).json({
      success: true,
      id: application._id,
      message: "Application submitted successfully! Our talent acquisition team will review your profile.",
    });
  } catch (err) {
    console.error("[Backend /api/careers/apply] Error:", err);
    return res.status(500).json({ success: false, message: "Failed to save application." });
  }
});

function sanitizePublicCaseStudy(doc) {
  if (!doc || doc.approvalStatus !== "approved" || doc.permissionLevel === "C") {
    return null;
  }
  const obj = typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
  delete obj.collectionChecklist;
  if (obj.permissionLevel === "B") {
    obj.clientName = obj.displayName;
    obj.clientLogo = "";
    if (obj.testimonial) {
      obj.testimonial = {
        quote: obj.testimonial.quote || "",
        name: "",
        designation: obj.testimonial.designation || "",
        organisation: obj.displayName,
      };
    }
  }
  return obj;
}

app.get("/api/case-studies", async (req, res) => {
  try {
    const { industry, need, platform } = req.query;
    const filter = {
      approvalStatus: "approved",
      permissionLevel: { $in: ["A", "B"] },
    };
    if (industry && industry !== "All") filter.industry = industry;
    if (need && need !== "All") filter.need = need;
    if (platform && platform !== "All") filter.platform = platform;

    const docs = await CaseStudy.find(filter).sort({ featured: -1, createdAt: -1 });
    const sanitized = docs.map(sanitizePublicCaseStudy).filter(Boolean);
    return res.json({ success: true, count: sanitized.length, data: sanitized });
  } catch (err) {
    console.error("[Backend /api/case-studies] Error:", err);
    return res.status(500).json({ success: false, message: "Failed to load case studies." });
  }
});

app.get("/api/case-studies/:slug", async (req, res) => {
  try {
    const doc = await CaseStudy.findOne({
      slug: String(req.params.slug).toLowerCase(),
      approvalStatus: "approved",
      permissionLevel: { $in: ["A", "B"] },
    });
    const sanitized = sanitizePublicCaseStudy(doc);
    if (!sanitized) {
      return res.status(404).json({ success: false, message: "Case study not found." });
    }
    return res.json({ success: true, data: sanitized });
  } catch (err) {
    console.error("[Backend /api/case-studies/:slug] Error:", err);
    return res.status(500).json({ success: false, message: "Failed to load case study." });
  }
});

async function seedCaseStudiesIfEmpty() {
  const count = await CaseStudy.countDocuments();
  if (count > 0) return;

  await CaseStudy.insertMany([
    {
      slug: "course-proxy",
      title: "How an EdTech platform cut course-matching time by 60%",
      headline: "How an EdTech platform cut course-matching time by 60% and lifted student engagement 2.8x",
      summaryLine: "Course Proxy partnered with Better Insights CX to build an intelligent course discovery portal and automated WhatsApp counseling workflow.",
      clientName: "Course Proxy",
      displayName: "Course Proxy",
      clientLogo: "/images/courseproxy-logo.png.webp",
      industry: "Education",
      need: "Automate Manual Work",
      platform: "Custom & Integrations",
      servicesDelivered: ["Custom Application Development", "Business Process Automation"],
      publishedDate: "October 2026",
      featuredVisual: "/images/courseproxy-banner.jpg",
      challengeParagraph1: "Prospective students navigating thousands of university programs faced severe decision fatigue on legacy discovery tools.",
      challengeParagraph2: "Management wanted a fast, guided discovery experience that matched students to relevant programs in minutes.",
      howWeHelped: "We architected a faceted full-text search and recommendation engine paired with automated WhatsApp qualification bots.",
      results: [
        { metric: "2.8x", label: "Student engagement lift" },
        { metric: "60%", label: "Faster course match time" },
        { metric: "1", label: "Unified counselor & student portal" },
      ],
      closingStatementPrefix: "Guided discovery turned fragmented student enquiries into ",
      closingStatementHighlight: "2.8x higher engagement.",
      permissionLevel: "A",
      approvalStatus: "approved",
      featured: true,
    },
    {
      slug: "the-ly",
      title: "How an international education consultancy scaled qualified leads by 340%",
      headline: "How an international education consultancy scaled qualified leads by 340% on Zoho",
      summaryLine: "The Ly International worked with Better Insights CX to connect localized regional acquisition funnels directly to Zoho CRM.",
      clientName: "The Ly International",
      displayName: "The Ly International",
      clientLogo: "/images/thely-logo.png",
      industry: "Education",
      need: "Stop Losing Leads",
      platform: "Zoho",
      servicesDelivered: ["System Implementation", "Systems Integration"],
      publishedDate: "October 2026",
      featuredVisual: "/images/thely-banner.jpg",
      challengeParagraph1: "High bounce rates on unlocalized landing pages left regional enquiries disconnected from admissions counselors.",
      challengeParagraph2: "Leadership wanted to lower blended cost per qualified enquiry while tracking true attribution on Zoho.",
      howWeHelped: "We architected 14 localized conversion funnels integrated via real-time webhooks into Zoho CRM.",
      results: [
        { metric: "+340%", label: "Qualified international leads" },
        { metric: "3.2x", label: "Return on ad spend (ROAS)" },
        { metric: "-28%", label: "Blended cost per lead" },
      ],
      closingStatementPrefix: "Connecting regional acquisition directly to Zoho CRM delivered ",
      closingStatementHighlight: "340% more qualified leads at 28% lower cost.",
      permissionLevel: "A",
      approvalStatus: "approved",
      featured: false,
    },
    {
      slug: "gt-diagnostics",
      title: "How GT Diagnostics modernized patient intake and reporting with zero disruption",
      headline: "How GT Diagnostics modernized patient intake and diagnostic reporting with zero clinical disruption",
      summaryLine: "GT Diagnostics partnered with Better Insights CX to automate patient management and encrypted diagnostic report distribution.",
      clientName: "GT Diagnostics",
      displayName: "GT Diagnostics",
      clientLogo: "/images/gt-diagnostics-logo-e1747472463202.png.webp",
      industry: "Healthcare",
      need: "Automate Manual Work",
      platform: "Custom & Integrations",
      servicesDelivered: ["Systems Integration", "System Implementation"],
      publishedDate: "September 2026",
      featuredVisual: "/images/photo-1573496359142-b8d87734a5a2.jpg",
      challengeParagraph1: "Manual patient intake and fragmented diagnostic report distribution created daily clinical bottlenecks.",
      challengeParagraph2: "Medical leadership wanted a secure reporting pipeline that could go live without interrupting ongoing care.",
      howWeHelped: "We mapped clinical intake handoffs and rolled out encrypted automated report distribution with zero downtime.",
      results: [
        { metric: "Zero", label: "Disruption to daily clinical care" },
        { metric: "100%", label: "Encrypted report distribution" },
        { metric: "[Pending]", label: "Turnaround metric awaiting sign-off" },
      ],
      closingStatementPrefix: "Modernized patient intake and automated reporting delivered ",
      closingStatementHighlight: "zero disruption to daily clinical operations.",
      testimonial: {
        quote: "A truly collaborative partner. Better Insights modernized our patient management and diagnostic reporting infrastructure with zero disruption to daily clinical operations.",
        name: "Dr. Rajesh Sharma",
        designation: "Medical Director",
        organisation: "GT Diagnostics",
      },
      permissionLevel: "A",
      approvalStatus: "approved",
      featured: false,
    },
    // Section 9.4 Initial Case Studies (Pending Written Permission – Level C Internal Only)
    {
      slug: "university-admissions-crm",
      title: "Dr. P. A. Inamdar University — Admissions CRM",
      headline: "Admissions CRM implementation for a multi-campus university",
      summaryLine: "Admissions CRM architecture connecting student enquiries, counselor follow-ups, and intake reporting.",
      clientName: "Dr. P. A. Inamdar University",
      displayName: "A multi-campus university in Pune",
      industry: "Education",
      need: "Stop Losing Leads",
      platform: "Zoho",
      permissionLevel: "C",
      approvalStatus: "pending",
      featured: false,
    },
    {
      slug: "workspan-global",
      title: "Workspan Global — One CRM across Eduspan and Talentspan",
      headline: "Unified CRM across two business verticals (Eduspan and Talentspan)",
      summaryLine: "Single CRM architecture unifying two distinct business verticals on one connected stack.",
      clientName: "Workspan Global",
      displayName: "A multi-vertical business group",
      industry: "Multi-Vertical",
      need: "See Whole Business in One View",
      platform: "Zoho",
      permissionLevel: "C",
      approvalStatus: "pending",
      featured: false,
    },
    {
      slug: "airmeet-bigin-analytics",
      title: "Airmeet — Bigin with an Analytics Dashboard",
      headline: "Zoho Bigin CRM paired with executive analytics reporting",
      summaryLine: "Bigin pipeline implementation connected with an executive analytics dashboard.",
      clientName: "Airmeet",
      displayName: "A SaaS events platform",
      industry: "SaaS",
      need: "See Whole Business in One View",
      platform: "Zoho",
      permissionLevel: "C",
      approvalStatus: "pending",
      featured: false,
    },
    {
      slug: "wealth-management-bigin",
      title: "Wealth-management firm — Bigin implementation",
      headline: "Bigin CRM implementation for a wealth-management firm",
      summaryLine: "Structured client onboarding and relationship pipeline on Zoho Bigin.",
      clientName: "Wealth-management firm",
      displayName: "A wealth-management firm",
      industry: "Financial Services",
      need: "Follow Up Faster",
      platform: "Zoho",
      permissionLevel: "C",
      approvalStatus: "pending",
      featured: false,
    },
  ]);
  console.log("[Backend] Seeded initial CaseStudy records.");
}

async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`[Backend] Connected to MongoDB: ${MONGODB_URI}`);
    await seedCaseStudiesIfEmpty();
  } catch (err) {
    console.error("[Backend] MongoDB connection error:", err.message);
  }

  app.listen(PORT, () => {
    console.log(`[Backend] Express server listening on http://localhost:${PORT}`);
  });
}

start();

