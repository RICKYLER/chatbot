import { type NextRequest, NextResponse } from "next/server"

/**
 * Enhance image API
 * Based on Venice AI documentation: https://docs.venice.ai/api-reference/endpoint/image/upscale
 * Scale of 1 with enhance=true runs only the enhancer
 */
export async function POST(request: NextRequest) {
  try {
    const {
      imageBase64,
      enhancePrompt = "Enhance the image quality and clarity",
      enhanceCreativity = 0.5,
      replication = 0.35,
    } = await request.json()

    const veniceApiKey = process.env.VENICE_API_KEY
    if (!veniceApiKey) {
      return NextResponse.json({ error: "Venice API key not configured" }, { status: 500 })
    }

    if (!imageBase64) {
      return NextResponse.json({ error: "Image data is required" }, { status: 400 })
    }

    // Strip data URL prefix if present (e.g., "data:image/png;base64,...")
    let cleanImageBase64 = imageBase64
    if (imageBase64.includes(',')) {
      cleanImageBase64 = imageBase64.split(',')[1]
    }

    // Validate enhanceCreativity (0-1)
    if (enhanceCreativity < 0 || enhanceCreativity > 1) {
      return NextResponse.json({ error: "enhanceCreativity must be between 0 and 1" }, { status: 400 })
    }

    // Validate replication (0-1)
    if (replication < 0 || replication > 1) {
      return NextResponse.json({ error: "replication must be between 0 and 1" }, { status: 400 })
    }

    // Build request body for enhancement (scale=1, enhance=true)
    const requestBody: any = {
      image: cleanImageBase64,
      scale: 1, // Scale 1 with enhance enabled = enhancement only
      enhance: true,
      enhanceCreativity,
      replication,
    }

    // Add enhancePrompt if provided
    if (enhancePrompt) {
      requestBody.enhancePrompt = enhancePrompt.slice(0, 1500) // Max 1500 chars
    }

    const response = await fetch("https://api.venice.ai/api/v1/image/upscale", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${veniceApiKey}`,
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] Venice image enhancement error:", errorText)
      
      // Try to parse as JSON for better error messages
      try {
        const errorJson = JSON.parse(errorText)
        return NextResponse.json({ 
          error: errorJson.error || "Failed to enhance image from Venice AI",
          details: errorJson 
        }, { status: response.status })
      } catch {
        return NextResponse.json({ 
          error: errorText || "Failed to enhance image from Venice AI" 
        }, { status: response.status })
      }
    }

    // The response is an image file (image/png), not JSON
    const imageBuffer = await response.arrayBuffer()
    const base64Image = Buffer.from(imageBuffer).toString('base64')
    const imageUrl = `data:image/png;base64,${base64Image}`

    return NextResponse.json({
      image_url: imageUrl,
      enhanced: true,
      enhancePrompt,
    })
  } catch (error) {
    console.error("[v0] Image enhancement error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
