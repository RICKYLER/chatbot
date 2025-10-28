import { type NextRequest, NextResponse } from "next/server"

/**
 * Upscale and Enhance image API
 * Based on Venice AI documentation: https://docs.venice.ai/api-reference/endpoint/image/upscale
 */
export async function POST(request: NextRequest) {
  try {
    const {
      imageBase64,
      scale = 2,
      enhance = false,
      enhanceCreativity = 0.5,
      enhancePrompt,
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

    // Validate scale (1-4)
    if (scale < 1 || scale > 4) {
      return NextResponse.json({ error: "Scale must be between 1 and 4" }, { status: 400 })
    }

    // Validate enhanceCreativity (0-1)
    if (enhanceCreativity < 0 || enhanceCreativity > 1) {
      return NextResponse.json({ error: "enhanceCreativity must be between 0 and 1" }, { status: 400 })
    }

    // Validate replication (0-1)
    if (replication < 0 || replication > 1) {
      return NextResponse.json({ error: "replication must be between 0 and 1" }, { status: 400 })
    }

    // Scale of 1 requires enhance to be true
    if (scale === 1 && !enhance) {
      return NextResponse.json({ error: "Scale of 1 requires enhance to be true" }, { status: 400 })
    }

    // Scale > 1 requires enhance to be false if not explicitly set
    const shouldEnhance = scale === 1 ? true : enhance

    // Build request body according to Venice AI API
    const requestBody: any = {
      image: cleanImageBase64,
      scale,
      enhance: shouldEnhance,
    }

    // Add optional parameters
    if (shouldEnhance) {
      requestBody.enhanceCreativity = enhanceCreativity
      requestBody.replication = replication
      
      if (enhancePrompt) {
        requestBody.enhancePrompt = enhancePrompt.slice(0, 1500) // Max 1500 chars
      }
    }

    console.log("[v0] Venice upscale request:", {
      scale,
      enhance: shouldEnhance,
      imageLength: imageBase64.length,
      enhanceCreativity: shouldEnhance ? enhanceCreativity : undefined,
      replication: shouldEnhance ? replication : undefined,
    })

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
      console.error("[v0] Venice image upscale error:", errorText)
      
      // Try to parse as JSON for better error messages
      try {
        const errorJson = JSON.parse(errorText)
        return NextResponse.json({ 
          error: errorJson.error || "Failed to upscale image from Venice AI",
          details: errorJson 
        }, { status: response.status })
      } catch {
        return NextResponse.json({ 
          error: errorText || "Failed to upscale image from Venice AI" 
        }, { status: response.status })
      }
    }

    // The response is an image file (image/png), not JSON
    const imageBuffer = await response.arrayBuffer()
    const base64Image = Buffer.from(imageBuffer).toString('base64')
    const imageUrl = `data:image/png;base64,${base64Image}`

    return NextResponse.json({
      image_url: imageUrl,
      scale,
      enhanced: shouldEnhance,
    })
  } catch (error) {
    console.error("[v0] Image upscale error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
