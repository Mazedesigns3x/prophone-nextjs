import ProPhoneCinematic from './ProPhoneCinematic';

export const metadata = {
  metadataBase: new URL('https://prophone.de'),
  title: 'ProPhone – 47% Mobilfunkkosten sparen (24/7 Support)',
  description: '47% Einsparungen garantiert. Proaktive Tarifoptimierung und 24/7 Support für Geschäftskunden.',
  keywords: ['Mobilfunk', 'Tarifoptimierung', 'Geschäftskunden', '24/7 Support', 'Kosten senken'],
  openGraph: {
    title: 'ProPhone – Sparen Sie 47% Mobilfunkkosten',
    description: 'ProPhone reduziert Ihre Mobilfunkkosten um bis zu 47% und betreut Sie rund um die Uhr.',
    images: ['/prophone-hero.png'],
  },
};

export default function Page() {
  return <ProPhoneCinematic />;
}
