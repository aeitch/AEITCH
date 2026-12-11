import React from 'react';
import { LegalPage, LegalSection } from './LegalPage';

const SECTIONS: LegalSection[] = [
  {
    heading: 'About these terms',
    paragraphs: [
      'These terms apply to your use of www.aeitch.com, operated by AEITCH SMC-PVT LTD ("AEITCH", "we", "us"). By using the website you agree to them. If you do not agree, please do not use the website.',
    ],
  },
  {
    heading: 'Our services',
    paragraphs: [
      'The website describes our AI automation, product development, custom software, and DevOps and cloud services. Any engagement with AEITCH is governed by a separate written agreement or statement of work signed by both parties, and that agreement takes priority over anything on this website.',
    ],
  },
  {
    heading: 'Website content',
    paragraphs: [
      'Content on this website, including articles, architecture blueprints and case studies, is provided for general information. It is not professional advice for your specific situation, and we make no guarantee that it is complete or up to date.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'The AEITCH name, logo, text, graphics and code on this website belong to AEITCH or its licensors. You may view and share links to our pages, but you may not copy, republish or reuse substantial parts of the content without our written permission.',
    ],
  },
  {
    heading: 'Acceptable use',
    bullets: [
      'Do not attempt to gain unauthorised access to the website or its systems.',
      'Do not use the contact form to send spam, malicious content or unlawful material.',
      'Do not use automated tools in a way that disrupts the website for others.',
    ],
  },
  {
    heading: 'Links to other websites',
    paragraphs: [
      'The website links to third-party sites such as our social profiles. We are not responsible for the content or practices of those sites.',
    ],
  },
  {
    heading: 'Limitation of liability',
    paragraphs: [
      'The website is provided "as is". To the extent permitted by law, AEITCH is not liable for any loss arising from your use of the website or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.',
    ],
  },
  {
    heading: 'Privacy',
    paragraphs: ['How we handle personal information is described in our Privacy Policy at www.aeitch.com/privacy-policy.'],
  },
  {
    heading: 'Changes and contact',
    paragraphs: [
      'We may update these terms from time to time; the date at the top of this page shows the latest version. Questions about these terms can be sent to hello@aeitch.com.',
    ],
  },
];

export const TermsOfServicePage: React.FC = () => (
  <LegalPage
    title="Terms of Service"
    seoTitle="Terms of Service for Using the AEITCH Website | AEITCH"
    description="The terms that apply to using aeitch.com, operated by AEITCH SMC-PVT LTD, including content use, intellectual property and liability."
    canonicalPath="/terms-of-service"
    lastUpdated="December 12, 2026"
    intro="Please read these terms before using the AEITCH website."
    sections={SECTIONS}
  />
);
