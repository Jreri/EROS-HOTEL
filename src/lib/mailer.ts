import nodemailer from "nodemailer";

const EMAIL = process.env.SMTP_EMAIL || "yourgmail@gmail.com";
const PASSWORD = process.env.SMTP_PASSWORD || "your-app-password";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL,
    pass: PASSWORD,
  },
});

export const sendMail = async (to: string, subject: string, html: string) => {
  try {
    await transporter.sendMail({
      from: `"Eros Hotel" <${EMAIL}>`,
      to,
      subject,
      html,
    });
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Error sending email:", error);
  }
};
