<script setup lang="ts">
useSiteSeo({
  title: 'Delete your Inzira account',
  description: 'Request deletion of your Inzira account and associated data, including if you no longer have the app.',
})
</script>

<template>
  <ScContainer narrow>
    <ScPageIntro
      label="Inzira account deletion"
      title="Delete your Inzira account"
      description="You can request deletion of your Inzira account and its associated data by email, including after uninstalling the app."
    />

    <div class="sc-prose sc-page-section">
      <section>
        <h2 class="text-title">Request deletion by email</h2>
        <p>Email <ScLink to="mailto:privacy@structcapital.net?subject=Inzira%20account%20deletion%20request" external>privacy@structcapital.net</ScLink> from the email address you use for Inzira. Ask to delete your Inzira account and its associated data. If you cannot use that email address, include the address associated with the account so we can follow up.</p>
        <p>We may contact you to verify the request. Please keep passwords, invitation links, identity documents, and investment records out of your initial email.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-title">Delete from the app</h2>
        <p>If you have an eligible invited account, open <strong>Settings → Privacy → Delete account</strong> and confirm with your password. Save any reports or documents you want to keep before confirming. Account deletion is permanent.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-title">What is deleted</h2>
        <p>Account deletion removes your account, its invitations and sign-in sessions, saved investments and pending entries, receipt and statement records, and original uploaded documents from active application storage. Security records, provider backups, and records required by law may remain subject to separate retention limits.</p>
        <p>Your underlying investments, exported copies, and separate Guest Mode workspace stay in place. To remove local Guest Mode records and originals from your device, open <strong>Settings → Local storage → Delete Guest Data</strong> in Inzira.</p>
        <p>Read the <ScLink to="/inzira/privacy">Inzira Privacy Policy</ScLink> for more about how your information is handled.</p>
      </section>
    </div>
  </ScContainer>
</template>
