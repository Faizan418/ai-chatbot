import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;


    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    console.log("GOOGLE RESPONSE:", data); // 👈 HERE IMPORTANT LOG

    return NextResponse.json({
      answer: data?.candidates?.[0]?.content?.parts?.[0]?.text
               || "No response from Gemini",
    });
  } catch (error) {
    console.log("GEMINI ERROR:", error);  // 👈 HERE ERROR SHOWS
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
