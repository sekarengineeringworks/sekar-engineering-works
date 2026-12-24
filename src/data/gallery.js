// Resolve static public assets cleanly for both root and GitHub Pages subpaths
export function assetUrl(relativePath) {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export const SERVICE_IMAGES = {
  gates: assetUrl('images/gates/modern-sliding-gate.jpg'),
  grills: assetUrl('images/grill-doors/modern-grill-door.jpg'),
  sheds: assetUrl('images/sheds/parking-shed.svg'),
  industrial: assetUrl('images/industrial/heavy-structural-fabrication.svg'),
  workshop: assetUrl('images/workshop/owner-welding.jpg'),
};

export const RENTAL_IMAGES = {
  'welding-machine': assetUrl('images/rentals/welding-machine.svg'),
  'grinding-machine': assetUrl('images/rentals/grinding-machine.svg'),
  'cutting-machine': assetUrl('images/workshop/cutting-table-machine.jpg'),
};

export const GALLERY_CATEGORIES = [
  'main-gates',
  'grill-doors',
  'window-grills',
  'sheds',
  'railings',
  'industrial',
  'custom',
  'workshop',
];

/**
 * Each item clearly separates `sourceType`:
 *  - 'sample' -> Reference / sample design (NOT presented as completed work)
 *  - 'actual' -> Genuine photograph from Sekar Engineering Works, Vadalur
 */
export const GALLERY_ITEMS = [
  {
    id: 'gate-modern-sliding',
    category: 'main-gates',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/gates/modern-sliding-gate.jpg'),
    title: { en: 'Modern Horizontal Slat Sliding Gate', ta: 'நவீன கிடைமட்ட ஸ்லைடிங் மெயின் கேட்' },
    caption: {
      en: 'Sample modern MS sliding gate featuring matte charcoal horizontal slats and warm wood-tone accents.',
      ta: 'கிடைமட்ட MS பட்டைகள் மற்றும் நவீன வண்ண வடிவமைப்புடன் கூடிய ஸ்லைடிங் மெயின் கேட் மாதிரி.',
    },
    alt: {
      en: 'Sample photograph of a modern matte charcoal mild steel horizontal slat sliding gate',
      ta: 'நவீன எம்.எஸ். ஸ்லைடிங் மெயின் கேட் மாதிரி புகைப்படம்',
    },
  },
  {
    id: 'gate-traditional-swing',
    category: 'main-gates',
    style: 'traditional',
    sourceType: 'sample',
    src: assetUrl('images/gates/traditional-swing-gate.jpg'),
    title: { en: 'Traditional Ornamental Swing Gate', ta: 'பாரம்பரிய அலங்கார ஸ்விங் மெயின் கேட்' },
    caption: {
      en: 'Sample classic South Indian double swing gate with gold-bronze floral scrollwork and spear finials.',
      ta: 'பாரம்பரிய அலங்கார வேலைப்பாடுகள் மற்றும் உறுதியான அமைப்புடன் கூடிய இரட்டை ஸ்விங் கேட் மாதிரி.',
    },
    alt: {
      en: 'Sample photograph of a traditional ornate South Indian mild steel double swing main entrance gate',
      ta: 'பாரம்பரிய அலங்கார எம்.எஸ். ஸ்விங் கேட் மாதிரி புகைப்படம்',
    },
  },
  {
    id: 'gate-modern-sliding-blueprint',
    category: 'main-gates',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/gates/modern-sliding-gate.svg'),
    title: { en: 'Sliding Gate Technical Elevation', ta: 'ஸ்லைடிங் கேட் தொழில்நுட்ப வரைபடம்' },
    caption: {
      en: 'Reference MS sliding gate structural elevation drawing showing track, frame, and roller spacing.',
      ta: 'டிராக், ஃபிரேம் மற்றும் சக்கர அமைப்புடன் கூடிய ஸ்லைடிங் கேட் மாதிரி வரைபடம்.',
    },
    alt: {
      en: 'Illustrative elevation drawing of a modern mild steel horizontal slat sliding gate',
      ta: 'நவீன எம்.எஸ். ஸ்லைடிங் மெயின் கேட் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'gate-traditional-swing-blueprint',
    category: 'main-gates',
    style: 'traditional',
    sourceType: 'sample',
    src: assetUrl('images/gates/traditional-swing-gate.svg'),
    title: { en: 'Arched Swing Gate Elevation', ta: 'வளைவு ஸ்விங் கேட் வரைபடம்' },
    caption: {
      en: 'Reference arched double swing gate elevation drawing with solid lower kick panels and center rosettes.',
      ta: 'உறுதியான கீழ் தகடு மற்றும் அலங்கார வளைவு கொண்ட இரட்டை ஸ்விங் கேட் மாதிரி வரைபடம்.',
    },
    alt: {
      en: 'Illustrative elevation drawing of a traditional ornamental mild steel double swing gate',
      ta: 'பாரம்பரிய அலங்கார எம்.எஸ். ஸ்விங் கேட் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'grill-door-modern',
    category: 'grill-doors',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/grill-doors/modern-grill-door.jpg'),
    title: { en: 'Modern Geometric Safety Grill Door', ta: 'நவீன வடிவியல் பாதுகாப்பு கிரில் கதவு' },
    caption: {
      en: 'Sample contemporary MS safety grill door with crisp diagonal and vertical pattern over a main door.',
      ta: 'மெயின் கதவிற்குப் பாதுகாப்பாக அமைக்கப்படும் நவீன வடிவியல் எம்.எஸ். கிரில் கதவு மாதிரி.',
    },
    alt: {
      en: 'Sample photograph of a modern dark grey geometric mild steel safety grill door',
      ta: 'நவீன பாதுகாப்பு எம்.எஸ். கிரில் கதவு மாதிரி புகைப்படம்',
    },
  },
  {
    id: 'grill-door-traditional',
    category: 'grill-doors',
    style: 'traditional',
    sourceType: 'sample',
    src: assetUrl('images/grill-doors/traditional-grill-door.svg'),
    title: { en: 'Traditional Diamond Lattice Grill Door', ta: 'பாரம்பரிய வைர வடிவ கிரில் கதவு' },
    caption: {
      en: 'Reference safety grill door design with diagonal diamond latticework and decorative center medallion.',
      ta: 'வைர வடிவ கிரில் அமைப்பு மற்றும் மைய அலங்காரத்துடன் கூடிய பாரம்பரிய பாதுகாப்பு கதவு மாதிரி.',
    },
    alt: {
      en: 'Illustrative drawing of a traditional diamond lattice mild steel grill door',
      ta: 'பாரம்பரிய வைர வடிவ கிரில் கதவு மாதிரி வரைபடம்',
    },
  },
  {
    id: 'window-grill-modern',
    category: 'window-grills',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/window-grills/modern-window-grill.svg'),
    title: { en: 'Modern Minimalist Box Window Grill', ta: 'நவீன பாக்ஸ் ஜன்னல் கிரில்' },
    caption: {
      en: 'Clean horizontal MS bar layout with staggered rectangular accent boxes for modern homes.',
      ta: 'நவீன வீடுகளுக்கான நேர்த்தியான கிடைமட்ட கம்பி மற்றும் சதுர பாக்ஸ் ஜன்னல் கிரில் மாதிரி.',
    },
    alt: {
      en: 'Illustrative drawing of a modern minimalist mild steel box window grill',
      ta: 'நவீன பாக்ஸ் ஜன்னல் கிரில் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'window-grill-traditional',
    category: 'window-grills',
    style: 'traditional',
    sourceType: 'sample',
    src: assetUrl('images/window-grills/traditional-window-grill.svg'),
    title: { en: 'Traditional Scrollwork Window Grill', ta: 'பாரம்பரிய அலங்கார ஜன்னல் கிரில்' },
    caption: {
      en: 'Classic vertical-bar safety grill reference decorated with symmetric curved MS scroll rings.',
      ta: 'பாரம்பரிய வளைவு அலங்கார வளையங்களுடன் கூடிய உறுதியான ஜன்னல் பாதுகாப்பு கிரில் மாதிரி.',
    },
    alt: {
      en: 'Illustrative drawing of a traditional ornamental scrollwork window grill',
      ta: 'பாரம்பரிய அலங்கார ஜன்னல் கிரில் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'shed-parking',
    category: 'sheds',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/sheds/parking-shed.svg'),
    title: { en: 'Residential MS Car Parking Shed', ta: 'வீட்டு கார் பார்க்கிங் MS ஷெட்' },
    caption: {
      en: 'Reference steel square-tube column and sloped truss parking shed for residential compounds.',
      ta: 'வீட்டு வாகன நிறுத்துமிடத்திற்கான உறுதியான எம்.எஸ். தூண் மற்றும் சாய்வு கூரை ஷெட் மாதிரி.',
    },
    alt: {
      en: 'Illustrative elevation drawing of a residential mild steel car parking shed',
      ta: 'வீட்டு கார் பார்க்கிங் எம்.எஸ். ஷெட் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'shed-industrial-truss',
    category: 'sheds',
    style: 'industrial',
    sourceType: 'sample',
    src: assetUrl('images/sheds/industrial-truss-shed.svg'),
    title: { en: 'Industrial Workshop Truss Shed', ta: 'தொழில்துறை & பணிமனை டிரஸ் ஷெட்' },
    caption: {
      en: 'Sample wide-span steel I-beam column and welded triangular roof truss shed concept.',
      ta: 'அகலமான பணிமனை மற்றும் தொழிற்சாலைக்கான ஐ-பீம் தூண் மற்றும் டிரஸ் கூரை ஷெட் மாதிரி.',
    },
    alt: {
      en: 'Illustrative drawing of an industrial steel truss shed structure',
      ta: 'தொழில்துறை டிரஸ் ஷெட் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'railing-modern-stair',
    category: 'railings',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/railings/modern-stair-railing.svg'),
    title: { en: 'Modern Staircase & Balcony Railing', ta: 'நவீன மாடிப்படி & பால்கனி ரெயிலிங்' },
    caption: {
      en: 'Reference MS square-post staircase handrail continuing seamlessly into a balcony guard rail.',
      ta: 'நவீன வீடுகளுக்கான எம்.எஸ். மாடிப்படி மற்றும் பால்கனி பாதுகாப்பு கைப்பிடி மாதிரி.',
    },
    alt: {
      en: 'Illustrative drawing of a modern mild steel staircase and balcony railing',
      ta: 'நவீன மாடிப்படி மற்றும் பால்கனி ரெயிலிங் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'industrial-heavy-schematic',
    category: 'industrial',
    style: 'industrial',
    sourceType: 'sample',
    src: assetUrl('images/industrial/heavy-structural-fabrication.svg'),
    title: { en: 'Heavy Structural & Bucket-Wheel Concept', ta: 'கனரக கட்டமைப்பு & பக்கெட் வீல் மாதிரி' },
    caption: {
      en: 'Illustrative engineering schematic reflecting heavy MS fabrication capability (not a site photograph).',
      ta: 'கனரக எம்.எஸ். ஃபேப்ரிகேஷன் திறனைக் குறிக்கும் மாதிரி வரைபடம் (தளப் புகைப்படம் அல்ல).',
    },
    alt: {
      en: 'Illustrative schematic of a bucket-wheel assembly and gusseted steel I-beam',
      ta: 'கனரக கட்டமைப்பு மற்றும் பக்கெட் வீல் மாதிரி வரைபடம்',
    },
  },
  {
    id: 'custom-partition-frame',
    category: 'custom',
    style: 'modern',
    sourceType: 'sample',
    src: assetUrl('images/custom/custom-ms-partition.svg'),
    title: { en: 'Custom MS Partition & Mezzanine Frame', ta: 'பிரத்யேக MS தடுப்பு & மெசனைன் ஃபிரேம்' },
    caption: {
      en: 'Reference structural mild-steel grid partition and mezzanine steel deck framing for commercial interiors.',
      ta: 'வணிக இடங்களுக்கான பிரத்யேக எம்.எஸ். தடுப்பு மற்றும் மெசனைன் கட்டமைப்பு மாதிரி.',
    },
    alt: {
      en: 'Illustrative drawing of a custom mild steel partition and mezzanine frame',
      ta: 'பிரத்யேக எம்.எஸ். தடுப்பு ஃபிரேம் மாதிரி வரைபடம்',
    },
  },
  // --- Actual Workshop Photographs from Sekar Engineering Works ---
  {
    id: 'ws-exterior',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/workshop-exterior.jpg'),
    title: { en: 'Sekar Engineering Works Front Entrance', ta: 'சேகர் இன்ஜினியரிங் வெர்க்ஸ் முகப்பு' },
    caption: {
      en: 'Genuine exterior photograph of our fabrication workshop signboard and main entrance gate in Vadalur.',
      ta: 'வடலூரில் உள்ள எங்கள் பணிமனை பெயர்ப் பலகை மற்றும் நுழைவு கேட்டின் உண்மையான புகைப்படம்.',
    },
    alt: {
      en: 'Front entrance gate and signboard of Sekar Engineering Works in Vadalur',
      ta: 'வடலூர் சேகர் இன்ஜினியரிங் வெர்க்ஸ் முகப்பு புகைப்படம்',
    },
  },
  {
    id: 'ws-interior',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/workshop-interior.jpg'),
    title: { en: 'Workshop Fabrication Bay', ta: 'பணிமனை ஃபேப்ரிகேஷன் கூடம்' },
    caption: {
      en: 'Inside our Vadalur workshop showing fabrication tables, pillar drill press, and work bay.',
      ta: 'வடலூர் பணிமனையின் உள்ளே உள்ள ஃபேப்ரிகேஷன் மேசைகள் மற்றும் டிரில்லிங் இயந்திரம்.',
    },
    alt: {
      en: 'Interior fabrication bay of Sekar Engineering Works workshop',
      ta: 'சேகர் இன்ஜினியரிங் வெர்க்ஸ் பணிமனையின் உட்புறக் காட்சி',
    },
  },
  {
    id: 'ws-owner-welding',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/owner-welding.jpg'),
    title: { en: 'Hands-On Arc Welding Work', ta: 'நேரடி ஆர்க் வெல்டிங் பணி' },
    caption: {
      en: 'Actual workshop photograph showing careful arc welding on a custom MS steel frame with protective gear.',
      ta: 'பாதுகாப்பு கவசத்துடன் எம்.எஸ். ஃபிரேம் மீது ஆர்க் வெல்டிங் செய்யும் உண்மையான பணிமனை காட்சி.',
    },
    alt: {
      en: 'Workshop owner performing arc welding on a steel table wearing a welding helmet and gloves',
      ta: 'வெல்டிங் தலைக்கவசம் அணிந்து பணிமனையில் வெல்டிங் செய்யும் காட்சி',
    },
  },
  {
    id: 'ws-owner-drilling',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/owner-drilling.jpg'),
    title: { en: 'Precision Pillar Drilling', ta: 'துல்லியமான பில்லர் டிரில்லிங்' },
    caption: {
      en: 'Operating the heavy-duty pillar drill press inside the workshop for accurate steel plate drilling.',
      ta: 'எஃகு தகடுகளில் துல்லியமான துளையிடுவதற்காக பில்லர் டிரில் இயந்திரத்தைப் பயன்படுத்தும் காட்சி.',
    },
    alt: {
      en: 'Owner operating a heavy-duty pillar drill press inside Sekar Engineering Works',
      ta: 'பில்லர் டிரில் இயந்திரத்தை இயக்கும் பணிமனை உரிமையாளர்',
    },
  },
  {
    id: 'ws-owner-bending',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/owner-bending-bar.jpg'),
    title: { en: 'Manual MS Flat-Bar Bending', ta: 'MS ஃபிளாட் பார் வளைப்பு பணி' },
    caption: {
      en: 'Shaping mild-steel flat bars on the workshop bending jig for custom gates, grills, and brackets.',
      ta: 'கேட் மற்றும் கிரில் வடிவமைப்புகளுக்குத் தேவையான எம்.எஸ். பட்டையை வளைக்கும் பணி.',
    },
    alt: {
      en: 'Owner bending a mild steel flat bar on a manual bending jig in the workshop yard',
      ta: 'பணிமனை முற்றத்தில் எம்.எஸ். பட்டையை வளைக்கும் காட்சி',
    },
  },
  {
    id: 'ws-cutting-table',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/cutting-table-machine.jpg'),
    title: { en: 'Motor-Driven Cutting Table & Grinder', ta: 'கட்டிங் மேசை & பெஞ்ச் கிரைண்டர்' },
    caption: {
      en: 'In-house cutting table setup with bench grinder and arc welding unit visible in the workshop.',
      ta: 'பணிமனையில் உள்ள கட்டிங் இயந்திர மேசை, பெஞ்ச் கிரைண்டர் மற்றும் வெல்டிங் இயந்திரம்.',
    },
    alt: {
      en: 'Actual photograph of the motor-driven cutting table machine inside the workshop',
      ta: 'பணிமனையில் உள்ள கட்டிங் மேசை இயந்திரத்தின் உண்மையான புகைப்படம்',
    },
  },
  {
    id: 'ws-drill-compressor',
    category: 'workshop',
    style: 'industrial',
    sourceType: 'actual',
    src: assetUrl('images/workshop/drill-press-compressor.jpg'),
    title: { en: 'Drill Press & Air Compressor Setup', ta: 'டிரில் பிரஸ் & ஏர் கம்ப்ரஸர்' },
    caption: {
      en: 'Workshop drilling machine paired with air compressor supporting daily fabrication and finishing work.',
      ta: 'தினசரி ஃபேப்ரிகேஷன் பணிகளுக்கு உதவும் டிரில்லிங் இயந்திரம் மற்றும் ஏர் கம்ப்ரஸர்.',
    },
    alt: {
      en: 'Pillar drill press and air compressor inside the Sekar Engineering Works workshop',
      ta: 'பணிமனையில் உள்ள டிரில் பிரஸ் மற்றும் ஏர் கம்ப்ரஸர்',
    },
  },
];

export const ACTUAL_WORKSHOP_PHOTOS = GALLERY_ITEMS.filter((item) => item.sourceType === 'actual');
// Showcase all crisp photorealistic gate, grill door, and real welding/workshop images on Home
export const FEATURED_HOME_GALLERY = [
  GALLERY_ITEMS.find((i) => i.id === 'gate-modern-sliding'),
  GALLERY_ITEMS.find((i) => i.id === 'gate-traditional-swing'),
  GALLERY_ITEMS.find((i) => i.id === 'grill-door-modern'),
  GALLERY_ITEMS.find((i) => i.id === 'ws-owner-welding'),
  GALLERY_ITEMS.find((i) => i.id === 'ws-owner-drilling'),
  GALLERY_ITEMS.find((i) => i.id === 'ws-cutting-table'),
].filter(Boolean);
