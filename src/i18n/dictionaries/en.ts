import { enChrome } from "@/i18n/chrome";
import { practiceSlugs } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/**
 * İngilizce metinler. Türkçe metnin karşılığıdır; yeni iddia eklenmez.
 * Kişi hakkında cinsiyet belirten zamir kullanılmaz (Türkçe metin de kullanmaz).
 */
const slugs = practiceSlugs.en;

export const en: Dictionary = {
  chrome: enChrome,
  back: "Back to the home page",
  media: {
    portraitAlt: "Portrait of Av. Zeynep Balkan in a lawyer’s robe.",
    workspaceAlt: "Law books and a statue of Justice (Themis) on an office desk.",
    bookCoverAlt:
      "Cover of the book Sosyal Medya Haberciliğinde Kişilik Hakkı İhlali. Author: Av. Zeynep Balkan.",
  },
  seo: {
    homeTitle: "Balkan Hukuk Bürosu | Av. Zeynep Balkan, Istanbul Türkiye",
    home: "Balkan Hukuk Bürosu provides legal consultancy to individual and corporate clients from its office in Beyoğlu, Istanbul.",
    founder:
      "Av. Zeynep Balkan graduated from Yeditepe University Faculty of Law and founded Balkan Hukuk Bürosu in Istanbul in 2022.",
    practiceAreas:
      "The practice areas of Balkan Hukuk Bürosu in Istanbul include family, employment, criminal, inheritance, lease and commercial law.",
    publication:
      "The book by Av. Zeynep Balkan examines the violation of personality rights in social media journalism and the current legal framework.",
    contact:
      "You can reach Balkan Hukuk Bürosu at its address in Beyoğlu, Istanbul, by telephone or by e-mail.",
  },
  hero: {
    location: "Istanbul · Türkiye",
    slogan: ["Attention at every step", "Care at every stage"],
    intro:
      "We provide legal services tailored to each client’s needs: prompt, effective and results-oriented.",
    about: "About us",
    contact: "Contact",
  },
  approach: {
    kicker: "Firm",
    title: "Our vision, mission and values.",
    principles: [
      {
        title: "Vision",
        text: "To be a pioneering law office that turns the power of law into strategic solutions that safeguard our clients’ future.",
      },
      {
        title: "Mission",
        text: "We provide legal services tailored to each client’s needs: prompt, effective and results-oriented.",
      },
      {
        title: "Values",
        text: "In every legal process we hold to an approach that is strictly bound to honesty, impartiality and ethical values.",
      },
    ],
  },
  founder: {
    name: "Av. Zeynep Balkan",
    role: "Founder",
    kicker: "Founder",
    viewProfile: "View profile",
    pageEyebrow: "About us",
    summary:
      "Zeynep Balkan graduated from Yeditepe University Faculty of Law in 2020. During student years, Balkan worked at various law firms and began gaining professional experience before graduating. After graduating, Balkan worked as a lawyer at several long-established law firms and built on that experience. In 2022 Balkan then founded Balkan Hukuk Bürosu. Based in Istanbul, Balkan provides strategic and solution-oriented legal consultancy to individual and corporate clients.",
    facts: [
      { label: "Education", value: "Yeditepe University Faculty of Law, 2020" },
      { label: "Master’s degree", value: "Yeditepe University, Private Law" },
      {
        label: "Publication",
        value: "Violation of Personality Rights in Social Media Journalism",
      },
      { label: "Fields of work", value: "Individual and corporate consultancy" },
    ],
    sections: [
      {
        title: "Role in the Media: Moderation",
        paragraphs: [
          "Alongside legal practice, Balkan has served as moderator of the legal programmes “Hukuk Sohbetleri” on Business Channel Türk TV and “Hukuk Saati” on Yıldız En TV. This experience is a strong indication of the ability to convey legal subjects to wide audiences in clear language and to communicate effectively.",
        ],
      },
      {
        title: "Areas of Expertise: Law in the Digital Age",
        paragraphs: [
          "Zeynep Balkan’s career stands out for combining classical legal expertise with the new legal challenges brought by the digital world. Balkan brings together the deep legal knowledge gained over the years with a unique command of current developments, particularly in technology and media. Balkan completed a master’s degree in private law at Yeditepe University with a thesis titled “Violation of Personality Rights in Social Media Journalism.” This work reinforces Balkan’s in-depth knowledge of media law, technology law, personal data protection and digital transformation.",
        ],
      },
      {
        title: "Vision and Mission",
        paragraphs: [
          "Focused on achieving successful outcomes in complex legal processes through strong analytical thinking, negotiation and communication skills, Balkan aims to provide a reliable service in many areas of law through a client-focused approach and attention to detail.",
          "Going beyond traditional legal practice, Balkan acts with the vision of offering clients not only legal protection but also a strategic and preventive competitive advantage. Balkan sees legal processes not as an obstacle but as a critical lever in helping clients reach their goals.",
          "Whether it is a complex commercial contract or a reputation management issue in the fast-changing digital environment, Balkan has made solution-orientation, transparency and superior communication skills a core principle in every case. The aim is to lighten clients’ legal burdens while providing a reliable foundation so that they can focus on other areas of their business or lives.",
        ],
      },
    ],
  },
  practice: {
    kicker: "Balkan Hukuk Bürosu",
    title: "Practice Areas",
    intro: "A trusted address for your legal needs.",
    more: "See all",
    eyebrow: "Practice Areas",
    others: "Other practice areas",
    areas: [
      {
        slug: slugs[0],
        title: "Enforcement and Bankruptcy Law",
        body: "Enforcement and bankruptcy law is the branch of law that governs the collection of receivables through compulsory enforcement and the compulsory performance of debt relationships. Enforcement proceedings with and without a court judgment, attachment procedures, actions for annulment of objection, actions for a declaration of non-liability, restitution actions, and bankruptcy and concordat processes are among the most common matters in practice. In these processes even the smallest procedural error can lead to losses of rights that are hard to remedy. From the stage before enforcement to the collection stage, accurate tracking of time limits, notification procedures, attachment procedures and the lawfulness of the sale stages are of great importance. Each file is assessed carefully, with the delicate balance between debtor and creditor in mind.",
      },
      {
        slug: slugs[1],
        title: "Family Law",
        body: "Family law is a branch of law that directly affects the most private spheres of individuals and must be conducted with sensitivity. Divorce cases, custody, alimony, pecuniary and non-pecuniary damages, liquidation of the matrimonial property regime, filiation cases, adoption and intra-family disputes are among the matters most frequently encountered in practice. These processes are connected not only to their legal dimension but also directly to the personal and emotional worlds of the parties. In disputes involving children in particular, observing the principle of the best interests of the child is of great importance. In family law cases, each file is handled with great sensitivity in order to protect the parties’ rights, avoid harm to personality rights and ensure that the process proceeds in accordance with the law, and a working approach consistent with the principle of privacy of private life is adopted.",
      },
      {
        slug: slugs[2],
        title: "Employment Law",
        body: "Employment law is a highly dynamic and technical branch of law that covers the whole process from the establishment to the termination of the relationship between employee and employer. The most common disputes in this field include severance and notice pay, overtime, annual leave receivables, reinstatement cases, claims of unjust termination, compensation claims arising from mobbing, and cases for the determination of service. Because working life has both economic and social dimensions, the legal assessment of employment disputes is not merely a matter of calculating monetary claims. In each file, the nature of the employment contract, the actual working arrangement, witness statements, payroll records and case law are assessed together so that the process is conducted soundly on a legal basis. All stages, from mediation to the end of the lawsuit, are handled with attention, care and in light of current legislation.",
      },
      {
        slug: slugs[3],
        title: "Lease Law",
        body: "Lease law is a very widely applied field of law governing the relationship between tenant and landlord. Eviction cases, determination and adjustment of rent, collection of rent receivables, eviction for default, eviction for need and disputes arising from breach of contract are among the most common types of cases in this field. From the preparation of the lease agreement to its termination, correctly determining the rights and obligations of the parties is of great importance. Because of rent disputes that have increased in recent years in particular, current legislation must be followed closely and each concrete case assessed under its own circumstances. Eviction processes, the determination of rent and receivable claims are handled meticulously, in line with procedure and case law, in order to prevent loss of rights.",
      },
      {
        slug: slugs[4],
        title: "Criminal Law",
        body: "Criminal law is a field that can produce consequences directly affecting personal liberty and therefore requires great care and expertise. All processes in the investigation and prosecution stages, in which one takes part as suspect, defendant, victim or complainant, require technical knowledge and careful examination. Lawful collection of evidence, statement-taking procedures, protective measures, arrest and judicial control practices, and the correct use of legal remedies are the most critical points of criminal proceedings. In these processes each file is handled individually and in detail, with the aim of uncovering the material truth and exercising the right of defence effectively.",
      },
      {
        slug: slugs[5],
        title: "Inheritance Law",
        body: "Inheritance law is a branch of law that regulates how a person’s estate passes to the heirs after death and is directly connected with family relations. Division of the estate, obtaining a certificate of inheritance, sham transfers by the decedent (muris muvazaası), reduction actions, actions for the termination of co-ownership (izale-i şuyu), renunciation of the estate and annulment of wills are among the types of cases frequently encountered in practice. Disputes in this field can often turn into family problems spanning many years. Correctly determining the rights over movable and immovable property, assessing the lawfulness of the decedent’s will and protecting the rights of heirs form the basis of the process. For this reason each inheritance file is handled carefully, with both its legal and human dimensions in mind.",
      },
      {
        slug: slugs[6],
        title: "Real Estate Law",
        body: "Real estate law is a broad field covering all legal transactions and disputes concerning immovable property. Actions for the cancellation of title deeds and registration, termination of co-ownership, disputes arising from condominium ownership, compensation for unauthorised use (ecrimisil), expropriation, boundary disputes and cases based on rights in rem over immovables are the most common types of case. Because immovables have high economic value, legal transactions here require very careful examination. Title deed records, zoning status, actual use and legal history are assessed together with the aim of conducting the process soundly.",
      },
      {
        slug: slugs[7],
        title: "Consumer Law",
        body: "Consumer law is a branch of law that regulates disputes arising from contracts entered into in daily life and aims to protect the consumer, who is in a weaker position in particular. Defective goods and services, refund claims, disputes within the scope of warranty, the right of withdrawal, distance sales contracts, disputes concerning credit agreements and unfair terms are the most common disputes in this field. In consumer matters, application deadlines and formal requirements are often important enough to cause loss of rights. For this reason, from the beginning of the dispute, application procedures, the Consumer Arbitration Committee and litigation processes are assessed carefully.",
      },
      {
        slug: slugs[8],
        title: "Tax Law",
        body: "Tax law is a field that reviews the lawfulness of taxation measures that the state applies on the basis of public power and protects taxpayers’ rights. Tax penalties, irregularity and special irregularity penalties, tax loss penalties, assessment procedures, payment orders and annulment actions filed against these measures are disputes frequently encountered in this field. Review of the lawfulness of administrative acts is one of the most fundamental safeguards of the taxation process. Notification periods, time limits for filing a lawsuit and the assessment of inspection reports require great technical knowledge. A detailed examination is carried out in each file in light of tax legislation and judicial decisions.",
      },
      {
        slug: slugs[9],
        title: "Commercial Law",
        body: "Commercial law is a broad and technical field covering all legal relationships arising from the activities of commercial enterprises. Company formations, partnership structures, commercial contracts, receivable cases, current account disputes, unfair competition, cases concerning cheques and promissory notes, and concordat and bankruptcy processes are among the matters frequently encountered in this field. In line with the speed and complex structure of commercial life, establishing companies’ legal infrastructure soundly is of great importance for preventing potential disputes. Commercial books, contractual relationships and the intentions of the parties are assessed together, and a careful legal examination is carried out in each file. The aim is thus to ensure that commercial relationships continue in accordance with the law.",
      },
      {
        slug: slugs[10],
        title: "Intellectual and Industrial Property Law",
        body: "Intellectual and industrial property law is a branch of law aimed at protecting rights based on intellectual labour, such as trademarks, patents, designs and copyright. Trademark infringements, counterfeit products, unauthorised use, licence agreements, and copyright infringements on social media and the internet are the most common disputes in this field. Today, particularly because of posts made in the digital environment, infringements occur much faster and more widely. The processes of determining ownership of rights, the extent of the infringement and the legal means of protection are handled carefully in both their technical and legal dimensions.",
      },
      {
        slug: slugs[11],
        title: "Information Technology Law",
        body: "Information technology law is a field that provides the legal order of the digital world and finds more areas of application every day as technology develops. Protection of personal data, personality rights violations arising from social media, crimes committed over the internet, requests for blocking access, content removal applications, cyberbullying and digital fraud are among the most common subjects of this field. The legal consequences of posts made on digital platforms can have a much faster and wider impact than in classical fields of law. For this reason, assessing the technical infrastructure and the legal regulations together, and determining the legal path with the digital dimension of the concrete case also in mind, is of great importance.",
      },
    ],
  },
  publication: {
    eyebrow: "Publication",
    title: "Violation of Personality Rights in Social Media Journalism",
    author: "Av. Zeynep Balkan",
    description:
      "Published in Turkish as “Sosyal Medya Haberciliğinde Kişilik Hakkı İhlali”. In the digitalising world, social media increases the speed at which news spreads but also brings with it serious problems concerning personality rights. Within this framework, the study aims to analyse the current legal framework by addressing personality rights, social media journalism and the conflicting values between these two concepts.",
    view: "View the publication",
    bookPage: "Page of the book (Turkish)",
    storeUrl:
      "https://www.adalet.com.tr/sosyal-medya-haberciliginde-kisilik-hakki-ihlali-31383",
  },
  contact: {
    kicker: "Beyoğlu · Istanbul",
    title: "Get in Touch",
    intro:
      "For detailed information about our services and working terms, you can reach us by telephone, WhatsApp or e-mail below.",
    address: "Address",
    phone: "Telephone",
    email: "E-mail",
    sendEmail: "Send an e-mail",
    privacyNotice: "Notice on the processing of personal data",
    breadcrumb: "Contact",
  },
  privacy: {
    eyebrow: "Legal",
    title: "KVKK Privacy Notice",
    description:
      "Under Article 10 of Law No. 6698, this notice explains how personal data is processed on this website and through the communication channels listed here.",
    updated: "10 October 2026",
    sections: [
      {
        id: "veri-sorumlusu",
        heading: "Data controller",
        paragraphs: [
          "The data controller is Av. Zeynep Balkan. The activity is carried out under the name Balkan Hukuk Bürosu.",
        ],
      },
      {
        id: "kapsam",
        heading: "Scope of the website",
        paragraphs: [
          "The site presents the firm, its practice areas and its contact information. There is no membership, contact form, newsletter registration, online payment or visitor analytics. The site itself does not place advertising, analytics or marketing cookies.",
          "Personal data is processed when you visit the site, when your name appears in a Google review published on the site, or when you contact the firm by the telephone, e-mail or WhatsApp channels listed here.",
        ],
      },
      {
        id: "veriler",
        heading: "Data processed and legal basis",
        paragraphs: [
          "When you open a page, technical records may be created, such as your IP address, the time of the connection, the page requested and browser information, so that the server can establish the connection. These records are processed for providing and securing the site and preventing its misuse. The legal basis is Article 5(2)(f) of the Law. The records are not used for marketing.",
          "The site has no form. If you call, send an e-mail or write on WhatsApp, the name, telephone number, e-mail address and message content you share are processed in order to understand your request and reply to you. If an attorney–client or consultancy relationship is to be established, the legal basis is Article 5(2)(c) of the Law. If no relationship will be established, the data is kept only for the period necessary to conclude the request, on the basis of subparagraph (f) of the same paragraph.",
          "Special categories of personal data that you include in your message on your own initiative are handled only to assess this request and within the conditions of Article 6 of the Law. Please share documents that constitute client confidentiality only after a relationship has been established. The site does not accept file uploads and does not record conversations.",
          "Reviews publicly shared on the Google Business Profile are shown on the site with the reviewer’s name and the text of the review. The legal basis is Article 5(2)(d) and (f) of the Law. You may request that a review be removed from the site.",
        ],
      },
      {
        id: "harita",
        heading: "Map",
        paragraphs: [
          "The map is not loaded when the page opens. If you choose to load the map, the image comes from Google Maps; your IP address is transmitted to Google and Google may place cookies. The “Open in maps” link takes you to Google’s own page. If you do not choose these steps, the site does not connect to Google for the map.",
        ],
      },
      {
        id: "aktarim",
        heading: "Recipients of data",
        paragraphs: [
          "Technical records may be kept on the server of the service provider hosting the site.",
          "The e-mail address is on the Gmail service. A message you write to this address is processed in Google’s infrastructure for delivery and storage and may be transferred abroad. If you write via WhatsApp, the message is created in Meta’s infrastructure; the site does not take this correspondence onto its own server.",
          "If you load the map or open the Google Maps link, your connection data goes to Google. Where legally required, data may be passed to competent public authorities and judicial bodies.",
          "Transfers abroad are subject to Article 9 of the Law.",
        ],
      },
      {
        id: "saklama",
        heading: "Retention",
        paragraphs: [
          "Technical records are kept for as long as needed for the operation of the hosting service. Communication records are kept for as long as needed to conclude the request. If an attorney–client or consultancy relationship arises, the data in the file is kept for the limitation and retention periods under the Attorneyship Law, the professional rules of the Union of Turkish Bar Associations and other relevant legislation. At the end of the period, the data is deleted, destroyed or anonymised.",
        ],
      },
      {
        id: "vekalet",
        heading: "Client file",
        paragraphs: [
          "For file procedures that are necessary for the establishment, exercise or protection of a right, the obligation to inform does not apply under Article 28(2) of the Law. This notice covers the visit to the site and applications outside that scope. Professional secrecy under Article 36 of the Attorneyship Law is reserved.",
        ],
      },
    ],
    rightsHeading: "Your rights",
    rightsIntro: "By applying to the data controller under Article 11 of the Law, you may:",
    rights: [
      "Learn whether your personal data is processed",
      "Request information if it has been processed",
      "Learn the purpose of processing and whether it is used in accordance with that purpose",
      "Know the third parties to whom it is transferred, in Türkiye or abroad",
      "Request correction if it is incomplete or inaccurate",
      "Request deletion or destruction within the conditions of Article 7 of the Law",
      "Request that correction, deletion or destruction be notified to third parties to whom the data has been transferred",
      "Object to a result arising against you from the analysis of the data exclusively by automated systems",
      "Claim compensation for damage if the data has been processed unlawfully",
    ],
    application: [
      "You can exercise these rights in writing at the firm’s address, in accordance with the Communiqué on the Procedures and Principles of Application to the Data Controller. You may also apply from the e-mail address you have previously notified to the firm and which appears in our records. Verification of your identity may be requested.",
      "The application is concluded as soon as possible according to its nature and within thirty days at the latest. If the process involves a separate cost, the fee in the tariff set by the Personal Data Protection Board may be charged.",
      "If the application is rejected, the reply is found insufficient or no reply is given in time, you may file a complaint with the Personal Data Protection Board within thirty days of learning the reply and in any case within sixty days of the date of application.",
    ],
    updatedNote:
      "This text was written on {date}, according to how the site worked on that date.",
    translationNote:
      "This is a courtesy translation. In case of any discrepancy, the Turkish text prevails.",
  },
  structured: {
    description:
      "Balkan Hukuk Bürosu provides legal consultancy to individual and corporate clients from its office in Beyoğlu, Istanbul.",
    founderJobTitle: "Attorney at law",
    homeBreadcrumb: "Home",
    alumniOf: "Yeditepe University Faculty of Law",
  },
};
