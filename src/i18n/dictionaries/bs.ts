import { bsChrome } from "@/i18n/chrome";
import { practiceSlugs } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/**
 * Bosanski (ijekavica, latinica). Turski tekst je izvorni; ništa novo se ne tvrdi.
 * O osobi se ne koriste rodno obilježeni glagolski oblici (turski tekst ih ne koristi).
 */
const slugs = practiceSlugs.bs;

export const bs: Dictionary = {
  chrome: bsChrome,
  back: "Povratak na početnu stranicu",
  media: {
    portraitAlt: "Portret Av. Zeynep Balkan u advokatskoj togi.",
    workspaceAlt: "Pravne knjige i kip Pravde (Temida) na kancelarijskom stolu.",
    bookCoverAlt:
      "Korice knjige Sosyal Medya Haberciliğinde Kişilik Hakkı İhlali. Autor: Av. Zeynep Balkan.",
  },
  seo: {
    homeTitle: "Balkan Hukuk Bürosu | Av. Zeynep Balkan, Istanbul Turska",
    home: "Balkan Hukuk Bürosu pruža pravno savjetovanje pojedincima i pravnim licima iz kancelarije u Beyoğlu, Istanbul.",
    founder:
      "Av. Zeynep Balkan: Pravni fakultet Univerziteta Yeditepe. Kancelarija Balkan Hukuk Bürosu osnovana je u Istanbulu 2022. godine.",
    practiceAreas:
      "Oblasti rada kancelarije Balkan Hukuk Bürosu u Istanbulu uključuju porodično, radno, krivično, nasljedno, pravo zakupa i privredno pravo.",
    publication:
      "Knjiga Av. Zeynep Balkan bavi se povredom prava ličnosti u novinarstvu na društvenim mrežama i važećim pravnim okvirom.",
    contact:
      "Kancelariju Balkan Hukuk Bürosu možete kontaktirati na adresi u Beyoğlu, Istanbul, telefonom ili e-poštom.",
  },
  hero: {
    location: "Istanbul · Turska",
    slogan: ["Pažnja u svakom koraku", "Briga u svakoj fazi"],
    intro:
      "Pružamo pravne usluge prilagođene potrebama svakog klijenta: brze, djelotvorne i usmjerene na rezultat.",
    about: "O nama",
    contact: "Kontakt",
  },
  approach: {
    kicker: "Kancelarija",
    title: "Naša vizija, misija i vrijednosti.",
    principles: [
      {
        title: "Vizija",
        text: "Biti predvodnička advokatska kancelarija koja snagu prava pretvara u strateška rješenja kojima se osigurava budućnost naših klijenata.",
      },
      {
        title: "Misija",
        text: "Pružamo pravne usluge prilagođene potrebama svakog klijenta: brze, djelotvorne i usmjerene na rezultat.",
      },
      {
        title: "Vrijednosti",
        text: "U svim pravnim postupcima njegujemo pristup koji se čvrsto oslanja na poštenje, nepristrasnost i etičke vrijednosti.",
      },
    ],
  },
  founder: {
    name: "Av. Zeynep Balkan",
    role: "Osnivač/ica",
    kicker: "Osnivač/ica",
    viewProfile: "Pogledajte profil",
    pageEyebrow: "O nama",
    summary:
      "Pravni fakultet Univerziteta Yeditepe završen je 2020. godine; prvo profesionalno iskustvo sticano je radom u raznim advokatskim kancelarijama još tokom studija. Nakon diplomiranja rad je nastavljen u advokatskim kancelarijama s dugom tradicijom, čime je profesionalno iskustvo prošireno. Potom je 2022. godine osnovana kancelarija Balkan Hukuk Bürosu. Sa sjedištem u Istanbulu, Zeynep Balkan pruža pojedincima i pravnim licima strateško i na rješenja usmjereno pravno savjetovanje.",
    facts: [
      { label: "Obrazovanje", value: "Pravni fakultet Univerziteta Yeditepe, 2020." },
      { label: "Magistarski studij", value: "Univerzitet Yeditepe, privatno pravo" },
      {
        label: "Publikacija",
        value: "Povreda prava ličnosti u novinarstvu na društvenim mrežama",
      },
      { label: "Oblasti rada", value: "Savjetovanje za pojedince i pravna lica" },
    ],
    sections: [
      {
        title: "Uloga u medijima: moderiranje",
        paragraphs: [
          "Pored advokatske prakse, moderiranje pravnih emisija „Hukuk Sohbetleri“ na televiziji Business Channel Türk i „Hukuk Saati“ na televiziji Yıldız En TV dio je profesionalnog iskustva Zeynep Balkan. To iskustvo snažan je pokazatelj sposobnosti da se pravne teme širokoj publici prenesu jasnim jezikom i da se djelotvorno komunicira.",
        ],
      },
      {
        title: "Oblasti stručnosti: pravo u digitalnom dobu",
        paragraphs: [
          "Karijeru Zeynep Balkan izdvaja povezivanje klasične pravne stručnosti s novim pravnim izazovima koje donosi digitalni svijet. Duboko pravno znanje stečeno tokom karijere spojeno je s jedinstvenim poznavanjem aktuelnih kretanja, osobito u oblasti tehnologije i medija. Magistarski studij privatnog prava na Univerzitetu Yeditepe okončan je tezom pod naslovom „Povreda prava ličnosti u novinarstvu na društvenim mrežama“. Taj rad učvršćuje duboko poznavanje medijskog prava, prava tehnologije, zaštite ličnih podataka i digitalne transformacije.",
        ],
      },
      {
        title: "Vizija i misija",
        paragraphs: [
          "Snažno analitičko razmišljanje te vještine pregovaranja i komunikacije usmjerene su na postizanje uspješnih ishoda u složenim pravnim postupcima. Pristup usmjeren na klijenta i pažnja prema detaljima imaju za cilj pouzdanu uslugu u mnogim oblastima prava.",
          "Djeluje se s vizijom koja nadilazi tradicionalnu pravnu praksu: klijentima se nudi ne samo pravna zaštita nego i strateška i preventivna konkurentska prednost. Pravni postupci ne smatraju se preprekom, nego ključnom polugom u ostvarivanju ciljeva klijenata.",
          "Bilo da je riječ o složenom privrednom ugovoru ili pitanju upravljanja reputacijom u digitalnom okruženju koje se brzo mijenja, u svakom slučaju su temeljna načela orijentacija na rješenja, transparentnost i vrhunske komunikacijske vještine. Cilj je rasteretiti klijente pravnih tereta i pružiti im pouzdanu osnovu da se usredotoče na druge oblasti svojih poslova ili života.",
        ],
      },
    ],
  },
  practice: {
    kicker: "Balkan Hukuk Bürosu",
    title: "Oblasti rada",
    intro: "Pouzdana adresa za vaše pravne potrebe.",
    more: "Prikaži sve",
    eyebrow: "Oblasti rada",
    others: "Ostale oblasti rada",
    areas: [
      {
        slug: slugs[0],
        title: "Izvršno i stečajno pravo",
        body: "Izvršno i stečajno pravo je pravna oblast koja uređuje naplatu potraživanja prinudnim izvršenjem i prinudno ispunjenje dužničkih odnosa. Izvršni postupci na osnovu sudske odluke i bez nje, postupci zaplijene, tužbe za poništenje prigovora, tužbe za utvrđenje nepostojanja duga, tužbe za povrat plaćenog te stečajni postupci i postupci konkordata među najčešćim su pitanjima u praksi. U tim postupcima i najmanja proceduralna greška može dovesti do gubitka prava koji se teško otklanja. Od faze prije izvršenja do faze naplate od velike su važnosti pravilno praćenje rokova, postupci dostave, postupci zaplijene i zakonitost faza prodaje. Svaki predmet pažljivo se razmatra uz poštivanje osjetljive ravnoteže između dužnika i povjerioca.",
      },
      {
        slug: slugs[1],
        title: "Porodično pravo",
        body: "Porodično pravo je pravna oblast koja se neposredno tiče najličnijih sfera života pojedinca i zahtijeva osjetljiv pristup. Postupci razvoda braka, povjeravanje djece na staranje, izdržavanje, naknada materijalne i nematerijalne štete, likvidacija bračnog imovinskog režima, sporovi o porijeklu djeteta, usvojenje i sporovi unutar porodice među najčešćim su pitanjima u praksi. Ti postupci nisu povezani samo s pravnom dimenzijom, nego i neposredno s ličnim i emocionalnim svijetom stranaka. Osobito je u sporovima u kojima su djeca stranke važno poštivati načelo najboljeg interesa djeteta. U porodičnopravnim sporovima svaki predmet razmatra se s velikom osjetljivošću radi zaštite prava stranaka, nenarušavanja prava ličnosti i zakonitog odvijanja postupka, a primjenjuje se pristup rada koji je u skladu s načelom tajnosti privatnog života.",
      },
      {
        slug: slugs[2],
        title: "Radno pravo",
        body: "Radno pravo je veoma dinamična i tehnička pravna oblast koja obuhvata cijeli proces od uspostavljanja do prestanka odnosa između radnika i poslodavca. Među najčešćim sporovima u ovoj oblasti su otpremnina i naknada za otkazni rok, prekovremeni rad, potraživanja po osnovu godišnjeg odmora, tužbe za vraćanje na posao, tvrdnje o neosnovanom otkazu, zahtjevi za naknadu štete zbog mobinga i tužbe za utvrđivanje radnog staža. Budući da radni život ima i ekonomsku i društvenu dimenziju, pravna ocjena u radnim sporovima nije samo obračun novčanih potraživanja. U svakom predmetu zajedno se razmatraju priroda ugovora o radu, stvarni raspored rada, iskazi svjedoka, platni spiskovi i sudska praksa kako bi se postupak vodio zdravo na pravnoj osnovi. Sve faze, od medijacije do završetka sudskog postupka, razmatraju se pažljivo, brižljivo i u svjetlu aktuelnih propisa.",
      },
      {
        slug: slugs[3],
        title: "Pravo zakupa",
        body: "Pravo zakupa je veoma široko primjenjivana pravna oblast koja uređuje odnos između zakupca i zakupodavca. Tužbe za iseljenje, utvrđivanje i prilagođavanje visine zakupnine, naplata potraživanja po osnovu zakupnine, iseljenje zbog docnje, iseljenje zbog potrebe i sporovi nastali kršenjem ugovora među najčešćim su vrstama predmeta u ovoj oblasti. Od izrade ugovora o zakupu do njegovog prestanka od velike je važnosti pravilno utvrđivanje prava i obaveza stranaka. Osobito zbog sporova o zakupu koji su posljednjih godina u porastu potrebno je pomno pratiti zakonske izmjene i svaki konkretan slučaj ocjenjivati u njegovim okolnostima. Postupanje u skladu s procedurom i sudskom praksom u postupcima iseljenja, određivanja zakupnine i potraživanjima pažljivo se vodi kako bi se spriječio gubitak prava.",
      },
      {
        slug: slugs[4],
        title: "Krivično pravo",
        body: "Krivično pravo je pravna oblast koja može proizvesti posljedice koje neposredno utiču na lične slobode, te stoga zahtijeva veliku pažnju i stručnost. Svi postupci u fazi istrage i krivičnog gonjenja, u kojima se učestvuje kao osumnjičeni, optuženi, oštećeni ili podnosilac prijave, zahtijevaju tehničko znanje i pažljivo ispitivanje. Zakonito prikupljanje dokaza, postupci uzimanja iskaza, mjere zaštite, pritvor i mjere sudske kontrole te pravilno korištenje pravnih lijekova najkritičnije su tačke krivičnog postupka. U tim postupcima svaki predmet razmatra se zasebno i detaljno radi utvrđivanja materijalne istine i djelotvornog ostvarivanja prava na odbranu.",
      },
      {
        slug: slugs[5],
        title: "Nasljedno pravo",
        body: "Nasljedno pravo je pravna oblast koja uređuje na koji način se imovina osobe nakon smrti prenosi na nasljednike i koja je neposredno povezana s porodičnim odnosima. Podjela nasljedstva, izdavanje rješenja o nasljeđivanju, fiktivno raspolaganje ostavioca (muris muvazaası), tužbe za smanjenje (tenkis), tužbe za ukidanje suvlasništva (izale-i şuyu), odricanje od nasljedstva i poništenje testamenta vrste su predmeta s kojima se u praksi često susreće. Sporovi u ovoj oblasti često mogu prerasti u porodične probleme koji traju godinama. Pravilno utvrđivanje prava na pokretnim i nepokretnim stvarima, ocjena zakonitosti volje ostavioca i zaštita prava nasljednika čine osnovu postupka. Zbog toga se svaki nasljedni predmet pažljivo razmatra, imajući u vidu i pravnu i ljudsku dimenziju.",
      },
      {
        slug: slugs[6],
        title: "Pravo nekretnina",
        body: "Pravo nekretnina je široka oblast koja obuhvata sve pravne poslove i sporove u vezi s nepokretnostima. Tužbe za poništenje upisa i upis u zemljišnu knjigu (tapiju), ukidanje suvlasništva, sporovi iz etažnog vlasništva, naknada za bespravno korištenje (ecrimisil), eksproprijacija, granični sporovi i tužbe zasnovane na stvarnim pravima na nepokretnostima najčešće su vrste sporova. Budući da nepokretnosti imaju visoku ekonomsku vrijednost, pravni poslovi u ovoj oblasti zahtijevaju veoma pažljivo ispitivanje. Zajedno se razmatraju zemljišni upisi, urbanistički status, stvarno korištenje i pravna historija radi zdravog vođenja postupka.",
      },
      {
        slug: slugs[7],
        title: "Potrošačko pravo",
        body: "Potrošačko pravo je pravna oblast koja uređuje sporove proizašle iz ugovora što se sklapaju u svakodnevnom životu i koja je usmjerena na zaštitu potrošača, osobito u slabijem položaju. Nesaobrazna roba i usluge, zahtjevi za povrat novca, sporovi u okviru garancije, pravo na odustanak, ugovori na daljinu, sporovi iz kreditnih ugovora i nepoštene ugovorne odredbe najčešći su sporovi u ovoj oblasti. U potrošačkim poslovima rokovi za podnošenje zahtjeva i formalni uslovi često su toliko važni da mogu dovesti do gubitka prava. Zbog toga se od samog početka spora pažljivo razmatraju procedure podnošenja zahtjeva, Arbitražni odbor za potrošače i sudski postupci.",
      },
      {
        slug: slugs[8],
        title: "Porezno pravo",
        body: "Porezno pravo je oblast koja preispituje zakonitost mjera oporezivanja koje država primjenjuje na osnovu javne vlasti i štiti prava poreskih obveznika. Porezne kazne, kazne za nepravilnosti i posebne nepravilnosti, kazne za porezni gubitak (vergi ziyaı), postupci utvrđivanja poreza, nalozi za plaćanje i tužbe za poništenje protiv tih mjera sporovi su s kojima se u ovoj oblasti često susreće. Provjera zakonitosti akata uprave jedna je od temeljnih garancija procesa oporezivanja. Rokovi dostave, rokovi za podnošenje tužbe i ocjena izvještaja o kontroli zahtijevaju veliko tehničko znanje. U svakom predmetu provodi se detaljno ispitivanje u svjetlu poreznih propisa i sudskih odluka.",
      },
      {
        slug: slugs[9],
        title: "Privredno pravo",
        body: "Privredno (trgovačko) pravo je široka i tehnička oblast koja obuhvata sve pravne odnose proizašle iz djelatnosti privrednih subjekata. Osnivanje društava, vlasničke strukture, privredni ugovori, tužbe za naplatu potraživanja, sporovi iz tekućeg računa, nelojalna konkurencija, sporovi o čekovima i mjenicama te postupci konkordata i stečaja često su pitanja u ovoj oblasti. U skladu s brzinom i složenom strukturom privrednog života, zdravo uspostavljanje pravne osnove društava od velike je važnosti za sprječavanje mogućih sporova. Zajedno se razmatraju poslovne knjige, ugovorni odnosi i volja stranaka, te se u svakom predmetu provodi pažljivo pravno ispitivanje. Na taj način nastoji se osigurati da se privredni odnosi nastave u skladu sa zakonom.",
      },
      {
        slug: slugs[10],
        title: "Pravo intelektualnog i industrijskog vlasništva",
        body: "Pravo intelektualnog i industrijskog vlasništva je pravna oblast usmjerena na zaštitu prava zasnovanih na intelektualnom radu, kao što su žigovi, patenti, dizajni i autorska prava. Povrede žigova, krivotvoreni proizvodi, neovlašteno korištenje, ugovori o licenci te povrede autorskih prava na društvenim mrežama i internetu najčešći su sporovi u ovoj oblasti. Danas, osobito zbog objava u digitalnom okruženju, povrede prava nastaju mnogo brže i u širem obimu. Utvrđivanje nositelja prava, obima povrede i puteva pravne zaštite razmatra se pažljivo, u njihovoj tehničkoj i pravnoj dimenziji.",
      },
      {
        slug: slugs[11],
        title: "Pravo informacionih tehnologija",
        body: "Pravo informacionih tehnologija je oblast koja uređuje pravni poredak digitalnog svijeta i koja s razvojem tehnologije svakim danom nalazi sve više primjene. Zaštita ličnih podataka, povrede prava ličnosti na društvenim mrežama, krivična djela počinjena putem interneta, zahtjevi za blokiranje pristupa, prijave za uklanjanje sadržaja, vršnjačko nasilje na internetu i digitalne prevare među najčešćim su temama ove oblasti. Pravne posljedice objava na digitalnim platformama mogu imati mnogo brži i širi učinak nego u klasičnim pravnim oblastima. Zbog toga je od velike važnosti zajedno ocijeniti tehničku osnovu i pravne propise te odrediti pravni put uzimajući u obzir i digitalnu dimenziju konkretnog slučaja.",
      },
    ],
  },
  publication: {
    eyebrow: "Publikacija",
    title: "Povreda prava ličnosti u novinarstvu na društvenim mrežama",
    author: "Av. Zeynep Balkan",
    description:
      "Objavljeno na turskom jeziku pod naslovom „Sosyal Medya Haberciliğinde Kişilik Hakkı İhlali“. U digitalnom svijetu društvene mreže ubrzavaju širenje vijesti, ali donose i ozbiljne probleme u vezi s pravom ličnosti. U tom okviru studija se bavi pravom ličnosti, novinarstvom na društvenim mrežama i vrijednostima u sukobu između ta dva pojma, s ciljem analize postojećeg pravnog okvira.",
    view: "Pogledajte publikaciju",
    bookPage: "Stranica knjige (turski)",
    storeUrl:
      "https://www.adalet.com.tr/sosyal-medya-haberciliginde-kisilik-hakki-ihlali-31383",
  },
  contact: {
    kicker: "Beyoğlu · Istanbul",
    title: "Kontaktirajte nas",
    intro:
      "Za detaljne informacije o našim uslugama i uslovima rada možete nas kontaktirati putem telefona, WhatsAppa ili e-pošte navedenih ispod.",
    address: "Adresa",
    phone: "Telefon",
    email: "E-pošta",
    sendEmail: "Pošaljite e-poruku",
    privacyNotice: "Obavijest o obradi ličnih podataka",
    breadcrumb: "Kontakt",
  },
  privacy: {
    eyebrow: "Pravno",
    title: "KVKK obavijest o zaštiti ličnih podataka",
    description:
      "U skladu s članom 10. Zakona br. 6698, ovom obavijesti objašnjava se kako se lični podaci obrađuju na ovoj web-stranici i putem ovdje navedenih kanala komunikacije.",
    updated: "10. oktobar 2026.",
    sections: [
      {
        id: "veri-sorumlusu",
        heading: "Kontrolor podataka",
        paragraphs: [
          "Kontrolor podataka je Av. Zeynep Balkan. Djelatnost se obavlja pod nazivom Balkan Hukuk Bürosu.",
        ],
      },
      {
        id: "kapsam",
        heading: "Obuhvat web-stranice",
        paragraphs: [
          "Web-stranica predstavlja kancelariju, oblasti rada i kontakt podatke. Ne postoje članstvo, kontakt-obrazac, prijava na newsletter, online plaćanje ni analitika posjetilaca. Sama web-stranica ne postavlja reklamne, analitičke ni marketinške kolačiće.",
          "Lični podaci obrađuju se kada posjetite web-stranicu, kada se vaše ime pojavi u Google recenziji objavljenoj na stranici ili kada kontaktirate kancelariju putem ovdje navedenog telefona, e-pošte ili WhatsAppa.",
        ],
      },
      {
        id: "veriler",
        heading: "Obrađivani podaci i pravni osnov",
        paragraphs: [
          "Kada otvorite stranicu, mogu nastati tehnički zapisi, kao što su vaša IP adresa, vrijeme veze, tražena stranica i podaci o pregledniku, potrebni da bi server uspostavio vezu. Ti zapisi obrađuju se radi pružanja i sigurnosti web-stranice i sprječavanja zloupotrebe. Pravni osnov je član 5. stav 2. tačka (f) Zakona. Zapisi se ne koriste u marketinške svrhe.",
          "Na stranici nema obrasca. Ako nazovete telefonom, pošaljete e-poštu ili napišete putem WhatsAppa, ime, broj telefona, e-adresa i sadržaj poruke koje podijelite obrađuju se radi razumijevanja vašeg zahtjeva i odgovora na njega. Ako treba uspostaviti odnos punomoći ili savjetovanja, pravni osnov je član 5. stav 2. tačka (c) Zakona. Ako se odnos neće uspostaviti, podaci se zadržavaju samo onoliko koliko je potrebno za okončanje zahtjeva, na osnovu tačke (f) istog stava.",
          "Posebne kategorije ličnih podataka koje sami navedete u poruci obrađuju se samo radi razmatranja tog zahtjeva i u okviru uslova iz člana 6. Zakona. Dokumente koji predstavljaju profesionalnu tajnu klijenta podijelite tek nakon uspostave odnosa. Stranica ne prima otpremljene datoteke i ne snima razgovore.",
          "Javno podijeljene recenzije na Google profilu poslovanja prikazuju se na stranici s imenom autora recenzije i tekstom recenzije. Pravni osnov su tačke (d) i (f) člana 5. stav 2. Zakona. Možete zatražiti uklanjanje recenzije sa stranice.",
        ],
      },
      {
        id: "harita",
        heading: "Karta",
        paragraphs: [
          "Karta se ne učitava prilikom otvaranja stranice. Ako odaberete učitavanje karte, prikaz dolazi putem Google Maps; vaša IP adresa prosljeđuje se Googleu, a Google može postaviti kolačiće. Veza „Otvorite na karti“ vodi vas na Googleovu vlastitu stranicu. Ako ne odaberete ove korake, stranica se zbog karte ne povezuje s Googleom.",
        ],
      },
      {
        id: "aktarim",
        heading: "Primaoci podataka",
        paragraphs: [
          "Tehnički zapisi mogu se čuvati na serveru pružaoca usluge hostinga na kojem se stranica nalazi.",
          "E-adresa je na usluzi Gmail. Poruka koju pošaljete na tu adresu obrađuje se u Googleovoj infrastrukturi radi dostave i pohrane i može biti prenesena u inostranstvo. Ako pišete putem WhatsAppa, poruka nastaje u infrastrukturi kompanije Meta; stranica ne preuzima tu prepisku na vlastiti server.",
          "Ako učitate kartu ili otvorite vezu Google Maps, podaci o vašoj vezi odlaze Googleu. Kada je to zakonom obavezno, podaci se mogu dostaviti nadležnim javnim organima i pravosudnim tijelima.",
          "Prijenos u inostranstvo podliježe članu 9. Zakona.",
        ],
      },
      {
        id: "saklama",
        heading: "Čuvanje",
        paragraphs: [
          "Tehnički zapisi čuvaju se onoliko koliko je potrebno za funkcionisanje usluge hostinga. Zapisi o komunikaciji čuvaju se onoliko koliko je potrebno za okončanje zahtjeva. Ako nastane odnos punomoći ili savjetovanja, podaci u spisu čuvaju se tokom rokova zastare i čuvanja koji proizlaze iz Zakona o advokaturi, pravila profesije Unije turskih advokatskih komora i drugih relevantnih propisa. Po isteku roka podaci se brišu, uništavaju ili anonimiziraju.",
        ],
      },
      {
        id: "vekalet",
        heading: "Spis po punomoći",
        paragraphs: [
          "U postupcima sa spisom koji su nužni za uspostavu, ostvarivanje ili zaštitu nekog prava, obaveza informisanja ne primjenjuje se na osnovu člana 28. stav 2. Zakona. Ova obavijest odnosi se na posjetu web-stranici i zahtjeve koji ne spadaju u taj obuhvat. Profesionalna tajna iz člana 36. Zakona o advokaturi ostaje sačuvana.",
        ],
      },
    ],
    rightsHeading: "Vaša prava",
    rightsIntro: "Obraćanjem kontroloru podataka na osnovu člana 11. Zakona možete:",
    rights: [
      "Saznati da li se vaši lični podaci obrađuju",
      "Zatražiti informacije ako su podaci obrađeni",
      "Saznati svrhu obrade i koriste li se u skladu sa svrhom",
      "Saznati treća lica kojima se podaci prenose u zemlji ili inostranstvu",
      "Zatražiti ispravku ako su nepotpuni ili netačno obrađeni",
      "Zatražiti brisanje ili uništenje u okviru uslova iz člana 7. Zakona",
      "Zatražiti da se ispravka, brisanje ili uništenje saopće trećim licima kojima su podaci preneseni",
      "Uložiti prigovor na ishod nepovoljan po vas koji nastane isključivo analizom podataka automatiziranim sistemima",
      "Zatražiti naknadu štete ako nastane šteta zbog nezakonite obrade",
    ],
    application: [
      "Ova prava možete ostvariti pisanim putem na adresi kancelarije, u skladu s Saopćenjem o postupku i načelima obraćanja kontroloru podataka. Možete se obratiti i s e-adrese koju ste ranije prijavili kancelariji i koja se nalazi u našim evidencijama. Može se zatražiti provjera vašeg identiteta.",
      "Zahtjev se okončava u najkraćem roku prema svojoj prirodi, a najkasnije u roku od trideset dana. Ako postupanje iziskuje poseban trošak, može se tražiti naknada prema tarifi Odbora za zaštitu ličnih podataka.",
      "U slučaju odbijanja zahtjeva, nedovoljnog odgovora ili izostanka odgovora u roku možete uložiti pritužbu Odboru za zaštitu ličnih podataka u roku od trideset dana od saznanja za odgovor, a u svakom slučaju u roku od šezdeset dana od dana podnošenja zahtjeva.",
    ],
    updatedNote:
      "Ovaj tekst napisan je {date} u skladu s funkcionisanjem web-stranice na taj datum.",
    translationNote:
      "Ovo je prevod radi lakšeg razumijevanja. U slučaju razlika mjerodavan je tekst na turskom jeziku.",
  },
  structured: {
    description:
      "Balkan Hukuk Bürosu pruža pravno savjetovanje pojedincima i pravnim licima iz kancelarije u Beyoğlu, Istanbul.",
    founderJobTitle: "Advokat",
    homeBreadcrumb: "Početna",
    alumniOf: "Pravni fakultet Univerziteta Yeditepe",
  },
};
