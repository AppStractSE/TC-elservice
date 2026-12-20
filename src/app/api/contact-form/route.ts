import { NextRequest, NextResponse } from "next/server";

interface ContactFormData {
  email: string;
  name: string;
  subject: string;
  message: string;
  messageHtml: string;
}

async function sendContactForm(data: ContactFormData) {
  const formData = {
    Name: data.name,
    Email: data.email,
    Subject: data.subject,
    Message: data.message,
    MessageHtml: data.messageHtml.toString(),
  };

  const apiKey = process.env.API_KEY;

  const externalResponse = await fetch(
    "http://sphere.appstract.se:5302/mail/sendcontactform",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Bearer: `${apiKey}`,
      },
      body: JSON.stringify(formData),
    },
  );
  console.log("externalResponseStatus", externalResponse.status);
  if (!externalResponse.status.toString().startsWith("2")) {
    throw new Error(`Failed to send: ${externalResponse.statusText}`);
  }
  return externalResponse.json();
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Reserv för besökare utan JavaScript: vanlig formulär-POST.
 * Samma validering som i formuläret, sedan samma utskick som JSON-vägen.
 */
async function handleFormPost(req: NextRequest) {
  const back = (status: "skickat" | "fel") =>
    NextResponse.redirect(new URL(`/offertforfragan#${status}`, req.url), 303);

  const form = await req.formData();
  const get = (key: string) => String(form.get(key) ?? "").trim();

  const name = get("FullName");
  const email = get("Email");
  const phone = get("PhoneNumber").replace(/[^0-9]/g, "");
  const service = get("Service");
  const message = get("Message");

  const valid =
    name.length >= 2 &&
    name.length <= 50 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    phone.length >= 10 &&
    phone.length <= 15 &&
    message.length >= 10 &&
    message.length <= 500;

  if (!valid) return back("fel");

  const e = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone,
    service: escapeHtml(service),
    message: escapeHtml(message).replace(/\n/g, "<br>"),
  };
  const messageHtml = `<div><p><strong>Namn:</strong></p><p>${e.name}</p><p><strong>Email:</strong></p><p><a href="mailto:${e.email}">${e.email}</a></p><p><strong>Telefon:</strong></p><p><a href="tel:${e.phone}">${e.phone}</a></p><p><strong>Intresserad av tjänst:</strong></p><p>${e.service}</p><p><strong>Meddelande:</strong></p><p>${e.message}</p></div>`;

  try {
    await sendContactForm({
      name,
      email,
      subject: `Kontaktformulär - ${name}`,
      message,
      messageHtml,
    });
    return back("skickat");
  } catch (error) {
    console.error("Error in API route (form):", error);
    return back("fel");
  }
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") ?? "";
  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    return handleFormPost(req);
  }

  try {
    const data: ContactFormData = await req.json();
    const responseData = await sendContactForm(data);
    return NextResponse.json({ success: true, data: responseData });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Error in API route:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
