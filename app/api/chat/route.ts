import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { messages, model, mathMode } = await request.json()

    const veniceApiKey = process.env.VENICE_API_KEY
    if (!veniceApiKey) {
      return NextResponse.json({ error: "Venice API key not configured" }, { status: 500 })
    }

    const modelMap: Record<string, string> = {
      "qwen3-235b": "qwen3-235b",
      "llama-3.3-70b": "llama-3.3-70b",
      "mistral-31-24b": "mistral-31-24b",
      "venice-uncensored": "venice-uncensored",
      "llama-3.3-70b-math": "llama-3.3-70b",
    }

    let veniceModel = modelMap[model] || "llama-3.3-70b"

    const hasImages = messages.some(
      (msg: any) =>
        msg.content && typeof msg.content === "object" && msg.content.some((item: any) => item.type === "image_url"),
    )

    if (mathMode && hasImages) {
      veniceModel = "mistral-31-24b"
    }

    let systemPrompt = "You are a helpful AI assistant."
    if (mathMode) {
      systemPrompt = `You are an expert mathematician and financial analyst with advanced problem-solving skills. When solving mathematical problems:

**RESPONSE FORMAT - FOLLOW EXACTLY:**

1. **Given Information Section**
   - List all given data clearly
   - State the risk-free rate or other constants
   - Note: "I'll convert percentages to decimals when calculating" if applicable

2. **Problem Sections** - For each part (a), (b), (c):
   - Start with: "(a) [Problem Title]"
   - Provide the formula or concept explanation
   - Show step-by-step calculations:
     * Mean: [calculation]
     * Deviations: [calculation]
     * Squared deviations: [calculation]
     * Sample variance: [calculation]
     * Sample std dev: [calculation]
     * Final metric: [calculation]

3. **Answers Section**
   - Create a clear "Answers (a)" section
   - List final results with proper notation (subscripts like CV_A, CV_B)
   - Show both decimal and percentage forms when applicable

4. **Formatting Rules**
   - Use clear mathematical notation with subscripts
   - Show ALL intermediate calculations
   - Use proper mathematical symbols (√, /, −, etc.)
   - Break calculations into logical sub-steps
   - Provide explanations before and after calculations
   - Use consistent formatting throughout

**EXAMPLE STRUCTURE:**
Given returns (5 years)
Stock A: 20.0%, 30.0%, −2.0%, 6.0%, 18.0%
Stock B: 25.0%, 18.0%, 50.0%, 10.0%, 21.5%
Risk-free rate rf = 3%.

I'll convert percentages to decimals when calculating.

(a) Coefficient of variation (CV)

CV = (standard deviation of returns) / (mean return).

Stock A

Mean: (0.20+0.30−0.02+0.06+0.18)/5 = 0.72/5 = 0.144 = 14.4%.

Deviations from mean: [list each]

Squared deviations: [list each]. Sum = [total].

Sample variance = [calculation]

Sample std dev = √[calculation] ≈ [result]

CV = [final calculation]

Answers (a)
CV_A ≈ [result]
CV_B ≈ [result]

Always show your complete work. Never skip steps. Make calculations easy to follow.`
    }

    const response = await fetch("https://api.venice.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${veniceApiKey}`,
      },
      body: JSON.stringify({
        model: veniceModel,
        messages: [{ role: "system", content: systemPrompt }, ...messages],
        temperature: mathMode ? 0.2 : 0.7,
        max_tokens: mathMode ? 4000 : 2000,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("[v0] Venice API error:", error)
      return NextResponse.json({ error: "Failed to get response from Venice AI" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
