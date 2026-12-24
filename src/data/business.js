export const BUSINESS_INFO = {
  name: 'Sekar Engineering Works',
  nameTa: 'சேகர் இன்ஜினியரிங் வெர்க்ஸ்',
  location: 'Vadalur, Tamil Nadu, India',
  locationTa: 'வடலூர், தமிழ்நாடு, இந்தியா',
  experienceYears: '25+',
  phones: [
    {
      display: '94423 91167',
      raw: '9442391167',
      international: '919442391167',
      telHref: 'tel:+919442391167',
    },
    {
      display: '63690 93176',
      raw: '6369093176',
      international: '916369093176',
      telHref: 'tel:+916369093176',
    },
  ],
  email: 'sekarengineeringworksvadalur@gmail.com',
  emailHref: 'mailto:sekarengineeringworksvadalur@gmail.com',
};

export function buildWhatsAppUrl(phoneInternational, message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneInternational}?text=${encoded}`;
}
