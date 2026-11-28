import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { prompt, size = "1024x1024", quality = "medium" } = await request.json();

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured. Add it to your environment variables." },
        { status: 500 }
      );
    }

    const allowedSizes = ["1024x1024", "1536x1024", "1024x1536"];
    const allowedQuality = ["low", "medium", "high"];

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt: prompt.trim(),
        size: allowedSizes.includes(size) ? size : "1024x1024",
        quality: allowedQuality.includes(quality) ? quality : "medium",
        output_format: "png",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const message = data.error?.message || `OpenAI returned ${response.status}`;
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const base64 = data.data?.[0]?.b64_json;
    if (!base64) {
      return NextResponse.json({ error: "OpenAI did not return an image." }, { status: 502 });
    }

    return NextResponse.json({ imageUrl: `data:image/png;base64,${base64}` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
