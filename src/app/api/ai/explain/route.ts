import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 }
      )
    }

    const { text, bookTitle, author } = await req.json()
    const cleanText = String(text || "").trim().slice(0, 1500)

    if (!cleanText) {
      return NextResponse.json({ error: "No text provided." }, { status: 400 })
    }

    const isSingleWord = cleanText.split(/\s+/).length <= 3
    const prompt = isSingleWord
      ? `You are a helpful reading assistant inside Anchor Library. The user is reading "${bookTitle || "a book"}"${author ? ` by ${author}` : ""} and selected this word/phrase: "${cleanText}".
Give a short, crystal-clear explanation in this exact format:
1. **Simple English Meaning:** (1-2 easy sentences)
2. **Hindi / Hinglish Meaning:** (clear meaning in Hindi/Hinglish)
3. **Example:** (1 short example sentence)`
      : `You are a helpful reading assistant inside Anchor Library. The user is reading "${bookTitle || "a book"}"${author ? ` by ${author}` : ""} and selected this passage:
"${cleanText}"

Explain it clearly in this exact format:
1. **Easy English Summary:** (2-3 simple sentences)
2. **Hindi / Hinglish Explanation:** (clear, natural explanation in Hindi/Hinglish so any student can understand)`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 400,
          },
        }),
      }
    )

    if (!res.ok) {
      const errText = await res.text()
      console.error("Gemini API error:", res.status, errText)
      let detail = `HTTP ${res.status}`
      try {
        const parsed = JSON.parse(errText)
        detail = parsed?.error?.message || detail
      } catch {}
      return NextResponse.json(
        { error: `AI error: ${detail}` },
        { status: 502 }
      )
    }

    const data = await res.json()
    const explanation =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "Could not generate an explanation."

    return NextResponse.json({ explanation })
  } catch (err: any) {
    console.error("AI explain route error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
