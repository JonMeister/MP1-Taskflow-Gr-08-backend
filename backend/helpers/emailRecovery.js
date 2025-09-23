import 'dotenv/config';
import nodemailer from 'nodemailer';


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
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false, // STARTTLS
        requireTLS: true,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const link = resetLink;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject: 'Recuperación de contraseña',
        html: `
            <h1>Recuperación de contraseña</h1>
            <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
            <a href="${link}">${link}</a>
            <p>Este enlace expirará en 1 hora.</p>
            <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
        `
    };

    console.log("Enviando correo a:", to);

    await transporter.sendMail(mailOptions);
}