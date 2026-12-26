import crypto from "crypto";

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const CAPTCHA_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Use configured secret in production; ephemeral CSPRNG fallback for local dev
const SECRET = process.env.CAPTCHA_SECRET || crypto.randomBytes(32).toString("hex");

function signPayload(payloadB64) {
  return crypto.createHmac("sha256", SECRET).update(payloadB64).digest("base64url");
}

export function generateCaptchaCode(length = 4) {
  let code = "";
  const bytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i += 1) {
    code += CAPTCHA_CHARS[bytes[i] % CAPTCHA_CHARS.length];
  }
  return code;
}

export function createCaptchaToken(code) {
  const payload = {
    codeHash: crypto.createHmac("sha256", SECRET).update(code).digest("hex"),
    exp: Date.now() + CAPTCHA_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifyCaptchaToken(inputCode, token) {
  if (!inputCode || !token || typeof inputCode !== "string" || typeof token !== "string") {
    return { valid: false, reason: "missing" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "invalid" };
  }

  const [payloadB64, providedSig] = parts;
  const expectedSig = signPayload(payloadB64);

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    return { valid: false, reason: "invalid" };
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return { valid: false, reason: "invalid" };
  }

  if (!payload || typeof payload.exp !== "number" || Date.now() > payload.exp) {
    return { valid: false, reason: "expired" };
  }

  // Case-sensitive comparison via HMAC digest
  const inputHash = crypto.createHmac("sha256", SECRET).update(inputCode.trim()).digest("hex");
  const inputBuf = Buffer.from(inputHash, "utf8");
  const storedBuf = Buffer.from(String(payload.codeHash || ""), "utf8");

  if (inputBuf.length !== storedBuf.length || !crypto.timingSafeEqual(inputBuf, storedBuf)) {
    return { valid: false, reason: "mismatch" };
  }

  return { valid: true };
}

export function renderCaptchaSvg(code) {
  const width = 160;
  const height = 46;
  const chars = code.split("");
  const startX = 24;
  const spacing = 32;

  const letterElements = chars
    .map((ch, idx) => {
      const rand = crypto.randomBytes(3);
      const x = startX + idx * spacing + ((rand[0] % 7) - 3);
      const y = 30 + ((rand[1] % 9) - 4);
      const rotate = (rand[2] % 25) - 12;
      return `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="26" font-weight="700" fill="#1b1b1b" transform="rotate(${rotate} ${x} ${y})">${ch}</text>`;
    })
    .join("");

  const noiseLines = Array.from({ length: 3 })
    .map(() => {
      const b = crypto.randomBytes(6);
      const x1 = b[0] % 30;
      const y1 = 8 + (b[1] % 32);
      const cx = 50 + (b[2] % 60);
      const cy = 6 + (b[3] % 36);
      const x2 = 125 + (b[4] % 35);
      const y2 = 8 + (b[5] % 32);
      return `<path d="M${x1} ${y1} Q ${cx} ${cy}, ${x2} ${y2}" stroke="#444" stroke-width="1.3" fill="none" opacity="0.7" />`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Verification code">
    <rect width="100%" height="100%" fill="#ffffff" />
    ${letterElements}
    ${noiseLines}
  </svg>`;
}
