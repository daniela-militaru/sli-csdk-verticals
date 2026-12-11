import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const root = path.resolve('authoring/items/linklaters/serialized-content');
const dataParent = '1e3db7af-ddd3-45b6-97dc-04c4a137d371';
const pageTemplate = '61f45606-eb9b-40ae-aa9a-07c8671e6bed';
const homeId = '5f14e80e-f434-42f8-be19-cb85120fffe9';
const servicesId = '8b21c4e0-6f3a-4c91-9d27-5e1a0b77c3d4';
const fintechId = '2d6f8a14-9c50-4e7b-a1d3-7b04e2f66c18';
const sectorsId = '9a44d1c2-3e70-4b58-8f16-0c5d9a22e7b3';
const capitalId = '5e18b7a0-2c64-4f91-b8d5-3a09c6e14f72';
const par =
  'GridParameters=%7B7465D855-992E-4DC2-9855-A03250DFA74B%7D&amp;Styles&amp;RenderingIdentifier&amp;CSSStyles&amp;DynamicPlaceholderId=1';

const mediaResults = JSON.parse(
  fs.readFileSync('authoring/items/linklaters/scripts/media-results.json', 'utf8').replace(/^\uFEFF/, '')
);
const media = new Map(mediaResults.map((row) => [row.Url, row.MediaId]));

function imageXml(url) {
  const id = media.get(url);
  if (!id) throw new Error('Missing media ' + url);
  return `<image mediaid="{${id.toUpperCase()}}" width="1600" height="900" />`;
}

function linkXml(text, id) {
  return `<link text="${text}" anchor="" linktype="internal" class="" title="" target="" querystring="" id="{${id.toUpperCase()}}" />`;
}

function loadComponent(name) {
  const rendering = fs.readFileSync(path.join(root, 'renderings/linklaters', `${name}.yml`), 'utf8');
  const template = fs.readFileSync(
    path.join(root, 'templates/linklaters', `${name} Templates`, `${name}.yml`),
    'utf8'
  );
  const fields = {};
  const dataDir = path.join(root, 'templates/linklaters', `${name} Templates`, name, 'Data');
  for (const file of fs.readdirSync(dataDir)) {
    if (!file.endsWith('.yml')) continue;
    const text = fs.readFileSync(path.join(dataDir, file), 'utf8');
    fields[file.replace(/\.yml$/, '')] = text.match(/^ID: "([^"]+)"/m)[1];
  }
  return {
    renderingId: rendering.match(/^ID: "([^"]+)"/m)[1],
    templateId: template.match(/^ID: "([^"]+)"/m)[1],
    fields,
  };
}

const components = Object.fromEntries(
  [
    'Header',
    'Footer',
    'HeroCarousel',
    'NewsCarousel',
    'PromoBand',
    'TeamIntro',
    'PageHero',
    'ContentColumns',
    'OfferingAccordion',
    'LinkCards',
    'PeopleRow',
    'CtaBand',
  ].map((name) => [name, loadComponent(name)])
);

const HERO = [
  'https://contenthub.linklaters.com/api/public/content/619867aed0cf48c98a38c34665669ad6?v=bd82fae0',
  'https://contenthub.linklaters.com/api/public/content/33e005e35751456d96eccc07cae421be?v=eeb8cfde',
  'https://contenthub.linklaters.com/api/public/content/ae6cf575b88e48ac818e123e3d5cdb7e?v=e5aaf2da',
];
const CARDS = [
  'https://contenthub.linklaters.com/api/public/content/0177e1b2d761499e9ce4e3d66a609612?v=6cf58b43',
  'https://contenthub.linklaters.com/api/public/content/30ffb1abcf9148488e41730e503f1c88?v=006f79eb',
  'https://contenthub.linklaters.com/api/public/content/eb334ae9472749108341b921c6e20d69?v=b7382a76',
  'https://contenthub.linklaters.com/api/public/content/8c03974437a9493fac766212707c783f?v=e009ec7c',
  'https://contenthub.linklaters.com/api/public/content/c78c8a491694426684247853dece5c8a?v=91587a8b',
];
const FINTECH_HERO =
  'https://contenthub.linklaters.com/api/public/content/5e2a9bf73b4f4cca88ec5e24caf148c0?v=39f5aad5';
const CAPITAL_HERO =
  'https://contenthub.linklaters.com/api/public/content/451e8d0fabad41c7a2c7d7fbd1650c23?v=20bdc63f';

const items = [];

function add(name, component, values) {
  const spec = components[component];
  const id = crypto.randomUUID();
  const fieldYaml = Object.entries(values)
    .filter(([, value]) => value)
    .map(([field, value]) => {
      const fieldId = spec.fields[field];
      if (!fieldId) throw new Error(`${component} has no field ${field}`);
      return `    - ID: "${fieldId}"\n      Hint: ${field}\n      Value: |\n        ${value}`;
    })
    .join('\n');
  const yaml = `---
ID: "${id}"
Parent: "${dataParent}"
Template: "${spec.templateId}"
Path: "/sitecore/content/linklaters/linklaters/Data/${name}"
SharedFields:
- ID: "dbbbeca1-21c7-4906-9dd2-493c1efa59a2"
  Hint: __Shared revision
  Value: "${crypto.randomUUID()}"
Languages:
- Language: en
  Versions:
  - Version: 1
    Fields:
${fieldYaml}
    - ID: "25bed78c-4957-4165-998a-ca1b52f67497"
      Hint: __Created
      Value: 20261210T170000Z
`;
  const file = path.join(root, 'linklaters/linklaters/Data', `${name}.yml`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, yaml);
  items.push({ name, id, component });
  return id;
}

const header = add('Header', 'Header', {
  Wordmark: 'Linklaters',
  FindALawyer: 'Find a Lawyer',
  Expertise: 'Expertise',
  Insights: 'Insights',
  OurFirm: 'Our Firm',
  Career: 'Your Career',
  SearchLabel: 'Search',
  FintechLink: linkXml('Fintech', fintechId),
  PrivateCapitalLink: linkXml('Private Capital', capitalId),
});

const footer = add('Footer', 'Footer', {
  Tagline: 'Inspiring confidence and trust as the #1 global legal team in the world',
  QuickLinksTitle: 'Quick Links',
  SocialTitle: 'Social',
  LegalTitle: 'Legal',
  AboutLabel: 'About Us',
  SectorsLabel: 'Sectors',
  InsightsLabel: 'Insights',
  ServicesLabel: 'Services',
  ContactLabel: 'Contact Us',
  LinkedInLabel: 'LinkedIn',
  XLabel: 'X (Twitter)',
  WeChatLabel: 'WeChat',
  YouTubeLabel: 'YouTube',
  AccessibilityLabel: 'Accessibility',
  AttorneyLabel: 'Attorney Advertising',
  NoticesLabel: 'Legal Notices',
  SlaveryLabel: 'Modern Slavery',
  FraudLabel: 'Fraud and Scams',
  Copyright: '© Copyright Linklaters LLP',
  Privacy: 'Privacy Policy',
  BackToTop: 'Back to top',
});

const homeHero = add('Home Hero', 'HeroCarousel', {
  Slide1Title: 'The Tech Agenda 2027: What every business needs to know',
  Slide1Image: imageXml(HERO[0]),
  Slide1Cta: 'Learn More',
  Slide2Title: 'Discover private capital expertise across the investment lifecycle',
  Slide2Image: imageXml(HERO[1]),
  Slide2Cta: 'Learn More',
  Slide3Title: "How we're using AI to deliver legal services differently",
  Slide3Image: imageXml(HERO[2]),
  Slide3Cta: 'Learn More',
});

const homeNews = add('Home News', 'NewsCarousel', {
  Eyebrow: 'Client impact',
  Intro: 'Advising the world’s leading corporates, banks and private capital clients on their most complex legal matters.',
  Card1Title: 'Linklaters hires leading competition lawyer Jenine Hulsmann from Weil',
  Card1Tags: 'Antitrust & Foreign Investment Group',
  Card1Image: imageXml(CARDS[0]),
  Card2Title: 'Linklaters advises Schneider on US$10bn bond offering',
  Card2Tags: 'Energy Tech · Capital Markets',
  Card2Image: imageXml(CARDS[1]),
  Card3Title: 'Linklaters appoints Inhong Kim to global energy practice in Seoul',
  Card3Tags: 'Energy & Infrastructure',
  Card3Image: imageXml(CARDS[2]),
  Card4Title: 'Linklaters leads Chambers UK 2027 rankings',
  Card4Tags: 'Capital Markets · Private Equity',
  Card4Image: imageXml(CARDS[3]),
  Card5Title: 'Linklaters advises on Theramex sale to Cinven',
  Card5Tags: 'Healthcare and Life Sciences · Private Equity',
  Card5Image: imageXml(CARDS[4]),
});

const promo = add('Home Promo', 'PromoBand', {
  Eyebrow: 'Applied Intelligence',
  Title: 'Applied Intelligence',
  Text: 'Our clients are building for an age shaped by AI, and we are building with them.',
  Cta: 'Find out more',
});

const team = add('Home Team', 'TeamIntro', {
  Eyebrow: 'Our global team',
  Title: 'Our global team',
  Text: 'Working as one team across borders and practices to bring the whole firm to our clients.',
  Cta: 'Explore our locations',
});

const fintechHero = add('Fintech Hero', 'PageHero', {
  Title: 'Fintech',
  Intro: 'Our global fintech team is widely acknowledged for its market leadership and innovation.',
  Image: imageXml(FINTECH_HERO),
});

const fintechColumns = add('Fintech Columns', 'ContentColumns', {
  Column1Title: 'At the cutting edge of innovation',
  Column1Text:
    'We support our clients as they seek opportunities in new technologies, innovative systems and products, while navigating the associated risks. Our multidisciplinary teams advise on structuring, transactions and legal risks, with experience dating back to some of the earliest blockchain and DLT implementations.',
  Column2Title: 'Our market knowledge',
  Column2Text:
    'Acting for established players and new entrants, we deliver advice that reflects our clients’ commercial ambitions and the realities of the market. Our practitioners take a coordinated, cross-practice and cross-jurisdictional approach.',
  Column3Title: 'Finger on the regulatory pulse',
  Column3Text:
    'Our engagement with regulators, policymakers and industry bodies helps us anticipate legal and regulatory change. Across financial regulation, technology, data and disputes, we help clients manage risk and navigate compliance.',
});

const fintechOffer = add('Fintech Offering', 'OfferingAccordion', {
  Title: 'Explore our offering',
  Item1Title: 'Innovation in financial market infrastructure and digital assets',
  Item1Text:
    'We advise on the digitalisation of platforms, issuance, servicing and custody of digital assets, smart contracts, and the development of decentralised finance platforms.',
  Item2Title: 'Payments infrastructure',
  Item2Text: 'Advice on the legal and regulatory aspects of payment systems, services and products.',
  Item3Title: 'Strategic investment and fintech M&A',
  Item3Text:
    'We help clients realise opportunities in growth areas, consolidate their market position, or acquire technology and talent, including consortia and joint ventures.',
  Item4Title: 'Capital and finance raising',
  Item4Text:
    'From venture capital and IPOs to debt financing and fund structuring, we advise across the investment cycle.',
  Item5Title: 'Merger control and foreign direct investment',
  Item5Text:
    'A single point of contact for merger control and foreign investment review, including deals that involve sensitive data or emerging technology.',
  Item6Title: 'Antitrust and foreign investment',
  Item6Text:
    'We help clients navigate scrutiny of digital markets, data use and consumer protection, and defend successful businesses.',
  Item7Title: 'Data, cyber and AI',
  Item7Text:
    'Advice on open banking, data governance, international transfers, operational resilience, cybersecurity, AI and cloud computing in financial services.',
  Item8Title: 'Employment and ESG',
  Item8Text:
    'Strategic employment and ESG advice, including workplace culture, incentives, workforce restructuring, supply chain and climate compliance.',
});

const fintechDeals = add('Fintech Deals', 'NewsCarousel', {
  Eyebrow: 'Market leading expertise',
  Intro: 'Fintech',
  Card1Title: 'Linklaters advises on the first of a kind ESG-focused tokenised repackaging notes',
  Card1Tags: 'Deals',
  Card2Title: 'Linklaters advises on Ant Digital Technologies’ cross-border tokenised financing transaction',
  Card2Tags: 'Deals',
  Card3Title: 'Linklaters advises Revolut on securing its UK banking licence',
  Card3Tags: 'Deals',
  Card4Title: "Linklaters advises banks on Shawbrook's landmark London IPO",
  Card4Tags: 'Deals',
  Card5Title: 'Linklaters advise Wise plc on the UK’s first direct listing',
  Card5Tags: 'Deals',
});

const fmiDeals = add('FMI Deals', 'NewsCarousel', {
  Eyebrow: 'Market leading expertise',
  Intro: 'Financial market infrastructure',
  Card1Title: 'Linklaters advises on the largest-ever digital bond issuance globally',
  Card1Tags: 'Deals',
  Card2Title: 'Linklaters advises HSBC on the UK government’s inaugural digital gilt instrument',
  Card2Tags: 'Deals',
  Card3Title: 'Linklaters advises a consortium of banks on the SwapClear sell-down',
  Card3Tags: 'Deals',
  Card4Title: 'Linklaters advises on the launch of the GL1 MI Toolkit',
  Card4Tags: 'Deals',
  Card5Title: 'Linklaters advises World Gold Council on a vision for the next-generation gold market',
  Card5Tags: 'Deals',
});

const thought = add('Fintech Thought Leadership', 'LinkCards', {
  Title: 'Thought leadership',
  Card1Title: 'Financial Regulation Legal Outlook 2026',
  Card1Text: 'Key regulatory developments in financial services, including regulation keeping pace with technology.',
  Card2Title: 'AI in Financial Services 4.0',
  Card2Text: 'Research with IBM on how AI-first institutions are already outperforming peers.',
  Card3Title: 'Financial Regulation Insights',
  Card3Text: 'Regular updates on fintech matters from the financial regulation blog.',
});

const related = add('Fintech Related', 'LinkCards', {
  Title: 'Related expertise',
  Card1Title: 'Payments',
  Card1Text: 'Legal and regulatory advice on payment systems, services and products.',
  Card2Title: 'Operational Resilience',
  Card2Text: 'Risk advisory for financial regulation and operational resilience.',
  Card3Title: 'UK Cryptoasset Regulatory Regime',
  Card3Text: 'Regulatory and structuring advice on crypto and other digital assets.',
});

const fintechPeople = add('Fintech Experts', 'PeopleRow', {
  Title: 'Experts',
  Person1Name: 'Harry Eddis',
  Person1Role: 'Global Co-Head of Fintech, Financial Regulation Partner',
  Person1Office: 'London',
  Person2Name: 'Fionnghuala Griggs',
  Person2Role: 'Global Co-Head of Fintech, Corporate Partner',
  Person2Office: 'London',
  Person3Name: 'Richard Hay',
  Person3Role: 'Global Co-Head of Fintech, Financial Markets Infrastructure and Payments Partner',
  Person3Office: 'London',
  Person4Name: 'Peiying Chua Heikes',
  Person4Role: 'Asia Head of Fintech, Head of Singapore Financial Regulation',
  Person4Office: 'Singapore',
  Person5Name: 'Alex Roberts',
  Person5Role: 'China Technology and Fintech Sector Leader',
  Person5Office: 'Shanghai',
  Person6Name: 'Reem Alsayegh',
  Person6Role: 'Banking Partner',
  Person6Office: 'Dubai',
});

const fintechCta = add('Fintech Find a Lawyer', 'CtaBand', {
  Title: 'Find a Lawyer',
  Text: 'Explore our full team of lawyers to find the right specialist.',
});

const capitalHero = add('Private Capital Hero', 'PageHero', {
  Title: 'Private Capital',
  Intro:
    'One global team. Seamless delivery. Commercial advice from private capital lawyers across the full investment lifecycle, from fund formation to exit.',
  Image: imageXml(CAPITAL_HERO),
});

const capitalColumns = add('Private Capital Columns', 'ContentColumns', {
  Column1Title: 'How we can help',
  Column1Text:
    'More than 140 private capital partners and 500 lawyers across 20 offices provide commercial, practical advice across the investment cycle, whether you are raising capital, deploying it, protecting value or realising returns.',
  Column2Title: 'Who we advise',
  Column2Text:
    'We advise sponsors, lenders and portfolio management teams across private equity, infrastructure, real estate and private credit. In the last 18 months we have advised on over 200 deals across Europe.',
  Column3Title: 'Our private capital legal services',
  Column3Text:
    'Global, multidisciplinary teams identify value drivers, anticipate regulatory and structuring challenges, and help you manage risk and move decisively.',
});

const capitalOffer = add('Private Capital Offering', 'OfferingAccordion', {
  Title: 'Explore our offering',
  Item1Title: 'Fund structuring and fund formation',
  Item1Text:
    'Advice for sponsors across private equity, private credit, infrastructure, real estate, venture capital and liquid funds, including closed-ended, evergreen and semi-liquid products.',
  Item2Title: 'Fundraising and investor negotiations',
  Item2Text:
    'Guidance for GPs on investor negotiations, side letters, MFN processes, AML, KYC and sanctions, and on distribution across jurisdictions.',
  Item3Title: 'Financing',
  Item3Text:
    'Leveraged and acquisition financings, fund-level and NAV financings, margin lending, and structured capital solutions.',
  Item4Title: 'Capital deployment and entry points',
  Item4Text:
    'Structuring and executing investments, including deal structuring, due diligence, negotiation of terms and competitive processes.',
  Item5Title: 'Portfolio management',
  Item5Text:
    'Advice to sponsor-owned portfolio companies, including management incentive plans, bolt-on M&A, and specialist regulatory and contentious advice.',
  Item6Title: 'Taxation and regulation',
  Item6Text:
    'Tax, corporate, regulatory, finance and competition advice on fund platforms, primary investments and exits.',
  Item7Title: 'Capital solutions and restructuring',
  Item7Text:
    'Structured capital solutions spanning private equity, restructuring, disputes, capital markets and debt finance.',
  Item8Title: 'Exits',
  Item8Text:
    'Sell-side advice for auction processes, IPOs, dual-track exits, mergers and minority sales.',
});

const capitalPeople = add('Private Capital Co-Heads', 'PeopleRow', {
  Title: 'Key contacts',
  Person1Name: 'Alex Woodward',
  Person1Role: 'Co-Head Private Capital, PE M&A Partner',
  Person1Office: 'London',
  Person2Name: 'Ben Rodham',
  Person2Role: 'Co-Head Private Capital, PE M&A Partner',
  Person2Office: 'London',
  Person3Name: 'Betty Yap',
  Person3Role: 'Co-Head Private Capital, PE M&A Partner',
  Person3Office: 'Hong Kong SAR',
  Person4Name: 'Michael Honan',
  Person4Role: 'Co-Head Private Capital, Infrastructure M&A Partner',
  Person4Office: 'London',
  Person5Name: 'Oliver Sceales',
  Person5Role: 'Co-Head Private Capital, Head of Leveraged Finance Partner',
  Person5Office: 'London',
});

const recognition = add('Private Capital Recognition', 'LinkCards', {
  Title: 'External recognition',
  Card1Title: 'Band 1 — Private Equity',
  Card1Text: 'Chambers UK, Europe and Global',
  Card2Title: 'No. 1 Completed M&A deals in UK, APAC and Asia',
  Card2Text: 'LSEG',
  Card3Title: 'No. 1 for Sponsor backed M&A in Europe',
  Card3Text: 'H1 2026 MergerMarket',
  Card4Title: 'Law Firm of the Year, Fund Formation — EMEA',
  Card4Text: 'Private Equity International Awards 2025',
  Card5Title: 'European Law Firm of the Year',
  Card5Text: 'IJ Global Awards 2026',
  Card6Title: 'Deal of the Year, Restructuring',
  Card6Text: 'IFLR Europe Awards 2026',
});

const capitalDeals = add('Private Capital Deals', 'NewsCarousel', {
  Eyebrow: 'Latest deals',
  Intro: 'Recent private capital instructions.',
  Card1Title: 'Linklaters advises ReNew on the recommended offer by a consortium led by CPP Investments',
  Card1Tags: 'Deals',
  Card2Title: 'Linklaters advises lenders on the €7bn recapitalisation of Deutsche Glasfaser',
  Card2Tags: 'Deals',
  Card3Title: 'Linklaters advises Bayer on Apollo’s €3bn equity capital investment',
  Card3Tags: 'Deals',
  Card4Title: 'Linklaters advises Prologis on a €1 billion pan-European logistics joint venture',
  Card4Tags: 'Deals',
  Card5Title: 'Linklaters advises Luxinva as consortium partner to EQT on the £10.9bn takeover of Intertek',
  Card5Tags: 'Deals',
  Card6Title: 'Linklaters advises CPP Investments and Equinix on the US$4 billion acquisition of atNorth',
  Card6Tags: 'Deals',
});

const assets = add('Private Capital Asset Classes', 'LinkCards', {
  Title: 'Award winning asset class coverage',
  Card1Title: 'Private Equity',
  Card1Text: 'Market leading coverage across buyout, venture and growth.',
  Card2Title: 'Private Credit',
  Card2Text: 'Direct lending, mezzanine and special situations.',
  Card3Title: 'Energy and Utilities',
  Card3Text: 'Advice across energy transition and regulated assets.',
  Card4Title: 'Infrastructure',
  Card4Text: 'Core infrastructure and digital infrastructure investments.',
  Card5Title: 'Digital infrastructure',
  Card5Text: 'Data centres and digital platforms.',
  Card6Title: 'Real Estate',
  Card6Text: 'Investment, financing and asset management.',
});

const topics = add('Private Capital Topics', 'LinkCards', {
  Title: 'Hot topics',
  Card1Title: 'Issues for Financial Sponsors and their portfolio companies 2026',
  Card1Text: 'A practical guide to ten fast-moving issues for sponsors and portfolio companies.',
  Card2Title: 'Powered Land',
  Card2Text: 'Demand for power-ready sites, access challenges and what committed power means in practice.',
  Card3Title: 'Applied Intelligence',
  Card3Text: 'Combining legal expertise and data science for complex, data-intensive legal matters.',
});

const capitalCta = add('Private Capital Find a Lawyer', 'CtaBand', {
  Title: 'Find a Lawyer',
  Text: 'Explore our full team of lawyers to find the right specialist.',
});

function layout(rows) {
  const lines = rows.map((row, index) => {
    const uid = crypto.randomUUID().toUpperCase();
    const pos = index === 0 ? 'p:before="*"' : `p:after="r[@uid='{${rows[index - 1].uid}}']"`;
    row.uid = uid;
    return `        <r uid="{${uid}}" ${pos} s:ds="${row.ds}" s:id="{${row.rendering.toUpperCase()}}" s:par="${par}" s:ph="${row.ph}" />`;
  });
  return `<r xmlns:p="p" xmlns:s="s" p:p="1">
      <d id="{FE5D7FDF-89C0-4D99-9AA3-B5FBD009C9F3}" l="{96E5F4BA-A2CF-4A4C-A4E7-64DA88226362}">
${lines.join('\n')}
      </d>
    </r>`;
}

function row(ds, component, ph) {
  return { ds, rendering: components[component].renderingId, ph, uid: '' };
}

function writePage(file, id, parent, title, rows) {
  const yaml = `---
ID: "${id}"
Parent: "${parent}"
Template: "${pageTemplate}"
Path: "${file.path}"
SharedFields:
- ID: "dbbbeca1-21c7-4906-9dd2-493c1efa59a2"
  Hint: __Shared revision
  Value: "${crypto.randomUUID()}"
- ID: "f1a1fe9e-a60c-4ddb-a3a0-bb5b29fe732e"
  Hint: __Renderings
  Value: |
    ${layout(rows).replace(/\n/g, '\n    ')}
Languages:
- Language: en
  Versions:
  - Version: 1
    Fields:
    - ID: "57657072-5ae9-4ec7-8f84-71767bae88b5"
      Hint: Title
      Value: "${title}"
    - ID: "84bc313a-076a-495d-96eb-282a5fc108f6"
      Hint: Title
      Value: "${title}"
    - ID: "4e0720e9-9d50-4ddc-87cf-ecd65e8e94c8"
      Hint: NavigationTitle
      Value: "${title}"
`;
  fs.mkdirSync(path.dirname(file.disk), { recursive: true });
  fs.writeFileSync(file.disk, yaml);
}

const homeRows = [
  row(header, 'Header', 'headless-header'),
  row(homeHero, 'HeroCarousel', 'headless-main'),
  row(homeNews, 'NewsCarousel', 'headless-main'),
  row(promo, 'PromoBand', 'headless-main'),
  row(team, 'TeamIntro', 'headless-main'),
  row(footer, 'Footer', 'headless-footer'),
];
const homePath = path.join(root, 'linklaters/linklaters/Home.yml');
let home = fs.readFileSync(homePath, 'utf8').replace(/\r\n/g, '\n');
if (!home.includes('__Renderings')) {
  home = home.replace(
    'SharedFields:\n',
    `SharedFields:\n- ID: "f1a1fe9e-a60c-4ddb-a3a0-bb5b29fe732e"\n  Hint: __Renderings\n  Value: |\n    ${layout(homeRows).replace(/\n/g, '\n    ')}\n`
  );
}
home = home.replace(
  'Hint: NavigationTitle\n      Value: "linklaters"',
  'Hint: NavigationTitle\n      Value: "Home"'
);
home = home.replace('Hint: Title\n      Value: "linklaters"', 'Hint: Title\n      Value: "Linklaters"');
fs.writeFileSync(homePath, home);

writePage(
  {
    disk: path.join(root, 'linklaters/linklaters/Home/services.yml'),
    path: '/sitecore/content/linklaters/linklaters/Home/services',
  },
  servicesId,
  homeId,
  'Services',
  [row(header, 'Header', 'headless-header'), row(footer, 'Footer', 'headless-footer')]
);

writePage(
  {
    disk: path.join(root, 'linklaters/linklaters/Home/services/fintech.yml'),
    path: '/sitecore/content/linklaters/linklaters/Home/services/fintech',
  },
  fintechId,
  servicesId,
  'Fintech',
  [
    row(header, 'Header', 'headless-header'),
    row(fintechHero, 'PageHero', 'headless-main'),
    row(fintechColumns, 'ContentColumns', 'headless-main'),
    row(fintechOffer, 'OfferingAccordion', 'headless-main'),
    row(fintechDeals, 'NewsCarousel', 'headless-main'),
    row(fmiDeals, 'NewsCarousel', 'headless-main'),
    row(thought, 'LinkCards', 'headless-main'),
    row(related, 'LinkCards', 'headless-main'),
    row(fintechPeople, 'PeopleRow', 'headless-main'),
    row(fintechCta, 'CtaBand', 'headless-main'),
    row(footer, 'Footer', 'headless-footer'),
  ]
);

writePage(
  {
    disk: path.join(root, 'linklaters/linklaters/Home/sectors.yml'),
    path: '/sitecore/content/linklaters/linklaters/Home/sectors',
  },
  sectorsId,
  homeId,
  'Sectors',
  [row(header, 'Header', 'headless-header'), row(footer, 'Footer', 'headless-footer')]
);

writePage(
  {
    disk: path.join(root, 'linklaters/linklaters/Home/sectors/private-capital.yml'),
    path: '/sitecore/content/linklaters/linklaters/Home/sectors/private-capital',
  },
  capitalId,
  sectorsId,
  'Private Capital',
  [
    row(header, 'Header', 'headless-header'),
    row(capitalHero, 'PageHero', 'headless-main'),
    row(capitalColumns, 'ContentColumns', 'headless-main'),
    row(capitalOffer, 'OfferingAccordion', 'headless-main'),
    row(capitalPeople, 'PeopleRow', 'headless-main'),
    row(recognition, 'LinkCards', 'headless-main'),
    row(capitalDeals, 'NewsCarousel', 'headless-main'),
    row(assets, 'LinkCards', 'headless-main'),
    row(topics, 'LinkCards', 'headless-main'),
    row(capitalCta, 'CtaBand', 'headless-main'),
    row(footer, 'Footer', 'headless-footer'),
  ]
);

const renderingIds = Object.values(components)
  .map((component) => `{${component.renderingId.toUpperCase()}}`)
  .join('\n    ');
const available = `---
ID: "6f2c1a80-9d44-4b17-8e55-3c0a7d19b2e6"
Parent: "17c075dd-abf8-4fec-9872-2a1b92f82538"
Template: "76da0a8d-fc7e-42b2-af1e-205b49e43f98"
Path: "/sitecore/content/linklaters/linklaters/Presentation/Available Renderings/Linklaters"
SharedFields:
- ID: "715ae6c0-71c8-4744-ab4f-65362d20ad65"
  Hint: Renderings
  Value: |
    ${renderingIds}
- ID: "dbbbeca1-21c7-4906-9dd2-493c1efa59a2"
  Hint: __Shared revision
  Value: "${crypto.randomUUID()}"
Languages:
- Language: en
  Versions:
  - Version: 1
    Fields:
    - ID: "25bed78c-4957-4165-998a-ca1b52f67497"
      Hint: __Created
      Value: 20261210T170000Z
`;
fs.writeFileSync(
  path.join(root, 'linklaters/linklaters/Presentation/Available Renderings/Linklaters.yml'),
  available
);

console.log('datasources', items.length);
console.log('pages written');
