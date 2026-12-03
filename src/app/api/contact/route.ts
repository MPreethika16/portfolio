import { NextResponse } from "next/server";
import { z } from "zod";
import { DATA } from "@/data/resume";

const contactSchema = z.object({
  who: z.string().trim().min(1, "Name is required").max(150),
  email: z.string().trim().email("Valid email is required").max(200),
  msg: z.string().trim().min(2, "Message is required").max(4000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid form input",
        },
        { status: 400 }
      );
    }

    const { who, email, msg } = parsed.data;
    const toEmail = process.env.CONTACT_EMAIL || DATA.contact.email;
    const deliveredChannels: string[] = [];
    const errors: string[] = [];

    // 1. Resend (direct email delivery)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
            to: [toEmail],
            reply_to: email,
            subject: `Portfolio inquiry from ${who}`,
            text: `Name / Company: ${who}\nEmail: ${email}\n\nMessage:\n${msg}`,
          }),
        });
        if (res.ok) {
          deliveredChannels.push("email");
        } else {
          errors.push(`Resend HTTP ${res.status}`);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : "Resend failed");
      }
    }

    // 2. Web3Forms (zero-domain direct email delivery)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3Key && !deliveredChannels.includes("email")) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Portfolio inquiry from ${who}`,
            from_name: who,
            name: who,
            replyto: email,
            email,
            message: msg,
          }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.success) {
          deliveredChannels.push("email");
        } else {
          errors.push(`Web3Forms HTTP ${res.status}`);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : "Web3Forms failed");
      }
    }

    // 3. CallMeBot (silent WhatsApp delivery to your phone)
    const callMeBotKey = process.env.CALLMEBOT_API_KEY;
    const whatsappPhone = (process.env.WHATSAPP_NUMBER || DATA.contact.tel).replace(
      /[^\d]/g,
      ""
    );
    if (callMeBotKey && whatsappPhone) {
      try {
        const text = `New Portfolio Message\nFrom: ${who}\nEmail: ${email}\n\n${msg}`;
        const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
          whatsappPhone
        )}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(callMeBotKey)}`;
        const res = await fetch(url);
        if (res.ok) {
          deliveredChannels.push("whatsapp");
        } else {
          errors.push(`CallMeBot HTTP ${res.status}`);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : "CallMeBot failed");
      }
    }

    if (deliveredChannels.length > 0) {
      return NextResponse.json({
        ok: true,
        delivered: true,
        channels: deliveredChannels,
      });
    }

    // No server provider configured yet or provider returned error -> let client use direct fallback
    return NextResponse.json({
      ok: true,
      delivered: false,
      channels: [],
      ...(errors.length > 0 ? { note: errors.join("; ") } : {}),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process message" },
      { status: 500 }
    );
  }
}
