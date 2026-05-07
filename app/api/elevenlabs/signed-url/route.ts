import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const agentId = req.nextUrl.searchParams.get("agent_id")

  if (!agentId) {
    return NextResponse.json({ error: "agent_id is required" }, { status: 400 })
  }

  const apiKey = process.env.ELEVENLABS_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "ElevenLabs API key not configured" },
      { status: 500 }
    )
  }

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${agentId}`,
      {
        headers: { "xi-api-key": apiKey },
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error("ElevenLabs signed URL error:", errorText)
      return NextResponse.json(
        { error: "Failed to get signed URL" },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Signed URL error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
