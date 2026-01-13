import * as React from "react";

interface PasswordResetEmailProps {
  name: string;
  resetUrl: string;
}

export const PasswordResetEmail: React.FC<PasswordResetEmailProps> = ({
  name,
  resetUrl,
}) => (
  <div style={containerStyle}>
    <div style={contentStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Reset Your Password</h1>
      </div>

      <div style={bodyStyle}>
        <p>Hello {name},</p>
        <p>
          We received a request to reset your password. Click the button below
          to set a new password:
        </p>

        <a href={resetUrl} style={buttonStyle}>
          Reset Password
        </a>

        <p>Or copy and paste this link into your browser:</p>
        <p style={urlStyle}>{resetUrl}</p>

        <p>This link will expire in 1 hour for security reasons.</p>
        <p>
          If you didn&apos;t request a password reset, you can safely ignore
          this email.
        </p>
      </div>

      <div style={footerStyle}>
        <p>
          Best regards,
          <br />
          The Taxi Booking Team
        </p>
        <p style={smallText}>
          If you&apos;re having trouble with the button above, copy and paste
          the URL below into your web browser.
        </p>
      </div>
    </div>
  </div>
);

// Styling
const containerStyle = {
  backgroundColor: "#f7fafc",
  fontFamily: "Arial, sans-serif",
  lineHeight: "1.6",
  color: "#2d3748",
  padding: "20px",
};

const contentStyle = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  overflow: "hidden",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
};

const headerStyle = {
  backgroundColor: "#2563eb",
  padding: "20px",
  textAlign: "center" as const,
};

const titleStyle = {
  margin: 0,
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "bold",
};

const bodyStyle = {
  padding: "30px",
};

const buttonStyle = {
  display: "inline-block",
  backgroundColor: "#2563eb",
  color: "#ffffff",
  padding: "12px 24px",
  borderRadius: "4px",
  textDecoration: "none",
  fontWeight: "bold",
  margin: "20px 0",
};

const urlStyle = {
  backgroundColor: "#f0f4f8",
  padding: "10px",
  borderRadius: "4px",
  wordBreak: "break-all" as const,
  fontSize: "14px",
  margin: "10px 0",
};

const footerStyle = {
  padding: "20px",
  backgroundColor: "#f7fafc",
  borderTop: "1px solid #e2e8f0",
  fontSize: "14px",
  color: "#718096",
};

const smallText = {
  fontSize: "12px",
  color: "#a0aec0",
  marginTop: "20px",
  borderTop: "1px solid #e2e8f0",
  paddingTop: "20px",
};
