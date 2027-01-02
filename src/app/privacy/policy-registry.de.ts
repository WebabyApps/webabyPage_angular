import type { AiProductSlug } from '../shared/models/producs.data';
import { PRIVACY_POLICY_DE } from './privacy-policy-text.de';

const aiPolicy = (body: string) => `
  <h1>Datenschutzerklärung für {{appName}}</h1>
  ${body}
  <h2>Deine Rechte und Kontakt</h2>
  <p>Bei Fragen zu deinen Daten in {{appName}} kannst du <a href="/de#contact">Webaby kontaktieren</a>. Nenne die App und die verwendete Funktion. Lass Passwörter und persönliche Angaben anderer Personen weg.</p>
  <p>Unter den Voraussetzungen der DSGVO kannst du Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung oder Datenübertragbarkeit verlangen. Du kannst auch Widerspruch einlegen, eine Einwilligung widerrufen oder dich bei einer Aufsichtsbehörde beschweren.</p>
`;

const AI_POLICIES_DE: Record<AiProductSlug, string> = {
  aiexamtutor: aiPolicy(`
    <p><strong>Letzte Aktualisierung:</strong> 2. Januar 2027. Diese Erklärung gilt für die Website aiexamtutor.webaby.io und die Android-App „Matura, Ósmoklasista bez Spiny“.</p>
    <p>Verantwortlich ist Webaby sp. z o.o., E-Mail: <a href="mailto:contact@webaby.io">contact@webaby.io</a>. Wir zeigen keine Werbung, verkaufen keine Daten und verwenden keine Tracking-Werkzeuge.</p>
    <h2>Lernen ohne Konto</h2>
    <p>Du kannst ohne Registrierung eine Prüfung auswählen und Aufgaben lösen. Lernfortschritt, Antworten, Notizen, Einstellungen und Chatverlauf liegen auf deinem Gerät. Sie verschwinden, wenn du die Websitedaten löschst oder die App entfernst.</p>
    <h2>KI-Nachhilfe und Sprecher</h2>
    <p>Wenn du um Hilfe bittest, sendet die App deine Frage, die letzten Nachrichten und die für die Antwort nötigen Lerndaten an den Server. Ohne Konto verarbeitet sie ein offenes Sprachmodell auf einem von Webaby genutzten Server. Nach der Anmeldung im Portal verarbeitet OpenAI die Fragen und Google Cloud den vorgelesenen Text. Sprachaufnahmen des Sprechers können im Server-Cache bleiben. Wir speichern Gespräche nicht in einer Serverdatenbank.</p>
    <p>Die Aufgabenstellung genügt. Lass deinen Namen, deine Schule und Angaben zu anderen Personen weg. Das Tageslimit für Gäste zählen wir mit einem Hashwert aus IP-Adresse und Datum. Er wird bei der ersten Frage am nächsten Tag gelöscht.</p>
    <p>KI kann Fehler machen. Wenn du eine KI-Antwort meldest, speichern wir ihren Text, den Grund und deinen Kommentar, ohne Benutzernamen und IP-Adresse. Wir bewahren Meldungen auf, solange sie zur Verbesserung der Sicherheit nötig sind.</p>
    <h2>Portalkonto</h2>
    <p>Der Server speichert Benutzernamen (er muss nicht echt sein), Passwort-Hash, Lernfortschritt und Hefte, bis du das Konto oder das Heft löschst.</p>
    <h2>Kamera, Mikrofon und Live-Unterricht</h2>
    <p>Die App fragt erst nach Zugriff, wenn du Kamera oder Mikrofon im Live-Unterricht einschaltest oder deine Lösung fotografierst. Du kannst ablehnen und weiterlernen. Ton und Bild laufen direkt zwischen den Teilnehmenden und werden nicht aufgezeichnet. Teilnehmende sehen auch den eingegebenen Namen, die Tafel und die geteilte Prüfung. Die Tafel bleibt höchstens 12 Stunden nach der letzten Aktivität im Serverspeicher. Für den Verbindungsaufbau nutzen wir einen STUN-Server von Google, der die IP-Adresse sieht. Im Browser kann dessen Hersteller die Spracherkennung übernehmen.</p>
    <h2>Erinnerungen und Zahlungen</h2>
    <p>Wenn du Erinnerungen aktivierst, speichert der Server E-Mail-Adresse, Telefonnummer oder Messenger-Kennung und deinen Lernplan, bis du die Löschung verlangst. Nachrichten stellt der gewählte Dienst zu: Resend, WhatsApp, Telegram oder Discord.</p>
    <p>Beim Kauf von Premium auf der Website wickelt Stripe die Zahlung ab. Wir speichern Zahlungskennung, Hash des Premium-Codes und Ablaufdatum. Kartendaten sehen wir nicht. In der Android-App gibt es keine Käufe.</p>
    <h2>Serverprotokolle</h2>
    <p>IP-Adresse, Zeit und Adresse der Anfrage sowie Browsertyp speichern wir aus Sicherheitsgründen etwa 14 Tage.</p>
    <h2>Konto und Daten löschen</h2>
    <ol>
      <li>Öffne die App oder die <a href="https://aiexamtutor.webaby.io/">Website Egzaminy bez Spiny</a> und melde dich an.</li>
      <li>Öffne <strong>Ustawienia</strong> (Einstellungen) und suche die Karte <strong>Usuń konto</strong> (Konto löschen).</li>
      <li>Gib dein Passwort ein und wähle <strong>Usuń na zawsze</strong> (Endgültig löschen).</li>
    </ol>
    <p>Wir löschen Konto, Lernfortschritt und Elterncode sofort. Wenn du ohne Konto lernst, kannst du die Daten auf deinem Gerät an derselben Stelle löschen. Wenn du dich nicht anmelden kannst oder Hefte, Erinnerungen oder Daten aus Sicherungskopien löschen lassen willst, schreibe an <a href="mailto:contact@webaby.io">contact@webaby.io</a> und nenne deinen Benutzernamen. Wir antworten spätestens innerhalb eines Monats.</p>
    <h2>Kinder und Jugendliche</h2>
    <p>Die App ist für Lernende ab 13 Jahren. Wenn du unter 16 bist, sprich Konto, Erinnerungen und Live-Unterricht mit einem Elternteil oder Vormund ab. Eltern können die Löschung der Daten ihres Kindes verlangen.</p>
    <h2>Rechtsgrundlage und Sicherheit</h2>
    <p>Die für den Dienst nötigen Daten verarbeiten wir, um ihn bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO). Protokolle, Limits und Meldungen dienen der Sicherheit und damit unserem berechtigten Interesse (lit. f). Erinnerungen, Kamera und Mikrofon beruhen auf deiner Einwilligung (lit. a). Anbieter außerhalb des Europäischen Wirtschaftsraums können Daten dort auf Grundlage der in der DSGVO vorgesehenen Mechanismen verarbeiten. Die Verbindung ist verschlüsselt, Passwörter speichern wir nie im Klartext.</p>
  `),
  aideveloper: aiPolicy(`
    <h2>Virtueller Rundgang</h2>
    <p>Die Auswahl von Haus, Etage und Ausstattung bestimmt, welche Grundrisse und Ansichten du siehst. Beim Laden erhält der Server deine IP-Adresse und Angaben zur angeforderten Datei.</p>
    <h2>Immobilienanfragen</h2>
    <p>Beim Absenden des Formulars erhält das Projektteam deine Nachricht und Kontaktdaten, um dir zu antworten. Falls das Team Anfragen mit KI kategorisiert, erhält das Modell den Nachrichtentext mit unkenntlich gemachten E-Mail-Adressen, Telefonnummern und Links. Vermeide zusätzliche persönliche Angaben im Text.</p>
  `),
  'logopeda-assist': aiPolicy(`
    <h2>Fachkonto</h2>
    <p>Die Anmeldedaten dienen der Identitätsprüfung und ermöglichen den Zugriff auf die Werkzeuge der Praxis.</p>
    <h2>Befunde und KI-Gespräche</h2>
    <p>Der Assistent verarbeitet eingegebene Beobachtungen, Befunde und Fragen, um Übungen und einen Therapieplan vorzuschlagen. Gesundheitsdaten brauchen besonderen Schutz. Lass Namen, Identifikationsnummern und andere Angaben weg, die Rückschlüsse auf die Person erlauben.</p>
    <p>Sprachgespräche benötigen Zugriff auf das Mikrofon zur Spracherkennung. Du kannst die Berechtigung in den Geräte- oder Browsereinstellungen widerrufen.</p>
    <h2>Patientendaten</h2>
    <p>Bei Fragen zur Dokumentation einer Untersuchung wende dich direkt an die behandelnde Praxis.</p>
  `),
  'ai-cost': aiPolicy(`
    <h2>Konto und Modellanfragen</h2>
    <p>Das Gateway nutzt Anmeldedaten zur Zugriffskontrolle. Es sendet die Anfrage des Agenten an den Anbieter des ausgewählten KI-Modells und leitet die Antwort an den Agenten zurück. Entferne Passwörter, API-Schlüssel und unnötige personenbezogene Daten aus Anfragen.</p>
    <h2>Limits und Kosten</h2>
    <p>Anhand der Agentenkennung, des Modells und der Tokenanzahl prüft das Gateway Limits und berechnet die angezeigten Kosten. Die Administration deiner Organisation kann dir sagen, welche Modelle aktiviert sind und wer Berichte einsehen kann.</p>
  `),
};

export const POLICY_BY_SLUG_DE: Record<string, string> = {
  ...AI_POLICIES_DE,
  'abc-land': `
  <h1>Datenschutzerklärung für BC LAND</h1>
<p><strong>Letzte Aktualisierung:</strong> 10. April 2024</p>

<p>
  Diese Datenschutzerklärung erläutert, wie ABC LAND (ein Produkt von Webaby)
  Ihre Daten bei der Nutzung der App erhebt, verwendet und offenlegt.
  Außerdem informiert sie Sie über Ihre Rechte und darüber, wie das Gesetz
  Ihre Daten schützt.
</p>

<h2>Auslegung und Definitionen</h2>
<ul>
  <li><strong>Dienst:</strong> die Anwendung ABC Land.</li>
  <li><strong>Unternehmen:</strong> Webaby („wir“, „uns“, „unser“).</li>
  <li><strong>Konto:</strong> Ihr Benutzerkonto, das den Zugriff auf ABC Land Funktionen ermöglicht.</li>
  <li><strong>Dienstleister:</strong> Dritte, die ABC Land unterstützen, analysieren oder bereitstellen.</li>
  <li><strong>Nutzungsdaten:</strong> automatisch erfasste technische Daten (z. B. IP-Adresse, Gerätekennungen, Protokolle).</li>
</ul>

<h2>Welche Daten wir erheben</h2>

<h3>Personenbezogene Daten</h3>
<p>
  Wir erfassen keine personenbezogenen Daten wie Name, E-Mail-Adresse,
  Telefonnummer oder genauen Standort.
</p>

<h3>Nutzungsdaten</h3>
<p>
  Bei der Nutzung von ABC Land können automatisch Protokolle,
  Fehlerberichte, Leistungskennzahlen und Nutzungsstatistiken
  erfasst werden, um Stabilität und Qualität der App zu verbessern.
</p>

<h3>Cookies und Tracking</h3>
<p>
  Falls ABC Land webbasierte Inhalte enthält, können Cookies oder
  lokale Speichertechnologien verwendet werden. Die App kann außerdem
  Gerätekennungen für Sicherheit und Diagnosezwecke nutzen.
</p>

<h2>Wie wir Daten verwenden</h2>
<ul>
  <li>Zur Bereitstellung, Wartung und Verbesserung von ABC Land.</li>
  <li>Zur Personalisierung von App-Funktionen (falls zutreffend).</li>
  <li>Zur Kommunikation mit Ihnen (z. B. Updates, Sicherheitsmitteilungen).</li>
  <li>Zur Leistungsanalyse, Fehlerbehebung und Qualitätsverbesserung.</li>
  <li>Zur Erfüllung gesetzlicher Verpflichtungen.</li>
</ul>

<h2>Rechtsgrundlage (EU/EWR)</h2>
<p>
  Je nach Kontext erfolgt die Datenverarbeitung auf Grundlage von:
</p>
<ul>
  <li>Einwilligung (Art. 6 Abs. 1 lit. a DSGVO),</li>
  <li>Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO),</li>
  <li>Berechtigten Interessen (Art. 6 Abs. 1 lit. f DSGVO),</li>
  <li>Gesetzlichen Verpflichtungen (Art. 6 Abs. 1 lit. c DSGVO).</li>
</ul>

<h2>Datenweitergabe</h2>
<ul>
  <li>An Dienstleister (Hosting, Analyse, Support) auf Grundlage von Auftragsverarbeitungsverträgen.</li>
  <li>Im Rahmen von Unternehmensübertragungen (z. B. Fusionen, Übernahmen), sofern gesetzlich zulässig.</li>
  <li>Wenn gesetzlich erforderlich oder zum Schutz unserer Rechte und der Sicherheit der Nutzer.</li>
</ul>

<h2>Speicherdauer</h2>
<p>
  Personenbezogene Daten werden nur so lange gespeichert, wie es für die
  genannten Zwecke erforderlich ist. Protokoll- und technische Daten können
  kürzer gespeichert werden, sofern keine längere gesetzliche Aufbewahrungspflicht besteht.
</p>

<h2>Datenübermittlung</h2>
<p>
  Ihre Daten können außerhalb des EWR übertragen werden.
  Geeignete Schutzmaßnahmen, wie EU-Standardvertragsklauseln,
  werden angewendet.
</p>

<h2>Ihre Rechte</h2>
<ul>
  <li>Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit (sofern anwendbar).</li>
  <li>Recht auf Widerruf einer Einwilligung jederzeit.</li>
  <li>Recht auf Beschwerde bei einer Aufsichtsbehörde.</li>
</ul>

<h2>Sicherheit</h2>
<p>
  Wir setzen technische und organisatorische Maßnahmen zum Schutz Ihrer
  Daten ein. Eine absolute Sicherheit kann jedoch nicht garantiert werden.
</p>

<h2>Kinder</h2>
<p>
  ABC LAND richtet sich an Kinder unter 13 Jahren.
  Wir erheben wissentlich keine Daten von Kindern unter 13 Jahren.
</p>

<h2>Änderungen</h2>
<p>
  Diese Datenschutzerklärung kann regelmäßig aktualisiert werden.
  Die jeweils aktuelle Version wird in ABC LAND oder auf unserer Website veröffentlicht.
</p>

<h2>Kontakt</h2>
<p>
  Wenn Sie Fragen zu dieser Datenschutzerklärung haben, besuchen Sie
  <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.
</p>
  `,
  'bubble-world': `
  <h1>Datenschutzerklärung für {{appName}}</h1>
  <p>Letzte Aktualisierung: 10. April 2024</p>
  <p>Diese Datenschutzerklärung erklärt, wie {{appName}} Informationen erfasst, verwendet und offenlegt, wenn du die App nutzt.</p>

  <h2>Kinder unter 13 Jahren</h2>
  <p>{{appName}} ist für Nutzer aller Altersgruppen bestimmt, einschließlich Kinder unter 13 Jahren. Sofern gesetzlich erforderlich, holen wir vor der Erhebung personenbezogener Daten von Kindern unter 13 Jahren eine verifizierbare Einwilligung der Eltern/Erziehungsberechtigten ein.</p>
  <p>Wir erheben personenbezogene Daten von Kindern unter 13 Jahren nicht wissentlich ohne eine solche Einwilligung. Wenn du glaubst, dass ein Kind uns ohne Einwilligung personenbezogene Daten bereitgestellt hat, kontaktiere uns bitte, damit wir geeignete Maßnahmen ergreifen können.</p>

  <h2>Daten, die wir erheben</h2>
  <p>Wir können Nutzungsdaten, Diagnosedaten und begrenzte Geräteinformationen erfassen, um Stabilität und Leistung zu verbessern.</p>

  <h2>Wie wir Daten verwenden</h2>
  <ul>
    <li>Um {{appName}} bereitzustellen, zu betreiben und zu verbessern.</li>
    <li>Um Fehler zu beheben, Sicherheit zu gewährleisten und Leistung zu analysieren.</li>
    <li>Um gesetzlichen Verpflichtungen nachzukommen.</li>
  </ul>

  <h2>Käufe</h2>
  <p>Käufe werden vom Plattformanbieter (Apple App Store / Google Play) abgewickelt. Wir erhalten keine Zahlungsdaten.</p>

  <h2>Kontakt</h2>
  <p>Wenn du Fragen zu dieser Datenschutzerklärung hast, besuche <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
  `,
  'basketball-shots': `
  <h1>Datenschutzerklärung für {{appName}}</h1>
  <p>Letzte Aktualisierung: 10. April 2024</p>
  <p>Diese Datenschutzerklärung erklärt, wie {{appName}} Informationen erfasst, verwendet und offenlegt, wenn du die App nutzt.</p>

  <h2>Kinder unter 13 Jahren</h2>
  <p>{{appName}} ist für Nutzer aller Altersgruppen bestimmt, einschließlich Kinder unter 13 Jahren. Sofern gesetzlich erforderlich, holen wir vor der Erhebung personenbezogener Daten von Kindern unter 13 Jahren eine verifizierbare Einwilligung der Eltern/Erziehungsberechtigten ein.</p>
  <p>Wir erheben personenbezogene Daten von Kindern unter 13 Jahren nicht wissentlich ohne eine solche Einwilligung. Wenn du glaubst, dass ein Kind uns ohne Einwilligung personenbezogene Daten bereitgestellt hat, kontaktiere uns bitte, damit wir geeignete Maßnahmen ergreifen können.</p>

  <h2>Daten, die wir erheben</h2>
  <p>Wir können Nutzungsdaten, Diagnosedaten und begrenzte Geräteinformationen erfassen, um Stabilität und Leistung zu verbessern.</p>

  <h2>Wie wir Daten verwenden</h2>
  <ul>
    <li>Um {{appName}} bereitzustellen, zu betreiben und zu verbessern.</li>
    <li>Um Fehler zu beheben, Sicherheit zu gewährleisten und Leistung zu analysieren.</li>
    <li>Um gesetzlichen Verpflichtungen nachzukommen.</li>
  </ul>

  <h2>Kontakt</h2>
  <p>Wenn du Fragen zu dieser Datenschutzerklärung hast, besuche <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
  `,
  'music-colours': `
  <h1>Datenschutzerklärung</h1>
  <p>Music Colours erhebt keine personenbezogenen Daten und verfolgt sie nicht.</p>

  <h2>Daten, die wir NICHT erheben</h2>
  <ul>
    <li>Wir erheben keine Namen, E-Mail-Adressen, Telefonnummern, Standortdaten, Kontakte, Kennungen oder Analysedaten.</li>
    <li>Wir verwenden keine Werbe-SDKs und verfolgen dich nicht über Apps oder Websites hinweg.</li>
  </ul>

  <h2>Was die App lokal macht</h2>
  <ul>
    <li>Das Spiel läuft auf deinem Gerät.</li>
    <li>Wenn du deinen eigenen Soundtrack hinzufügst (Premium), bleibt die Audiodatei auf deinem Gerät und wird nur zum Abspielen der Musik und zur Synchronisierung des Gameplays verwendet.</li>
  </ul>

  <h2>Käufe</h2>
  <p>Premium-Käufe werden von Apple (StoreKit) abgewickelt. Wir erhalten keine Zahlungsdaten.</p>

  <h2>Kontakt</h2>
  <p>Wenn du Fragen zum Datenschutz hast, kontaktiere uns über die Website: <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>

  <p>Letzte Aktualisierung: Januar 2026</p>
  `
};


function normSlug(s?: string | null) {
  return (s ?? '').trim().toLowerCase().replace(/\u2013|\u2014/g, '-');
}

export function tryPolicyDe(slug?: string | null): string | undefined {
  const s = normSlug(slug);
  return Object.hasOwn(POLICY_BY_SLUG_DE, s) ? POLICY_BY_SLUG_DE[s] : undefined;
}

export function getPolicyDeForSlug(slug?: string | null): string {
  return tryPolicyDe(slug) ?? PRIVACY_POLICY_DE;
}
