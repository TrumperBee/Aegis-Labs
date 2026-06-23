export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, organization, message } = body

    if (!name || !email || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    console.log("--- Contact form submission ---")
    console.log("Name:", name)
    console.log("Email:", email)
    console.log("Organization:", organization || "(none)")
    console.log("Message:", message)
    console.log("-------------------------------")

    return Response.json({ success: true })
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 })
  }
}
