<script setup lang="ts">
useSiteSeo({
  title: 'Inzira Privacy Policy',
  description: 'How Inzira handles account information, investment records, documents, and data requests in its mobile app.',
})
</script>

<template>
  <ScContainer narrow>
    <ScPageIntro
      label="Inzira Privacy Policy"
      title="Inzira Privacy Policy"
      description="This policy covers the Inzira mobile app and its connected investment journal service. Contact the Inzira operator in Rwanda at the privacy address below."
    />

    <div class="sc-prose sc-page-section">
      <section>
        <h2 class="text-title">Guest Mode</h2>
        <p>Guest Mode keeps your personal investment records, coupon receipt markings, and selected original PDFs in protected storage on your device. These records are neither automatically uploaded nor backed up by Inzira. Removing the app or losing access to the device can make them unavailable.</p>
        <p>If you sign in later, you can choose to transfer individual investments, receipts, and documents. The transfer happens only after you confirm your selection. Selected PDFs are sent in full, and local copies stay on your device.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-title">Account information and investment records</h2>
        <p>When you create or use an invited account, Inzira processes your email address, invitation, account and session identifiers, and sign-in information to manage access. Passwords are protected on the server with one-way hashing. Device information, sign-in records, and IP-derived identifiers help protect accounts and limit abuse.</p>
        <p>In account mode, Inzira stores the investments, pending entries, statement records, and coupon receipt markings you save to provide your portfolio, calendar, and reports. The app reads PDFs on your device. When you save a supported import to your account, Inzira may also upload the original PDF to make it available in Documents. A PDF may contain names, account references, and financial details beyond the fields it adds to the portfolio.</p>
        <p>The service uses device and notification preferences to provide account notifications. When Android push is configured, it uses Firebase Cloud Messaging, which processes app installation identifiers and registration tokens to deliver notifications. Google ML Kit processes text recognition input on the device and sends device and app information, usage events, and performance metrics to Google for diagnostics and service improvement. The app contains no ads.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-title">Access, providers, and security</h2>
        <p>Private account records and original PDFs are available to your account and to the operator as needed to provide support, operate the service, and protect it. The mobile account service uses Google Cloud for hosting and Neon for database storage. These services may process data outside Rwanda. Information may be disclosed when legally required or necessary to protect rights.</p>
        <p>The app uses encrypted connections to the account service. If you enable saved sign-in, the app uses the platform’s secure storage and device authentication. The app receives the authentication result and does not receive your fingerprint or facial template. If you export or share a report or original PDF, the destination you choose receives a copy.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-title">Retention and deletion</h2>
        <p>Inzira keeps account information and saved investment records while needed to provide your account, until you delete the records or an applicable deletion request is completed. Deleting your account removes account-linked records and original PDFs from active application storage. Security records, provider backups, and records required by law may remain subject to separate retention limits. You can ask the operator for details about the retention of your data.</p>
        <p>Open <strong>Settings → Privacy → Delete account</strong> in Inzira if your account is eligible, or use the <ScLink to="/delete-account">Inzira account deletion page</ScLink> to request deletion even if you have uninstalled the app. You can remove your separate local Guest Mode data in <strong>Settings → Local storage → Delete Guest Data</strong>.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-title">Privacy questions and requests</h2>
        <p>To request access to, correction of, export of, or deletion of your information, or to raise other privacy questions, email <ScLink to="mailto:privacy@structcapital.net" external>privacy@structcapital.net</ScLink>. Zoho Mail handles messages to the privacy and support addresses so Inzira can respond. Inzira may need to verify your identity before acting on a request. Please keep passwords, invitation links, and investment documents out of your email.</p>
      </section>
    </div>
  </ScContainer>
</template>
