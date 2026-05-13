import nodeMailer from "nodemailer";


export const sendEmail = async ({ email, subject, message }) => {
    const transporter = nodeMailer.createTransport({
        // host: process.env.SMTP_HOST,
        service: process.env.SMTP_SERVICE,
        port: process.env.SMPT_PORT,
        secure: true,
        auth: {
            user: process.env.SMTP_MAIL,
            pass: process.env.SMTP_PASSWORD
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    const mailOptions = {
        from: process.env.SMTP_MAIL,
        to: email,
        subject,
        html: message
    };
    // console.log(transporter);
    // console.log("subject is from sendMail", subject);
    // console.log(jhaat);
    // console.log("mailOptions is from sendMail", mailOptions);

    await transporter.sendMail(mailOptions)

};