import React from 'react';
import { LegalPage, LegalSection } from './LegalPage';

const SECTIONS: LegalSection[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      'AEITCH SMC-PVT LTD ("AEITCH", "we", "us") operates www.aeitch.com and provides AI automation and integration, product development, custom software, and DevOps and cloud engineering services. For any privacy question, contact us at hello@aeitch.com.',
    ],
  },
  {
    heading: 'Information we collect',
    paragraphs: ['We only collect information you choose to send us, mainly through our contact form:'],
    bullets: [
      'Contact details: your name, email address, and optionally your company name and phone number.',
      'Project details: the service you are interested in and the message you write to us.',
      'Technical details sent with the form, such as the page you submitted it from.',
      'Basic server logs kept by our hosting provider (for example IP address, browser type and request time), used for security and reliability.',
    ],
  },
  {
    heading: 'How we use your information',
    bullets: [
      'To reply to your enquiry and discuss a possible project.',
      'To prepare proposals, contracts and invoices if we work together.',
      'To keep our website secure and working properly.',
    ],
    paragraphs: ['We do not sell your personal information, and we do not use it for advertising.'],
  },
  {
    heading: 'Service providers we use',
    paragraphs: [
      'We share information only with providers that help us run this website and our business, and only as much as they need:',
    ],
    bullets: [
      'Vercel: website hosting and delivery.',
      'Resend: delivery of contact form submissions to our inbox.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      'We keep enquiry details for as long as needed to respond and to manage any resulting business relationship, and as required by law. You can ask us to delete your information at any time.',
    ],
  },
  {
    heading: 'Your choices and rights',
    paragraphs: [
      'You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you, by emailing hello@aeitch.com. Depending on where you live (for example California or the European Economic Area), you may have additional rights under local law, and we will honour them.',
    ],
  },
  {
    heading: 'Cookies',
    paragraphs: [
      'This website does not use advertising or tracking cookies. If that changes, we will update this policy before doing so.',
    ],
  },
  {
    heading: 'Security',
    paragraphs: [
      'The website is served only over HTTPS, and access to enquiry data is limited to the AEITCH team members who need it.',
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: [
      'We may update this policy from time to time. The date at the top of this page shows when it last changed.',
    ],
  },
];

export const PrivacyPolicyPage: React.FC = () => (
  <LegalPage
    title="Privacy Policy"
    seoTitle="Privacy Policy: How AEITCH Handles Your Data | AEITCH"
    description="How AEITCH collects, uses and protects the information you share through aeitch.com, and how to contact us about your data."
    canonicalPath="/privacy-policy"
    lastUpdated="December 12, 2026"
    intro="This policy explains what information AEITCH collects through this website, how we use it, and the choices you have."
    sections={SECTIONS}
  />
);
