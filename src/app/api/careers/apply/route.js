import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import path from "path";
import { verifyCaptchaToken } from "@/lib/captcha";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeFilename(name) {
  return path.basename(String(name || "resume.pdf")).replace(/[^a-zA-Z0-9._-]/g, "_");
}

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form submission payload." }, { status: 400 });
  }

  const getText = (key) => String(formData.get(key) ?? "").trim();

  const fields = {
    firstName: getText("firstName"),
    lastName: getText("lastName"),
    organisation: getText("organisation"),
    currentDesignation: getText("currentDesignation"),
    phone: getText("phone"),
    email: getText("email"),
    workExperience: getText("workExperience"),
    position: getText("position"),
    captchaCode: getText("captchaCode"),
    captchaToken: getText("captchaToken"),
  };

  const errors = {};

  if (!fields.firstName) errors.firstName = "First name is required.";
  if (!fields.lastName) errors.lastName = "Last name is required.";
  if (!fields.organisation) errors.organisation = "Organisation is required.";
  if (!fields.currentDesignation) errors.currentDesignation = "Current designation is required.";

  if (!fields.phone) {
    errors.phone = "Phone number is required.";
  } else if (!isValidPhone(fields.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!fields.email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!fields.workExperience) errors.workExperience = "Please select your work experience.";
  if (!fields.position) errors.position = "Position applying for is required.";

  // Resume validation
  const resume = formData.get("resume");
  if (!resume || typeof resume === "string" || typeof resume.arrayBuffer !== "function") {
    errors.resume = "Please upload your resume (.pdf, .doc, .docx).";
  } else {
    const ext = path.extname(resume.name || "").toLowerCase();
    const mime = String(resume.type || "").toLowerCase();

    if (!ALLOWED_EXTENSIONS.has(ext)) {
      errors.resume = "Only .pdf, .doc, and .docx files are allowed.";
    } else if (mime && !ALLOWED_MIME_TYPES.has(mime)) {
      errors.resume = "Unsupported resume file format.";
    } else if (resume.size <= 0) {
      errors.resume = "Uploaded resume file is empty.";
    } else if (resume.size > MAX_FILE_SIZE) {
      errors.resume = "Resume file size must be 10MB or less.";
    }
  }

  // Case-sensitive CAPTCHA verification
  const captchaResult = verifyCaptchaToken(fields.captchaCode, fields.captchaToken);
  if (!captchaResult.valid) {
    errors.captchaCode =
      captchaResult.reason === "expired"
        ? "Verification code expired. Please refresh and try again."
        : "Incorrect verification code. Please check letter casing and try again.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        error: "Please correct the highlighted fields and try again.",
        errors,
        refreshCaptcha: Boolean(errors.captchaCode),
      },
      { status: 400 }
    );
  }

  // SMTP configuration check
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CAREERS_TO_EMAIL } = process.env;
  const missingEnv = [
    ["SMTP_HOST", SMTP_HOST],
    ["SMTP_PORT", SMTP_PORT],
    ["SMTP_USER", SMTP_USER],
    ["SMTP_PASS", SMTP_PASS],
    ["CAREERS_TO_EMAIL", CAREERS_TO_EMAIL],
  ]
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingEnv.length > 0) {
    return NextResponse.json(
      {
        error: `Email delivery is not configured yet. Missing environment variables: ${missingEnv.join(", ")}.`,
      },
      { status: 503 }
    );
  }

  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const fileBuffer = Buffer.from(await resume.arrayBuffer());
  const safeFilename = sanitizeFilename(resume.name);
  const fullName = `${fields.firstName} ${fields.lastName}`;
  const subject = `Job Application: ${fields.position} - ${fullName}`;

  const textBody = [
    "New Job Application Received",
    "----------------------------",
    `Position: ${fields.position}`,
    `Name: ${fullName}`,
    `Organisation: ${fields.organisation}`,
    `Current Designation: ${fields.currentDesignation}`,
    `Work Experience: ${fields.workExperience}`,
    `Phone: ${fields.phone}`,
    `Email: ${fields.email}`,
    `Resume Attached: ${safeFilename}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Roboto, Arial, sans-serif; color: #222; line-height: 1.5;">
      <h2 style="color: #243375; margin-bottom: 12px;">New Job Application</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
        <tbody>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Position Applying For</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.position)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">First Name</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.firstName)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Last Name</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.lastName)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Organisation</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.organisation)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Current Designation</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.currentDesignation)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Phone</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.phone)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Email</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.email)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Work Experience</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(fields.workExperience)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: 700;">Resume Attachment</td><td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(safeFilename)}</td></tr>
        </tbody>
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: CAREERS_TO_EMAIL,
      replyTo: fields.email,
      subject,
      text: textBody,
      html: htmlBody,
      attachments: [
        {
          filename: safeFilename,
          content: fileBuffer,
          contentType: resume.type || undefined,
        },
      ],
    });

    return NextResponse.json({
      success: true,
      message: "Thank you! Your application has been submitted successfully.",
    });
  } catch (err) {
    console.error("SMTP sendMail error:", err);
    return NextResponse.json(
      { error: "Unable to send your application right now. Please try again later." },
      { status: 500 }
    );
  }
}
