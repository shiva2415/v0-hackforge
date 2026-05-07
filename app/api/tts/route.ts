import { NextRequest, NextResponse } from "next/server"

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY
// Rachel voice — clear, professional female voice
const VOICE_ID = "21m00Tcm4TlvDq8ikWAM"

export async function POST(req: NextRequest) {
  console.log("[v0] TTS API route called")
  
  if (!ELEVENLABS_API_KEY) {
    console.error("[v0] ElevenLabs API key not configured")
    return NextResponse.json(
      { error: "ElevenLabs API key not configured" },
      { status: 500 }
    )
  }
  
  console.log("[v0] API key present, length:", ELEVENLABS_API_KEY.length)

  try {
    const body = await req.json()
    const { text, voiceId } = body
    console.log("[v0] TTS request text length:", text?.length, "voiceId:", voiceId || VOICE_ID)

    if (!text || typeof text !== "string") {
      console.error("[v0] Invalid text provided")
      return NextResponse.json(
        { error: "Text is required" },
        { status: 400 }
      )
    }

    const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId || VOICE_ID}?output_format=mp3_44100_128`
    console.log("[v0] Calling ElevenLabs API:", url)
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "xi-api-key": ELEVENLABS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.6,
          similarity_boost: 0.75,
          style: 0.15,
          speed: 1.05,
        },
      }),
    })

    console.log("[v0] ElevenLabs response status:", response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] ElevenLabs API error:", errorText)
      return NextResponse.json(
        { error: "Failed to generate speech", details: errorText },
        { status: response.status }
      )
    }

    const audioBuffer = await response.arrayBuffer()
    console.log("[v0] Audio buffer size:", audioBuffer.byteLength, "bytes")

    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=3600",
      },
    })
  } catch (error) {
    console.error("[v0] TTS error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
