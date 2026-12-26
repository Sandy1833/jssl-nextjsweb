"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WORK_EXPERIENCE_OPTIONS } from "@/data/careers";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildInitialValues(defaultPosition) {
  return {
    firstName: "",
    lastName: "",
    organisation: "",
    currentDesignation: "",
    phone: "",
    email: "",
    workExperience: "",
    position: defaultPosition || "",
    captchaCode: "",
  };
}

export default function JobApplicationForm({
  defaultPosition = "",
  readOnlyPosition = true,
}) {
  const fileInputRef = useRef(null);

  const [values, setValues] = useState(() => buildInitialValues(defaultPosition));
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [captcha, setCaptcha] = useState({ token: "", image: "" });
  const [captchaLoading, setCaptchaLoading] = useState(true);

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    try {
      const res = await fetch("/api/careers/captcha", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load verification code.");
      const data = await res.json();
      setCaptcha({ token: data.token, image: data.image });
    } catch {
      setCaptcha({ token: "", image: "" });
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/careers/captcha", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load verification code.");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setCaptcha({ token: data.token, image: data.image });
        }
      })
      .catch(() => {
        if (active) {
          setCaptcha({ token: "", image: "" });
        }
      })
      .finally(() => {
        if (active) {
          setCaptchaLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const clearFieldError = (name) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
    setFormError("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    clearFieldError("resume");
    setFormError("");

    if (!file) {
      setResumeFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Only (.pdf, .doc, .docx) files are allowed.",
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Max. 10MB file size allowed.",
      }));
      return;
    }

    setResumeFile(file);
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!values.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!values.organisation.trim()) nextErrors.organisation = "Organisation is required.";
    if (!values.currentDesignation.trim()) {
      nextErrors.currentDesignation = "Current designation is required.";
    }

    const digits = values.phone.replace(/\D/g, "");
    if (!values.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.workExperience) {
      nextErrors.workExperience = "Please select your work experience.";
    }

    if (!values.position.trim()) {
      nextErrors.position = "Position applying for is required.";
    }

    if (!resumeFile) {
      nextErrors.resume = "Please upload your resume (.pdf, .doc, .docx, max 10MB).";
    }

    if (!values.captchaCode.trim()) {
      nextErrors.captchaCode = "Please enter the characters shown in the picture.";
    }

    return nextErrors;
  };

  const handleReset = () => {
    setValues(buildInitialValues(defaultPosition));
    setResumeFile(null);
    setErrors({});
    setFormError("");
    setSuccessMessage("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    loadCaptcha();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccessMessage("");

    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setFormError("Please fill in all mandatory fields correctly.");
      return;
    }

    const formData = new FormData();
    Object.entries(values).forEach(([key, val]) => {
      formData.append(key, val);
    });
    formData.append("captchaToken", captcha.token);
    if (resumeFile) {
      formData.append("resume", resumeFile);
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setFormError(data.error || "Unable to submit your application. Please try again.");
        if (data.refreshCaptcha) {
          setValues((prev) => ({ ...prev, captchaCode: "" }));
          loadCaptcha();
        }
        return;
      }

      setSuccessMessage(
        data.message || "Thank you! Your application has been submitted successfully."
      );
      setValues(buildInitialValues(defaultPosition));
      setResumeFile(null);
      setErrors({});
      if (fileInputRef.current) fileInputRef.current.value = "";
      loadCaptcha();
    } catch {
      setFormError("Network error while submitting your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ja-wrap">
      <div className="ja-intro">
        <p>Fill in the form below to send us your application.</p>
        <p>Fields marked * are mandatory</p>
      </div>

      {successMessage && (
        <div className="ja-alert success" role="status">
          {successMessage}
        </div>
      )}

      {formError && (
        <div className="ja-alert error" role="alert">
          {formError}
        </div>
      )}

      <form className="ja-form" onSubmit={handleSubmit} onReset={handleReset} noValidate>
        <div className="ja-grid">
          <div className="ja-field">
            <label htmlFor="firstName">First Name *</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              value={values.firstName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.firstName)}
              required
            />
            {errors.firstName && <span className="ja-err">{errors.firstName}</span>}
          </div>

          <div className="ja-field">
            <label htmlFor="lastName">Last Name *</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              value={values.lastName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.lastName)}
              required
            />
            {errors.lastName && <span className="ja-err">{errors.lastName}</span>}
          </div>

          <div className="ja-field">
            <label htmlFor="organisation">Organisation *</label>
            <input
              id="organisation"
              name="organisation"
              type="text"
              value={values.organisation}
              onChange={handleChange}
              aria-invalid={Boolean(errors.organisation)}
              required
            />
            {errors.organisation && <span className="ja-err">{errors.organisation}</span>}
          </div>

          <div className="ja-field">
            <label htmlFor="currentDesignation">Current Designation *</label>
            <input
              id="currentDesignation"
              name="currentDesignation"
              type="text"
              value={values.currentDesignation}
              onChange={handleChange}
              aria-invalid={Boolean(errors.currentDesignation)}
              required
            />
            {errors.currentDesignation && (
              <span className="ja-err">{errors.currentDesignation}</span>
            )}
          </div>

          <div className="ja-field">
            <label htmlFor="phone">Phone *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              required
            />
            {errors.phone && <span className="ja-err">{errors.phone}</span>}
          </div>

          <div className="ja-field">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              required
            />
            {errors.email && <span className="ja-err">{errors.email}</span>}
          </div>

          <div className="ja-field">
            <label htmlFor="workExperience">Work Experience *</label>
            <select
              id="workExperience"
              name="workExperience"
              value={values.workExperience}
              onChange={handleChange}
              aria-invalid={Boolean(errors.workExperience)}
              required
            >
              <option value="">Select</option>
              {WORK_EXPERIENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.workExperience && (
              <span className="ja-err">{errors.workExperience}</span>
            )}
          </div>

          <div className="ja-field">
            <label htmlFor="position">Position Applying for *</label>
            <input
              id="position"
              name="position"
              type="text"
              value={values.position}
              onChange={handleChange}
              readOnly={readOnlyPosition}
              className={readOnlyPosition ? "ja-readonly" : undefined}
              aria-invalid={Boolean(errors.position)}
              required
            />
            {errors.position && <span className="ja-err">{errors.position}</span>}
          </div>
        </div>

        <div className="ja-field ja-file-row">
          <label htmlFor="resume">Upload your resume *</label>
          <input
            ref={fileInputRef}
            id="resume"
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            aria-invalid={Boolean(errors.resume)}
            required
          />
          <small className="ja-hint">
            Only (.pdf, .doc , .docx) are allowed. Max. 10MB file size.
          </small>
          {errors.resume && <span className="ja-err">{errors.resume}</span>}
        </div>

        <div className="ja-field ja-captcha-block">
          <label htmlFor="captchaCode">
            Type the characters you see in the picture below. These characters are case
            sensitive. *
          </label>
          <div className="ja-captcha-row">
            <div className="ja-captcha-img-box">
              {captchaLoading ? (
                <span className="ja-captcha-loading">Loading...</span>
              ) : captcha.image ? (
                <img src={captcha.image} alt="Case-sensitive verification code" />
              ) : (
                <span className="ja-captcha-loading">Unavailable</span>
              )}
            </div>
            <input
              id="captchaCode"
              name="captchaCode"
              type="text"
              className="ja-captcha-input"
              placeholder="Enter Code"
              autoComplete="off"
              value={values.captchaCode}
              onChange={handleChange}
              aria-invalid={Boolean(errors.captchaCode)}
              required
            />
            <span className="ja-captcha-refresh">
              can&apos;t read?{" "}
              <button
                type="button"
                className="ja-refresh-btn"
                onClick={() => {
                  setValues((prev) => ({ ...prev, captchaCode: "" }));
                  clearFieldError("captchaCode");
                  loadCaptcha();
                }}
              >
                refresh
              </button>
            </span>
          </div>
          {errors.captchaCode && <span className="ja-err">{errors.captchaCode}</span>}
        </div>

        <div className="ja-actions">
          <button type="submit" className="ja-btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit"}
          </button>
          <button type="reset" className="ja-btn" disabled={submitting}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
