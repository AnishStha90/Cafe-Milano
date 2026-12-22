/**
 * Describes how each content section is edited in Admin → Website content.
 * Field `path`s point into the section object in defaults.js.
 *
 * Field types:
 *  text, textarea, title (headline with *accent*), link ({label,to}), image ({src,alt}),
 *  list (list of short texts), repeater (list of items with sub-fields), url, email, select
 */
import { IMAGE_SIZES } from './imageSizes.js';

const S = IMAGE_SIZES;
const TITLE_HINT = 'Put *asterisks* around the words that should appear in the red italic accent.';

const text = (path, label, hint) => ({ path, label, type: 'text', hint });
const area = (path, label, hint) => ({ path, label, type: 'textarea', hint });
const title = (path, label = 'Headline') => ({ path, label, type: 'title', hint: TITLE_HINT });
const link = (path, label) => ({ path, label, type: 'link' });
const image = (path, label, size, hint) => ({ path, label, type: 'image', size, hint });
const list = (path, label, hint) => ({ path, label, type: 'list', hint });
const seo = [
  text('seoTitle', 'Browser tab title', 'Shown in the browser tab and in Google results.'),
  area('seoDescription', 'Search description', 'One or two sentences shown under the title in Google results (about 150 characters).'),
];
const finalCta = (prefix, size = S.background) => ({
  title: 'Closing banner',
  fields: [
    title(`${prefix}.title`),
    text(`${prefix}.description`, 'Small line above the headline'),
    link(`${prefix}.primary`, 'Main button'),
    link(`${prefix}.secondary`, 'Second button'),
    image(`${prefix}.image`, 'Background photo', size, 'Shown faded behind the text.'),
  ],
});

export const CONTENT_SCHEMA = [
  {
    key: 'general',
    title: 'Brand & menu',
    description: 'Site name, logo, the main menu and the header button.',
    page: '/',
    help: 'brand-and-menu',
    groups: [
      {
        title: 'Brand',
        fields: [
          text('siteName', 'Site name'),
          text('tagline', 'Tagline', 'Shown in the footer and the browser tab on the home page.'),
          area('seoDescription', 'Default search description', 'Used by Google when a page has no description of its own.'),
          image('logo', 'Logo', S.logo, 'Leave empty to keep the official Cafe Milano logo.'),
          image('shareImage', 'Social share image', S.share, 'Shown when a link to the site is shared on Facebook, WhatsApp, etc.'),
        ],
      },
      {
        title: 'Header',
        fields: [
          link('businessCta', 'Header button'),
          {
            path: 'navigation',
            label: 'Main menu',
            type: 'repeater',
            itemLabel: 'Menu link',
            hint: 'Used in the header, the mobile menu and the footer.',
            fields: [text('label', 'Label'), text('to', 'Link', 'A page address such as /about, or a full https:// link.')],
          },
        ],
      },
    ],
  },
  {
    key: 'contact',
    title: 'Contact details & social',
    description: 'Address, email, phone, hours, map and social media links. Shown in the footer and on the Contact page.',
    page: '/contact',
    help: 'contact-details',
    groups: [
      {
        title: 'Contact details',
        fields: [
          area('address', 'Address'),
          { path: 'email', label: 'Email', type: 'email' },
          { path: 'businessEmail', label: 'Business enquiries email', type: 'email', hint: 'Shown under the business enquiry form.' },
          text('phone', 'Phone', 'Include the country code, e.g. +977 1 …'),
          text('hours', 'Opening hours', 'e.g. Sunday–Friday, 9:00–18:00'),
          {
            path: 'mapEmbedUrl',
            label: 'Google Map embed link',
            type: 'url',
            hint: 'In Google Maps: Share → Embed a map → copy only the link inside src="…". It starts with https://www.google.com/maps/embed',
          },
        ],
      },
      {
        title: 'Social media',
        description: 'Full profile links. Empty links show a faded “coming soon” icon.',
        fields: [
          { path: 'instagram', label: 'Instagram', type: 'url' },
          { path: 'facebook', label: 'Facebook', type: 'url' },
          { path: 'tiktok', label: 'TikTok', type: 'url' },
          { path: 'linkedin', label: 'LinkedIn', type: 'url' },
        ],
      },
    ],
  },
  {
    key: 'home',
    title: 'Home page',
    description: 'Every section of the home page, top to bottom.',
    page: '/',
    help: 'editing-pages',
    groups: [
      {
        title: 'Hero (top of the page)',
        fields: [
          text('hero.eyebrow', 'Small line above the headline'),
          title('hero.headline'),
          text('hero.subheadline', 'Sub-headline'),
          area('hero.description', 'Description'),
          link('hero.primaryCta', 'Main button'),
          link('hero.secondaryCta', 'Second button'),
          image('hero.image', 'Hero photo', S.fullScreen, 'Fills the whole screen. Keep the subject on the right; text sits on the left.'),
          text('hero.sideText', 'Vertical side text', 'Shown on large screens at the left edge.'),
          text('hero.badgeText', 'Rotating badge text', 'Text that circles the red coffee-bean badge. End it with “ · ”.'),
        ],
      },
      {
        title: 'Moving text band',
        fields: [
          list('tickers.first', 'Red band (after the hero)'),
        ],
      },
      {
        title: 'Introduction',
        fields: [
          text('intro.eyebrow', 'Small heading'),
          title('intro.title'),
          area('intro.lead', 'Lead paragraph'),
          area('intro.body', 'Body text'),
          link('intro.cta', 'Button'),
          image('intro.imageMain', 'Large photo', S.portrait),
          image('intro.imageSmall', 'Small overlapping photo', S.square),
          text('intro.sideText', 'Vertical side text'),
        ],
      },
      {
        title: 'Coffee collection',
        description: 'The three products shown here are the ones ticked “Featured” in Products.',
        fields: [
          text('coffee.eyebrow', 'Small heading'),
          title('coffee.title'),
          area('coffee.description', 'Description'),
          link('coffee.cta', 'Button'),
          link('coffee.finderCta', 'Coffee finder button'),
        ],
      },
      {
        title: 'Experience Center teaser',
        fields: [
          text('experience.eyebrow', 'Small heading'),
          text('experience.label', 'Red label on the photo'),
          title('experience.title'),
          area('experience.description', 'Description'),
          link('experience.cta', 'Main button'),
          link('experience.secondaryCta', 'Second button'),
          image('experience.image', 'Wide photo', S.wide, 'Opens to fill the screen as you scroll, with the text over it on computers.'),
          text('experience.imageLabel', 'Small label on the photo', 'Leave empty to hide it.'),
          text('experience.backgroundWord', 'Large outlined background text'),
        ],
      },
      {
        title: 'Why choose Cafe Milano',
        fields: [
          text('why.eyebrow', 'Small heading'),
          title('why.title'),
          image('why.image', 'Photo', S.landscape),
          {
            path: 'why.items',
            label: 'Reasons',
            type: 'repeater',
            itemLabel: 'Reason',
            fields: [
              { path: 'icon', label: 'Icon', type: 'select', options: ['bean', 'leaf', 'flame', 'mountain'] },
              text('title', 'Title'),
              area('text', 'Text'),
            ],
          },
        ],
      },
      {
        title: 'Gallery preview',
        description: 'Shows six published images from Gallery, choosing ones that are not already on the home page where possible.',
        fields: [text('gallery.eyebrow', 'Small heading'), title('gallery.title'), link('gallery.cta', 'Button')],
      },
      finalCta('finalCta'),
    ],
  },
  {
    key: 'business',
    title: 'Business enquiry block',
    description: 'The wholesale & business section shown on the Contact page, with a short version on the Home page.',
    page: '/contact#business-enquiry',
    help: 'editing-pages',
    groups: [
      {
        title: 'Text',
        fields: [
          text('eyebrow', 'Small heading'),
          title('title'),
          area('description', 'Description'),
          link('homeCta', 'Button on the Home page'),
          text('formEyebrow', 'Small heading above the form'),
          text('formTitle', 'Form title'),
          text('emailPrompt', 'Text before the business email', 'Only shown when a business email is set in Contact details.'),
        ],
      },
      {
        title: 'Enquiry types',
        description: 'The four enquiry types are fixed (they match the form), but their names and descriptions can be changed.',
        fields: ['wholesale', 'distribution', 'partnership', 'general'].flatMap((k) => [
          text(`categories.${k}.label`, `${k[0].toUpperCase()}${k.slice(1)} — name`),
          text(`categories.${k}.text`, `${k[0].toUpperCase()}${k.slice(1)} — description`),
        ]),
      },
    ],
  },
  {
    key: 'about',
    title: 'About page',
    page: '/about',
    help: 'editing-pages',
    groups: [
      { title: 'Search engines', fields: seo },
      {
        title: 'Page header',
        fields: [text('hero.eyebrow', 'Small heading'), title('hero.title'), area('hero.description', 'Description'), image('hero.image', 'Header photo', S.pageHero)],
      },
      {
        title: 'Our story',
        fields: [
          text('story.eyebrow', 'Small heading'),
          title('story.title'),
          list('story.paragraphs', 'Paragraphs', 'Start a paragraph with [PLACEHOLDER] to mark it as awaiting approved copy.'),
          text('story.quote', 'Quote under the photos'),
          image('story.imageMain', 'Tall photo', S.tall),
          image('story.imageSmall', 'Small square photo', S.square),
        ],
      },
      { title: 'Philosophy (dark band)', fields: [text('philosophy.eyebrow', 'Small heading'), title('philosophy.title'), area('philosophy.text', 'Text')] },
      {
        title: 'Our commitment',
        fields: [
          text('commitment.eyebrow', 'Heading'),
          image('commitment.image', 'Photo', S.landscape),
          { path: 'commitment.items', label: 'Commitments', type: 'repeater', itemLabel: 'Commitment', fields: [text('title', 'Title'), area('text', 'Text')] },
        ],
      },
      {
        title: 'Brand values',
        fields: [
          text('values.eyebrow', 'Small heading'),
          title('values.title'),
          { path: 'values.items', label: 'Values', type: 'repeater', itemLabel: 'Value', fields: [text('title', 'Title'), area('text', 'Text')] },
        ],
      },
      finalCta('finalCta'),
    ],
  },
  {
    key: 'ourCoffee',
    title: 'Our Coffee page',
    description: 'Page text. The products themselves are managed in Products.',
    page: '/our-coffee',
    help: 'products',
    groups: [
      { title: 'Search engines', fields: seo },
      {
        title: 'Page header',
        fields: [text('hero.eyebrow', 'Small heading'), title('hero.title'), area('hero.description', 'Description'), image('hero.image', 'Header photo', S.pageHero)],
      },
      {
        title: 'Our approach',
        fields: [
          text('approach.eyebrow', 'Small heading'),
          title('approach.title'),
          { path: 'approach.pillars', label: 'Points', type: 'repeater', itemLabel: 'Point', fields: [text('title', 'Title'), area('text', 'Text')] },
        ],
      },
      {
        title: 'Coffee finder',
        description: 'The three-question quiz. The answers are fixed because they are matched to each product’s roast, flavour and brew methods.',
        fields: [
          text('finder.eyebrow', 'Small heading'),
          title('finder.title'),
          area('finder.description', 'Description'),
          text('finder.brewQuestion', 'Question 1 (brewing)'),
          text('finder.strengthQuestion', 'Question 2 (strength)'),
          text('finder.tasteQuestion', 'Question 3 (taste)'),
          text('finder.resultHeading', 'Heading above the suggestion'),
        ],
      },
      { title: 'Product list', fields: [text('collectionHeading', 'List heading'), text('noMatches', 'Text when no coffee matches the filters'), area('sampleNote', 'Note shown while sample products exist')] },
      {
        title: 'Single product page',
        fields: [
          text('detail.eyebrow', 'Small heading'),
          text('detail.backLink', 'Back link (top)'),
          link('detail.enquireCta', 'Enquire button'),
          text('detail.backCta', 'Back button'),
          text('detail.tastingNotesHeading', 'Tasting notes heading'),
          text('detail.flavourHeading', 'Flavour profile heading'),
          title('detail.relatedHeading', 'Related products heading'),
        ],
      },
      finalCta('finalCta'),
    ],
  },
  {
    key: 'experience',
    title: 'Experience Center page',
    page: '/experience-center',
    help: 'editing-pages',
    groups: [
      { title: 'Search engines', fields: seo },
      {
        title: 'Page header',
        fields: [
          text('hero.eyebrow', 'Small heading'),
          text('hero.badge', 'Red badge'),
          title('hero.title'),
          area('hero.description', 'Description'),
          text('hero.cta', 'Button label'),
          image('hero.image', 'Header photo', S.pageHero),
          text('hero.imageLabel', 'Small label on the photo', 'Leave empty to hide it.'),
        ],
      },
      {
        title: '“Coming soon” band',
        fields: [
          text('announcement.bigWord', 'Large word'),
          text('announcement.accentWord', 'Red italic word'),
          text('announcement.leftNote', 'Left note'),
          text('announcement.rightNote', 'Right note'),
        ],
      },
      {
        title: 'The concept',
        fields: [
          text('concept.eyebrow', 'Small heading'),
          title('concept.title'),
          list('concept.paragraphs', 'Paragraphs'),
          image('concept.imageMain', 'Large photo', S.portrait),
          image('concept.imageSmall', 'Small overlapping photo', S.tall),
          text('concept.imageNote', 'Note under the photos'),
        ],
      },
      {
        title: 'Planned experiences',
        description: 'The five experiences match the interest boxes on the launch-list form, so only their text can be changed.',
        fields: [
          text('planned.eyebrow', 'Small heading'),
          title('planned.title'),
          text('planned.badge', 'Badge'),
          text('planned.note', 'Note under the cards'),
          { path: 'planned.items', label: 'Experiences', type: 'repeater', fixed: true, itemLabel: 'Experience', fields: [text('title', 'Title'), area('text', 'Text')] },
        ],
      },
      {
        title: 'Launch updates sign-up',
        fields: [text('notify.eyebrow', 'Small heading'), title('notify.title'), area('notify.text', 'Text'), image('notify.image', 'Photo', S.halfScreen)],
      },
      { title: 'Partner banner', fields: [title('partner.title'), link('partner.primary', 'Main button'), link('partner.secondary', 'Second button')] },
    ],
  },
  {
    key: 'galleryPage',
    title: 'Gallery page',
    description: 'Page text. The photos themselves are managed in Gallery.',
    page: '/gallery',
    help: 'gallery',
    groups: [
      { title: 'Search engines', fields: seo },
      { title: 'Page header', fields: [text('eyebrow', 'Small heading'), title('title'), area('description', 'Description')] },
      {
        title: 'Category filter names',
        fields: [
          text('categories.all', 'All'),
          text('categories.coffee', 'Coffee'),
          text('categories.products', 'Products'),
          text('categories.brewing', 'Brewing'),
          text('categories.experience-center', 'Experience Center'),
          text('categories.brand', 'Brand'),
          text('emptyText', 'Text when a category has no images'),
        ],
      },
    ],
  },
  {
    key: 'contactPage',
    title: 'Contact page',
    description: 'Page text. Address, email and phone are in Contact details & social.',
    page: '/contact',
    help: 'contact-details',
    groups: [
      { title: 'Search engines', fields: seo },
      { title: 'Page header', fields: [text('eyebrow', 'Small heading'), title('title'), area('description', 'Description')] },
      { title: 'Contact form', fields: [text('formEyebrow', 'Small heading'), title('formTitle', 'Form title'), text('followLabel', 'Social media label')] },
      { title: 'Map', fields: [text('mapComingTitle', 'Title while no map is set'), area('mapComingText', 'Text while no map is set')] },
    ],
  },
  {
    key: 'footer',
    title: 'Footer',
    page: '/',
    help: 'brand-and-menu',
    groups: [
      {
        title: 'Footer',
        fields: [
          area('about', 'Short description under the logo'),
          text('newsletterTitle', 'Newsletter label'),
          text('exploreHeading', '“Explore” column heading', 'This column lists the main menu links.'),
          text('coffeeHeading', '“Coffee” column heading'),
          { path: 'coffeeLinks', label: '“Coffee” column links', type: 'repeater', itemLabel: 'Link', fields: [text('label', 'Label'), text('to', 'Link')] },
          text('businessHeading', '“Business” column heading'),
          area('businessText', '“Business” column text'),
          link('businessLink', '“Business” column link'),
          text('contactHeading', '“Contact” column heading'),
          text('copyright', 'Copyright line', '{year} is replaced with the current year.'),
        ],
      },
    ],
  },
  {
    key: 'notFound',
    title: '“Page not found” page',
    page: '/this-page-does-not-exist',
    help: 'editing-pages',
    groups: [
      {
        title: 'Text',
        fields: [text('eyebrow', 'Small heading'), title('title'), area('text', 'Text'), link('primary', 'Main button'), link('secondary', 'Second button')],
      },
    ],
  },
];

/** Every image slot with its recommended size, for the Help center table. */
export function listImageSlots() {
  const out = [];
  for (const section of CONTENT_SCHEMA) {
    for (const group of section.groups) {
      for (const f of group.fields) {
        if (f.type === 'image') out.push({ page: section.title, group: group.title, label: f.label, size: f.size });
      }
    }
  }
  return out;
}
