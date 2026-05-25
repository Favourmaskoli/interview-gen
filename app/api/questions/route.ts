import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  // 1. Move initialization inside the POST function to catch setup errors safely
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error(
      "❌ BACKEND ERROR: GEMINI_API_KEY is missing from environment variables!",
    );
    return NextResponse.json(
      { error: "Server missing API configuration" },
      { status: 500 },
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const { jobTitle } = await request.json();

    if (!jobTitle) {
      return NextResponse.json(
        { error: "Job title is required" },
        { status: 400 },
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 3 thoughtful interview questions for: "${jobTitle}".`,
      config: {
        systemInstruction:
          "Output exactly 3 interview questions as a raw JSON array of strings.",
        responseMimeType: "application/json",
        responseSchema: {
          type: "ARRAY",
          items: { type: "STRING" },
        },
      },
    });

    const responseText = response.text;
    if (!responseText) throw new Error("Empty response from Gemini");

    return NextResponse.json({ questions: JSON.parse(responseText) });
  } catch (error: any) {
    // 2. This prints out in your terminal window running the server, NOT the browser console
    console.error("❌ ACTUAL SERVER CRASH REASON:", error);

    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
