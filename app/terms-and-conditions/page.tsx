export default function TermsAndConditionsPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">Terms and Conditions</h1>
        <p className="text-sm text-muted-foreground">
          Last updated on {new Date().toLocaleDateString("en-IN")}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">1. Introduction</h2>
        <p>
          Lovely Taxi ("Lovely Taxi", "we", "our", "us") is owned and operated
          by Jothiswaran, located at CHINNA SEMUR, 9, School Street, PO Periya
          Semur, Erode, Tamil Nadu 638004, India. Contact details: +91 90959 07553
          and lovelytravelserode@gmail.com. Lovely Taxi is a technology platform
          that connects passengers ("Riders") with independent transportation
          providers ("Drivers"). By accessing or using the Lovely Taxi mobile
          application, website, or related services (collectively, the "App"), you
          agree to these Terms and Conditions ("Terms").
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          2. Eligibility, Registration, and Accounts
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Eligibility:</strong> You must be at least 18 years old and
            legally competent under Indian law.
          </li>
          <li>
            <strong>Account Creation:</strong> You must provide accurate details,
            including your name, mobile number, and payment information, and keep
            them updated.
          </li>
          <li>
            <strong>Account Security:</strong> You are responsible for maintaining
            the confidentiality of your login credentials and for all activities
            that occur under your account. Notify us promptly of any unauthorized
            access at lovelytravelserode@gmail.com.
          </li>
          <li>
            <strong>Account Suspension/Termination:</strong> We may suspend or
            terminate accounts for policy breaches, fraud prevention, legal
            compliance, or inactivity. You may request deactivation through the App
            or by contacting support.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. Scope of Services</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Lovely Taxi facilitates ride bookings, in-app communication, and fare
            payments between Riders and Drivers.
          </li>
          <li>
            Lovely Taxi does not own vehicles, employ Drivers, or provide
            transportation services. Drivers operate as independent contractors who
            are responsible for their own legal compliance, vehicle maintenance, and
            insurance.
          </li>
          <li>
            We do not guarantee the availability of Drivers, ride timing, vehicle
            type, or pricing.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">4. Booking, Pricing, and Payments</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Fare Composition:</strong> Fares reflect distance, time, tolls,
            applicable taxes, convenience fees, and dynamic surge multipliers during
            high demand.
          </li>
          <li>
            <strong>Payment Methods:</strong> Cash (when enabled), UPI, cards, and
            other digital wallets processed via authorized payment partners.
          </li>
          <li>
            <strong>Receipts:</strong> Digital invoices are issued upon ride
            completion.
          </li>
          <li>
            <strong>Cancellation &amp; No-Show Fees:</strong> Rider-initiated
            cancellations after driver acceptance may incur fees. No-show charges
            apply if Riders are unavailable at the pickup point within the waiting
            period.
          </li>
          <li>
            <strong>Refunds:</strong> Eligible refunds are processed to the original
            payment method within a reasonable period subject to banking timelines.
            Convenience or cancellation fees may be non-refundable.
          </li>
          <li>
            <strong>Driver Settlements:</strong> Drivers receive net earnings after
            Lovely Taxi&apos;s commission and are responsible for their own taxes.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">5. User Conduct</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Riders must not carry illegal substances, weapons, or contraband, nor
            harass, abuse, discriminate, or behave violently towards Drivers or
            other Riders.
          </li>
          <li>
            Smoking, alcohol consumption, or drug use during rides is prohibited.
          </li>
          <li>
            Riders are liable for costs arising from damage or excessive cleaning
            caused to vehicles.
          </li>
          <li>
            Riders must comply with all applicable laws, local transport
            regulations, and public health guidelines.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          6. Driver Obligations and Independent Status
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Drivers are independent contractors who determine their schedules and
            routes in compliance with law.
          </li>
          <li>
            Drivers must hold valid licenses, permits, insurance, and remain
            compliant with the Motor Vehicles Act and Tamil Nadu transport
            regulations.
          </li>
          <li>
            Vehicles must be roadworthy, clean, and equipped with mandated safety
            provisions.
          </li>
          <li>
            Rider ratings and feedback may influence driver standing within the
            platform.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          7. Platform Availability and Disclaimers
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            The App may be unavailable due to maintenance, outages, regulatory
            orders, or circumstances beyond our control.
          </li>
          <li>
            Lovely Taxi provides the App &quot;as is&quot; without warranties regarding
            accuracy, reliability, or suitability. ETAs, routes, and vehicle details
            are estimates only.
          </li>
          <li>
            Third-party services (payments, maps, communications) are subject to
            their own policies, and Lovely Taxi is not responsible for their
            performance.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">8. Intellectual Property</h2>
        <p>
          Lovely Taxi, including its logos, trademarks, graphics, and software, is
          owned by Jothiswaran or licensed to Lovely Taxi. Unauthorized copying,
          modification, or distribution is prohibited. Any feedback you provide may
          be used without obligation.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          9. Privacy and Data Protection
        </h2>
        <p>
          Lovely Taxi collects and processes personal data in line with the Privacy
          Policy, complying with the Information Technology Act 2000, SPDI Rules
          2011, and the Digital Personal Data Protection Act 2023. By using the App,
          you consent to the practices described in the Privacy Policy.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">10. Limitation of Liability</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Lovely Taxi is not liable for accidents, injuries, property damage,
            delays, or driver conduct. Riders assume inherent transportation risks.
          </li>
          <li>
            Lovely Taxi&apos;s aggregate liability is limited to the lower of the total
            booking fees paid by you in the preceding three months or INR 5,000.
          </li>
          <li>
            Lovely Taxi is not responsible for indirect, incidental, or
            consequential damages.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">11. Indemnity</h2>
        <p>
          You agree to indemnify and hold harmless Lovely Taxi, Jothiswaran,
          employees, agents, and affiliates against claims arising from your breach
          of these Terms, violation of laws, or infringement of third-party rights.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          12. Dispute Resolution and Governing Law
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            These Terms are governed by the laws of India, with exclusive
            jurisdiction in Tamil Nadu.
          </li>
          <li>
            Disputes shall be resolved through binding arbitration in Chennai,
            Tamil Nadu, under the Arbitration and Conciliation Act 1996. Proceedings
            will be in English and the arbitral award will be final.
          </li>
          <li>
            Contact lovelytravelserode@gmail.com or +91 90959 07553 before
            initiating formal proceedings.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">13. Termination</h2>
        <p>
          Lovely Taxi may terminate or suspend access to the App for policy
          violations, fraud prevention, or legal compliance. Upon termination, your
          right to use the App ceases immediately, though outstanding obligations
          remain enforceable.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">14. Updates to Terms</h2>
        <p>
          Lovely Taxi may update these Terms. Material changes will be communicated
          through email, SMS, or in-app notifications. Continued use after notice
          constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">15. Contact Information</h2>
        <p>
          Lovely Taxi<br />
          Owner: Jothiswaran<br />
          Address: CHINNA SEMUR, 9, School Street, PO Periya Semur, Erode, Tamil
          Nadu 638004, India<br />
          Phone: +91 90959 07553<br />
          Email: lovelytravelserode@gmail.com
        </p>
      </section>
    </main>
  );
}
