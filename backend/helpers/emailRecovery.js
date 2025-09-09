import 'dotenv/config';
import nodemailer from 'nodemailer';


/**
 * Sends a password recovery email with a secure reset link.
 *
 * @async
 * @function sendRecoveryEmail
 * @param {string} to - The recipient's email address.
 * @param {string} token - The unique reset token used to build the recovery link.
 * @returns {Promise<void>} Resolves when the email has been successfully sent.
 *
 * @throws {Error} Will throw an error if sending the email fails.
 *
 * @example
 * await sendRecoveryEmail("user@example.com", "secureToken123");
 */
export async function sendRecoveryEmail(to, token) {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER, 
            pass: process.env.EMAIL_PASS  
        }
    });

    const link = `${process.env.FRONTEND_URL}/reset?token=${token}`;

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