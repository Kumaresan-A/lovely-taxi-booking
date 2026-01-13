// Add Node.js type reference
/// <reference types="node" />

// Type declarations for Node.js globals
type Process = {
  env: {
    NODE_ENV?: string;
    [key: string]: string | undefined;
  };
  stdout?: {
    write: (str: string) => boolean;
  };
};

declare const process: Process | undefined;

import type { SentMessageInfo, Transporter } from "nodemailer";

/**
 * Email type for development environment
 */
export interface DevEmail {
  from: string;
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
  timestamp: string;
}

// In-memory storage for development emails
const devEmails: DevEmail[] = [];

/**
 * Get all sent emails in development mode
 * @returns Array of sent emails
 */
export const getDevEmails = (): DevEmail[] => [...devEmails];

/**
 * Clear all stored development emails
 */
export const clearDevEmails = (): void => {
  devEmails.length = 0;
};

/**
 * Log email details to console in development
 * @param email - The email to log
 */
const logEmail = (email: DevEmail): void => {
  if (
    typeof process === "undefined" ||
    !process?.stdout ||
    process.env.NODE_ENV === "test"
  ) {
    return;
  }

  const log = (message: string) => {
    process.stdout?.write(message + "\n");
  };

  log("\n--- Email Sent (Development) ---");
  log(`To: ${String(email.to)}`);
  log(`Subject: ${email.subject}`);
  log("Preview: Check the email content in the logs below");
  log("--- Email Content ---");
  log(email.html || email.text || "No content");
  log("---------------------\n");
};

interface MockSentMessageInfo extends Omit<SentMessageInfo, "envelope"> {
  envelope: {
    from: string;
    to: string[];
  };
}

/**
 * Create a development transport for nodemailer
 * @returns A nodemailer transport that stores emails in memory
 */
export const createDevTransport = (): Transporter => {
  return {
    sendMail: async (options: any): Promise<MockSentMessageInfo> => {
      const email: DevEmail = {
        from: options.from || "noreply@example.com",
        to: options.to || "",
        subject: options.subject || "No Subject",
        text: options.text,
        html: options.html,
        timestamp: new Date().toISOString(),
      };

      devEmails.push(email);
      logEmail(email);

      return {
        messageId: `dev-${Date.now()}`,
        envelope: {
          from: String(email.from),
          to: [email.to].flat().filter(Boolean) as string[],
        },
        accepted: [email.to].flat().filter(Boolean) as string[],
        rejected: [],
        pending: [],
        response: "250 Message accepted for delivery",
      };
    },
  } as unknown as Transporter; // Type assertion needed for nodemailer compatibility
};
