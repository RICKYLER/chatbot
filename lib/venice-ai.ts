/**
 * Venice AI Client Utility
 * 
 * This utility provides a client for interacting with the Venice AI API.
 * Venice AI is a privacy-first AI platform with OpenAI compatibility.
 */

// Base URL for Venice AI API
const VENICE_API_BASE_URL = 'https://api.venice.ai/v1';

// API key from environment variables
const VENICE_API_KEY = process.env.VENICE_API_KEY;

/**
 * Venice AI client for chat completions
 */
export async function getVeniceAIChatCompletion(messages: any[], options: any = {}) {
  try {
    const response = await fetch(`${VENICE_API_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${VENICE_API_KEY}`
      },
      body: JSON.stringify({
        model: options.model || 'mistral-31-24b',
        messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.max_tokens || 1000,
        venice_parameters: {
          enable_web_search: options.enableWebSearch || 'auto',
          enable_web_citations: options.enableWebCitations || true
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Venice AI API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error calling Venice AI:', error);
    throw error;
  }
}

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
                       (lowerPrompt.includes('human') && lowerPrompt.includes('real')) ||
                       (lowerPrompt.includes('human') && lowerPrompt.includes('not anime'))
  
  // If user explicitly wants realistic images
  if (wantsRealism) {
    // Check if already has photorealistic keywords to avoid duplication
    const hasPhotorealisticKeywords = lowerPrompt.includes('photorealistic') || 
                                     lowerPrompt.includes('photo') ||
                                     lowerPrompt.includes('photography')
    
    if (!hasPhotorealisticKeywords) {
      // Enhance the prompt with photorealistic keywords
      return `photorealistic ${prompt}, ultra-detailed, professional photography, sharp focus, high resolution, lifelike, realistic skin texture, natural lighting, DSLR quality, 8k`
    }
  }
  
  return prompt
}

/**
 * Venice AI client for image generation
 * Based on Venice AI API documentation: https://docs.venice.ai/api-reference/endpoint/image/generations
 */
export async function generateVeniceAIImage(prompt: string, options: any = {}) {
  try {
    // Enhance prompt for photorealistic results if needed
    const enhancedPrompt = enhancePromptForRealism(prompt)
    
    // Build request body with all Venice AI parameters
    const requestBody: any = {
      prompt: enhancedPrompt,
      model: options.model || 'hidream',
      n: 1, // Venice only supports 1 image per request
      size: options.size || '1024x1024',
      response_format: options.response_format || 'b64_json',
      quality: options.quality || 'auto',
      style: options.style || 'natural',
      background: options.background || 'auto',
      moderation: options.moderation || 'low',
      output_format: options.output_format || 'png',
    }

    // Add optional parameters
    if (options.output_compression !== undefined) {
      requestBody.output_compression = options.output_compression
    }
    if (options.user) {
      requestBody.user = options.user
    }

    const response = await fetch(`${VENICE_API_BASE_URL}/images/generations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${VENICE_API_KEY}`
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Venice AI API error: ${response.status} - ${error}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error generating image with Venice AI:', error);
    throw error;
  }
}

/**
 * Venice AI upscale and enhance image
 * Based on Venice AI documentation: https://docs.venice.ai/api-reference/endpoint/image/upscale
 */
export async function upscaleVeniceAIImage(
  image: string,
  options: {
    scale?: number
    enhance?: boolean
    enhanceCreativity?: number
    enhancePrompt?: string
    replication?: number
  } = {}
) {
  try {
    const requestBody: any = {
      image: image,
      scale: options.scale || 2,
      enhance: options.enhance || false,
    }

    // Add optional parameters if enhance is true
    if (requestBody.enhance) {
      requestBody.enhanceCreativity = options.enhanceCreativity || 0.5
      requestBody.replication = options.replication || 0.35

      if (options.enhancePrompt) {
        requestBody.enhancePrompt = options.enhancePrompt.slice(0, 1500)
      }
    }

    const response = await fetch(`${VENICE_API_BASE_URL}/image/upscale`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${VENICE_API_KEY}`
      },
      body: JSON.stringify(requestBody)
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Venice AI upscale error: ${response.status} - ${error}`)
    }

    // Response is an image file, convert to base64
    const imageBuffer = await response.arrayBuffer()
    return Buffer.from(imageBuffer).toString('base64')
  } catch (error) {
    console.error('Error upscaling image with Venice AI:', error)
    throw error
  }
}

/**
 * Venice AI enhance image only (scale=1 with enhance=true)
 */
export async function enhanceVeniceAIImage(
  image: string,
  enhancePrompt?: string,
  enhanceCreativity: number = 0.5,
  replication: number = 0.35
) {
  return upscaleVeniceAIImage(image, {
    scale: 1,
    enhance: true,
    enhancePrompt,
    enhanceCreativity,
    replication,
  })
}

/**
 * Check if Venice AI API key is configured
 */
export function isVeniceAIConfigured(): boolean {
  return !!VENICE_API_KEY && VENICE_API_KEY !== 'your_venice_api_key_here'
}