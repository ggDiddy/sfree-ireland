# SlotsFree.io — Īrijas Republika

11. versija — 80 HTML lapas. 50 spēļu lapas un studiju katalogs ir statiski. Atver dist/demos.js un maini tikai attiecīgās spēles URL. Izmanto publisku HTTPS demo saiti. Slepenās atslēgas nedrīkst ievietot klienta kodā. Ja partneris dod īslaicīgus parakstītus URL, būs vajadzīgs serveris.
Pragmatic Play izmanto astoņus publiskus demo palaidējus ar studijas noklusējuma valūtu. Hacksaw Gaming un Relax Gaming ielādē studijas lapu panelī. Saņemot partnera URL, izlabo arī norādes zem konkrētās spēles. Pārbaudi faktisko pieejamību Īrijā, privātuma un sīkdatņu prasības pirms palaišanas.
Mainot RTP, pārbaudi arī studijas tabulu un saiti uz rtp-calculator.html. Kalkulators darbojas eiro un apstrādā datus lokāli.

1. Atver atarhivēto mapi VS Code. Pārlūkā atver dist/index.html. Nav vajadzīgs npm vai serveris.
2. Sākumlapas kartītes ir index.html, izskats style.css un spēļu loģika app.js. Mainot noteikumus, atjauno arī varbūtības spēles lapā, kartītē un guide.html.
3. Pirms publiskas palaišanas pārbaudi Īrijā aktuālos noteikumus par demo spēlēm, vecuma ierobežojumiem un reklāmu ar vietējo speciālistu. Poga ir tikai pašapliecinājums. Pievieno vietnes uzturētāja identitāti, kontaktus, faktiskā hostinga datu apstrādes un privātuma informāciju.
4. Izvieto tikai dist saturu HTTPS hostinga saknē. Izvēlētā adrese ir https://www.slotsfree.io/ ar www. Novirzi adreses bez www un HTTP uz to. Ja hostings noņem .html, pielāgo iekšējās saites, canonical un sitemap.xml gala adresēm.
5. Pārbaudi telefona skatu, visas spēles un 404 atbildes. Verificē domēnu Google Search Console un Bing Webmaster Tools. Iesniedz https://www.slotsfree.io/sitemap.xml abos rīkos. Pārbaudi, vai hostings ļauj piekļūt Googlebot, Bingbot un OAI-SearchBot.
6. Katru nedēļu atlasi Ireland, salīdzini vaicājumus, lapas, impressions, clicks un CTR. Bing AI Performance atsevišķi skaties citētās adreses. Ja nav datu, vispirms pārbaudi indeksāciju.


## GoldenPlay

Aktīva affiliate saite sākumlapā pēc pirmās spēļu rindas un man-vs-ape.html zem demo. Atver index.html#partner vai man-vs-ape.html#partner. Pievienojot ?preview=partner pirms #partner, poga būs neaktīva.
Iestatījumi ir dist/partners.js sākumā. Lauks homepage kontrolē sākumlapu, games satur spēļu failu nosaukumus bez .html. Lauks enabled ar vērtību false izslēdz aktīvos izvietojumus. Saite ir marķēta ar sponsored nofollow noopener. Logo avots ir https://www.netopartners.com/review/goldenplay/.
Pirms publiskas palaišanas pārbaudi Īrijas mērķauditorijas atbilstību un operatora noteikumus. Kad pieejama apstiprināta noteikumu adrese, ievadi to laukā termsUrl. Tikmēr noteikumu poga ir paslēpta. Reklāmas izvietojums nenorāda uz konkrētas spēles pieejamību.

## Blogs

Satura rādītājs ir dist/blog.html. Astoņi raksti ir atsevišķi HTML faili. Ja publicē vēlāk, saskaņo redzamo datumu un JSON-LD datePublished ar īsto publicēšanas datumu. Būtiska labojuma gadījumā atjauno dateModified un pārbaudi avotus.
Sitemap.xml ir 72 adreses. Priekšskatījuma parametrus tajā neiekļauj.

## Vāki un katalogs

Visi 50 studiju vāki ir dist/covers. Failā cover-sources.csv norādīta spēle, studija, studijas lapa, attēla avots un lokālais fails. Pirms publiskas palaišanas pārbaudi, vai vienošanās aptver arī reklāmas materiālu glabāšanu un attēlošanu. Pārbaudi demo no Īrijas.
Katalogā ir 49 sloti un viena crash spēle. Četras vietējās demo spēles saglabātas atsevišķi. Meklēšana aptver visu katalogu, un poga Show more parāda līdz 12 papildu kartītēm. Spēļu secība ir statiska.

## Logo
Mapē dist/brand ir vietnes logo, ikonas un trīs studiju logo. Mapē design ir lielais PNG un SVG ar iestrādātu rastra ilustrāciju un teksta kontūrām, kā arī atsevišķs simbols.
Studiju logo avoti
- https://www.pragmaticplay.com/wp-content/themes/gp-theme-basic/libs/dist/images/PP-white-logo.svg
- https://www.hacksawgaming.com/games/donny.dough-og
- https://www.relax-gaming.com/static/img/logo.svg

## 8. versija
Filtri izmanto data-rates, data-vol un data-kind atribūtus index.html. Atjaunojot spēles, sinhronizē arī new-slots.html un popular-slots.html. Apskati ir casino-reviews.html un trīs atsevišķās lapās. Pirms palaišanas izlasi audit/slotsfree-seo-audits.md.

## 9. versija
GoldenPlay, Paddy Power un Betfair logo ir ievietoti kartītēs un individuālajos apskatos. Jauno attēlu avoti
- https://commons.wikimedia.org/wiki/File:Paddy_Power_logo.png
- https://en.wikipedia.org/wiki/File:Betfair_logo.svg
GoldenPlay izmanto esošo dist/goldenplay.png. Audita pārskats attiecas uz 8. versiju, bet seo-pages.csv ir atjaunots 9. versijai.

## 10. versija
Vietnes nosaukums ir SlotsFree.io. Galvenā adrese ir https://www.slotsfree.io/.

## 11. versija
Salīdzināšanas rīks ir compare-slots.html un compare.js. Datu lapa ir slot-rtp-data.html. RTP izmaiņu gadījumā atjauno arī salīdzinājumu un izveido jaunu datētu CSV. Mapē audit saglabāts 10. versijas vēsturiskais audits un 11. versijas seo-pages.csv. Izvieto tikai dist saturu.
