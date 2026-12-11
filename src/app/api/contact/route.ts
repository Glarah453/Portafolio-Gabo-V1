

import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";

import { db } from "../../../db";
import { contactMessages } from "../../../db/schema";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Nombre demasiado corto").max(100),
  email: z.string().trim().email("Correo inválido").max(254),
  subject: z.string().trim().min(3, "Asunto demasiado corto").max(150),
  message: z.string().trim().min(10, "Mensaje demasiado corto").max(5000),
  website: z.string().max(0).optional(),
});

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Revisa los campos del formulario.",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = result.data;

    // Honeypot: ignorar envíos automatizados.
    if (website) {
      return NextResponse.json({ success: true });
    }

    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName =
      process.env.BREVO_SENDER_NAME || "Portfolio Contact";
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    if (!apiKey || !senderEmail || !receiverEmail) {
      console.error("Faltan variables de entorno de Brevo.");
      return NextResponse.json(
        { success: false, message: "Error de configuración del servidor." },
        { status: 500 }
      );
    }

    // Guardar primero el mensaje en Neon.
    const [savedMessage] = await db
      .insert(contactMessages)
      .values({
        name,
        email,
        subject,
        message,
        emailStatus: "pending",
      })
      .returning({ id: contactMessages.id });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    try {
      const brevoResponse = await fetch(
        "https://api.brevo.com/v3/smtp/email",
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": apiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            sender: {
              name: senderName,
              email: senderEmail,
            },
            to: [{ email: receiverEmail }],
            replyTo: {
              email,
              name,
            },
            subject: `Portfolio: ${subject}`,
            htmlContent: `
              <div style="font-family: Arial, sans-serif; color: #222;">
                <h2>Nueva consulta desde tu portafolio</h2>
                <p><strong>Nombre:</strong> ${safeName}</p>
                <p><strong>Correo:</strong> ${safeEmail}</p>
                <p><strong>Asunto:</strong> ${safeSubject}</p>
                <hr />
                <p><strong>Mensaje:</strong></p>
                <p>${safeMessage}</p>
                <hr />
                <small>ID del mensaje: ${savedMessage.id}</small>
              </div>
            `,
            textContent: [
              `Nombre: ${name}`,
              `Correo: ${email}`,
              `Asunto: ${subject}`,
              "",
              message,
              "",
              `ID: ${savedMessage.id}`,
            ].join("\n"),
          }),
        }
      );

      if (!brevoResponse.ok) {
        const errorDetails = await brevoResponse.text();
        throw new Error(`Brevo ${brevoResponse.status}: ${errorDetails}`);
      }

      // Marcar el correo como enviado.
      await db
        .update(contactMessages)
        .set({
          emailStatus: "sent",
          emailSentAt: new Date(),
        })
        .where(eq(contactMessages.id, savedMessage.id));

      return NextResponse.json({
        success: true,
        message: "Mensaje enviado correctamente.",
      });
    } catch (emailError) {
      console.error("Error enviando correo con Brevo:", emailError);

      // El mensaje permanece guardado aunque falle el correo.
      await db
        .update(contactMessages)
        .set({ emailStatus: "failed" })
        .where(eq(contactMessages.id, savedMessage.id));

      return NextResponse.json({
        success: true,
        message: "Mensaje recibido correctamente.",
        emailSent: false,
      });
    }
  } catch (error) {
    console.error("Error en API de contacto:", error);

    return NextResponse.json(
      {
        success: false,
        message: "No se pudo procesar el mensaje. Inténtalo nuevamente.",
      },
      { status: 500 }
    );
  }
}
