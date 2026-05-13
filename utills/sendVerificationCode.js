import { generateVerificationOtpEmailTemplate } from "./emailTemplates.js";
import { sendEmail } from "./sendEmail.js";

export async function sendVerificationCode(verificationCode, email, res) {

    try {
        const message = generateVerificationOtpEmailTemplate(verificationCode);


        sendEmail({
            email,
            subject: "verification Code",
            message,
        });

        res.status(200).json({
            success: true,
            message: `Verification Code sent successfully.`,
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Verification code failed to send.`,

        })

    }

}