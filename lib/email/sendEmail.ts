import { render } from '@react-email/render';
import nodemailer from 'nodemailer';
import * as React from 'react';

import { PasswordResetEmail } from '@/src/emails/templates/PasswordResetEmail';

interface SendPasswordResetEmailParams {
  to: string;
  name: string;
  resetUrl: string;
}

export async function sendPasswordResetEmail({
  to,
  name,
  resetUrl,
}: SendPasswordResetEmailParams) {
  // Only proceed if we have the required email configuration
  if (!process.env.EMAIL_SERVER_HOST || !process.env.EMAIL_SERVER_PORT ||
      !process.env.EMAIL_SERVER_USER || !process.env.EMAIL_SERVER_PASSWORD ||
      !process.env.EMAIL_FROM) {
    console.warn('Email configuration is incomplete. Skipping email sending.');
    return;
  }

  // Create a test account for development
  const testAccount = await nodemailer.createTestAccount();

  // Create a transporter object using the default SMTP transport
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_SERVER_USER || testAccount.user, // generated ethereal user
      pass: process.env.EMAIL_SERVER_PASSWORD || testAccount.pass, // generated ethereal password
    },
  });

  // Render the email component to HTML
  const emailComponent = React.createElement(PasswordResetEmail, {
    name,
    resetUrl
  });
  const emailHtml = await render(emailComponent, { pretty: true });

  // Send the email
  const info = await transporter.sendMail({
    from: `"Taxi Booking" <${process.env.EMAIL_FROM || testAccount.user}>`,
    to,
    subject: 'Reset Your Password',
    html: emailHtml,
  });

  // Log the preview URL in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  }

  return info;
}
