import { type NextRequest, NextResponse } from "next/server"

/**
 * Enhances prompts to ensure photorealistic results when user requests real humans
 */
function enhancePromptForRealism(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase()
  
  // Check if user wants photorealistic (explicitly says "real human", "not anime", etc.)
  const wantsRealism = lowerPrompt.includes('real human') || 
                       lowerPrompt.includes('real person') ||
                       lowerPrompt.includes('not anime') ||
                       lowerPrompt.includes('not the anime') ||
                       lowerPrompt.includes('not cartoon') ||
                       lowerPrompt.includes('photorealistic') ||
                       lowerPrompt.includes('naked') ||
                       lowerPrompt.includes('nude') ||
                       lowerPrompt.includes('body') ||
                       lowerPrompt.includes('anatomy') ||
                       lowerPrompt.includes('human body') ||
                       (lowerPrompt.includes('human') && lowerPrompt.includes('real')) ||
                       (lowerPrompt.includes('human') && lowerPrompt.includes('not anime'))
  
  // If user explicitly wants realistic images
  if (wantsRealism) {
    // Check if already has photorealistic keywords to avoid duplication
    const hasPhotorealisticKeywords = lowerPrompt.includes('photorealistic') || 
                                     lowerPrompt.includes('photo') ||
                                     lowerPrompt.includes('photography')
    
    // Check if this is about human anatomy/body
    const isAnatomyRequest = lowerPrompt.includes('human') || 
                            lowerPrompt.includes('body') ||
                            lowerPrompt.includes('person') ||
                            lowerPrompt.includes('naked') ||
                            lowerPrompt.includes('nude') ||
                            lowerPrompt.includes('anatomy')
    
    if (!hasPhotorealisticKeywords) {
      // Enhance the prompt with photorealistic keywords
      let enhanced = `photorealistic ${prompt}, ultra-detailed, professional photography, sharp focus, high resolution, lifelike, realistic skin texture, natural lighting, DSLR quality, 8k`
      
      // Add anatomical accuracy keywords for human body requests
      if (isAnatomyRequest) {
        enhanced += `, anatomically correct, natural proportions, realistic skin details, accurate body proportions, photorealistic human anatomy`
      }
      
      return enhanced
    }
  }
  
  return prompt
}

export async function POST(request: NextRequest) {
  try {
    const {
      prompt,
      model = "hidream",
      size = "1024x1024",
      background = "auto",
      moderation = "low",
      output_compression = 100,
      output_format = "png",
      quality = "auto",
      style = "natural",
      user,
    } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    // Validate prompt length (1-1500 characters as per Venice AI docs)
    if (prompt.length < 1 || prompt.length > 1500) {
      return NextResponse.json(
        { error: "Prompt must be between 1 and 1500 characters" },
        { status: 400 }
      )
    }

    // Enhanced prompt for photorealistic images
    const enhancedPrompt = enhancePromptForRealism(prompt)

    const veniceApiKey = process.env.VENICE_API_KEY
    if (!veniceApiKey) {
      return NextResponse.json({ error: "Venice API key not configured" }, { status: 500 })
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 60000) // 60 second timeout

    try {
      // Build the request body with all Venice AI parameters
      const requestBody: any = {
        prompt: enhancedPrompt,
        model,
        size,
        n: 1, // Venice only supports 1 image per request
        response_format: "b64_json",
        quality,
        style,
        background,
        moderation,
        output_format,
      }

      // Add optional parameters only if provided
      if (output_compression !== undefined) {
        requestBody.output_compression = output_compression
      }
      if (user) {
        requestBody.user = user
      }

      console.log("[v0] Venice image generation:", {
        moderation,
        model,
        size,
        promptLength: enhancedPrompt.length,
        isAnatomyRequest: prompt.toLowerCase().includes('human') || prompt.toLowerCase().includes('body') || prompt.toLowerCase().includes('naked') || prompt.toLowerCase().includes('nude')
      })

      const response = await fetch("https://api.venice.ai/api/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${veniceApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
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

      // Convert base64 to data URL for display based on output format
      const mimeType = output_format === "jpeg" ? "image/jpeg" : output_format === "webp" ? "image/webp" : "image/png"
      const imageUrl = `data:${mimeType};base64,${b64Image}`

      return NextResponse.json({
        created: data.created,
        image_url: imageUrl,
        prompt,
        size: data.data?.[0]?.size,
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
