import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async ({ to, subject, html }) => {
  if (!to || !subject || !html) {
    throw new Error("Missing required email fields (to, subject, html)");
  }

  return await transporter.sendMail({
    from: `"StoreFleet" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
};

export const sendWelcomeEmail = async (email, name) => {
  const htmlContent = `
    <div>
      <img src="https://files.codingninjas.in/logo1-32230.png" alt="StoreFleet" width="120"/>
      <h2>Welcome, ${name}!</h2>
      <p>Thank you for joining StoreFleet. We're thrilled to have you on board.</p>
    </div>
  `;

  return await sendEmail({
    to: email,
    subject: "Welcome to StoreFleet!",
    html: htmlContent,
  });
};
