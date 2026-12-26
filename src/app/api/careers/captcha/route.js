import { NextResponse } from "next/server";
import { createCaptchaToken, generateCaptchaCode, renderCaptchaSvg } from "@/lib/captcha";

export async function GET() {
  const code = generateCaptchaCode(4);
  const token = createCaptchaToken(code);
  const svg = renderCaptchaSvg(code);
  const image = `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;

  return NextResponse.json(
    { token, image },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      },
    }
  );
}
