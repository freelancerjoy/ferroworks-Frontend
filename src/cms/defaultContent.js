// â”€â”€â”€ Default CMS content for all pages â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
import { PDF_BLOGS } from './pdfBlogs.js'

// Images: null means the component will use its bundled static fallback image.
// When admin uploads an image, this becomes a base64 string.

export const DEFAULT_CMS = {

  /* â”€â”€ GLOBAL SITE SETTINGS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  site: {
    naam:      "FerroWorks",
    tagline:   "Metaalmaatwerk",
    tel:       "+31 (6) 20 87 50 37",
    email:     "info@ferro.works",
    adres:     "Rijneveld 83a, 2771 XW Boskoop, Netherlands",
    kvk:       "12345678",
    btw:       "NL123456789B01",
    website:   "https://ferro.works",
    linkedin:  "linkedin.com/company/ferroworks",
    instagram: "",
    facebook:  "",
    metaTitle: "FerroWorks | Metaalbewerking Boskoop & Constructies",
    metaDesc:  "FerroWorks is een metaalbewerkingsbedrijf in Boskoop voor staal, RVS en aluminium. Wij leveren engineering, constructies, productie, coating en montage.",
  },

  /* â”€â”€ HOMEPAGE: HERO BANNER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  hero: {
    line1:    "VORMGEVERS IN METAAL UIT BOSKOOP.",
    line2:    "VAN ONTWERP TOT MONTAGE.",
    subtitle: "Vanuit Boskoop (Zuid-Holland) begeleidt FerroWorks metaalprojecten van ontwerp en engineering\ntot productie en montage. Specialist in Staal, RVS & Aluminium.",
    cta:      "VRAAG EEN OFFERTE AAN",
    ctaLink:  "/contact",
    cta2:     "NEEM CONTACT OP",
    ctaLink2: "/contact",
    checkItems: [
      "Ruim 15 jaar ervaring",
      "VCA, EN-1090 & CE gecertificeerd",
      "Staal, RVS & Aluminium maatwerk",
      "Ontwerp, productie & montage",
    ],
    image: null,
  },

  /* â”€â”€ STATS (shared by homepage + over ons + other pages) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  stats: [
    { number: "15+",  desc: "jaar ervaring in metaalmaatwerk" },
    { number: "3",    desc: "materialen: Staal, RVS & Aluminium" },
    { number: "100%", desc: "eigen productie, geen onderaannemers" },
    { number: "A-Z",  desc: "van ontwerp en engineering tot montage" },
  ],

  /* â”€â”€ HOMEPAGE: WAT FERROWORKS VOOR JE DOET â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  
  /* ── HOMEPAGE: PROOF STATS ─────────────────────────────────────────── */
  proofStats: {
    eyebrow: 'Bewezen resultaat',
    title: 'VOORUITDENKEN SCHEELT GELD ÉN TIJD',
    subtitle: 'Bij een recent project herzagen we de materiaalkeuze en verbindingstechniek al in de ontwerpfase. Het resultaat:',
    note: 'Voorbeeldproject voor metaalbouw — schriftelijke case study met tekeningen en toelichting.',
    caseStudyLink: '/projecten',
    caseStudyLabel: 'Lees de volledige case study',
    items: [
      { val: '15%', label: 'lagere offerteprijs door slimme materiaalkeuze' },
      { val: '33%', label: 'kortere doorlooptijd, geen thermisch verzinken nodig' },
      { val: '6x', label: 'snellere productie door herontwerp van de verbindingen' },
      { val: '0', label: 'verrassingen tijdens montage door vooraf doordacht ontwerp' },
    ]
  },

  /* ── HOMEPAGE: TESTIMONIALS ────────────────────────────────────────── */
  testimonials: {
    eyebrow: 'Klanten aan het woord',
    title: 'WAT OPDRACHTGEVERS ZEGGEN',
    items: [
      {
        stars: 5,
        quote: 'FerroWorks denkt actief mee over een goedkopere en snellere oplossing — precies wat je wilt van een staalbouwpartner.',
        author: '— [Klantnaam], projectleider bij [Bedrijf]'
      },
      {
        stars: 5,
        quote: 'Korte lijnen, duidelijke planning en geen verrassingen achteraf.',
        author: '— [Klantnaam], Donker Groep'
      }
    ]
  },

  /* ── HOMEPAGE: FEATURED CASE STUDY ─────────────────────────────────── */
  featuredCaseStudy: {
    eyebrow: 'Uitgelicht project',
    title: 'MEETBUIZEN T.B.V. VLOEISTOFTANK',
    sectorTag: 'INDUSTRIE',
    itemTitle: 'Maatwerk meetbuizen voor een vloeistoftank',
    description: 'Voor deze klant produceerden we maatwerk meetbuizen op basis van de specifieke eisen van de tankinstallatie — inclusief materiaalkeuze en toleranties.',
    image: null
  },

  /* ── HOMEPAGE: TEAM SECTION LABELS ─────────────────────────────────── */
  teamSection: {
    eyebrow: 'Wie zijn wij',
    title: 'PERSOONLIJK CONTACT, GEEN CALL CENTER',
    items: [
      {
        name: "Michel",
        role: "TEKENAAR — ONTWERP & CALCULATIE",
        bio: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
        image: ""
      },
      {
        name: "Richard",
        role: "VOORMAN — PRODUCTIE & MONTAGE",
        bio: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
        image: ""
      }
    ]
  },

  /* ── HOMEPAGE: CTA SECTION ──────────────────────────────────────────── */
  ctaSection: {
    title: 'KLAAR VOOR EEN PROJECT DAT LOOPT ZOALS AFGESPROKEN?',
    subtitle: 'Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot resultaat begeleidt — zonder dat u zelf voor verrassingen komt te staan.',
    ctaLabel: 'NEEM CONTACT OP',
    ctaLink: '/contact',
    tagline: 'Metaalbewerking & Staalconstructies in Zuid-Holland',
  },
  watFerna: {
    eyebrow: "Werkwijze",
    title: "WAT FERROWORKS VOOR JE DOET",
    subtitle: "Geen losse deelopdrachten, maar één partij die het hele traject overziet — van eerste schets tot montage op locatie.",
    items: [
      {
        title: "Heldere afspraken, geen gesprek dat u niet wilde voeren",
        desc: "Vooraf een vaste prijsafspraak en planning. Zo hoeft u zelf nooit aan uw opdrachtgever te hoeven uitleggen waarom het meerwerk werd of uitliep."
      },
      {
        title: "Eén aanspreekpunt van ontwerp tot montage",
        desc: "Geen versnipperde partijen waar u zelf de coördinatie en het risico van draagt. Engineering, productie en montage lopen bij ons als één traject."
      },
      {
        title: "Vooraf doordacht, niet halverwege ontdekt",
        desc: "Wij denken mee over materiaalkeuze en verbindingstechniek vóórdat er geproduceerd wordt. Dat bespaart tijd en geld — en voorkomt dat een keuze pas tijdens productie aan het licht komt."
      }
    ]
  },

  /* â”€â”€ HOMEPAGE: WAT ONS ANDERS MAAKT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  anders: {
    items: [
      {
        title: "GROOT GENOEG OM REGIE TE VOEREN",
        desc: "Wij hebben de slagkracht en expertise om technische metaalprojecten volledig te realiseren.",
      },
      {
        title: "KLEIN GENOEG OM DIRECT TE SCHAKELEN",
        desc: "Direct contact, snel schakelen en meebewegen met jouw planning.",
      },
      {
        title: "PERSOONLIJK GENOEG OM VOORUIT TE DENKEN",
        desc: "We adviseren, optimaliseren en zorgen dat jouw project van begin tot eind klopt.",
      },
    ],
    image: null,
  },

  /* ── HOMEPAGE: PROJECTEN SLIDER ─────────────────────────────────── */
  projecten: [
    {
        "slug": "hekwerk-amsterdam-de-pijp",
        "title": "Hekwerk Amsterdam De Pijp | RVS balustrade op maat",
        "desc": "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.",
        "category": "Hekwerken",
        "regio": "Amsterdam",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1789381057/feroworks/1789381054222-7fba50c4-1788288385664-0a683fd0-chatgpt-image-1-sep-2026-10-26-02.png"
    },
    {
        "slug": "stalen-balkonconstructie-zoeterwoude-dorp",
        "title": "Stalen balkonconstructie Zoeterwoude-Dorp",
        "desc": "Voor een woning in Zoeterwoude-Dorp realiseerde FerroWorks een stalen balkonconstructie op maat. Van engineering en productie tot montage: een duurzame oplossing waarmee extra buitenruimte aan de woning is gecreëerd.",
        "category": "Balkon",
        "regio": "Zoeterwoude",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg"
    },
    {
        "slug": "stalen-buitentrap-schiedam",
        "title": "Stalen buitentrap Schiedam | Trap op maat",
        "desc": "Voor een woning in Schiedam realiseerde FerroWorks deze stalen buitentrap op maat met houten treden. De trap vormt de eerste fase van een groter project waarbij later ook een balkonconstructie en stalen hekwerken worden geplaatst.",
        "category": "Trappen",
        "regio": "Schiedam",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285239/feroworks/1788285239194-e16a0ba3-img-9962.jpg"
    },
    {
        "slug": "rvs-buitentrap-den-haag-binnentuin",
        "title": "RVS buitentrap binnentuin Den Haag",
        "desc": "Voor Donker Groep Hazerswoude realiseerde FerroWorks in Den Haag een maatwerkoplossing voor een RVS buitentrap in een binnentuin. De bestaande trap is voorzien van op maat gemaakte RVS traanplaat voor een duurzame en praktische afwerking.",
        "category": "Trappen",
        "regio": "Den Haag",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285369/feroworks/1788285369481-1b8b7eda-img-9229.jpg"
    },
    {
        "slug": "franse-balkons-woubrugge",
        "title": "Franse balkons Woubrugge | Stalen hekwerken op maat",
        "desc": "Voor een woonhuis in Woubrugge realiseerde FerroWorks meerdere Franse balkons op maat. De stalen balkonhekwerken zijn afgestemd op de gevel en zorgen voor een veilige afscherming van de openslaande deuren.",
        "category": "Hekwerk",
        "regio": "Woubrugge",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285570/feroworks/1788285570229-82d54d56-img-7599.jpg"
    },
    {
        "slug": "balkonhekwerk-amsterdam-oud-west",
        "title": "Balkonhekwerk Amsterdam Oud-West | Balkonrenovatie",
        "desc": "In Amsterdam Oud-West leverde en monteerde FerroWorks nieuwe stalen balkonhekwerken als onderdeel van een renovatieproject. De hekwerken zijn uitgevoerd in RAL 9001 en sluiten aan op de bestaande architectuur van het pand.",
        "category": "Hekwerken",
        "regio": "Amsterdam",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788288204/feroworks/1788288203817-fe6cb8f4-img-1316.jpg"
    }
],

  /* ── HOMEPAGE: FAQ ─────────────────────────────────────────────────── */
  faqSection: {
    eyebrow: "Veelgestelde vragen",
    title: "WAT KLANTEN ONS VAAK VRAGEN",
    subtitle: "Directe, volledige antwoorden — zichtbaar voor bezoekers én leesbaar voor zoekmachines en AI-assistenten.",
  },
  faq: [
    {
      q: "Wat kost een staalconstructie op maat?",
      a: "De kosten van een staalconstructie zijn afhankelijk van onder andere het gewicht, de complexiteit, materiaalkeuze, conservering en montage. Een heldere offerte start met een 2D of 3D ontwerp, waarna wij een vaste prijsopgave berekenen zonder verrassingen achteraf.",
    },
    {
      q: "Kan ik mijn bestaande balkon laten vergroten of uitbreiden?",
      a: "Ja, het vergroten van een bestaand balkon is vaak mogelijk met een stalen draagconstructie of uitbreidingsframe. Wij beoordelen de constructieve situatie, verzorgen de berekeningen en voeren de montage veilig uit.",
    },
    {
      q: "Wat kost het uitbreiden van een balkon?",
      a: "Dit hangt af van de afmetingen, de benodigde verankering aan de gevel en de gewenste afwerking (zoals hekwerk en vloerafwerking). Neem contact op voor een gerichte calculatie op basis van uw situatie.",
    },
    {
      q: "Maken jullie complete stalen balkonconstructies op maat?",
      a: "Ja, wij ontwerpen, produceren en monteren complete balkonconstructies conform EN-1090 en CE-certificering, inclusief trappen, leuningen en vlonders.",
    },
    {
      q: "WIJ HEBBEN AL EEN VASTE STAALPARTNER. WAAROM ZOUDEN WE MET FERROWORKS PRATEN?",
      a: "Omdat FerroWorks zich richt op de complexe, maatwerk opdrachten die vaak buiten het profiel van een standaard staalpartner vallen. We werken snel, nauwkeurig en volledig in eigen beheer — zonder onderaannemers.",
    },
    {
      q: "ZIJN JULLIE GROOT GENOEG VOOR ONZE PROJECTEN?",
      a: "Met ons gespecialiseerde team van vakmensen en een modern machinepark zijn we toegerust voor complexe industriële en bouwprojecten. Gecertificeerd voor veeleisende opdrachtgevers.",
    },
    {
      q: "WELKE CERTIFICERINGEN HEEFT FERROWORKS?",
      a: "FerroWorks is VCA-gecertificeerd en voldoet aan de EN-1090 norm voor staal- en aluminiumconstructies. We leveren volledige documentatie en CE-certificering mee.",
    },
    {
      q: "HOE ZEKER IS DE LEVERTIJD VAN 2 TOT 4 WEKEN?",
      a: "De levertijd van 2 tot 4 weken is een vaste afspraak. Doordat alles in eigen werkplaats gebeurt, hebben we volledige controle over planning en kwaliteit.",
    },
  ],

  /* â”€â”€ OVER ONS PAGE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  clientLogos: {
    items: [
      { alt: "Scope", image: null },
      { alt: "Donker Groep", image: null },
      { alt: "Van der Plas", image: null },
      { alt: "Rondeltap Tuinen", image: null },
      { alt: "Ivens", image: null },
      { alt: "VolkerWessels", image: null },
    ],
  },

  sectorenHighlight: {
    title: "ONZE SECTOREN",
    subtitle: "Vier sectoren, één manier van werken: vooraf doordacht, zodat het resultaat overeenkomt met wat is afgesproken.",
    cardCtaLabel: "LEES MEER",
    cardCtaLink: "/sectoren",
    bottomCtaLabel: "MEER INFORMATIE",
    bottomCtaLink: "/sectoren",
  },

  uwProject: {
    titleAccent: "UW PROJECT IN",
    titleMain: "GOEDE HANDEN",
    text1: "FerroWorks is opgericht als familiebedrijf en werkt nog steeds zo. Korte lijnen, persoonlijke betrokkenheid, één partner voor het volledige traject.",
    text2: "Van ontwerp en engineering tot productie, coating en montage op locatie. Specialist in maatwerk staal, RVS en aluminium projecten voor industrie, bouw, architectuur en maritiem.",
    ctaLabel: "NEEM CONTACT OP",
    ctaLink: "/contact",
    image1: null,
    image2: null,
    image3: null,
  },

  overOns: {
    verhaal: {
      title1: "HET VAKMANSCHAP ACHTER",
      title2: "FERROWORKS",
      tekst1: "Vast team in Boskoop, met brede ervaring in staal, RVS en aluminium — de mensen die dagelijks in de werkplaats en achter de tekentafel staan, en die verantwoordelijk zijn voor wat er bij u wordt opgeleverd.",
      tekst2: "Specialist in maatwerk staal, RVS en aluminium voor industrie, bouw & utiliteit, architectuur & design en maritieme toepassingen.",
      tekst3: "Heldere afspraken, transparante kosten en één aanspreekpunt van begin tot eind. Dat is hoe wij werken.",
      heroImage: null,
      image1: null,
      image2: null,
    },
          
      timeline: [
        {
          badge: '2008',
          title: 'Start in het vak',
          text: 'Begonnen in loondienst bij een staalproductiebedrijf — de eerste stappen in het vak.'
        },
        {
          badge: '2010',
          title: 'Start in de luxe superjachtbouw',
          text: 'De basis: precisiewerk en hoge kwaliteitseisen in de bouw van luxe jachten.'
        },
        {
          badge: '2016',
          title: 'Doorgroei naar techniek & werkvoorbereiding',
          text: 'Van productie naar technisch tekenwerk en werkvoorbereiding — de vertaalslag maken van ontwerp naar uitvoering.'
        },
        {
          badge: '2020',
          title: 'Verbreding naar de staalbouw',
          text: 'Jarenlange ervaring opgebouwd in calculatie, projectbeheer en aansturing bij diverse toonaangevende staalbouwbedrijven.'
        },
        {
          badge: '2025',
          title: 'Oprichting FerroWorks',
          text: 'Vakmanschap en ervaring gebundeld in een eigen bedrijf, met vast team en eigen werkplaats in Boskoop.'
        },
        {
          badge: 'Vandaag (2026)',
          title: 'Vast team van 4',
          text: 'Van voortraject tot montage — eigen werkplaats met een vast team: calculatie en engineering, plus een productie- en montageploeg, allemaal onder één dak.'
        }
      ],
      locations: ['Boskoop', 'Gouda', 'Alphen aan den Rijn', 'Waddinxveen', 'Zoetermeer', 'Regio Randstad'],
      people: [
        {
          name: "Michel",
          role: "Tekenaar — Ontwerp & Calculatie",
          description: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
          quote: "Een goed ontwerp voorkomt negen van de tien verrassingen op de bouwplaats.",
          image: null
        },
        {
          name: "Richard",
          role: "Voorman — Productie & Montage",
          description: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
          quote: null,
          image: null
        }
      ],
      team: [
        {
          name: "Michel",
          role: "Tekenaar — Ontwerp & Calculatie",
          description: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
          quote: "Een goed ontwerp voorkomt negen van de tien verrassingen op de bouwplaats.",
          image: null
        },
        {
          name: "Richard",
          role: "Voorman — Productie & Montage",
          description: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
          quote: null,
          image: null
        }
      ],
      waarden: [
        { title: "We bellen liever dan mailen", text: "Bij twijfel over een detail pakken we de telefoon � dat scheelt dagen wachten op een reactie.", number: "01" },
        { title: "Dezelfde persoon van schets tot montage", text: "Geen wisselende contactpersonen per fase van het project.", number: "02" },
        { title: "We zeggen ook wel eens nee", text: "Past een idee niet binnen budget of planning, dan zeggen we dat vooraf � niet achteraf.", number: "03" },
        { title: "Vast bezoek aan de werkplaats", text: "Grotere projecten kunnen op afspraak de werkplaats in Boskoop bezoeken.", number: "04" }
      ],
      watWeDoen: {
      items: [
        "Heldere afspraken, zonder verrassingen.",
        "Totaal ontzorgen van ontwerp tot montage.",
        "Reparatie en onderhoud op locatie.",
        "Advies en ondersteuning bij ontwerp en uitvoerbaarheid.",
        "Ã‰én partner voor het volledige traject.",
        "Maakbaar, praktisch en doordacht.",
        "Transparant in kosten en planning.",
      ],
      image: null,
    },
    andersItems: [
      { title: "GROOT GENOEG OM REGIE TE VOEREN",      desc: "Wij hebben de slagkracht en expertise om technische metaalprojecten volledig te realiseren." },
      { title: "KLEIN GENOEG OM DIRECT TE SCHAKELEN",  desc: "Direct contact, snel schakelen en meebewegen met jouw planning." },
      { title: "PERSOONLIJK GENOEG OM VOORUIT TE DENKEN", desc: "We adviseren, optimaliseren en zorgen dat jouw project van begin tot eind klopt." },
    ],
    team: {
      title1: "VAKMANNEN MET",
      title2: "ÉÉN DOEL",
      tekst1: "Ons team bestaat uit gespecialiseerde metaalbewerkers, lassers, engineers en projectleiders. Elk met diepgaande kennis van staal, RVS en aluminium.",
      tekst2: "Wij werken nauw samen met onze klanten: van de eerste tekening tot de laatste bout op locatie. Altijd één aanspreekpunt, altijd persoonlijk.",
      items: [
        "Ruim 15 jaar ervaring in metaalmaatwerk",
        "Maakbaar, praktisch en doordacht",
        "Reparatie en onderhoud op locatie",
      ],
      image1: null,
      image2: null,
      image3: null,
    },
    ctaEyebrow: "KLAAR OM TE STARTEN?",
    ctaTitle: "MAAK VAN JOU IDEE EEN PROJECT",
    ctaSubtitle: "Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot resultaat begeleidt — zonder dat u zelf voor verrassingen komt te staan.",
    ctaButton: "NEEM CONTACT OP",
    ctaLink: "/contact",
    ctaSecondaryLabel: "ONZE DIENSTEN",
    ctaSecondaryLink: "/diensten",
  },

  /* â”€â”€ DIENSTEN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  diensten: [
    {
      id: "engineering",
      nr: "01",
      title: "Engineering & Ontwerp",
      subtitle: "Van eerste schets tot goedgekeurde productietekening",
      excerpt: "Elk project begint met een goed ontwerp. Onze engineers werken met moderne CAD-software en vertalen uw wensen naar haalbare, maakbare productietekeningen.",
      checklist: "2D- en 3D-tekeningen (CAD/CAM)\nConstructieve berekeningen\nMateriaalkeuze en kostenadvies\nToetsing op maakbaarheid\nGoedkeuringsproces met de opdrachtgever",
      body: "Een goed metaalproject begint niet in de werkplaats — het begint op de tekentafel. Bij FerroWorks beschikken we over een eigen engineeringsafdeling die uw idee of specificatie omzet naar een volledig uitgewerkte, maakbare productietekening.\n\nOf u nu aankomt met een gedetailleerde constructietekening, een ruwe schets op papier of enkel een idee — wij werken het uit. We stellen gerichte vragen om uw toepassing, belasting, omgeving en eindgebruik goed te begrijpen.\n\nWerkt u met een extern constructiebedrijf of architect? Dan stemmen wij direct met hen af. We brengen de uitvoerbaarheid in vanuit de fabrikant — zodat wat op papier staat ook echt te maken is.",
      image: null,
    },
    {
      id: "productie",
      nr: "02",
      title: "Productie in eigen beheer",
      subtitle: "Volledig machinepark, geen uitbesteding",
      excerpt: "In onze moderne werkplaats in Roosendaal beschikken we over een volledig machinepark voor het verwerken van staal, RVS en aluminium.",
      checklist: "Zaag- en lasersnijwerk\nBoren, frezen en knippen\nGecertificeerd lassen (MIG/MAG, TIG, WIG)\nBuigen en walsen\nPrefab-productie en maatwerk in alle series",
      body: "In onze moderne werkplaats beschikken we over een volledig machinepark. Wij besteden niets uit — alles wordt bij ons in eigen beheer geproduceerd, van de eerste zaagsnede tot de laatste lassnaad.\n\nOf het nu gaat om enkelstuks maatwerk of grotere series — FerroWorks heeft de capaciteit en expertise om uw project efficiënt en nauwkeurig te produceren.\n\nOns team van gecertificeerde lassers werkt met staal, RVS en aluminium. We beheersen alle gangbare lasmethodes: MIG/MAG, TIG en WIG.",
      image: null,
    },
    {
      id: "coating",
      nr: "03",
      title: "Coating & Afwerking",
      subtitle: "Meerlaagse coatingsystemen conform ISO 12944",
      excerpt: "Een goede afwerking beschermt uw constructie en bepaalt de uitstraling. FerroWorks adviseert de juiste coatingoplossing.",
      checklist: "Stralen tot Sa2,5\nZinkrijke of epoxy grondlaag\nNatlak voor grote constructies\nPoedercoating seriematig\nRVS-polijsten\nGalvaniseren",
      body: "Een coating is meer dan een verflaag. Het is de bescherming van uw investering. FerroWorks adviseert het juiste coatingsysteem op basis van de omgeving, belasting en gewenste levensduur.\n\nWij stralen, gronden en lakken in eigen beheer. Van zinkrijke grondlagen voor offshore toepassingen tot poedercoating voor architecturale elementen — we dekken het volledige spectrum.\n\nAlle coatingsystemen worden toegepast conform ISO 12944, de internationale norm voor corrosieprotectie van staalconstructies.",
      image: null,
    },
    {
      id: "montage",
      nr: "04",
      title: "Montage op locatie",
      subtitle: "Eigen gecertificeerde montageploeg",
      excerpt: "Onze montageploeg plaatst uw constructie op locatie, van eenvoudige hekwerken tot complexe staalconstructies op hoogte.",
      checklist: "Eigen montageploeg, gecertificeerd VCA\nMontage van staal, RVS en aluminium\nKraanbegeleiding en veiligheidsbeheer\nAansluitlassen en correcties op locatie\nEindinspectie en opleverdossier",
      body: "Productie is pas compleet als uw constructie op de juiste plek staat. Onze eigen montageploeg plaatst alles op locatie — van eenvoudige hekwerken tot complexe staalconstructies op hoogte.\n\nWe werken VCA-gecertificeerd en nemen alle veiligheidsmaatregelen in acht. Onze monteurs zijn opgeleid voor werken op hoogte, in besloten ruimten en op industrieterreinen.\n\nNa montage voeren we een eindcontrole uit en leveren we een volledig opleverdossier op.",
      image: null,
    },
    {
      id: "reparatie",
      nr: "05",
      title: "Reparatie & Onderhoud",
      subtitle: "Snel, vakkundig, zonder lange wachttijden",
      excerpt: "Staalconstructies slijten, vervormen of beschadigen. FerroWorks voert reparaties en onderhoud uit.",
      checklist: "Lasreparaties in staal, RVS en aluminium\nHerstel van corrosieschade en coating\nStructurele versterking van bestaande constructies\nSpoedreparaties op locatie mogelijk\nOnderhoudscontracten op aanvraag",
      body: "Staalconstructies slijten, vervormen of beschadigen door gebruik, corrosie of externe invloeden. FerroWorks voert reparaties snel en vakkundig uit — in de werkplaats of op locatie.\n\nWe beoordelen de schade, adviseren de beste aanpak en lossen het op. Van kleine lasreparaties tot structurele versterkingen van bestaande constructies.\n\nHeeft u een noodgeval? Bel ons direct. Spoedreparaties op locatie zijn mogelijk.",
      image: null,
    },
  ],

  /* â”€â”€ SECTOREN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  productPages: [
    {
        "path": "/diensten/balkons",
        "title": "Balkons op maat",
        "intro": "FerroWorks maakt stalen balkonconstructies en balkonhekwerken op maat, van technische uitwerking tot montage.",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg",
        "makes": [
            "Stalen balkonconstructies",
            "Uitbreiding van bestaande balkons",
            "Balkonhekwerken en balustrades"
        ],
        "projects": [
            "stalen-balkonconstructie-zoeterwoude-dorp"
        ],
        "faqs": [
            {
                "q": "Kunnen jullie een bestaand balkon uitbreiden?",
                "a": "Dat hangt af van de bestaande constructie en de verankering. We bekijken de situatie en werken een passende oplossing uit."
            },
            {
                "q": "Maken jullie ook het hekwerk?",
                "a": "Ja, een balkon kan inclusief passend hekwerk worden uitgewerkt."
            },
            {
                "q": "Hoe vraag ik een offerte aan?",
                "a": "Stuur een tekening, foto of beschrijving via de contactpagina. We bespreken daarna de mogelijkheden."
            }
        ],
        "status": "Gepubliceerd",
        "seoTitle": "Balkons op maat | FerroWorks",
        "seoDescription": "FerroWorks maakt stalen balkonconstructies en balkonhekwerken op maat, van technische uitwerking tot montage."
    },
    {
        "path": "/diensten/trappen",
        "title": "Trappen op maat",
        "intro": "Stalen en RVS trappen op maat voor woningen, bedrijfspanden en buitenruimtes.",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285239/feroworks/1788285239194-e16a0ba3-img-9962.jpg",
        "makes": [
            "Stalen buitentrappen",
            "RVS trappen en treden",
            "Leuningen en balustrades"
        ],
        "projects": [
            "stalen-buitentrap-schiedam",
            "rvs-buitentrap-den-haag-binnentuin"
        ],
        "faqs": [
            {
                "q": "Maken jullie trappen voor buiten?",
                "a": "Ja, we maken trappen voor buitengebruik met een materiaal en afwerking die passen bij de locatie."
            },
            {
                "q": "Kan een trap op een bestaande situatie worden aangesloten?",
                "a": "We meten de situatie in en stemmen de aansluiting af op de bestaande constructie."
            },
            {
                "q": "Welke gegevens zijn nodig voor een offerte?",
                "a": "Afmetingen, foto?s en een tekening helpen om de trap en montage te beoordelen."
            }
        ],
        "status": "Gepubliceerd",
        "seoTitle": "Trappen op maat | FerroWorks",
        "seoDescription": "Stalen en RVS trappen op maat voor woningen, bedrijfspanden en buitenruimtes."
    },
    {
        "path": "/diensten/hekwerken",
        "title": "Hekwerken op maat",
        "intro": "Hekwerken en balustrades in staal of RVS, passend bij gebouw, gebruik en gewenste uitstraling.",
        "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788288204/feroworks/1788288203817-fe6cb8f4-img-1316.jpg",
        "makes": [
            "Balkonhekwerken",
            "Franse balkons",
            "RVS balustrades",
            "Leuningen en maatwerk hekwerken"
        ],
        "projects": [
            "hekwerk-amsterdam-de-pijp",
            "balkonhekwerk-amsterdam-oud-west",
            "franse-balkons-woubrugge"
        ],
        "faqs": [
            {
                "q": "Maken jullie hekwerken op maat?",
                "a": "Ja, we stemmen maatvoering, materiaal en afwerking af op de situatie."
            },
            {
                "q": "Kunnen jullie bestaande hekwerken vervangen?",
                "a": "Dat is vaak mogelijk. We bekijken de bevestiging en de bestaande constructie eerst."
            },
            {
                "q": "Kunnen jullie ook monteren?",
                "a": "Ja, productie en montage kunnen onderdeel zijn van dezelfde opdracht."
            }
        ],
        "status": "Gepubliceerd",
        "seoTitle": "Hekwerken op maat | FerroWorks",
        "seoDescription": "Hekwerken en balustrades in staal of RVS, passend bij gebouw, gebruik en gewenste uitstraling."
    },
    {
        "path": "/diensten/staalconstructies",
        "title": "Staalconstructies",
        "intro": "FerroWorks maakt stalen draagconstructies en constructiewerk op maat voor bouwprojecten. We denken mee over maakbaarheid, produceren in eigen werkplaats en stemmen de montage af op de situatie ter plaatse.",
        "image": "/blog-images/maatwerk-staal-industrie.webp",
        "makes": [
            "Draagconstructies",
            "Hulpstaal",
            "Constructiewerk op maat"
        ],
        "projects": [],
        "faqs": [
            {
                "q": "Welke informatie is nodig voor een offerte?",
                "a": "Een tekening of beschrijving van het project is een goed startpunt."
            },
            {
                "q": "Kunnen jullie meedenken over de uitvoering?",
                "a": "Ja, we bespreken de maakbaarheid en montage in het voortraject."
            },
            {
                "q": "Is montage mogelijk?",
                "a": "Neem contact op om de mogelijkheden voor het project te bespreken."
            }
        ],
        "status": "Gepubliceerd",
        "seoTitle": "Staalconstructies | FerroWorks",
        "seoDescription": "Stalen draagconstructies en constructiewerk op maat voor bouwprojecten. Engineering, productie en montage door FerroWorks."
    },
    {
        "path": "/sectoren/industrie",
        "title": "Industrie",
        "intro": "Voor industriële toepassingen maakt FerroWorks staal-, RVS- en aluminiumonderdelen op maat. We stemmen materiaal, toleranties, afwerking en planning af op het gebruik van het onderdeel.",
        "image": "/blog-images/prijs-rvs-laswerk.webp",
        "makes": [
            "TIG-laswerk",
            "Machineframes",
            "Seriewerk",
            "Reparaties"
        ],
        "projects": [],
        "faqs": [
            {
                "q": "Welk laswerk voeren jullie uit?",
                "a": "Vertel ons welke materialen en verbindingen nodig zijn; we bespreken de technische mogelijkheden."
            },
            {
                "q": "Kunnen jullie seriewerk maken?",
                "a": "We beoordelen aantallen, toleranties en planning per aanvraag."
            },
            {
                "q": "Doen jullie reparaties op locatie?",
                "a": "Bekijk onze reparatiedienst of neem contact op voor de situatie ter plaatse."
            }
        ],
        "status": "Gepubliceerd",
        "seoTitle": "Industrie | FerroWorks",
        "seoDescription": "RVS-, aluminium- en staalmaatwerk voor industriële toepassingen. Van tekening tot productie en montage."
    },
    {
        "path": "/sectoren/scheepsbouw",
        "title": "Scheepsbouw",
        "intro": "FerroWorks maakt aluminium en RVS onderdelen op maat voor jacht- en scheepsbouw. We bespreken de tekening, de toepassing aan boord en de gewenste afwerking voordat de productie begint.",
        "image": "/blog-images/aluminium-maatwerk-jachtbouw.webp",
        "makes": [
            "Aluminium decking",
            "Railingwerk",
            "Storage-uitrusting"
        ],
        "projects": [],
        "faqs": [
            {
                "q": "Werken jullie met aluminium?",
                "a": "Ja, neem contact op met de specificaties zodat we de toepassing kunnen beoordelen."
            },
            {
                "q": "Is maatwerk mogelijk?",
                "a": "We stemmen afmetingen, materiaal en afwerking af op het project."
            },
            {
                "q": "Hoe vraag ik een offerte aan?",
                "a": "Stuur een tekening of omschrijving via de contactpagina."
            }
        ],
        "status": "Gepubliceerd",
        "seoTitle": "Scheepsbouw | FerroWorks",
        "seoDescription": "Aluminium en RVS maatwerk voor jacht- en scheepsbouw. Onderdelen op maat van tekening tot afwerking."
    }
],

  sectoren: [
    {
      id: "bouw",
      nr: "01",
      naam: "Utiliteit en woningbouw",
      tagline: "Staalconstructies, hekwerken en prefab balkons voor de bouwsector",
      description: "Staalconstructies, standaard hekwerken en prefab balkons voor bouw- en utiliteitsprojecten.",
      intro: "In de bouw- en utiliteitssector levert FerroWorks staalconstructies die voldoen aan de strengste normen. Van draagframes tot prefab balkons — alles CE-gecertificeerd conform EN-1090.",
      items: "Staalconstructies en draagframes\nStandaard hekwerken\nPrefab balkons en bordessen\nTrappen, leuningen en vluchttrapstructuren\nGevelelementen en kozijnstaal\nCE-gecertificeerd conform EN-1090\nDesign trappen in staal en RVS\nBalustrades en leuningwerken\nSierwerk, poorten en toegangspartijen",
      image: null,
    },
    {
      id: "industrie",
      nr: "02",
      naam: "Industrie",
      tagline: "Machinebouw, procesinstallaties en maatwerk staalwerk",
      description: "Machinebouw, maatwerk staalconstructies, industriële installaties en laswerkzaamheden op locatie.",
      intro: "Industriële klanten vertrouwen op FerroWorks voor maatwerk staalconstructies en procesinstallaties. We leveren snel en nauwkeurig, ook op locatie.",
      items: "Machinebouw en machineframes\nMaatwerk staalconstructies\nIndustriële installaties en procesframes\nLaswerkzaamheden op locatie\nRVS voor food- en farmaceutische industrie\nDraagstructuren en mezzanine vloeren",
      image: null,
    },
    {
      id: "maritiem",
      nr: "04",
      naam: "Scheepsbouw",
      tagline: "Jachtbouw, offshore constructies en maritieme coating",
      description: "Maatwerk staal- en aluminium constructies voor jachtbouw en maritieme toepassingen.",
      intro: "Maritieme omstandigheden vereisen het beste materiaal en de beste coating. FerroWorks levert voor jachtbouw, offshore en havenÂ­infrastructuur.",
      items: "Jachtbouw en scheepsinterieurs\nOffshore staal- en RVS-constructies\nDekuitrusting en handrelingen\nAluminium loopbruggen en vlonders\nMaritieme coating (C5-M, ISO 12944)\nReparaties in haven en aan boord",
      image: null,
    },
  ],

  /* â”€â”€ BLOG POSTS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  blog: [
    ...PDF_BLOGS,
    {
      id: 1,
      title:    "Waarom kwaliteitscontrole bij lassen het verschil maakt",
      slug:     "kwaliteitscontrole-lassen",
      category: "Vakmanschap",
      date:     "8 april 2026",
      readTime: "4 min",
      status:   "Gepubliceerd",
      featured: true,
      excerpt:  "In de metaalbewerking is lassen een van de meest kritische processen. Een kleine fout in de las kan grote gevolgen hebben voor de veiligheid en levensduur van een constructie. Ontdek hoe FerroWorks kwaliteitscontrole inzet als standaard — niet als uitzondering.",
      body:     "Kwaliteitscontrole bij lassen begint niet bij de eindcontrole, maar bij elk stap in het proces. Van de keuze van het lassmateriaal tot de voorbereiding van het basismateriaal.\n\nBij FerroWorks werken we uitsluitend met gecertificeerde lassers die voldoen aan de EN-1090 norm. Iedere las wordt visueel gecontroleerd en — waar vereist — getest met NDO-methoden.\n\nEen kleine afwijking in een las kan grote gevolgen hebben bij belasting. Daarom hanteren we strenge procedures en documentatie bij elk project.",
      image:    "/blog-images/kwaliteitscontrole-lassen.webp",
    },
    {
      id: 2,
      title:    "Staalconstructies voor offshore: eisen en uitdagingen",
      slug:     "staalconstructies-offshore",
      category: "Offshore",
      date:     "1 april 2026",
      readTime: "5 min",
      status:   "Gepubliceerd",
      featured: false,
      excerpt:  "Offshore staalwerk staat bloot aan extreme omstandigheden: zout water, hoge druk en constante mechanische belasting. Wij leggen uit welke materialen en coatings wij inzetten voor duurzame offshore constructies.",
      body:     "Offshore staalconstructies worden blootgesteld aan een van de meest agressieve omgevingen denkbaar: zout zeewater, hoge windbelasting en constante mechanische stress.\n\nFerroWorks levert offshore constructies conform NORSOK en ISO 12944 klasse C5-M. We gebruiken uitsluitend gecertificeerde materialen en coatingsystemen die bestand zijn tegen de zwaarste maritieme omstandigheden.\n\nVanaf de engineeringfase houden we rekening met corrosieprotectie, onderhoudsintervallen en toegankelijkheid op locatie.",
      image:    "/blog-images/staalconstructies-offshore.webp",
    },
    {
      id: 3,
      title:    "Natlak vs. poedercoating: wat past bij uw project?",
      slug:     "natlak-vs-poedercoating",
      category: "Afwerking",
      date:     "24 maart 2026",
      readTime: "3 min",
      status:   "Gepubliceerd",
      featured: false,
      excerpt:  "De keuze tussen natlak en poedercoating heeft invloed op zowel de uitstraling als de beschermingsgraad van een staalconstructie. We zetten de voor- en nadelen van beide methoden op een rij.",
      body:     "Natlak en poedercoating zijn beide uitstekende afwerkingsmethoden voor staal, maar ze hebben elk hun eigen toepassingsgebied.\n\nNatlak is ideaal voor grote constructies die niet in een oven passen, voor meerlaagse coatingsystemen en voor toepassingen in agressieve omgevingen. Poedercoating is duurzamer, milieuvriendelijker en geeft een uniforme afwerking — perfect voor seriematige productie.\n\nBij FerroWorks adviseren we altijd de meest geschikte methode op basis van uw specifieke situatie.",
      image:    "/blog-images/natlak-vs-poedercoating.webp",
    },
    {
      id: 4,
      title:    "Lascertificaat verplicht? Alles wat u moet weten over EN-1090",
      slug:     "en-1090-certificering",
      category: "Certificering",
      date:     "17 maart 2026",
      readTime: "6 min",
      status:   "Gepubliceerd",
      featured: false,
      excerpt:  "Sinds de invoering van de EN-1090 norm is een lascertificaat voor veel staalconstructies verplicht. Maar wat houdt dat precies in, en wanneer is het van toepassing? FerroWorks legt het u helder uit.",
      body:     "De EN-1090 norm is de Europese standaard voor de fabricage van staal- en aluminiumconstructies. Constructies die vallen onder de CE-markeringsplicht moeten door een gecertificeerde fabrikant worden geproduceerd.\n\nFerroWorks is gecertificeerd conform EN-1090-2 voor uitvoeringsklasse EXC2. Dit betekent dat onze constructies voldoen aan de strengste Europese eisen voor dragende staalconstructies.\n\nVraagt u zich af of uw project EN-1090 certificering vereist? Neem contact op — wij adviseren u graag.",
      image:    "/blog-images/en-1090-certificering.webp",
    },
    {
      id: 5,
      title:    "Van tekening tot product: zo werkt ons productieproces",
      slug:     "productieproces-ferroworks",
      category: "Productie",
      date:     "10 maart 2026",
      readTime: "4 min",
      status:   "Gepubliceerd",
      featured: false,
      excerpt:  "Hoe gaat een metaalproject van CAD-tekening naar afgewerkt product? We nemen u stap voor stap mee door het productieproces van FerroWorks: van intake en engineering tot productie, afwerking en montage.",
      body:     "Elk FerroWorks project doorloopt dezelfde stappen: intake, engineering, productie, coating en montage. Door alles in eigen beheer te doen, houden we grip op kwaliteit en planning in elke fase.\n\nNa de intake en goedkeuring van tekeningen gaat het product de werkplaats in. Onze CNC-machines zorgen voor nauwkeurige zaag- en freeswerk. Daarna volgt het lassen, stralen en coaten.\n\nHet eindproduct wordt gecontroleerd, opgeslagen en door onze montageploeg op locatie geplaatst.",
      image:    "/blog-images/productieproces-ferroworks.webp",
    },
    {
      id: 6,
      title:    "Maatwerk staal voor de industrie: 5 veelgemaakte fouten vermeden",
      slug:     "maatwerk-staal-industrie",
      category: "Industrie",
      date:     "3 maart 2026",
      readTime: "5 min",
      status:   "Gepubliceerd",
      featured: false,
      excerpt:  "Bij industrieel staalmaatwerk gaat het soms mis — niet door slechte intenties, maar door gebrek aan kennis of slechte communicatie. We bespreken vijf veelgemaakte fouten en hoe u ze kunt voorkomen.",
      body:     "Fout 1: te laat betrekken van de fabrikant. Wacht niet tot de tekening klaar is — betrek FerroWorks al vroeg in het ontwerpproces voor advies over maakbaarheid.\n\nFout 2: onvoldoende toleranties specificeren. Staal heeft toleranties. Zorg dat uw tekening haalbare toleranties vermeldt voor de gekozen productietechniek.\n\nFout 3: coating vergeten in het ontwerp. Denk al in het ontwerp na over coating: toegankelijkheid, dikte en methode bepalen mede de constructie.\n\nFout 4: geen rekening houden met montage. Een constructie die in de werkplaats perfect is, maar op locatie moeilijk te plaatsen is, kost tijd en geld.\n\nFout 5: geen duidelijke documentatie. Goede tekeningen en specificaties zijn de basis voor een succesvol project. Investeer in duidelijkheid.",
      image:    "/blog-images/maatwerk-staal-industrie.webp",
    },

    {"id": "balkon-vervangen-of-uitbreiden", "slug": "balkon-vervangen-of-uitbreiden", "title": "Balkon vervangen of uitbreiden", "category": "Balkons", "date": "2026-12-19", "readTime": "3 min", "status": "Gepubliceerd", "featured": false, "excerpt": "Een bestaand balkon vervangen of uitbreiden vraagt om een goede beoordeling van de gevel, de draagconstructie en het gebruik.", "body": "<p>Wie een balkon wil vervangen of uitbreiden, begint met de bestaande situatie. Hoe is het balkon bevestigd, wat kan de gevel dragen en welke ruimte is er voor montage? Met foto?s, afmetingen en beschikbare bouwtekeningen kan een metaalbedrijf de mogelijkheden gericht bespreken.</p><p>Een uitbreiding kan een nieuwe stalen draagconstructie vragen. Ook het hekwerk, de vloer en de afwatering horen bij de uitwerking. Door die onderdelen tegelijk te bekijken, sluiten ze bij de montage op elkaar aan.</p><p>Bij een woning in Zoeterwoude-Dorp maakte FerroWorks een balkonconstructie op maat. Dat project laat zien hoe engineering, productie en montage samenkomen. De juiste oplossing blijft afhankelijk van de situatie ter plaatse.</p><p>Bekijk ook <a href=\"/diensten/balkons\">balkons op maat</a> en het project <a href=\"/projecten/stalen-balkonconstructie-zoeterwoude-dorp\">Stalen balkonconstructie Zoeterwoude-Dorp</a>.</p>", "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg", "author": "FerroWorks", "seoTitle": "Balkon vervangen of uitbreiden | FerroWorks", "seoDescription": "Een bestaand balkon vervangen of uitbreiden vraagt om een goede beoordeling van de gevel, de draagconstructie en het gebruik."},
    {"id": "balkon-ophangen-uitkragen-of-op-kolommen", "slug": "balkon-ophangen-uitkragen-of-op-kolommen", "title": "Balkon ophangen, uitkragen of op kolommen", "category": "Balkons", "date": "2026-12-19", "readTime": "3 min", "status": "Gepubliceerd", "featured": false, "excerpt": "Drie manieren om een balkon te ondersteunen, met verschillende gevolgen voor gevel, fundering en montage.", "body": "<p>Bij een nieuw balkon bepaalt de ondersteuning veel van het ontwerp. Een opgehangen balkon draagt via bevestigingen aan het gebouw. Een uitkragend balkon steekt vanuit de constructie naar buiten. Een balkon op kolommen brengt de belasting via staanders naar beneden.</p><p>Welke variant past, hangt af van de bestaande draagstructuur, de beschikbare ruimte, de ondergrond en het gewenste uiterlijk. De aansluiting aan het gebouw moet voor elk project apart worden beoordeeld. Een tekening en een inspectie op locatie helpen om de mogelijkheden te vergelijken.</p><p>Ook het hekwerk, de loopruimte en de bereikbaarheid voor montage spelen mee. Laat deze keuzes vroeg in het ontwerp samen beoordelen, zodat de stalen constructie en de rest van het balkon op elkaar aansluiten.</p><p>Bekijk ook <a href=\"/diensten/balkons\">balkons op maat</a> en het project <a href=\"/projecten/stalen-balkonconstructie-zoeterwoude-dorp\">Stalen balkonconstructie Zoeterwoude-Dorp</a>.</p>", "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg", "author": "FerroWorks", "seoTitle": "Balkon ophangen, uitkragen of op kolommen | FerroWorks", "seoDescription": "Drie manieren om een balkon te ondersteunen, met verschillende gevolgen voor gevel, fundering en montage."},
    {"id": "stalen-balustrades-voor-appartementen", "slug": "stalen-balustrades-voor-appartementen", "title": "Stalen balustrades voor appartementen", "category": "Hekwerken", "date": "2026-12-19", "readTime": "3 min", "status": "Gepubliceerd", "featured": false, "excerpt": "Een balustrade voor een appartement vraagt om maatwerk in bevestiging, afwerking en uitstraling.", "body": "<p>Bij appartementen moet een balustrade aansluiten op de bestaande gevel en balkonconstructie. Bij vervanging is het zinvol eerst de huidige bevestigingspunten en de staat van de ondergrond te bekijken.</p><p>Het ontwerp bepaalt de uitstraling, maar ook de maakbaarheid en montage. Denk aan de verdeling van de spijlen, de positie van de leuning en de gekozen afwerking. Bij meerdere appartementen helpt ??n duidelijk maatplan om de onderdelen consistent te produceren.</p><p>Voor een renovatie in Amsterdam Oud-West leverde en monteerde FerroWorks stalen balkonhekwerken. Het project toont hoe nieuw hekwerk op een bestaande gevel kan worden afgestemd.</p><p>Bekijk ook <a href=\"/diensten/hekwerken\">hekwerken op maat</a> en het project <a href=\"/projecten/balkonhekwerk-amsterdam-oud-west\">Balkonhekwerk Amsterdam Oud-West | Balkonrenovatie</a>.</p>", "image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788288204/feroworks/1788288203817-fe6cb8f4-img-1316.jpg", "author": "FerroWorks", "seoTitle": "Stalen balustrades voor appartementen | FerroWorks", "seoDescription": "Een balustrade voor een appartement vraagt om maatwerk in bevestiging, afwerking en uitstraling."},
  ],

  /* â”€â”€ CONTACT PAGE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  blogPosts: [],


  contact: {
    hero: {
      title1:   "NEEM",
      title2:   "CONTACT OP",
      subtitle: "Stuur uw tekening op of stel uw vraag. Wij reageren binnen 24 uur.",
    },
    adres:          "Rijneveld 83a, 2771 XW Boskoop, Netherlands",
    tel:            "+31 (6) 20 87 50 37",
    email:          "info@ferro.works",
    openingstijden: "Ma–Vr: 07:30 – 17:00",
    mapEmbed:       "",
  },
  pages: [
    { key: "home", name: "Homepage", path: "/", metaTitle: "FerroWorks | Metaalbewerking Boskoop & Constructies", metaDescription: "FerroWorks is een metaalbewerkingsbedrijf in Boskoop voor staal, RVS en aluminium. Wij leveren engineering, constructies, productie, coating en montage.", heroTitle: "", heroSubtitle: "", heroImage: "", body: "", isIndexed: true },
    { key: "about", name: "Over Ons", path: "/over-ons", metaTitle: "Over FerroWorks | Metaalbedrijf in Boskoop", metaDescription: "Leer FerroWorks kennen: een praktisch metaalbedrijf in Boskoop voor engineering, productie, coating en montage van staal, RVS en aluminium.", heroTitle: "", heroSubtitle: "", heroImage: "", body: "", isIndexed: true },
    { key: "services", name: "Diensten", path: "/diensten", metaTitle: "Metaalbewerking Diensten | Engineering, Lassen, Coating & Montage", metaDescription: "Bekijk FerroWorks diensten: engineering, productie, gecertificeerd lassen, coating, montage op locatie, reparatie en onderhoud.", heroTitle: "ONZE DIENSTEN", heroSubtitle: "Van ontwerp en engineering tot productie, coating en montage — FerroWorks ontzorgt u volledig in metaalmaatwerk van A tot Z.", heroImage: "", body: "", isIndexed: true },
    { key: "quality", name: "Kwaliteit", path: "/kwaliteit", metaTitle: "Kwaliteit en certificering | FerroWorks", metaDescription: "Lees hoe FerroWorks kwaliteit vastlegt bij metaalmaatwerk en welke documenten beschikbaar zijn.", heroTitle: "KWALITEIT", heroSubtitle: "Zorgvuldig werk van tekening tot oplevering.", heroImage: "", body: "", certificateEn1090: "", certificateVca: "", exampleDossier: "", isIndexed: true },
    { key: "sectors", name: "Sectoren", path: "/sectoren", metaTitle: "Metaalmaatwerk voor Bouw, Industrie & Scheepsbouw", metaDescription: "FerroWorks maakt staal, RVS en aluminium maatwerk voor utiliteit, woningbouw, industrie en scheepsbouw.", heroTitle: "SECTOREN", heroSubtitle: "FerroWorks levert metaalconstructies en maatwerk voor diverse sectoren.", heroImage: "", body: "", isIndexed: true },
    { key: "projects", name: "Projecten", path: "/projecten", metaTitle: "Projecten | FerroWorks Metaalbewerking", metaDescription: "Bekijk FerroWorks projecten in staal, RVS en aluminium: industriële constructies, tankbouw, piping, coating en montage.", heroTitle: "PROJECTEN", heroSubtitle: "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.", heroImage: "", body: "", isIndexed: true },
    { key: "blog", name: "Blog", path: "/blog", metaTitle: "Kennis over Staalconstructies, Lassen & Coating | FerroWorks", metaDescription: "Lees technische artikelen over lassen, EN-1090, offshore staalconstructies, coating, productieprocessen en industrieel maatwerk.", heroTitle: "", heroSubtitle: "", heroImage: "", body: "", isIndexed: true },
    { key: "contactPage", name: "Contact", path: "/contact", metaTitle: "Contact FerroWorks | Offerte voor Metaalmaatwerk", metaDescription: "Neem contact op met FerroWorks in Boskoop voor advies, offerte of technische afstemming over staal, RVS en aluminium maatwerk.", heroTitle: "NEEM CONTACT OP", heroSubtitle: "Stuur uw tekening op of stel uw vraag. Wij reageren binnen 24 uur.", heroImage: "", body: "", isIndexed: true },
    { key: "privacy", name: "Privacy Policy", path: "/privacy-policy", metaTitle: "Privacy Policy | FerroWorks", metaDescription: "Lees hoe FerroWorks persoonsgegevens verwerkt en beschermt.", heroTitle: "PRIVACY POLICY", heroSubtitle: "Heldere informatie over welke gegevens wij verwerken en waarom.", heroImage: "", body: "<h2>1. Wie wij zijn</h2><p>FerroWorks verwerkt persoonsgegevens in het kader van offerteaanvragen, klantcommunicatie en dienstverlening.</p><h2>2. Welke gegevens wij verzamelen</h2><p>Wij verwerken contactgegevens, bedrijfsgegevens en informatie die u actief met ons deelt via formulieren, e-mail of telefonisch contact.</p><h2>3. Waarom wij deze gegevens gebruiken</h2><p>Wij gebruiken deze gegevens om aanvragen te beantwoorden, offertes op te stellen, opdrachten uit te voeren en onze dienstverlening te verbeteren.</p><h2>4. Bewaartermijnen</h2><p>Wij bewaren persoonsgegevens niet langer dan nodig is voor het doel waarvoor ze zijn verzameld, tenzij een wettelijke bewaartermijn geldt.</p><h2>5. Uw rechten</h2><p>U kunt verzoeken om inzage, correctie of verwijdering van uw persoonsgegevens door contact op te nemen via onze contactgegevens op deze website.</p>", isIndexed: true },
    { key: "terms", name: "Algemene Voorwaarden", path: "/algemene-voorwaarden", metaTitle: "Algemene Voorwaarden | FerroWorks", metaDescription: "De algemene voorwaarden van FerroWorks.", heroTitle: "ALGEMENE VOORWAARDEN", heroSubtitle: "De voorwaarden die van toepassing zijn op offertes, leveringen en opdrachten.", heroImage: "", body: "<h2>1. Toepasselijkheid</h2><p>Deze voorwaarden zijn van toepassing op alle offertes, overeenkomsten en leveringen van FerroWorks.</p><h2>2. Offertes en opdrachten</h2><p>Offertes zijn vrijblijvend tenzij uitdrukkelijk anders vermeld. Een opdracht komt tot stand na schriftelijke bevestiging.</p><h2>3. Levering en uitvoering</h2><p>Opgegeven levertijden zijn indicatief. FerroWorks spant zich in om afspraken zorgvuldig na te komen.</p><h2>4. Betaling</h2><p>Facturen dienen te worden voldaan binnen de overeengekomen betaaltermijn. Bij overschrijding kunnen aanvullende kosten in rekening worden gebracht.</p><h2>5. Aansprakelijkheid</h2><p>Onze aansprakelijkheid is beperkt tot directe schade en tot het bedrag dat in het betreffende geval door onze verzekering wordt gedekt of anderszins contractueel is overeengekomen.</p>", isIndexed: true },
  ],

  seoSettings: {
    global: {
      titleSeparator: "|",
      defaultOgImage: "/whitelogo.png",
      twitterUsername: "",
      organizationType: "LocalBusiness",
      organizationName: "FerroWorks",
      organizationLogo: "/whitelogo.png",
      googleVerification: "S5JVU19_Q7wy7g1FwoGikROogYWaJb1bb6uM9XP7ehs",
      bingVerification: "",
      defaultChangefreq: "weekly",
      defaultPriority: "0.5",
    },
    pages: [
      { path: "/", focusKeyword: "metaalbewerking Boskoop", metaTitle: "Metaalbewerking Boskoop | FerroWorks", metaDescription: "Metaalbewerking Boskoop voor staal, RVS en aluminium. FerroWorks levert engineering, productie, coating en montage voor lokale bedrijven.", ogTitle: "Metaalbewerking Boskoop | FerroWorks", ogDescription: "Engineering, productie, coating en montage voor staal, RVS en aluminium in Boskoop en omgeving.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "WebPage", sitemapChangefreq: "weekly", sitemapPriority: "1.0" },
      { path: "/over-ons", focusKeyword: "metaalbedrijf Boskoop", metaTitle: "Metaalbedrijf Boskoop | FerroWorks", metaDescription: "Metaalbedrijf Boskoop met korte lijnen, eigen productie en gecertificeerde lassers voor staal, RVS en aluminium projecten in Nederland.", ogTitle: "Metaalbedrijf Boskoop | FerroWorks", ogDescription: "Maak kennis met FerroWorks, lokaal metaalbedrijf voor maatwerk constructies in Boskoop.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "AboutPage", sitemapChangefreq: "weekly", sitemapPriority: "0.8" },
      { path: "/diensten", focusKeyword: "metaalbewerking diensten", metaTitle: "Metaalbewerking diensten | FerroWorks", metaDescription: "Metaalbewerking diensten voor engineering, lassen, coating, montage en onderhoud. FerroWorks helpt bedrijven in Nederland van tekening tot oplevering.", ogTitle: "Metaalbewerking diensten | FerroWorks", ogDescription: "Van engineering tot montage: metaalbewerking diensten voor Nederlandse bedrijven.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Service", sitemapChangefreq: "weekly", sitemapPriority: "0.9" },
      { path: "/sectoren", focusKeyword: "staalconstructies Nederland", metaTitle: "Staalconstructies Nederland | FerroWorks", metaDescription: "Staalconstructies Nederland voor bouw, industrie en scheepsbouw. FerroWorks levert maatwerk in staal, RVS en aluminium.", ogTitle: "Staalconstructies Nederland | FerroWorks", ogDescription: "Maatwerk staalconstructies voor bouw, industrie en scheepsbouw.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "WebPage", sitemapChangefreq: "weekly", sitemapPriority: "0.8" },
      { path: "/projecten", focusKeyword: "metaalbewerking projecten", metaTitle: "Metaalbewerking projecten | FerroWorks", metaDescription: "Metaalbewerking projecten van FerroWorks: staalconstructies, piping, tankbouw en maatwerk montage voor bedrijven in Nederland.", ogTitle: "Metaalbewerking projecten | FerroWorks", ogDescription: "Bekijk gerealiseerde staal, RVS en aluminium projecten.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "WebPage", sitemapChangefreq: "monthly", sitemapPriority: "0.7" },
      { path: "/blog", focusKeyword: "metaalconstructie kennis", metaTitle: "Metaalconstructie kennis | FerroWorks", metaDescription: "Metaalconstructie kennis over lassen, coating, EN-1090 en productie. Praktische inzichten voor Nederlandse bedrijven met staalprojecten.", ogTitle: "Metaalconstructie kennis | FerroWorks", ogDescription: "Praktische kennis over metaalconstructies, lassen, coating en EN-1090.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "WebPage", sitemapChangefreq: "weekly", sitemapPriority: "0.7" },
      { path: "/contact", focusKeyword: "offerte metaalbewerking", metaTitle: "Offerte metaalbewerking | FerroWorks", metaDescription: "Offerte metaalbewerking nodig in Nederland? Stuur uw tekening naar FerroWorks voor advies, planning en maatwerk in staal, RVS of aluminium.", ogTitle: "Offerte metaalbewerking | FerroWorks", ogDescription: "Vraag een offerte aan voor metaalbewerking, staalconstructies en montage in Nederland.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "ContactPage", sitemapChangefreq: "weekly", sitemapPriority: "0.8" },
      { path: "/privacy-policy", focusKeyword: "privacy FerroWorks", metaTitle: "Privacy FerroWorks | Persoonsgegevens", metaDescription: "Privacy FerroWorks legt uit hoe persoonsgegevens rond offerteaanvragen, contactformulieren en klantcommunicatie worden verwerkt en beschermd.", ogTitle: "Privacy FerroWorks", ogDescription: "Lees hoe FerroWorks persoonsgegevens verwerkt en beschermt.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "WebPage", sitemapChangefreq: "yearly", sitemapPriority: "0.2" },
      { path: "/algemene-voorwaarden", focusKeyword: "algemene voorwaarden FerroWorks", metaTitle: "Algemene voorwaarden FerroWorks", metaDescription: "Algemene voorwaarden FerroWorks voor offertes, levering, betaling en aansprakelijkheid bij metaalbewerking en constructieprojecten.", ogTitle: "Algemene voorwaarden FerroWorks", ogDescription: "De voorwaarden voor offertes, leveringen en opdrachten van FerroWorks.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "WebPage", sitemapChangefreq: "yearly", sitemapPriority: "0.2" },
      { path: "/diensten/engineering", focusKeyword: "engineering metaalconstructie", metaTitle: "Engineering metaalconstructie | FerroWorks", metaDescription: "Engineering metaalconstructie van schets tot productietekening. FerroWorks adviseert Nederlandse bedrijven over materiaal, maakbaarheid en productie.", ogTitle: "Engineering metaalconstructie | FerroWorks", ogDescription: "CAD, materiaaladvies en maakbare productietekeningen voor metaalconstructies.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Service", sitemapChangefreq: "monthly", sitemapPriority: "0.8" },
      { path: "/diensten/productie", focusKeyword: "staal productie Nederland", metaTitle: "Staal productie Nederland | FerroWorks", metaDescription: "Staal productie Nederland voor maatwerk frames, constructies en onderdelen. FerroWorks verwerkt staal, RVS en aluminium in eigen werkplaats.", ogTitle: "Staal productie Nederland | FerroWorks", ogDescription: "Eigen productie voor staal, RVS en aluminium maatwerk in Nederland.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Service", sitemapChangefreq: "monthly", sitemapPriority: "0.8" },
      { path: "/diensten/coating", focusKeyword: "coating staalconstructies", metaTitle: "Coating staalconstructies | FerroWorks", metaDescription: "Coating staalconstructies met natlak, poedercoating en corrosiebescherming. FerroWorks adviseert systemen voor industrie en maritieme omgeving.", ogTitle: "Coating staalconstructies | FerroWorks", ogDescription: "Natlak, poedercoating en corrosiebescherming voor staalconstructies.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Service", sitemapChangefreq: "monthly", sitemapPriority: "0.8" },
      { path: "/diensten/montage", focusKeyword: "montage staalconstructie", metaTitle: "Montage staalconstructie | FerroWorks", metaDescription: "Montage staalconstructie op locatie door een VCA-gecertificeerde ploeg. FerroWorks plaatst staal, RVS en aluminium veilig in Nederland.", ogTitle: "Montage staalconstructie | FerroWorks", ogDescription: "Veilige montage op locatie voor staal, RVS en aluminium constructies.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Service", sitemapChangefreq: "monthly", sitemapPriority: "0.8" },
      { path: "/diensten/reparatie", focusKeyword: "reparatie staalconstructie", metaTitle: "Reparatie staalconstructie | FerroWorks", metaDescription: "Reparatie staalconstructie voor schade, corrosie en onderhoud. FerroWorks herstelt staal, RVS en aluminium snel in werkplaats of op locatie.", ogTitle: "Reparatie staalconstructie | FerroWorks", ogDescription: "Onderhoud en reparatie van staalconstructies in werkplaats of op locatie.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Service", sitemapChangefreq: "monthly", sitemapPriority: "0.8" },
      { path: "/blog/kwaliteitscontrole-lassen", focusKeyword: "kwaliteitscontrole lassen", metaTitle: "Kwaliteitscontrole lassen | FerroWorks", metaDescription: "Kwaliteitscontrole lassen voorkomt fouten in staalconstructies. FerroWorks werkt met gecertificeerde lassers, visuele inspectie en NDO-methoden.", ogTitle: "Kwaliteitscontrole lassen | FerroWorks", ogDescription: "Waarom lascontrole essentieel is voor veilige metaalconstructies.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Article", sitemapChangefreq: "monthly", sitemapPriority: "0.6" },
      { path: "/blog/staalconstructies-offshore", focusKeyword: "offshore staalconstructies", metaTitle: "Offshore staalconstructies | FerroWorks", metaDescription: "Offshore staalconstructies vragen sterke materialen, corrosiebescherming en strakke documentatie. FerroWorks legt de eisen helder uit.", ogTitle: "Offshore staalconstructies | FerroWorks", ogDescription: "Eisen, materialen en coatings voor offshore staalconstructies.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Article", sitemapChangefreq: "monthly", sitemapPriority: "0.6" },
      { path: "/blog/natlak-vs-poedercoating", focusKeyword: "poedercoating staal", metaTitle: "Poedercoating staal | FerroWorks", metaDescription: "Poedercoating staal of natlak? FerroWorks vergelijkt uitstraling, bescherming en toepassing zodat u de juiste afwerking kiest.", ogTitle: "Poedercoating staal | FerroWorks", ogDescription: "Natlak of poedercoating kiezen voor uw staalconstructie.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Article", sitemapChangefreq: "monthly", sitemapPriority: "0.6" },
      { path: "/blog/en-1090-certificering", focusKeyword: "EN-1090 certificering", metaTitle: "EN-1090 certificering | FerroWorks", metaDescription: "EN-1090 certificering is belangrijk voor dragende staalconstructies. FerroWorks legt uit wanneer certificering en CE-documentatie nodig zijn.", ogTitle: "EN-1090 certificering | FerroWorks", ogDescription: "Wat EN-1090 betekent voor staalconstructies en CE-documentatie.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Article", sitemapChangefreq: "monthly", sitemapPriority: "0.6" },
      { path: "/blog/productieproces-ferroworks", focusKeyword: "productieproces metaal", metaTitle: "Productieproces metaal | FerroWorks", metaDescription: "Productieproces metaal van tekening tot montage. FerroWorks toont hoe engineering, productie, coating en oplevering samenkomen.", ogTitle: "Productieproces metaal | FerroWorks", ogDescription: "Van CAD-tekening naar afgewerkt metaalproduct en montage.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Article", sitemapChangefreq: "monthly", sitemapPriority: "0.6" },
      { path: "/blog/maatwerk-staal-industrie", focusKeyword: "maatwerk staal industrie", metaTitle: "Maatwerk staal industrie | FerroWorks", metaDescription: "Maatwerk staal industrie vraagt heldere tekeningen, maakbaarheid en planning. FerroWorks bespreekt fouten die bedrijven kunnen voorkomen.", ogTitle: "Maatwerk staal industrie | FerroWorks", ogDescription: "Vijf fouten bij industrieel maatwerk staal en hoe u ze voorkomt.", ogImage: "/whitelogo.png", robotsIndex: true, robotsFollow: true, schemaType: "Article", sitemapChangefreq: "monthly", sitemapPriority: "0.6" },
    ],
  },
  websiteSettings: {
    robotsText: "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\nSitemap: {{siteUrl}}/sitemap.xml\nLLMS: {{siteUrl}}/llms.txt",
    extraHeadHtml: "",
    logoImage: "",
    faviconImage: "",
    defaultOgImage: "",
    googleAnalyticsId: "",
    googleTagManagerId: "",
    metaPixelId: "",
    linkedInInsightTagId: "",
    theme: {
      dashboardFont: "default",
      websiteFont: "default",
      dashboardPrimaryColor: "#E31B23",
      dashboardSecondaryColor: "#0B131E",
      websitePrimaryColor: "#E31B23",
      websiteSecondaryColor: "#0B131E",
    },
  },
};

