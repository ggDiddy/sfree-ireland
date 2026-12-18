# SlotsFree.io tehniskais SEO audits
18.12.2026 · Īrija · angļu valoda · 10. versija

**Pareizais domēns ir https://www.slotsfree.io/.** Projekta 78 lapās, sitemap un robots.txt ir iestatīta šī adrese. Publiskajā adresē pārbaudes brīdī redzama Namecheap domēna stāvvieta. DNS un hostinga konfigurācija nav mainīta.

## P0 · Publiskā domēna pārbaude

| Pieprasījums | Atbilde |
|---|---|
| http://slotsfree.io/ | 302 uz http://www.slotsfree.io/ |
| http://www.slotsfree.io/ | 301 uz https://www.slotsfree.io/ |
| https://slotsfree.io/ | Pārbaudes vidē savienojums neizdevās. Starpniekserveris atgrieza 503. Jāpārbauda atkārtoti |
| https://www.slotsfree.io/ | 200 ar Namecheap stāvvietas saturu |
| https://www.slotsfree.io/studios.html | 404 |
| https://www.slotsfree.io/robots.txt | 404 |
| https://www.slotsfree.io/sitemap.xml | 404 |
| https://www.slotsfree.io/missing-page-test-20261218 | 404, gaidītais rezultāts |

1. Namecheap kontā pārbaudi aktīvos nameserver ierakstus.
2. Izvēlētajā publiskajā hostingā ievieto dist saturu un pievieno domēnu. Aktīvā DNS pārvaldnieka panelī izmanto konkrētā hostinga norādītos ierakstus. Saglabā e-pasta MX un verifikācijas TXT ierakstus. Privātā priekšskatījuma URL nav DNS mērķis.
3. Pārbaudi TLS abiem resursdatoriem. Novirzi HTTP, adreses bez www un /index.html ar vienu 301 vai 308 soli uz attiecīgo HTTPS adresi ar www. Saglabā ceļu un parametrus. Ja hostings obligāti noņem .html, pirms palaišanas vienlaikus pielāgo saites, canonical, Open Graph, JSON-LD un sitemap.
4. Pārbaudi visas 78 sitemap adreses ar GET. Katrai jāatgriež atbilstošs saturs ar 200, bez autentifikācijas, noindex vai X-Robots-Tag ierobežojuma. Neesošai lapai jāatgriež 404 vai 410. Pārbaudi publiskos robots.txt un sitemap.xml vēlreiz.

## P1 · Koda un iekšējo saišu audits

Pārbaudīti visi izplatīšanas mapes HTML faili, lokālie resursi, saites un fragmenti, XML un JSON-LD sintakse. Saites skaitītas pēc unikāla HTML mērķa katrā avota lapā, ignorējot parametrus un fragmentus. Dati katrai adresei atrodami seo-pages.csv.

| Pārbaude | Rezultāts |
|---|---|
| Vietnes karte | 78 unikālas adreses sakrīt ar 78 canonical vērtībām |
| Atrodamība | 66 lapas viena klikšķa attālumā, 11 divu klikšķu attālumā, 1 sākumlapa |
| Saites | 1270 avota un mērķa pāri, 0 bojātu lokālo atsauču |
| Virsraksti | Katrai lapai viens H1, unikāls title un unikāls apraksts. Garākais title 75 rakstzīmes, apraksts 150 |
| Valoda un mobilais skats | 78 lapās en-IE un viewport. Atsevišķu valodu versiju nav |
| Strukturētie dati | 157 nolasāmi JSON-LD bloki, 77 BreadcrumbList ar pārbaudītiem mērķiem. Google rich results atbilstība vēl jāpārbauda |
| Attēli | 508 img elementi ar izmēriem un alt. 316 izmanto lazy loading. Dekoratīviem attēliem ir tukšs alt |
| Spēles | 50 lokāli vāki un 50 konfigurētas demo adreses. Ārējo iframe darbība Īrijā nav pārbaudīta |
| JavaScript | Visi 3 faili izturēja sintakses pārbaudi. HTML satur saites uz spēlēm arī pirms JS izpildes |
| Affiliate | GoldenPlay saitei saglabāts sponsored nofollow noopener. Klikšķi un komisijas netika testētas |

Atjaunoti spēļu meta apraksti, attēlu proporcijas, Open Graph, navigācija, strukturētie dati un sitemap. Novērsta kļūda, kur oriģinālo demo filtri varēja paslēpt studiju spēļu kartītes. Filtri nemaina URL. Kalkulatora RTP parametri izmanto pamata lapas canonical.

Pārlūka tests ar Donny Dough OG, 94–96% diapazonu (96% izslēgti), Medium un Paylines parādīja vienu spēli ar 94%. Pārejot uz Low, rezultātu nebija. Atiestatīšana atjaunoja 12 no 50 kartītēm.

## P1 · Ārējās atsauces un uzticamība

Ārējās atsauces un filtri pārbaudīti 8. versijā. Šajā versijā tie nav mainīti.

Pārbaudītas 69 unikālas statiskas HTTPS atsauces ar HEAD un atkārtotu GET pie 405. 63 atgrieza 200. Sešas atgrieza 403 no pārbaudes vides. Tās ir SlotCatalog, trīs Paddy Power un divas Betfair atsauces. Tās ir jāpārbauda parastā pārlūkā no mērķa tirgus. Statuss viens pats neapstiprina satura pareizību. Skatīt external-links.csv. Affiliate izsekošanas un demo adreses šajā testā netika pieprasītas.

Pirms publiskas palaišanas pārbaudi GoldenPlay noteikumus Īrijai un reklāmas atbilstību. partners.js laukā termsUrl vēl nav adreses. Vietnē pievieno reālos izdevēja kontaktus un pārskati hostinga privātuma informāciju. Apskati ir dokumentu analīze. Popular Slots ir 18. decembrī pārbaudīta ārēja izlase. Regulāri pārskati avotu, secību un datumu.

## P2 · Pēc domēna pieslēgšanas

- Google Search Console un Bing Webmaster Tools verificē domēnu, iesniedz sitemap un pārbaudi sākumlapu, apskatu, spēli un bloga rakstu. Salīdzini deklarēto un izvēlēto canonical. Pārbaudi meklētāju un OAI-SearchBot piekļuvi arī hostinga līmenī.
- Mobilajā un datora režīmā pārbaudi PageSpeed Insights, īpaši LCP, INP un CLS. Lielākais spēles vāks fender-bender-clusterbreaker.png ir 633 900 baitu. Izvērtē mazākus WebP variantus. Pārbaudi kešatmiņu, Brotli vai gzip un ārējo paneļu ietekmi pēc atvēršanas. CSV gzip kolonna ir simulēts HTML izmērs.
- Rich Results Test pārbaudi Article, BlogPosting un BreadcrumbList. Salīdzini klikšķus un lapu indeksāciju Īrijā pēc 7 un 28 dienām.
- Šajā auditā nebija pieejami Search Console, Bing, servera žurnāli, reālo lietotāju Core Web Vitals, publiskā projekta mobilie mērījumi un gala hostinga atbildes. Indeksācija un pozīcijas nav apstiprinātas.

## Tehniskās atsauces

[Google saites](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) · [OpenAI roboti](https://platform.openai.com/docs/bots)
