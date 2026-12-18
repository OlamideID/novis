// All site copy and imagery in one place.
// Photos are from Unsplash (free to use under the Unsplash License, https://unsplash.com/license).

export type Photo = {
  id: string; // images.unsplash.com path id
  alt: string;
  ar: number; // width / height of the original
  credit: string; // photographer, for the credits list
  page: string; // Unsplash page
  pos?: string; // CSS object-position
};

export const photos = {
  jabi: {
    id: 'photo-1678652225243-8445e7535e36',
    alt: 'Sunrise over Jabi Lake in Abuja, the sun low over still water',
    ar: 640 / 457,
    credit: 'Solomon Wada',
    page: 'https://unsplash.com/photos/IW_edtdqcVo',
    pos: '62% 50%',
  },
  solarFarm: {
    id: 'photo-1677273459827-e212995b079d',
    alt: 'Aerial view of long rows of solar panels across a dry plain',
    ar: 16 / 9,
    credit: 'Priamo Mendez',
    page: 'https://unsplash.com/photos/E4XEBPEkgUs',
  },
  rooftop: {
    id: 'photo-1780445392692-a26e723dcf89',
    alt: 'Solar panels installed on a red tiled roof of a family home',
    ar: 4 / 3,
    credit: 'Sergio Martins',
    page: 'https://unsplash.com/photos/1UtCVFoZwn4',
    pos: '60% 60%',
  },
  keke: {
    id: 'photo-1529171918672-ba6d0733a56c',
    alt: 'View from inside a yellow tricycle taxi on a busy street in Lagos',
    ar: 3 / 4,
    credit: 'Joshua Oluwagbemiga',
    page: 'https://unsplash.com/photos/t6nqZ0n3i-k',
    pos: '50% 40%',
  },
  charger: {
    id: 'photo-1744973179090-73ec820176e9',
    alt: 'An electric vehicle charging post with its cable plugged in',
    ar: 3 / 4,
    credit: 'Haberdoedas',
    page: 'https://unsplash.com/photos/WBaRzGnZTD0',
    pos: '40% 50%',
  },
  wind: {
    id: 'photo-1759800713796-1bbc33a51e2f',
    alt: 'Wind turbines silhouetted against a deep orange sunset',
    ar: 2 / 3,
    credit: 'Damian Kravchuk',
    page: 'https://unsplash.com/photos/-AFvWVl9e8c',
    pos: '50% 62%',
  },
  lekki: {
    id: 'photo-1648023200201-8fcede127835',
    alt: 'The Lekki-Ikoyi Link Bridge in Lagos lit up at night over the water',
    ar: 3 / 2,
    credit: 'Opeyemi Adisa',
    page: 'https://unsplash.com/photos/Ww2j734hEcA',
    pos: '58% 50%',
  },
  lagosNight: {
    id: 'photo-1593717191400-84f38ee95485',
    alt: 'Light trails past the Civic Centre towers in Victoria Island, Lagos, at night',
    ar: 640 / 352,
    credit: 'Seun Idowu',
    page: 'https://unsplash.com/photos/0EhDwwtMDks',
  },
  geothermal: {
    id: 'photo-1751175092156-11d5cf10593a',
    alt: 'Plumes of geothermal steam rising from volcanic ground',
    ar: 3 / 2,
    credit: 'Matt Palmer',
    page: 'https://unsplash.com/photos/PzGx2DiJ2bg',
  },
  biogas: {
    id: 'photo-1673208769691-e74104d853fd',
    alt: 'Biogas digester tanks seen from above in a green field',
    ar: 16 / 9,
    credit: 'Julia Koblitz',
    page: 'https://unsplash.com/photos/JJkwsqNv4d0',
  },
  landfill: {
    id: 'photo-1770068511770-827727c2e433',
    alt: 'Aerial view of a landfill with trucks unloading waste',
    ar: 16 / 9,
    credit: 'Unsplash contributor',
    page: 'https://unsplash.com/photos/LtgZDnhAAvs',
  },
  abuja: {
    id: 'photo-1707406534088-09c4b6958cfa',
    alt: 'Aerial view of Abuja on a hazy morning',
    ar: 16 / 9,
    credit: 'Sage David',
    page: 'https://unsplash.com/photos/kaoZ0baYTXY',
  },
  abujaSunset: {
    id: 'photo-1659622439935-6c570f2dfb34',
    alt: 'Street lights silhouetted against a red sunset in Abuja',
    ar: 2 / 3,
    credit: 'Habila Mazawaje',
    page: 'https://unsplash.com/photos/EFPHs59BiT8',
    pos: '50% 70%',
  },
  installer: {
    id: 'photo-1668097613572-40b7c11c8727',
    alt: 'A technician fixing solar panels in place with a drill',
    ar: 3 / 2,
    credit: 'Markus Spiske',
    page: 'https://unsplash.com/photos/rNn_TU8dvoY',
  },
  engineer: {
    id: 'photo-1719848576338-9516ba7ccd8b',
    alt: 'An engineer in a yellow hard hat working on a rooftop solar array',
    ar: 3 / 2,
    credit: 'Siwawut Phoophinyo',
    page: 'https://unsplash.com/photos/JlhvFEVMwng',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const company = {
  name: 'Novis Energy',
  email: 'info@novisenergy.ng',
  address: ['No. 5 Audu Ogbe Street', 'Jabi, Abuja, Nigeria'],
  consultMail:
    'mailto:info@novisenergy.ng?subject=' +
    encodeURIComponent('Consultation request') +
    '&body=' +
    encodeURIComponent(
      'Hello Novis Energy team,\n\nI would like to book a consultation about:\n- Service needed:\n- Location:\n- Timeline and budget:\n\nThank you,\n',
    ),
};

export type Sector = {
  slug: string;
  name: string;
  short: string; // gallery blurb
  headline: string;
  lede: string;
  body: string[];
  fact?: { value: string; label: string };
  quote?: string;
  hero: PhotoKey;
  gallery: PhotoKey[];
};

export const sectors: Sector[] = [
  {
    slug: 'solar',
    name: 'Solar Energy',
    short: 'Rooftop, commercial and utility solar, on-grid or off it, designed for the African sun.',
    headline: 'Powering Africa with the world’s most common resource.',
    lede:
      'Harnessing the power of the sun to provide sustainable, clean energy across Africa. Our solar systems deliver reliable, cost-effective power for communities, businesses and industries.',
    body: [
      'We design, build and maintain solar projects of every size: rooftop systems for homes, hybrid systems for businesses, and solar farms for communities and industry.',
      'Our solutions include grid-tied systems, off-grid installations and microgrids. Every system ships with smart monitoring and automated controls, so you can see what it produces and we can keep it running.',
      'From feasibility studies and environmental assessments to construction, commissioning and long-term operation and maintenance, one team manages the whole project.',
    ],
    fact: { value: 'On-grid · Off-grid · Microgrid', label: 'Systems we design and build' },
    hero: 'solarFarm',
    gallery: ['rooftop', 'installer'],
  },
  {
    slug: 'gas-biofuels',
    name: 'Gas & Biofuels',
    short: 'Cleaner gases and energy-crop biofuels as the bridge from fossil fuels to zero emissions.',
    headline: 'Leading Africa’s energy transition with gas and biofuels.',
    lede:
      'Natural gas is a transition fuel: more economical than many emerging renewables and less polluting than other fossil fuels, which makes gas-powered mobility a natural first step.',
    body: [
      'The production of cleaner gases, like green or blue hydrogen, opens the way to zero-emission mobility with hydrogen-powered vehicles.',
      'Transport is one of the biggest sources of greenhouse-gas emissions. Encouraging the adoption of hydrogen vehicles would make a major contribution to a climate-friendly world.',
      'Clean gases and biofuels will complement fossil gas well into the future, and they bring new social and economic opportunities for Africa. Our plan is to grow dedicated energy crops, such as cacti, for biofuel, so that fuel never competes with food crops like corn, cassava and sugar cane.',
    ],
    fact: { value: '23–30%', label: 'of greenhouse-gas emissions come from transport' },
    hero: 'biogas',
    gallery: ['abuja', 'lagosNight'],
  },
  {
    slug: 'sustainable-transport',
    name: 'Sustainable Transport',
    short: 'Solar-powered tricycles, electric vehicles and the charging network to run them.',
    headline: 'Powering mobility, empowering Africa.',
    lede:
      'The electrification of transport is the new frontier for mobility. Novis Energy is championing EV adoption: affordable, easy-to-maintain vehicles for Africans, with excellent charging infrastructure and after-sales service.',
    body: [
      'Ending tailpipe emissions and cutting the air pollutants that harm our cities takes a collective effort: moving our transport from combustion engines to electric vehicles and clean gas.',
      'Our solar-powered electric tricycles are built for African cities and rural roads alike, for last-mile delivery, passenger transport and commercial work. Each has integrated solar panels, smart battery management and GPS tracking for fleet management.',
      'We are building charging stations along urban and highway corridors, with fast DC charging, solar-powered options and turnkey solutions for businesses, municipalities and residential estates.',
    ],
    quote: 'Africa is awake to local solutions to our local challenges.',
    hero: 'keke',
    gallery: ['charger', 'lagosNight'],
  },
  {
    slug: 'wind-farms',
    name: 'Wind Farms',
    short: 'Mapping and developing the continent’s strongest wind corridors, starting in the north.',
    headline: 'Harnessing Africa’s strongest winds.',
    lede:
      'Wind power grew by an average of about 30 percent a year between 1996 and 2008, making it one of the world’s fastest-growing energy resources in both reach and technology.',
    body: [
      'Wind resource mapping sets the upper limit of what can be built. One study found that Africa has a technical wind capacity of almost 180,000 terawatt hours a year, enough to meet the whole continent’s electricity demand 250 times over.',
      'The best wind is found along the coasts: in the north (Algeria, Egypt, Morocco, Tunisia and Mauritania), the east (Djibouti, Eritrea, Seychelles and Somalia), the west (Cape Verde) and the south (South Africa and Lesotho). In Nigeria, the north looks most promising.',
    ],
    fact: { value: '180,000 TWh', label: 'Africa’s technical wind potential, every year' },
    hero: 'wind',
    gallery: ['abujaSunset', 'solarFarm'],
  },
  {
    slug: 'geothermal',
    name: 'Geothermal Power',
    short: 'Reliable baseload power from the heat beneath our feet, whatever the weather.',
    headline: 'Powering Africa with the heat beneath our feet.',
    lede:
      'With abundant geothermal resources, the heat under the ground can generate clean, efficient baseload electricity for businesses, homes and government institutions.',
    body: [
      'Geothermal is a more reliable renewable source than solar and wind, because it does not depend on the weather.',
      'Kenya is Africa’s largest geothermal producer today, generating about 40 percent of its electricity from geothermal plants. Our plan is to develop Africa’s geothermal potential over the next decade.',
      'We will start with a geothermal plant to power oil and gas operations in the Niger Delta, and go on to invest in a series of geothermal power stations across the continent.',
    ],
    fact: { value: '40%', label: 'of Kenya’s electricity comes from geothermal plants' },
    hero: 'geothermal',
    gallery: ['abuja', 'engineer'],
  },
  {
    slug: 'waste-to-energy',
    name: 'Waste to Energy',
    short: 'Turning dumpsites into feedstock, and the methane they release into power.',
    headline: 'Turning Africa’s waste challenge into its energy feedstock.',
    lede:
      'Novis Energy aims to lead the net-zero charge by cutting the methane released by illegal dumpsites and landfills. Methane has around 30 times the climate impact of carbon dioxide.',
    body: [
      'Waste-to-energy is a high priority for us. Our target is to produce energy and alternative fuels from waste, through biochemical processes like anaerobic digestion and fermentation, and thermochemical processes like pyrolysis and gasification.',
      'In 2018 there were over 2,000 waste-to-energy plants converting municipal solid waste into energy and heat around the world. Only two were in Africa, and none was working in Nigeria.',
      'As a research-focused company, we use feasibility studies, innovation, technology and partnerships to choose the best system for each kind of waste, and turn it into energy that unlocks Africa’s growth.',
    ],
    fact: { value: '2 of 2,000+', label: 'waste-to-energy plants worldwide were in Africa (2018)' },
    hero: 'landfill',
    gallery: ['biogas', 'abuja'],
  },
];

export const solutions: { kicker: string; title: string; photo: PhotoKey; body: string[] }[] = [
  {
    kicker: 'Smart mobility',
    title: 'Solar-powered electric tricycles',
    photo: 'keke',
    body: [
      'Solar-powered electric tricycles designed for African urban and rural transport, combining solar charging with efficient electric drive.',
      'Affordable, low-emission and cheap to run: built for last-mile delivery, passenger transport and commercial work.',
      'Each tricycle has integrated solar panels, smart battery management and GPS tracking for performance and fleet management.',
    ],
  },
  {
    kicker: 'Electric vehicles',
    title: 'Next-generation mobility',
    photo: 'lagosNight',
    body: [
      'Electric vehicles for the African market, from passenger cars to commercial vehicles, designed for durability and efficiency.',
      'Advanced batteries, regenerative braking and smart connectivity, built for African road conditions.',
      'Full lifecycle support: customisation, maintenance and battery management to keep every vehicle performing.',
    ],
  },
  {
    kicker: 'Charging infrastructure',
    title: 'Powering the EV revolution',
    photo: 'charger',
    body: [
      'Charging stations along urban and highway corridors that support every EV type and charging standard.',
      'Fast DC charging, smart-grid integration, app connectivity and solar-powered charging options.',
      'Turnkey charging for businesses, municipalities and residential estates, with installation, maintenance and 24/7 support.',
    ],
  },
  {
    kicker: 'Renewable systems & infrastructure',
    title: 'Sustainable power, end to end',
    photo: 'solarFarm',
    body: [
      'Solar farms, wind installations and hybrid power systems: we design, build and maintain large-scale renewable projects.',
      'Grid-tied systems, off-grid installations and microgrids for communities and industry, all with smart monitoring and automated controls.',
      'Full project management, from feasibility studies and environmental assessments to commissioning and long-term operation.',
    ],
  },
  {
    kicker: 'Research & development',
    title: 'Innovation in renewable technology',
    photo: 'installer',
    body: [
      'R&D in solar panels, battery storage and inverters designed for African climates and energy needs.',
      'We work on the efficiency, durability and cost of renewable components with universities and research institutions.',
      'Focus areas: advanced photovoltaic materials, next-generation battery chemistry, smart inverters and energy management for tropical environments.',
    ],
  },
  {
    kicker: 'Consultancy & technical services',
    title: 'Expert guidance for your energy journey',
    photo: 'engineer',
    body: [
      'Project development, feasibility studies, regulatory compliance and technical due diligence for investors and developers.',
      'Energy audits, system design optimisation, performance monitoring and troubleshooting to get the most from your investment.',
      'Training, capacity-building workshops and technical support for organisations and communities adopting renewable energy.',
    ],
  },
];

export const stages: {
  n: string;
  label: string;
  heading: [string, string];
  text: string;
  list: string[];
  photo: PhotoKey;
  caption: [string, string];
}[] = [
  {
    n: '01',
    label: 'Assess',
    heading: ['It starts with the site,', 'not the panels.'],
    text: 'Energy audits, feasibility studies and environmental assessments come first, so the system fits the load, the land and the budget.',
    list: ['Energy audit', 'Feasibility study', 'Environmental assessment'],
    photo: 'abuja',
    caption: ['Stage 01', 'Assess'],
  },
  {
    n: '02',
    label: 'Design',
    heading: ['Designed to be', 'bankable.'],
    text: 'We optimise the design, handle regulatory compliance and prepare the technical due diligence that investors and lenders ask for.',
    list: ['System design', 'Regulatory compliance', 'Technical due diligence'],
    photo: 'engineer',
    caption: ['Stage 02', 'Design'],
  },
  {
    n: '03',
    label: 'Build',
    heading: ['Built and commissioned', 'by one team.'],
    text: 'Installation, testing and commissioning are managed by the same engineers who designed the system, with smart monitoring set up from day one.',
    list: ['Installation', 'Commissioning', 'Smart monitoring'],
    photo: 'installer',
    caption: ['Stage 03', 'Build'],
  },
  {
    n: '04',
    label: 'Operate',
    heading: ['Running on day one,', 'and every day after.'],
    text: 'Long-term operation and maintenance, 24/7 technical support, and training so your team can run the system with confidence.',
    list: ['Operation & maintenance', '24/7 technical support', 'Training & capacity building'],
    photo: 'solarFarm',
    caption: ['Stage 04', 'Operate'],
  },
];

export const values = [
  { letter: 'T', word: 'Teamwork', text: 'Working as one with our stakeholders.' },
  { letter: 'R', word: 'Respect', text: 'For the earth’s resources and for human life.' },
  { letter: 'I', word: 'Innovation', text: 'To create a carbon-neutral environment.' },
  { letter: 'B', word: 'Beneficence', text: 'Helping humanity live better.' },
  { letter: 'E', word: 'Excellence', text: 'In everything we do.' },
];

export const proofStats = [
  { value: '180,000 TWh', label: 'Africa’s technical wind potential a year' },
  { value: '23–30%', label: 'of emissions come from transport' },
  { value: '2 of 2,000+', label: 'waste-to-energy plants were in Africa' },
  { value: '40%', label: 'of Kenya’s power is geothermal' },
];
