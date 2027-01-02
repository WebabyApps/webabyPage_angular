import type { AiProductSlug } from '../shared/models/producs.data';
import { PRIVACY_POLICY_EN } from './privacy-policy-text.en';

const aiPolicy = (body: string) => `
  <h1>Privacy policy for {{appName}}</h1>
  ${body}
  <h2>Your rights and contact</h2>
  <p>For questions about your data in {{appName}}, <a href="/en#contact">contact Webaby</a>. Include the app name and the feature you used. Leave out passwords and other people’s personal details.</p>
  <p>Where the GDPR provides for it, you can request access, correction, erasure, restriction of processing or data portability. You can also object to processing, withdraw consent or lodge a complaint with a supervisory authority.</p>
`;

const AI_POLICIES_EN: Record<AiProductSlug, string> = {
  aiexamtutor: aiPolicy(`
    <p><strong>Last updated:</strong> 2 January 2027. This policy covers the aiexamtutor.webaby.io website and the Android app “Matura, Ósmoklasista bez Spiny”.</p>
    <p>The data controller is Webaby sp. z o.o., email: <a href="mailto:contact@webaby.io">contact@webaby.io</a>. We show no ads, do not sell data and use no tracking tools.</p>
    <h2>Studying without an account</h2>
    <p>You can choose an exam and practise without registering. Progress, answers, notes, settings and chat history are stored on your device. They disappear when you clear site data or remove the app.</p>
    <h2>AI tutor and narrator</h2>
    <p>When you ask for help, the app sends the server your question, recent messages and the study data needed to answer. Without an account, they are processed by an open language model on a server used by Webaby. When you are signed in to the portal, OpenAI processes questions and Google Cloud processes text read by the narrator. Narrator recordings may stay in the server cache. We do not store conversations in a server database.</p>
    <p>Include just the exercise. Leave out your name, school and other people’s details. We count a guest’s daily questions using a hash of the IP address and date. It is deleted with the first question of the next day.</p>
    <p>AI can make mistakes. When you report an AI reply, we store its text, the reason and your comment, without your username or IP address. We keep reports for as long as they are needed to improve safety.</p>
    <h2>Portal account</h2>
    <p>The server stores your username (it does not have to be real), a password hash, study progress and notebooks until you delete the account or notebook.</p>
    <h2>Camera, microphone and live lessons</h2>
    <p>The app asks for access only when you turn on the camera or microphone in a live lesson or take a photo of your solution. You can refuse and keep studying. Audio and video travel directly between participants and are not recorded. Participants also see the name you enter, the whiteboard and the shared exam paper. The whiteboard stays in server memory for at most 12 hours after the last activity. We use a Google STUN server to set up the connection, and it sees your IP address. In a web browser, speech recognition may be handled by the browser’s maker.</p>
    <h2>Reminders and payments</h2>
    <p>If you enable reminders, the server stores your email address, phone number or messenger identifier and your study plan until you ask us to delete them. Messages are delivered by the service you choose: Resend, WhatsApp, Telegram or Discord.</p>
    <p>If you buy Premium on the website, Stripe processes the payment. We store the payment identifier, a hash of the Premium code and the expiry date. We never see card details. The Android app has no purchases.</p>
    <h2>Server logs</h2>
    <p>We keep the IP address, request time and address, and browser type for about 14 days for security.</p>
    <h2>How to delete your account and data</h2>
    <ol>
      <li>Open the app or the <a href="https://aiexamtutor.webaby.io/">Egzaminy bez Spiny website</a> and sign in.</li>
      <li>Go to <strong>Ustawienia</strong> (Settings) and find the <strong>Usuń konto</strong> (Delete account) card.</li>
      <li>Enter your password and choose <strong>Usuń na zawsze</strong> (Delete forever).</li>
    </ol>
    <p>We immediately delete the account, progress and parent code. If you study without an account, you can erase the data on your device in the same place. If you cannot sign in, or want notebooks, reminders or backup data deleted, write to <a href="mailto:contact@webaby.io">contact@webaby.io</a> and give your username. We will reply within one month.</p>
    <h2>Children and teenagers</h2>
    <p>The app is for students aged 13 and over. If you are under 16, agree on an account, reminders and live lessons with a parent or guardian. A parent can ask us to delete a child’s data.</p>
    <h2>Legal basis and security</h2>
    <p>We process the data needed to run the service in order to provide it (Article 6(1)(b) GDPR). Logs, limits and reports are processed for security, which is our legitimate interest (point (f)). Reminders, camera and microphone rely on your consent (point (a)). Providers outside the European Economic Area may process data there under the mechanisms set out in the GDPR. Connections are encrypted and passwords are never stored in plain text.</p>
  `),
  aideveloper: aiPolicy(`
    <h2>Virtual tour</h2>
    <p>Your choice of house, floor and finishes determines which floor plans and renderings appear. When you load them, the server receives your IP address and information about the requested file.</p>
    <h2>Property enquiries</h2>
    <p>Submitting the form sends your message and contact details to the property team so they can reply. If the team uses AI to classify enquiries, the model receives the message after email addresses, phone numbers and links are masked. Avoid adding personal details to your message.</p>
  `),
  'logopeda-assist': aiPolicy(`
    <h2>Practitioner account</h2>
    <p>Login details verify your identity and give you access to the practice’s tools.</p>
    <h2>Assessment results and AI conversations</h2>
    <p>The assistant processes observations, assessment results and questions you enter to suggest exercises and a therapy plan. Health data needs special protection. Omit names, national identification numbers and other details that could identify a patient.</p>
    <p>Voice conversations require microphone access for speech recognition. You can revoke access in your device or browser settings.</p>
    <h2>Patient records</h2>
    <p>For questions about records from an appointment, contact the practice that carried out the assessment.</p>
  `),
  'ai-cost': aiPolicy(`
    <h2>Account and model requests</h2>
    <p>The gateway uses login details to control access. It forwards each agent’s request to the selected AI model provider and returns the response to the agent. Remove passwords, API keys and unnecessary personal data from prompts.</p>
    <h2>Limits and costs</h2>
    <p>The agent identifier, selected model and token count let the gateway check limits and calculate and display costs. Ask your organisation’s administrator which models are enabled and who can view reports.</p>
  `),
};

export const POLICY_BY_SLUG_EN: Record<string, string> = {
  ...AI_POLICIES_EN,
  'abc-land': `
 <h1>Privacy Policy for ABC Land</h1>
<p><strong>Last updated:</strong> April 10, 2024</p>
<p>
  This Privacy Policy explains how ABC LAND (a Webaby product) collects, uses,
  and discloses your information while using the app. It also informs you of
  your rights and how the law protects you.
</p>
<h2>Interpretation and Definitions</h2>
<ul>
  <li><strong>Service:</strong> the ABC Land application.</li>
  <li><strong>Company:</strong> Webaby ("we", "our").</li>
  <li><strong>Account:</strong> your user account enabling access to ABC Land features.</li>
  <li><strong>Service Provider:</strong> third parties supporting, analyzing, or facilitating ABC Land.</li>
  <li><strong>Usage Data:</strong> technical data collected automatically (e.g., IP address, device identifiers, logs).</li>
</ul>
<h2>Data We Collect</h2>

<h3>Personal Data</h3>
<p>
  We do not collect personal data such as name, email address, phone number,
  or precise location.
</p>

<h3>Usage Data</h3>
<p>
  When using ABC Land, we may automatically collect logs, error reports,
  performance metrics, and usage statistics to improve the app's stability
  and quality.
</p>

<h3>Cookies and Tracking</h3>
<p>
  If ABC Land includes web-based content, cookies or local storage may be used.
  The app may also rely on device identifiers for security and diagnostics.
</p>

<h2>How We Use Data</h2>
<ul>
  <li>To provide, maintain, and improve ABC Land.</li>
  <li>To personalize app features (if applicable).</li>
  <li>To communicate with you (e.g., updates, security notices).</li>
  <li>To analyze performance, troubleshoot issues, and enhance quality.</li>
  <li>To comply with legal obligations.</li>
</ul>

<h2>Legal Basis (EU/EEA)</h2>
<p>
  Depending on the context, data is processed based on:
</p>
<ul>
  <li>Consent (Art. 6(1)(a) GDPR),</li>
  <li>Contract performance (Art. 6(1)(b)),</li>
  <li>Legitimate interests (Art. 6(1)(f)),</li>
  <li>Legal obligations (Art. 6(1)(c)).</li>
</ul>

<h2>Sharing Data</h2>
<ul>
  <li>
    With service providers (hosting, analytics, support) under data processing agreements.
  </li>
  <li>
    In business transfers (e.g., mergers, acquisitions) where legally permitted.
  </li>
  <li>
    When required by law or to protect our rights and user safety.
  </li>
</ul>

<h2>Data Retention</h2>
<p>
  Personal data is retained only as long as necessary for the purposes outlined.
  Logs and technical data may be stored for shorter periods unless longer retention
  is required by law.
</p>

<h2>Data Transfers</h2>
<p>
  Your data may be transferred outside the EEA. Safeguards such as EU Standard
  Contractual Clauses are applied.
</p>

<h2>Your Rights</h2>
<ul>
  <li>
    Right of access, rectification, erasure, restriction, objection, and data portability
    (under GDPR, if applicable).
  </li>
  <li>Right to withdraw consent at any time.</li>
  <li>Right to lodge a complaint with a supervisory authority.</li>
</ul>

<h2>Security</h2>
<p>
  We apply technical and organizational safeguards, but absolute security
  cannot be guaranteed.
</p>

<h2>Children</h2>
<p>
  ABC LAND is intended for children under 13. We do not knowingly collect
  data from children under 13.
</p>

<h2>Changes</h2>
<p>
  This Privacy Policy may be updated periodically. The latest version will
  always apply and be published in ABC LAND or on our website.
</p>

<h2>Contact</h2>
<p>
  If you have questions about this Privacy Policy, visit
  <a href="https://webaby.io" target="_blank" rel="noopener">
    webaby.io
  </a>.
</p>
  `,
  'bubble-world': `
  <h1>Privacy Policy for {{appName}}</h1>
  <p>Last updated: April 10, 2024</p>
  <p>This Privacy Policy explains how {{appName}} collects, uses, and discloses information when you use the app.</p>

  <h2>Children Under 13</h2>
  <p>{{appName}} is intended for users of all ages, including children under 13. Where required by law, we obtain verifiable parental consent before collecting personal data from children under 13.</p>
  <p>We do not knowingly collect personal data from children under 13 without such consent. If you believe that a child has provided us personal data without consent, please contact us so we can take appropriate action.</p>

  <h2>Data We Collect</h2>
  <p>We may collect usage data, diagnostics, and limited device information to improve stability and performance.</p>

  <h2>How We Use Data</h2>
  <ul>
    <li>To provide, maintain, and improve {{appName}}.</li>
    <li>To fix bugs, ensure security, and analyze performance.</li>
    <li>To comply with legal obligations.</li>
  </ul>

  <h2>Purchases</h2>
  <p>Purchases are processed by the platform provider (Apple App Store / Google Play). We do not receive your payment details.</p>

  <h2>Contact</h2>
  <p>If you have questions about this Privacy Policy, visit <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
  `,
  'basketball-shots': `
  <h1>Privacy Policy for {{appName}}</h1>
  <p>Last updated: April 10, 2024</p>
  <p>This Privacy Policy explains how {{appName}} collects, uses, and discloses information when you use the app.</p>

  <h2>Children Under 13</h2>
  <p>{{appName}} is intended for users of all ages, including children under 13. Where required by law, we obtain verifiable parental consent before collecting personal data from children under 13.</p>
  <p>We do not knowingly collect personal data from children under 13 without such consent. If you believe that a child has provided us personal data without consent, please contact us so we can take appropriate action.</p>

  <h2>Data We Collect</h2>
  <p>We may collect usage data, diagnostics, and limited device information to improve stability and performance.</p>

  <h2>How We Use Data</h2>
  <ul>
    <li>To provide, maintain, and improve {{appName}}.</li>
    <li>To fix bugs, ensure security, and analyze performance.</li>
    <li>To comply with legal obligations.</li>
  </ul>

  <h2>Contact</h2>
  <p>If you have questions about this Privacy Policy, visit <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
  `,
  'music-colours': `
  <h1>Privacy Policy</h1>
  <p>Music Colours does not collect or track personal data.</p>

  <h2>Data we do NOT collect</h2>
  <ul>
    <li>We do not collect names, emails, phone numbers, location, contacts, identifiers, or analytics.</li>
    <li>We do not use advertising SDKs and we do not track you across apps or websites.</li>
  </ul>

  <h2>What the app does locally</h2>
  <ul>
    <li>The game runs on your device.</li>
    <li>If you add your own soundtrack (Premium), the audio file stays on your device and is used only to play music and synchronize gameplay.</li>
  </ul>

  <h2>Purchases</h2>
  <p>Premium purchases are processed by Apple (StoreKit). We do not receive your payment details.</p>

  <h2>Contact</h2>
  <p>If you have questions about privacy, contact us via the website: <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>

  <p>Last updated: January 2026</p>
  `
};


function normSlug(s?: string | null) {
  return (s ?? '').trim().toLowerCase().replace(/\u2013|\u2014/g, '-');
}

export function tryPolicyEn(slug?: string | null): string | undefined {
  const s = normSlug(slug);
  return Object.hasOwn(POLICY_BY_SLUG_EN, s) ? POLICY_BY_SLUG_EN[s] : undefined;
}

export function getPolicyEnForSlug(slug?: string | null): string {
  return tryPolicyEn(slug) ?? PRIVACY_POLICY_EN;
}
