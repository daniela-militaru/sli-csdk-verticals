import fs from 'fs';
import path from 'path';

const dir = path.resolve('authoring/items/linklaters/scripts/fields');
fs.mkdirSync(dir, { recursive: true });

const text = (name, sort, type = 'Single-Line Text') => ({ name, title: name, type, sort });
const image = (name, sort) => ({ name, title: name, type: 'Image', sort });
const link = (name, sort) => ({ name, title: name, type: 'General Link', sort });
const multi = (name, sort) => text(name, sort, 'Multi-Line Text');

const specs = {
  Header: [
    text('Wordmark', 100),
    text('FindALawyer', 200),
    text('Expertise', 300),
    text('Insights', 400),
    text('OurFirm', 500),
    text('Career', 600),
    link('FintechLink', 700),
    link('PrivateCapitalLink', 800),
  ],
  Footer: [
    multi('Tagline', 100),
    text('QuickLinksTitle', 200),
    text('SocialTitle', 300),
    text('LegalTitle', 400),
    text('AboutLabel', 500),
    text('SectorsLabel', 600),
    text('InsightsLabel', 700),
    text('ServicesLabel', 800),
    text('ContactLabel', 900),
    text('LinkedInLabel', 1000),
    text('XLabel', 1100),
    text('WeChatLabel', 1200),
    text('YouTubeLabel', 1300),
    text('AccessibilityLabel', 1400),
    text('AttorneyLabel', 1500),
    text('NoticesLabel', 1600),
    text('SlaveryLabel', 1700),
    text('FraudLabel', 1800),
    text('Copyright', 1900),
    text('Privacy', 2000),
    text('BackToTop', 2100),
  ],
  HeroCarousel: [1, 2, 3].flatMap((n) => [
    multi(`Slide${n}Title`, n * 100),
    image(`Slide${n}Image`, n * 100 + 10),
    text(`Slide${n}Cta`, n * 100 + 20),
  ]),
  NewsCarousel: [
    text('Eyebrow', 100),
    multi('Intro', 200),
    ...[1, 2, 3, 4, 5, 6].flatMap((n) => [
      multi(`Card${n}Title`, 300 + n * 10),
      text(`Card${n}Tags`, 300 + n * 10 + 1),
      image(`Card${n}Image`, 300 + n * 10 + 2),
    ]),
  ],
  PromoBand: [text('Eyebrow', 100), text('Title', 200), multi('Text', 300), text('Cta', 400)],
  TeamIntro: [text('Eyebrow', 100), text('Title', 200), multi('Text', 300), text('Cta', 400)],
  PageHero: [text('Title', 100), multi('Intro', 200), image('Image', 300)],
  ContentColumns: [1, 2, 3].flatMap((n) => [
    text(`Column${n}Title`, n * 100),
    multi(`Column${n}Text`, n * 100 + 10),
  ]),
  OfferingAccordion: [
    text('Title', 100),
    ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => [
      text(`Item${n}Title`, 200 + n * 10),
      multi(`Item${n}Text`, 200 + n * 10 + 1),
    ]),
  ],
  LinkCards: [
    text('Title', 100),
    ...[1, 2, 3, 4, 5, 6].flatMap((n) => [
      text(`Card${n}Title`, 200 + n * 10),
      multi(`Card${n}Text`, 200 + n * 10 + 1),
    ]),
  ],
  PeopleRow: [
    text('Title', 100),
    ...[1, 2, 3, 4, 5, 6].flatMap((n) => [
      text(`Person${n}Name`, 200 + n * 10),
      text(`Person${n}Role`, 200 + n * 10 + 1),
      text(`Person${n}Office`, 200 + n * 10 + 2),
    ]),
  ],
  CtaBand: [text('Title', 100), multi('Text', 200)],
};

for (const [name, fields] of Object.entries(specs)) {
  const file = path.join(dir, `${name}.json`);
  fs.writeFileSync(file, JSON.stringify(fields, null, 2));
  console.log(name, fields.length);
}
