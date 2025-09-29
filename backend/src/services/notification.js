// backend/src/services/notifications.js
import twilio from "twilio";
import nodemailer from "nodemailer";
import webpush from "web-push";

// SMS (Twilio)
const smsClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

// Email (SMTP)
const mailer = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

// Push Notifications (Web Push)
webpush.setVapidDetails(
  "mailto:alerts@oceanhazard.com",
  process.env.VAPID_PUBLIC,
  process.env.VAPID_PRIVATE
);

export async function sendSMS(to, message) {
  return smsClient.messages.create({ body: message, from: process.env.TWILIO_FROM, to });
}

export async function sendEmail(to, subject, text) {
  return mailer.sendMail({ from: process.env.SMTP_USER, to, subject, text });
}

export async function sendPush(subscription, payload) {
  return webpush.sendNotification(subscription, JSON.stringify(payload));
}
