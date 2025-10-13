export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">
          Last updated on {new Date().toLocaleDateString("en-IN")}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">1. Introduction</h2>
        <p>
          Lovely Taxi ("Lovely Taxi", "we", "our", "us") is owned and operated
          by Jothiswaran, headquartered at CHINNA SEMUR, 9, School Street, PO
          Periya Semur, Erode, Tamil Nadu 638004, India. Contact: +91 90959 07553
          and lovelytravelserode@gmail.com. This Privacy Policy explains how we
          collect, use, disclose, and safeguard personal data of users within Tamil
          Nadu and surrounding states, in accordance with the Information Technology
          Act 2000, the SPDI Rules 2011, and the Digital Personal Data Protection
          Act 2023.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">2. Information We Collect</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Identity Data:</strong> Name, phone number, email, profile
            photo, government ID (if provided).
          </li>
          <li>
            <strong>Contact &amp; Location Data:</strong> Pickup/drop-off
            addresses, GPS coordinates, emergency contacts.
          </li>
          <li>
            <strong>Payment Data:</strong> Masked card or UPI details, transaction
            identifiers processed via secure payment partners.
          </li>
          <li>
            <strong>Usage Data:</strong> Device information, app interactions, ride
            history, ratings, feedback.
          </li>
          <li>
            <strong>Communications:</strong> Support requests, in-app chat, and call
            recordings (with notice).
          </li>
          <li>
            <strong>Optional Data:</strong> Marketing preferences, referral codes,
            surveys.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. How We Collect Data</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Directly from you when you create an account, book rides, or contact support.</li>
          <li>Automatically through cookies, SDKs, GPS signals, and analytics tools.</li>
          <li>From third parties such as payment processors, mapping providers, or identity verification services.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">4. Purpose and Legal Basis</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Service Delivery:</strong> Facilitating bookings, navigation, communication, and payments.</li>
          <li><strong>Contractual Necessity:</strong> Managing user accounts and providing requested services.</li>
          <li><strong>Consent:</strong> Location access, marketing updates, optional features.</li>
          <li><strong>Compliance:</strong> Responding to legal or regulatory requirements.</li>
          <li><strong>Legitimate Interests:</strong> Fraud prevention, analytics, service improvement.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">5. Use of Personal Data</h2>
        <p>
          We use personal data to enable ride bookings, process payments, issue
          invoices, manage cancellations or refunds, provide customer support,
          personalize experiences, send transactional notifications and promotions,
          enforce our Terms, verify identities, and prevent fraud.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">6. Data Sharing</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Drivers:</strong> Receive necessary contact and trip details to
            complete bookings.
          </li>
          <li>
            <strong>Service Providers:</strong> Secure payment gateways, cloud
            hosting, analytics, and communication partners bound by confidentiality.
          </li>
          <li>
            <strong>Affiliates:</strong> Entities assisting operations under similar safeguards.
          </li>
          <li>
            <strong>Authorities:</strong> Law enforcement or regulators when required by law or for public safety.
          </li>
          <li>
            <strong>Business Transfers:</strong> During mergers or acquisitions with appropriate safeguards.
          </li>
        </ul>
        <p>Lovely Taxi does not sell personal data.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">7. International Transfers</h2>
        <p>
          Data is stored in India. If cross-border transfers become necessary, we
          will implement safeguards mandated by applicable data protection laws.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">8. Data Security</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Encryption for data in transit and at rest.</li>
          <li>Role-based access controls and multi-factor authentication.</li>
          <li>Regular security audits and secure coding practices.</li>
          <li>Incident response procedures with user notification where required.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">9. Data Retention</h2>
        <p>
          We retain data for as long as necessary to provide services, comply with
          legal obligations, resolve disputes, or enforce agreements. Inactive
          accounts may be retained up to statutory periods (e.g., seven years) before
          secure deletion or anonymization.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">10. Your Rights</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Access and obtain a copy of your personal data.</li>
          <li>Request correction, update, or deletion of data.</li>
          <li>Withdraw consent for marketing communications.</li>
          <li>Deactivate your account, subject to legal retention requirements.</li>
          <li>Lodge complaints with the Data Protection Board of India under the DPDP Act.</li>
        </ul>
        <p>
          Submit requests via lovelytravelserode@gmail.com. We may verify identity
          before acting on requests.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">11. Children&apos;s Privacy</h2>
        <p>
          Lovely Taxi is not directed to individuals under 18. If we become aware of
          data collected without parental consent, we will delete it promptly.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">12. Cookies and Analytics</h2>
        <p>
          We use cookies and similar technologies for session management, analytics,
          and personalization. You may adjust device settings to manage cookies, but
          disabling them could affect functionality.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">13. Third-Party Links</h2>
        <p>
          External links (maps, payment gateways) are subject to their own privacy
          policies. Review those policies before providing personal information.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">14. Policy Updates</h2>
        <p>
          We may update this Privacy Policy periodically. Material changes will be
          communicated via email or in-app notifications. Continuing to use the App
          after updates indicates acceptance.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">15. Contact &amp; Grievance Redressal</h2>
        <p>
          Grievance Officer: Jothiswaran<br />
          Address: CHINNA SEMUR, 9, School Street, PO Periya Semur, Erode, Tamil Nadu 638004, India<br />
          Phone: +91 90959 07553<br />
          Email: lovelytravelserode@gmail.com<br />
          Response Time: Within 15 working days of receiving a request.
        </p>
      </section>
    </main>
  );
}
