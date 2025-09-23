import 'dotenv/config';
import { Resend } from 'resend';


/**
 * Sends a password recovery email with a secure reset link.
 *
 * @async
 * @function sendRecoveryEmail
 * @param {string} to - The recipient's email address.
 * @param {string} resetLink - The complete reset link with token.
 * @returns {Promise<void>} Resolves when the email has been successfully sent.
 *
 * @throws {Error} Will throw an error if sending the email fails.
 *
 * @example
 * await sendRecoveryEmail("user@example.com", "http://localhost:5173/src/views/reset-password.html?token=abc123");
 */
export async function sendRecoveryEmail(to, resetLink) {
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
        throw new Error('RESEND_API_KEY no está configurado');
    }

    const resend = new Resend(resendApiKey);
    const from = process.env.RESEND_FROM || 'TaskFlow <onboarding@resend.dev>';
    const link = resetLink;

    console.log("Enviando correo (Resend) a:", to);

    const { error } = await resend.emails.send({
        from,
        to,
        subject: 'Recuperación de contraseña',
        html: `
            <h1>Recuperación de contraseña</h1>
            <p>Para restablecer tu contraseña, haz click en este enlace:</p>
            <p><a href="${link}">Haz click en este enlace</a></p>
            <p>Este enlace expirará en 1 hora.</p>
            <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
        `
    });

    if (error) {
        throw new Error(`Error al enviar correo con Resend: ${error.message || String(error)}`);
    }
}