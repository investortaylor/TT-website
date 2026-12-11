import LegalLayout from "@/components/legal/LegalLayout";

const EMAIL = "legal@trutown.market";

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="December 2026"
      operator="2N Capital Ventures LLC"
    >
      <h2>1. Introduction</h2>
      <p>
        Welcome to TruTown Marketplace (&ldquo;App&rdquo;, &ldquo;Service&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), operated by
        2N Capital Ventures LLC, a Wyoming limited liability company. This
        Privacy Policy explains how we collect, use, disclose, and safeguard your
        information when you use our mobile application.
      </p>
      <p>
        Please read this Privacy Policy carefully. By using TruTown Marketplace,
        you agree to the collection and use of information in accordance with
        this policy. If you do not agree with this policy, please do not use our
        App.
      </p>

      <h2>2. Information We Collect</h2>
      <h3>2.1 Personal Information</h3>
      <p>We collect information that you provide directly to us, including:</p>
      <ul>
        <li>Name, email address, and phone number</li>
        <li>Profile photo (optional)</li>
        <li>Government-issued ID information for verification purposes</li>
        <li>Payment and financial information (payment methods, payout details)</li>
        <li>Transaction history and deposit information</li>
        <li>Communications and messages exchanged through the App</li>
      </ul>

      <h3>2.2 Location Data</h3>
      <p>
        With your consent, we collect precise location data from your device.
        You choose whether to allow location access, and you can change this at
        any time in your device settings.
      </p>
      <h3>2.2.1 Browsing and Listings</h3>
      <ul>
        <li>To show marketplace listings near you</li>
        <li>To suggest safe public meeting spots</li>
        <li>
          To protect sellers, the location shown for a listing is randomized:
          within about 0.5 miles for signed-in users and about 1.5 miles for
          guests
        </li>
      </ul>
      <h3>2.2.2 During a Scheduled Meetup</h3>
      <p>
        From 30 minutes before a scheduled meetup until the meetup ends, the App
        shares your location with TruTown so that we can:
      </p>
      <ul>
        <li>Check that both parties are within 130 feet of the meeting spot</li>
        <li>Show each party the other&rsquo;s live position on the meetup map</li>
        <li>
          Record a location trail (a timestamped series of GPS points) for each
          party
        </li>
      </ul>
      <p>
        If you allow background location, the App keeps collecting meetup
        location data while it is closed or your screen is locked, but only
        during this meetup window. Location collection for a meetup stops when
        the meetup ends: when the sale is completed, cancelled, or refunded, or
        when the scheduled meeting time is over.
      </p>
      <h3>2.2.3 Why We Keep Meetup Location Trails</h3>
      <p>
        Meetup location trails are kept as a record of the meetup. We use them
        to work out deposit outcomes (for example, whether both parties showed
        up), to review issues reported at a meetup, to prevent fraud, and to keep
        users safe. Trails are not shown to other users after the meetup and are
        not sent to analytics providers.
      </p>
      <p>
        Location sharing is required to complete a meetup through the App.
        Purchase and Cancel only become available once both parties are sharing
        their location and are within 130 feet of the meeting spot, and Report
        Issue requires your own location to confirm you have arrived. If you
        turn off location services, browsing still works, but you will not be
        able to complete a meetup in the App and your presence at the meetup
        will not be recorded. If a meetup cannot be completed, the cancellation
        and no-show rules in our Terms of Service apply.
      </p>
      <h3>2.2.4 Frozen Meetup Chat Record</h3>
      <p>
        When both parties are within 130 feet of each other during a scheduled
        meetup, we save a copy of the buyer and seller&rsquo;s conversation for
        that listing. This includes earlier messages, messages sent during the
        meetup, attachments, and system notices (for example, arrival alerts).
        New messages are added to the copy until the meetup ends. The copy is
        kept as a record: editing or deleting a message in the chat later does
        not change it. We also save a copy of the conversation when a purchase is
        started or when an issue is reported.
      </p>

      <h3>2.3 Automatically Collected Information</h3>
      <p>When you use our App, we automatically collect:</p>
      <ul>
        <li>Device information (type, operating system, unique identifiers)</li>
        <li>App usage data and interaction logs</li>
        <li>IP address and network information</li>
        <li>Push notification tokens</li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>We use the collected information to:</p>
      <ul>
        <li>Provide, maintain, and improve our services</li>
        <li>Process transactions and manage deposits</li>
        <li>Verify user identity and prevent fraud</li>
        <li>Facilitate communication between buyers and sellers</li>
        <li>Send notifications about transactions, deposits, and meetings</li>
        <li>Enforce our Terms of Service and protect user safety</li>
        <li>Respond to user inquiries and provide customer support</li>
        <li>Analyze usage patterns to improve user experience</li>
        <li>Comply with legal obligations</li>
        <li>
          Review meetups, reported issues, and deposit outcomes using meetup
          records (location trails and frozen chat records)
        </li>
      </ul>

      <h2>4. Information Sharing and Disclosure</h2>
      <h3>4.1 With Other Users</h3>
      <p>
        When you engage in transactions, we share limited information with other
        parties:
      </p>
      <ul>
        <li>Your display name and profile photo</li>
        <li>Your review score and transaction history</li>
        <li>
          Approximate location of your listings (randomized as described in
          Section 2.2.1)
        </li>
        <li>
          Exact location only when both parties are within 130 feet during a
          confirmed transaction
        </li>
      </ul>
      <h3>4.2 With Service Providers</h3>
      <p>
        We may share information with third-party service providers who assist
        us in:
      </p>
      <ul>
        <li>Payment processing</li>
        <li>Identity verification</li>
        <li>Cloud hosting and data storage</li>
        <li>Analytics and app improvement (e.g. PostHog product analytics)</li>
        <li>Error monitoring and crash reporting (e.g. Sentry)</li>
        <li>Customer support</li>
      </ul>
      <p>
        Analytics and error monitoring use internal account identifiers and
        coarse product events (such as viewing a listing or placing a deposit).
        We do not send your email, phone number, message contents, payment card
        details, or precise live location coordinates to these analytics
        providers.
      </p>
      <h3>4.3 Meetup Evidence Records</h3>
      <p>
        Authorized TruTown support staff can create a meetup evidence record
        (PDF). It may include: the meetup details and deposit amounts; both
        parties&rsquo; names, emails, phone numbers, and account IDs; the pickup
        location; a map and list of each party&rsquo;s recorded location trail;
        the frozen meetup chat record; and the full conversation for the
        listing. These records are used only to review issues, deposits, fraud,
        and safety concerns.
      </p>
      <p>
        They may be shared with the parties to that meetup, with payment
        processors when a payment is disputed, with our legal advisers, or with
        law enforcement or authorities as described in Section 4.4. We do not
        sell meetup evidence records or use them for advertising.
      </p>
      <h3>4.4 Legal Requirements</h3>
      <p>
        We may disclose your information if required by law, court order, or
        government request, or when we believe disclosure is necessary to protect
        our rights, your safety, or the safety of others.
      </p>

      <h2>5. Data Security</h2>
      <p>
        We implement industry-standard security measures to protect your
        personal information, including:
      </p>
      <ul>
        <li>Encryption of data in transit and at rest</li>
        <li>Secure authentication protocols</li>
        <li>Regular security audits and monitoring</li>
        <li>Access controls and employee training</li>
      </ul>
      <p>
        However, no method of electronic transmission or storage is 100% secure.
        While we strive to protect your information, we cannot guarantee absolute
        security.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain your personal information for as long as your account is
        active or as needed to provide services. We may retain certain
        information for legitimate business purposes, legal compliance, and to
        enforce our agreements.
      </p>
      <p>
        Transaction records and financial data may be retained for up to 3 years
        to comply with tax and regulatory requirements.
      </p>
      <p>
        Meetup records (location trails and frozen meetup chat records) are kept
        for up to 3 years after the meetup for fraud-prevention, safety, and
        dispute purposes, and then permanently deleted. Deleting your account
        does not remove meetup records still within this period. Evidence PDFs
        are created on request from these records and are not stored by the App;
        copies shared under Section 4.3 are kept by the recipient under their
        own policies.
      </p>
      <p>
        Messages: when an account is deleted, its conversations are kept for 180
        days and then permanently deleted. Conversations connected to a deposit,
        transaction, dispute, safety report, or a flagged message are kept for up
        to 3 years after the account is deleted, for fraud-prevention, safety,
        and dispute purposes, and then permanently deleted.
      </p>

      <h2>7. Your Rights and Choices</h2>
      <h3>7.1 Account Information</h3>
      <p>
        You may update or correct your account information at any time through
        the App&rsquo;s profile settings.
      </p>
      <h3>7.2 Data Deletion</h3>
      <p>
        You have the right to request deletion of your account and personal
        data. You can:
      </p>
      <ul>
        <li>Use the &ldquo;Delete My Account&rdquo; feature in the App settings</li>
        <li>
          Email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
      </ul>
      <p>
        Upon receiving a valid deletion request, we will delete your personal
        information immediately, except where retention is required by law or
        for legitimate business purposes (for example, completed transaction
        records kept for up to 3 years for accounting, tax, and fraud-prevention
        obligations, and conversations kept as described in Section 6).
      </p>
      <h3>7.3 Push Notifications</h3>
      <p>
        You can manage push notification preferences in your device settings or
        within the App&rsquo;s notification settings.
      </p>
      <h3>7.4 Location Services</h3>
      <p>
        You can disable location services, or background location only, through
        your device settings. Turning off location services prevents you from
        completing meetups in the App (see Section 2.2.3). Turning off only
        background location means the App must stay open during the meetup.
      </p>

      <h2>8. Children&rsquo;s Privacy</h2>
      <p>
        TruTown Marketplace is not intended for users under 18 years of age. We
        do not knowingly collect personal information from children under 18. If
        we learn that we have collected information from a child under 18, we
        will promptly delete it. If you believe we have information from a child
        under 18, please contact us immediately.
      </p>

      <h2>9. Third-Party Links</h2>
      <p>
        Our App may contain links to third-party websites or services. We are not
        responsible for the privacy practices of these third parties. We
        encourage you to review their privacy policies before providing any
        information.
      </p>

      <h2>10. California Privacy Rights</h2>
      <p>
        California residents have additional rights under the California
        Consumer Privacy Act (CCPA):
      </p>
      <ul>
        <li>Right to know what personal information we collect, use, and disclose</li>
        <li>Right to delete personal information</li>
        <li>
          Right to opt-out of the sale of personal information (we do not sell
          personal information)
        </li>
        <li>Right to non-discrimination for exercising privacy rights</li>
      </ul>
      <p>
        To exercise these rights, contact us at{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>11. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you
        of any material changes by posting the new Privacy Policy in the App and
        updating the &ldquo;Last Updated&rdquo; date. Your continued use of the
        App after changes constitutes acceptance of the updated policy.
      </p>

      <h2>12. Contact Us</h2>
      <p>
        If you have questions or concerns about this Privacy Policy or our data
        practices, please contact us:
      </p>
      <p>
        2N Capital Ventures LLC
        <br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </LegalLayout>
  );
}
