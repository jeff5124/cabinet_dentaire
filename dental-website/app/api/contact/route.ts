import { NextResponse } from "next/server"
import { Resend } from "resend"
import { ContactEmailTemplate } from "@/components/email-template"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "Cabinet Dentaire <onboarding@resend.dev>",
      to: ["contact@cabinet-dentaire.fr"], // Replace with your actual email
      replyTo: email,
      subject: `Nouveau message: ${subject}`,
      react: ContactEmailTemplate({ name, email, phone, subject, message }),
    })

    if (error) {
      console.error("Resend error:", error)
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
    }

    return NextResponse.json({ success: true, data }, { status: 200 })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
