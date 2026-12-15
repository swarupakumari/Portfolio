import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Delivery channels are optional. Configure either (or both) in .env.local:
//   Email:    EMAIL_ADDRESS + GMAIL_PASSKEY (a Gmail app password)
//   Telegram: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
// If neither is configured the API answers 503 / NOT_CONFIGURED and the
// form falls back to opening the visitor's email app.

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

async function sendTelegramMessage(token, chatId, text) {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    const data = await res.json().catch(() => ({}));
    return Boolean(data?.ok);
  } catch (error) {
    console.error("Telegram send failed:", error.message);
    return false;
  }
}

async function sendEmail({ name, email, message }) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_ADDRESS,
      pass: process.env.GMAIL_PASSKEY,
    },
  });

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1f2937; padding: 20px;">
      <h2 style="margin: 0 0 16px;">New portfolio message</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="border-left: 3px solid #e3ad6a; margin: 0; padding-left: 12px; white-space: pre-wrap;">${escapeHtml(message)}</blockquote>
    </div>`;

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.EMAIL_ADDRESS}>`,
      to: process.env.EMAIL_ADDRESS,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html,
    });
    return true;
  } catch (error) {
    console.error("Email send failed:", error.message);
    return false;
  }
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const name = String(payload?.name ?? "").trim().slice(0, 100);
  const email = String(payload?.email ?? "").trim().slice(0, 100);
  const message = String(payload?.message ?? "").trim().slice(0, 2000);

  if (!name || !message || !isValidEmail(email)) {
    return NextResponse.json(
      { success: false, message: "Please provide your name, a valid email and a message." },
      { status: 400 }
    );
  }

  const emailReady = Boolean(process.env.EMAIL_ADDRESS && process.env.GMAIL_PASSKEY);
  const telegramReady = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

  if (!emailReady && !telegramReady) {
    return NextResponse.json(
      { success: false, code: "NOT_CONFIGURED", message: "Contact form delivery is not configured." },
      { status: 503 }
    );
  }

  const results = await Promise.all([
    emailReady ? sendEmail({ name, email, message }) : false,
    telegramReady
      ? sendTelegramMessage(
          process.env.TELEGRAM_BOT_TOKEN,
          process.env.TELEGRAM_CHAT_ID,
          `New message from ${name}\nEmail: ${email}\n\n${message}`
        )
      : false,
  ]);

  if (results.some(Boolean)) {
    return NextResponse.json({ success: true, message: "Message sent." }, { status: 200 });
  }

  return NextResponse.json(
    { success: false, message: "Your message couldn't be delivered. Please email me directly." },
    { status: 502 }
  );
}
