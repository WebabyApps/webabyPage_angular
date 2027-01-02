import type { AiProductSlug } from '../shared/models/producs.data';
import { PRIVACY_POLICY_PL } from './privacy-policy-text.pl';

const CHILDREN_DATA_SAFETY_POLICY_PL = `
  <h1>Polityka prywatności – Bezpieczeństwo danych</h1>
  <p>Niniejsza aplikacja ({{appName}}) jest grą przeznaczoną dla dzieci.</p>

  <h2>Zbieranie danych</h2>
  <p>Aplikacja nie zbiera, nie przechowuje ani nie udostępnia danych osobowych użytkowników.</p>
  <p>Nie wymagamy rejestracji ani podawania danych osobowych.</p>

  <h2>Reklamy</h2>
  <p>Aplikacja nie zawiera reklam.</p>

  <h2>Dane techniczne</h2>
  <p>Aplikacja może przetwarzać wyłącznie anonimowe dane techniczne niezbędne do jej prawidłowego działania (np. informacje o wersji systemu operacyjnego). Dane te nie pozwalają na identyfikację użytkownika.</p>

  <h2>Zgodność z zasadami Google Play</h2>
  <p>Aplikacja spełnia wymagania Google Play dotyczące aplikacji przeznaczonych dla dzieci.</p>

  <h2>Kontakt</h2>
  <p>W przypadku pytań dotyczących prywatności odwiedź <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
`;

const BASKETBALL_SHOTS_POLICY_PL = `
  <h1>Polityka prywatności dla {{appName}}</h1>
  <p>Ostatnia aktualizacja: 10 kwietnia 2024</p>

  <h2>Dzieci poniżej 13 lat</h2>
  <p>{{appName}} jest przeznaczona dla użytkowników w każdym wieku, w tym dzieci poniżej 13 lat.</p>

  <h2>Zbieranie danych</h2>
  <p>Aplikacja nie zbiera danych osobowych takich jak imię i nazwisko, adres e-mail, numer telefonu czy dokładna lokalizacja.</p>

  <h2>Reklamy</h2>
  <p>Aplikacja może zawierać reklamy zgodne z zasadami platformy.</p>

  <h2>Dane techniczne</h2>
  <p>Aplikacja może przetwarzać anonimowe dane techniczne (np. raporty błędów i dane wydajnościowe) niezbędne do poprawy stabilności i jakości działania.</p>

  <h2>Kontakt</h2>
  <p>Jeśli masz pytania dotyczące tej Polityki prywatności, odwiedź <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
`;

const BUBBLE_WORLD_POLICY_PL = `
  <h1>Polityka prywatności dla {{appName}}</h1>
  <p>Ostatnia aktualizacja: 10 kwietnia 2024</p>

  <h2>Dzieci poniżej 13 lat</h2>
  <p>{{appName}} jest przeznaczona dla użytkowników w każdym wieku, w tym dzieci poniżej 13 lat.</p>

  <h2>Zbieranie danych</h2>
  <p>Aplikacja nie zbiera danych osobowych takich jak imię i nazwisko, adres e-mail, numer telefonu czy dokładna lokalizacja.</p>

  <h2>Reklamy</h2>
  <p>Aplikacja może zawierać reklamy zgodne z zasadami platformy.</p>

  <h2>Dane techniczne</h2>
  <p>Aplikacja może przetwarzać anonimowe dane techniczne (np. raporty błędów i dane wydajnościowe) niezbędne do poprawy stabilności i jakości działania.</p>

  <h2>Zakupy</h2>
  <p>Zakupy są obsługiwane przez dostawcę platformy (Apple App Store / Google Play). Nie otrzymujemy Twoich danych płatniczych.</p>

  <h2>Kontakt</h2>
  <p>Jeśli masz pytania dotyczące tej Polityki prywatności, odwiedź <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>
`;

const MUSIC_COLOURS_POLICY_PL = `
  <h1>Polityka prywatności</h1>
  <p>{{appName}} nie zbiera ani nie śledzi danych osobowych.</p>

  <h2>Danych, których NIE zbieramy</h2>
  <ul>
    <li>Nie zbieramy imion i nazwisk, adresów e-mail, numerów telefonów, lokalizacji, kontaktów, identyfikatorów ani danych analitycznych.</li>
    <li>Nie używamy SDK reklamowych i nie śledzimy Cię między aplikacjami ani witrynami.</li>
  </ul>

  <h2>Co aplikacja robi lokalnie</h2>
  <ul>
    <li>Gra działa na Twoim urządzeniu.</li>
    <li>Jeśli dodasz własny soundtrack (Premium), plik audio pozostaje na Twoim urządzeniu i jest używany wyłącznie do odtwarzania muzyki i synchronizacji rozgrywki.</li>
  </ul>

  <h2>Zakupy</h2>
  <p>Zakupy Premium są obsługiwane przez Apple (StoreKit). Nie otrzymujemy Twoich danych płatniczych.</p>

  <h2>Kontakt</h2>
  <p>Jeśli masz pytania dotyczące prywatności, skontaktuj się z nami przez stronę: <a href="https://webaby.io" target="_blank" rel="noopener">webaby.io</a>.</p>

  <p>Ostatnia aktualizacja: styczeń 2026</p>
`;

const aiPolicy = (body: string) => `
  <h1>Polityka prywatności – {{appName}}</h1>
  ${body}
  <h2>Twoje prawa i kontakt</h2>
  <p>W sprawach dotyczących danych w aplikacji {{appName}} <a href="/pl#contact">napisz do Webaby</a>. Podaj nazwę aplikacji i opisz, z której funkcji korzystasz. Nie przesyłaj haseł ani danych innych osób.</p>
  <p>W zakresie przewidzianym przez RODO możesz poprosić o dostęp do danych, ich poprawienie, usunięcie, ograniczenie przetwarzania lub przeniesienie. Możesz też wnieść sprzeciw, wycofać udzieloną zgodę lub złożyć skargę do organu nadzorczego.</p>
`;

const AI_POLICIES_PL: Record<AiProductSlug, string> = {
  aiexamtutor: aiPolicy(`
    <p><strong>Ostatnia aktualizacja:</strong> 2 stycznia 2027 r. Polityka dotyczy strony aiexamtutor.webaby.io i aplikacji na Androida „Matura, Ósmoklasista bez Spiny”.</p>
    <p>Administratorem danych jest Webaby sp. z o.o., e-mail: <a href="mailto:contact@webaby.io">contact@webaby.io</a>. Nie wyświetlamy reklam, nie sprzedajemy danych i nie używamy narzędzi śledzących.</p>
    <h2>Nauka bez konta</h2>
    <p>Możesz wybrać egzamin i rozwiązywać zadania bez rejestracji. Postęp, odpowiedzi, notatki, ustawienia i historia czatu są zapisane na Twoim urządzeniu. Znikną, gdy usuniesz dane witryny lub aplikację.</p>
    <h2>Korepetytor AI i lektor</h2>
    <p>Gdy prosisz o pomoc, aplikacja wysyła na serwer pytanie, ostatnie wiadomości i dane o nauce potrzebne do odpowiedzi. Bez konta przetwarza je otwarty model językowy na serwerze używanym przez Webaby. Po zalogowaniu do portalu pytania przetwarza OpenAI, a tekst czytany przez lektora Google Cloud. Nagrania lektora mogą pozostać w pamięci podręcznej serwera. Nie zapisujemy rozmów w bazie na serwerze.</p>
    <p>Wystarczy treść zadania. Pomiń nazwisko, nazwę szkoły i dane innych osób. Dzienny limit pytań gościa liczymy za pomocą skrótu adresu IP i daty. Usuwamy go przy pierwszym pytaniu następnego dnia.</p>
    <p>AI może się mylić. Gdy zgłaszasz odpowiedź AI, zapisujemy jej treść, powód i komentarz, bez nazwy użytkownika i adresu IP. Zgłoszenia przechowujemy tak długo, jak są potrzebne do poprawy bezpieczeństwa.</p>
    <h2>Konto w portalu</h2>
    <p>Na serwerze przechowujemy nazwę użytkownika (nie musi być prawdziwa), skrót hasła, postęp w nauce i zeszyty – do usunięcia konta lub zeszytu.</p>
    <h2>Kamera, mikrofon i lekcje na żywo</h2>
    <p>Aplikacja prosi o dostęp dopiero wtedy, gdy włączasz kamerę lub mikrofon w lekcji na żywo albo robisz zdjęcie rozwiązania. Możesz odmówić i dalej się uczyć. Głos i obraz płyną bezpośrednio między uczestnikami i nie są nagrywane. Uczestnicy widzą też podane imię, tablicę i udostępniony arkusz. Tablica jest w pamięci serwera najwyżej 12 godzin od ostatniej aktywności. Do nawiązania połączenia używamy serwera STUN firmy Google, który widzi adres IP. W przeglądarce rozpoznawanie mowy może obsługiwać jej producent.</p>
    <h2>Przypomnienia i płatności</h2>
    <p>Jeśli włączysz przypomnienia, serwer przechowuje adres e-mail, numer telefonu albo identyfikator komunikatora oraz plan nauki do czasu prośby o usunięcie. Wiadomości dostarcza wybrana usługa: Resend, WhatsApp, Telegram lub Discord.</p>
    <p>Jeśli kupujesz Premium na stronie, płatność obsługuje Stripe. My przechowujemy identyfikator płatności, skrót kodu Premium i datę ważności. Nie widzimy danych karty. W aplikacji na Androida nie ma zakupów.</p>
    <h2>Dzienniki serwera</h2>
    <p>Adres IP, czas i adres zapytania oraz typ przeglądarki przechowujemy około 14 dni ze względów bezpieczeństwa.</p>
    <h2>Jak usunąć konto i dane</h2>
    <ol>
      <li>Otwórz aplikację albo <a href="https://aiexamtutor.webaby.io/">stronę Egzaminy bez Spiny</a> i zaloguj się.</li>
      <li>Wejdź w <strong>Ustawienia</strong> i znajdź kartę <strong>Usuń konto</strong>.</li>
      <li>Podaj hasło i wybierz <strong>Usuń na zawsze</strong>.</li>
    </ol>
    <p>Od razu usuwamy konto, postęp i kod dla rodzica. Jeśli uczysz się bez konta, w tym samym miejscu usuniesz dane z urządzenia. Gdy nie możesz się zalogować albo chcesz usunąć zeszyty, przypomnienia lub dane z kopii zapasowych, napisz na <a href="mailto:contact@webaby.io">contact@webaby.io</a> i podaj nazwę użytkownika. Odpowiemy najpóźniej w ciągu miesiąca.</p>
    <h2>Dzieci i młodzież</h2>
    <p>Aplikacja jest dla uczniów od 13. roku życia. Jeśli masz mniej niż 16 lat, konto, przypomnienia i lekcje na żywo uzgodnij z rodzicem lub opiekunem. Rodzic może poprosić nas o usunięcie danych dziecka.</p>
    <h2>Podstawa prawna i bezpieczeństwo</h2>
    <p>Dane potrzebne do działania usługi przetwarzamy, aby ją świadczyć (art. 6 ust. 1 lit. b RODO). Dzienniki, limity i zgłoszenia – ze względu na bezpieczeństwo, czyli nasz uzasadniony interes (lit. f). Przypomnienia, kamerę i mikrofon – za Twoją zgodą (lit. a). Dostawcy spoza Europejskiego Obszaru Gospodarczego mogą przetwarzać dane poza nim na podstawie mechanizmów przewidzianych w RODO. Połączenie jest szyfrowane, a haseł nie przechowujemy w jawnej postaci.</p>
  `),
  aideveloper: aiPolicy(`
    <h2>Wirtualny spacer</h2>
    <p>Wybór domu, piętra i wariantu wykończenia określa, które rzuty i wizualizacje zobaczysz. Podczas pobierania materiałów serwer otrzymuje adres IP i informacje o żądanym pliku.</p>
    <h2>Zapytanie o inwestycję</h2>
    <p>Gdy wysyłasz formularz, przekazujesz treść wiadomości i podane dane kontaktowe zespołowi inwestycji, aby mógł odpowiedzieć. Jeśli zespół korzysta z klasyfikacji AI, do modelu trafia treść zapytania po zamaskowaniu adresów e-mail, telefonów i linków. Nie wpisuj dodatkowych danych osobowych w treści.</p>
  `),
  'logopeda-assist': aiPolicy(`
    <h2>Konto specjalisty</h2>
    <p>Dane logowania służą do potwierdzenia tożsamości użytkownika i zapewnienia dostępu do narzędzi gabinetu.</p>
    <h2>Wyniki badań i rozmowy z AI</h2>
    <p>Asystent przetwarza wprowadzone obserwacje, wyniki badań i pytania, aby zaproponować ćwiczenia i plan terapii. Informacje o zdrowiu wymagają szczególnej ochrony. Pomijaj nazwiska, numery PESEL i inne dane pozwalające rozpoznać pacjenta.</p>
    <p>Rozmowa głosowa wymaga dostępu do mikrofonu w celu rozpoznania mowy. Uprawnienie możesz cofnąć w ustawieniach urządzenia lub przeglądarki.</p>
    <h2>Dane pacjenta</h2>
    <p>Jeśli pytanie dotyczy dokumentacji z wizyty, skontaktuj się bezpośrednio z gabinetem, który przeprowadził badanie.</p>
  `),
  'ai-cost': aiPolicy(`
    <h2>Konto i zapytania do modeli</h2>
    <p>Bramka wykorzystuje dane logowania do kontroli dostępu. Przesyła treść zapytania agenta do dostawcy wybranego modelu AI i przekazuje odpowiedź agentowi. Usuń z zapytań hasła, klucze API i zbędne dane osobowe.</p>
    <h2>Limity i koszty</h2>
    <p>Identyfikator agenta, wybrany model i liczba wykorzystanych tokenów pozwalają sprawdzić limity oraz obliczyć i wyświetlić koszty. Zapytaj administratora swojej organizacji, jakie modele są włączone i kto ma dostęp do raportów.</p>
  `),
};

export const POLICY_BY_SLUG_PL: Record<string, string> = {
  ...AI_POLICIES_PL,
  'abc-land': CHILDREN_DATA_SAFETY_POLICY_PL,
  'bubble-world': BUBBLE_WORLD_POLICY_PL,
  'basketball-shots': BASKETBALL_SHOTS_POLICY_PL,
  'music-colours': MUSIC_COLOURS_POLICY_PL
};



function normSlug(s?: string | null) {
  return (s ?? '').trim().toLowerCase().replace(/\u2013|\u2014/g, '-');
}

function normalizeHtmlPolicy(html: string): string {
  // If any CSS uses `white-space: pre-line/pre-wrap`, extra newlines from template literals
  // can turn into huge vertical gaps. This normalizes the string defensively.
  return (html ?? '')
    .replace(/\r\n?/g, '\n')
    // remove leading indentation introduced by template literal formatting
    .replace(/^\s+</gm, '<')
    // collapse 3+ blank lines into a single blank line
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();
}

export function tryPolicyPl(slug?: string | null): string | undefined {
  const s = normSlug(slug);
  const html = Object.hasOwn(POLICY_BY_SLUG_PL, s) ? POLICY_BY_SLUG_PL[s] : undefined;
  return html ? normalizeHtmlPolicy(html) : undefined;
}

export function getPolicyPlForSlug(slug?: string | null): string {
  const html = tryPolicyPl(slug) ?? PRIVACY_POLICY_PL;
  return normalizeHtmlPolicy(html);
}
