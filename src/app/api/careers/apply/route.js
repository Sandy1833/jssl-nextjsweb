import { NextResponse } from "next/server";
import crypto from "crypto";
import path from "path";
import { verifyCaptchaToken } from "@/lib/captcha";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream",
]);
const RESUMES_BUCKET = "resumes";
const APPLICATIONS_TABLE = "job_applications";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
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

  // Initialize server-only Supabase admin client
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Application storage is not configured yet. Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.",
      },
      { status: 503 }
    );
  }

  const safeFilename = sanitizeFilename(resume.name);
  const uniqueSuffix = crypto.randomBytes(4).toString("hex");
  const storagePath = `${Date.now()}-${uniqueSuffix}-${safeFilename}`;
  const fileBuffer = Buffer.from(await resume.arrayBuffer());

  // 1. Upload resume to private Supabase Storage bucket
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from(RESUMES_BUCKET)
    .upload(storagePath, fileBuffer, {
      contentType: resume.type || "application/octet-stream",
      upsert: false,
    });

  if (uploadError) {
    console.error("Supabase storage upload error:", uploadError);
    return NextResponse.json(
      { error: "Unable to upload your resume right now. Please try again later." },
      { status: 500 }
    );
  }

  const storedPath = uploadData?.path || storagePath;

  // 2. Insert application record into job_applications table
  const { error: insertError } = await supabase.from(APPLICATIONS_TABLE).insert({
    first_name: fields.firstName,
    last_name: fields.lastName,
    organisation: fields.organisation,
    current_designation: fields.currentDesignation,
    phone: fields.phone,
    email: fields.email,
    work_experience: fields.workExperience,
    position: fields.position,
    resume_url: storedPath,
    resume_filename: safeFilename,
  });

  if (insertError) {
    console.error("Supabase insert error:", insertError);
    // Clean up orphaned file if database insert fails
    await supabase.storage.from(RESUMES_BUCKET).remove([storedPath]);
    return NextResponse.json(
      { error: "Unable to save your application right now. Please try again later." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Thank you! Your application has been submitted successfully.",
    },
    { status: 201 }
  );
}
