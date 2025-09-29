// src/services/notificationService.js
import nodemailer from "nodemailer";
import twilio from "twilio";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

const twilioClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

export const sendNotification = async (alert) => {
  const message = `[ALERT - ${alert.severity}] ${alert.type}`;

  // Email
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.ALERT_EMAILS, // comma-separated list
    subject: "Ocean Hazard Alert",
    text: message,
  });

  // SMS
  await twilioClient.messages.create({
    from: process.env.TWILIO_NUMBER,
    to: process.env.ALERT_PHONE,
    body: message,
  });

  console.log("Alert dispatched:", message);
};
