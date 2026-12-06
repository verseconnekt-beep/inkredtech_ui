import type { ReactNode } from "react";
import { company } from "../data";

const effective = "6 December 2026";

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-ink-950 pt-32 pb-14 text-white lg:pt-40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <a href="/daftari" className="text-sm font-semibold text-violet-300 hover:text-violet-200">
            ← Daftari
          </a>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 text-slate-300">Effective {effective}</p>
        </div>
      </section>
      <article
        className="mx-auto max-w-3xl px-4 py-16 leading-relaxed text-slate-700 sm:px-6
          [&_a]:font-semibold [&_a]:text-violet-700 [&_a]:underline [&_a]:underline-offset-2
          [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:scroll-mt-24 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-ink-900
          [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-ink-900
          [&_li]:mt-2 [&_p]:mt-4 [&_strong]:text-ink-900 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
      >
        {children}
        <h2>Contact us</h2>
        <p>
          {company.legalName}
          <br />
          {company.location}
          <br />
          {company.postal}
          <br />
          Email: <a href={`mailto:${company.email}`}>{company.email}</a>
          <br />
          Phone: <a href={company.phoneHref}>{company.phone}</a>
        </p>
      </article>
    </>
  );
}

export function DaftariPrivacy() {
  return (
    <LegalPage title="Daftari Privacy Policy">
      <p>
        This policy explains what information the Daftari mobile app (“Daftari”, “the app”) uses, why, and the
        choices you have. Daftari is made by {company.legalName} (“we”, “us”), a company registered in Kenya. We
        follow the Kenya Data Protection Act, 2019.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>Your books (transactions, debts, stock, invoices and reports) are stored on your phone, not on our servers.</li>
        <li>With your permission, Daftari reads SMS from M-Pesa only. It ignores all other messages and never sends SMS.</li>
        <li>We only receive your phone number and PIN to create and protect your account.</li>
        <li>If you turn on Google Drive backup, a copy of your books goes to your own Google Drive. We cannot see it.</li>
        <li>No ads, no selling of data, no tracking.</li>
      </ul>

      <h2>Information we collect and how we use it</h2>

      <h3>1. Your account</h3>
      <p>
        To create an account you give us your <strong>phone number</strong> and choose a <strong>4-digit PIN</strong>.
        We send a one-time code by SMS to confirm the number is yours, and again if you reset your PIN. Our server
        stores your phone number and a hashed (scrambled) form of your PIN, never the PIN itself. A hashed copy of the
        PIN is also kept on your phone so you can unlock the app offline. We use this information only to sign you in,
        keep your account secure and contact you about your account.
      </p>

      <h3>2. M-Pesa SMS messages</h3>
      <p>
        Daftari asks for permission to read SMS (Android's <em>READ_SMS</em> and <em>RECEIVE_SMS</em>). Before Android
        asks, the app explains why. You can say no and still use the app by entering records yourself.
      </p>
      <ul>
        <li>Daftari only processes messages whose sender is <strong>M-PESA</strong>. Every other message is skipped and is not stored or shared.</li>
        <li>M-Pesa messages are read on your phone to record the amount, date, the other party's name or number, transaction code and balance.</li>
        <li>These messages and the records made from them are saved <strong>only on your phone</strong>. They are not sent to our servers.</li>
        <li>Daftari does not send SMS and does not request permission to send SMS.</li>
      </ul>
      <p>You can turn SMS reading off at any time in your phone's settings (Apps › Daftari › Permissions).</p>

      <h3>3. Records you enter</h3>
      <p>
        Business details (such as business name, KRA PIN and M-Pesa till or paybill numbers), categories, spend limits,
        debts, stock, invoices, cash counts and the names or phone numbers of customers and suppliers you add are
        stored on your phone only. If you share an invoice or report, it is sent through the app you choose (for
        example WhatsApp or email), under that app's terms.
      </p>

      <h3>4. M-Pesa statements</h3>
      <p>
        If you import an M-Pesa statement (PDF), it is read on your phone to add past transactions. The file and its
        contents are not uploaded to us.
      </p>

      <h3>5. Notifications</h3>
      <p>
        If you turn on the daily reminder, Daftari asks for permission to show notifications. Reminders are created on
        your phone; no data is sent to us for this.
      </p>

      <h3>6. Google Drive backup (optional)</h3>
      <p>
        You can choose to back up your books to Google Drive. This is off until you turn it on in Settings › Backup.
        See <a href="#google">How Daftari uses Google user data</a> below.
      </p>

      <h2 id="google">How Daftari uses Google user data</h2>
      <p>When you turn on Google Drive backup, you sign in with Google and allow Daftari to use one permission:</p>
      <ul>
        <li>
          <strong>
            See, create and delete its own configuration data in your Google Drive
          </strong>{" "}
          (<em>https://www.googleapis.com/auth/drive.appdata</em>). This gives Daftari access to a private,
          hidden folder in your Drive that only Daftari can use. Daftari <strong>cannot</strong> see, open or change
          any of your other Drive files.
        </li>
        <li>
          Google also shares your <strong>Google account email address</strong> with the app, so Daftari can show you
          which account your backups go to.
        </li>
      </ul>
      <h3>What we do with it</h3>
      <ul>
        <li>Daftari saves a compressed copy of your books database to that hidden folder, when you tap “Back up” and, if you leave daily backup on, about once a day over Wi‑Fi.</li>
        <li>Daftari keeps the two most recent copies and deletes older ones.</li>
        <li>When you choose Restore, Daftari downloads the latest copy and puts your books back on the phone.</li>
      </ul>
      <h3>Where it goes</h3>
      <p>
        Backups move directly between your phone and your Google Drive. They are <strong>not</strong> sent to, stored
        on, or readable by our servers, and your Google email is kept only on your phone. We do not share Google user
        data with anyone, do not use it for advertising, and do not use it to train AI or machine-learning models.
      </p>
      <h3>Deleting it</h3>
      <ul>
        <li>Turn off backup in Daftari (Settings › Backup › Turn off backup). This stops new backups and signs Daftari out of Google.</li>
        <li>To delete the backups themselves, open Google Drive on the web, go to Settings › Manage apps › Daftari and choose “Delete hidden app data”.</li>
        <li>To remove Daftari's access to your Google account, visit <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">myaccount.google.com/permissions</a>.</li>
      </ul>
      <p>
        Daftari's use and transfer of information received from Google APIs adheres to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <h2>Who we share information with</h2>
      <p>We do not sell or rent your information. We share it only:</p>
      <ul>
        <li>with our SMS provider, to deliver your one-time codes (your phone number and the code only);</li>
        <li>with the hosting provider that runs our account server;</li>
        <li>when the law requires it, or to protect the safety of our users or the public.</li>
      </ul>

      <h2>Security</h2>
      <p>
        Connections to our server use HTTPS encryption, and PINs are stored hashed. Because your books live on your
        phone, keep your phone locked and your Daftari PIN private. Anyone who can unlock both may be able to see your
        books.
      </p>

      <h2>How long we keep information</h2>
      <ul>
        <li>Account details: until you ask us to delete your account.</li>
        <li>Books on your phone: until you clear the app's data or uninstall it. Uninstalling deletes them unless you have a backup.</li>
        <li>Google Drive backups: until you delete them from your Drive as described above.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        Under the Kenya Data Protection Act, 2019 you can ask to see the personal data we hold about you, correct it,
        delete it, or object to how we use it. To delete your account or make any request, email{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> from, or mentioning, the phone number on your account.
        We will reply within the time the law requires. You may also complain to the Office of the Data Protection Commissioner.
      </p>

      <h2>Children</h2>
      <p>Daftari is meant for people aged 18 and over. We do not knowingly collect information from children.</p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy we will update the date above, and tell you in the app if the change is important.
      </p>
    </LegalPage>
  );
}

export function DaftariTerms() {
  return (
    <LegalPage title="Daftari Terms of Service">
      <p>
        These terms are an agreement between you and {company.legalName} (“we”, “us”) for using the Daftari mobile
        app (“Daftari”, “the app”). By creating an account or using the app you agree to them. If you do not agree,
        please do not use Daftari.
      </p>

      <h2>1. What Daftari does</h2>
      <p>
        Daftari helps you keep simple books for your business and personal money. With your permission it reads
        M-Pesa SMS on your phone to record transactions, and lets you track debts, stock, invoices, cash and reports.
        Your books are stored on your phone, with optional backup to your own Google Drive. How we handle information
        is explained in our <a href="/daftari/privacy">Privacy Policy</a>.
      </p>

      <h2>2. Who can use it</h2>
      <p>You must be at least 18 years old and able to enter a binding agreement to use Daftari.</p>

      <h2>3. Your account</h2>
      <ul>
        <li>Give a phone number that is yours, and keep your PIN secret.</li>
        <li>You are responsible for what happens in the app on your phone and account.</li>
        <li>Tell us straight away at <a href={`mailto:${company.email}`}>{company.email}</a> if you think someone else has used your account.</li>
      </ul>

      <h2>4. Your data and backups</h2>
      <p>
        Your books belong to you. Because they are stored on your phone, they can be lost if your phone is lost,
        damaged, reset or the app is uninstalled. Google Drive backup reduces this risk, but you are responsible for
        turning it on and keeping your Google account available. We cannot recover books that were not backed up, and
        we have no copy of your books.
      </p>

      <h2>5. Accuracy</h2>
      <p>
        Daftari reads M-Pesa messages automatically. Messages can change format, arrive late or be missed, so records
        and totals may sometimes be wrong or incomplete. Please check important figures against your official M-Pesa
        statement. Daftari is a record-keeping tool. It is <strong>not</strong> financial, accounting, tax or legal
        advice, and it does not file taxes or returns for you.
      </p>

      <h2>6. Not affiliated with Safaricom or Google</h2>
      <p>
        Daftari is an independent app. It is not made, endorsed or supported by Safaricom PLC or Google LLC. M-PESA is
        a trademark of Safaricom PLC, and Google Drive is a trademark of Google LLC. Your use of M-Pesa and Google
        services is also covered by their own terms.
      </p>

      <h2>7. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use Daftari for anything illegal, including fraud or money laundering;</li>
        <li>copy, change, reverse-engineer or resell the app, except where the law allows;</li>
        <li>try to get into our servers or other users' accounts, or disrupt the service.</li>
      </ul>

      <h2>8. Price</h2>
      <p>
        Daftari is currently free. We may add paid features in future. We will tell you before anything you use
        starts to cost money, and you will be able to choose whether to pay.
      </p>

      <h2>9. Our rights</h2>
      <p>
        The app, its name, design and code belong to {company.legalName}. We give you a personal, non-transferable
        right to use the app on your own devices while you follow these terms.
      </p>

      <h2>10. Changes and availability</h2>
      <p>
        We work to keep Daftari reliable, but we may update, change or stop parts of the app, and it may sometimes be
        unavailable. The app is provided “as is”, without promises that it will be error-free or always available.
      </p>

      <h2>11. Limit of liability</h2>
      <p>
        To the fullest extent the law allows, we are not liable for indirect or consequential losses, lost profits,
        or lost data that arise from using or being unable to use Daftari, including errors in records made from SMS.
        Nothing in these terms limits rights you have under Kenyan consumer protection law that cannot be limited.
      </p>

      <h2>12. Ending your use</h2>
      <p>
        You can stop using Daftari at any time and ask us to delete your account. We may suspend or close an account
        that breaks these terms. Books on your phone and backups in your Google Drive stay under your control.
      </p>

      <h2>13. Law</h2>
      <p>
        These terms are governed by the laws of Kenya. Any dispute will be handled by the courts of Kenya, though we
        would first like to try to solve it with you directly.
      </p>

      <h2>14. Changes to these terms</h2>
      <p>
        We may update these terms. We will change the date above and tell you in the app about important changes.
        Using Daftari after a change means you accept the new terms.
      </p>
    </LegalPage>
  );
}
