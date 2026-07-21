import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, message, website } = body as Record<string, string>;
    if (website) return NextResponse.json({ ok: true });
    if (!name?.trim() || !email?.match(/^\S+@\S+\.\S+$/) || !message?.trim() || message.length > 3000) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
      return NextResponse.json({ ok: false, fallback: true, email: process.env.CONTACT_TO_EMAIL || "soumyasindhu47@gmail.com", error: "Email delivery is not configured. Opening your email app instead." });
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({ from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>", to: process.env.CONTACT_TO_EMAIL, replyTo: email, subject: `Portfolio enquiry from ${name}`, text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\n\n${message}` });
    if (error) {
      console.error("Resend delivery failed:", error.message);
      return NextResponse.json({ error: "Email delivery failed. Please try again or email directly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact endpoint failed:", error);
    return NextResponse.json({ error: "Unable to send your message." }, { status: 500 });
  }
}
