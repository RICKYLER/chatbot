import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const veniceApiKey = process.env.VENICE_API_KEY
    if (!veniceApiKey) {
      return NextResponse.json({ error: "Venice API key not configured" }, { status: 500 })
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 60000) // 60 second timeout

    try {
      const response = await fetch("https://api.venice.ai/api/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${veniceApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          model: "hidream",
          size: "512x512", // Reduced from 1024x1024 for faster generation
          n: 1,
          response_format: "b64_json",
          quality: "auto",
        }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const error = await response.text()
        console.error("[v0] Venice AI image generation error:", error)
        return NextResponse.json({ error: "Failed to generate image" }, { status: response.status })
      }

      const data = await response.json()

      const b64Image = data.data?.[0]?.b64_json
      if (!b64Image) {
        return NextResponse.json({ error: "No image data in response" }, { status: 500 })
      }

      // Convert base64 to data URL for display
      const imageUrl = `data:image/png;base64,${b64Image}`

      return NextResponse.json({
        image_url: imageUrl,
        prompt,
      })
    } catch (error) {
      clearTimeout(timeoutId)
      if (error instanceof Error && error.name === "AbortError") {
        return NextResponse.json({ error: "Image generation timed out" }, { status: 504 })
      }
      throw error
    }
  } catch (error) {
    console.error("[v0] Image generation error:", error)
    return NextResponse.json({ error: "Failed to generate image" }, { status: 500 })
  }
}
