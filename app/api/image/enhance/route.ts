import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, prompt } = await request.json()

    const veniceApiKey = process.env.VENICE_API_KEY
    if (!veniceApiKey) {
      return NextResponse.json({ error: "Venice API key not configured" }, { status: 500 })
    }

    if (!imageBase64) {
      return NextResponse.json({ error: "Image data is required" }, { status: 400 })
    }

    const response = await fetch("https://api.venice.ai/api/v1/image/upscale", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${veniceApiKey}`,
      },
      body: JSON.stringify({
        image_data: imageBase64,
        scale: 1, // Scale 1 with enhance enabled = enhancement only
        enhance: true,
        prompt: prompt || "Enhance the image quality and clarity",
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("[v0] Venice image enhancement error:", error)
      return NextResponse.json({ error: "Failed to enhance image from Venice AI" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Image enhancement error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
