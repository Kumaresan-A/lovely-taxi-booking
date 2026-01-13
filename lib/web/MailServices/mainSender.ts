/* eslint-disable no-duplicate-imports */
import type { Transporter } from "nodemailer";
import nodemailer from "nodemailer";

import { CustomCLogs } from "@/lib/helpers/logs.helpers";

import {
  clearDevEmails as _clearDevEmails,
  getDevEmails as _getDevEmails,
  createDevTransport,
} from "./devTransport";
import { getEnv, isProduction } from "./env";

// Re-export development utilities
export const getDevEmails = _getDevEmails;
export const clearDevEmails = _clearDevEmails;

interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
}

// Create a transporter based on the environment
const transporter: Transporter = isProduction()
  ? nodemailer.createTransport({
      host: getEnv("EMAIL_SERVER_HOST", "smtp.example.com"),
      port: parseInt(getEnv("EMAIL_SERVER_PORT", "587")),
      secure: getEnv("EMAIL_SERVER_SECURE", "false") === "true",
      auth: {
        user: getEnv("EMAIL_SERVER_USER", ""),
        pass: getEnv("EMAIL_SERVER_PASSWORD", ""),
      },
    })
  : createDevTransport();

export async function sendEmail({
  to,
  subject,
  html,
  text,
  from,
}: EmailOptions) {
  try {
    const fromAddress =
      from || `"Lovely Taxi" <${getEnv("EMAIL_FROM", "noreply@example.com")}>`;

    const info = await transporter.sendMail({
      from: fromAddress,
      to,
      subject,
      text: text || "",
      html,
    });

    // Log email sending
    CustomCLogs(`[Email] Sent to ${to} with subject: ${subject}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    CustomCLogs("Error sending email:", error);
    return { success: false, error };
  }
}

export async function sendBookingConfirmationEmail(
  to: string,
  bookingDetails: {
    bookingId: string;
    pickup: string;
    destination: string;
    date: string;
    time: string;
    vehicleType: string;
    price: number;
  }
) {
  const { bookingId, pickup, destination, date, time, vehicleType, price } =
    bookingDetails;

  const subject = `Booking Confirmation #${bookingId}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h2 style="color: #4a6baf;">Booking Confirmation</h2>
      <p>Thank you for choosing Lovely Taxi! Your booking has been confirmed.</p>

      <div style="background-color: #f5f7ff; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <h3 style="margin-top: 0; color: #4a6baf;">Booking Details</h3>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Pickup:</strong> ${pickup}</p>
        <p><strong>Destination:</strong> ${destination}</p>
        <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Vehicle Type:</strong> ${vehicleType.charAt(0).toUpperCase() + vehicleType.slice(1)}</p>
        <p><strong>Total Amount:</strong> ₹${price.toFixed(2)}</p>
      </div>

      <p>Your driver will contact you shortly before your scheduled pickup time.</p>

      <p>If you have any questions, please don't hesitate to contact our customer support.</p>

      <p>Best regards,<br>The Lovely Taxi Team</p>

      <div style="margin-top: 30px; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 10px;">
        <p>This is an automated message, please do not reply directly to this email.</p>
      </div>
    </div>
  `;

  return sendEmail({ to, subject, html });
}
