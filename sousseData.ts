export interface StoryChapter {
  id: string;
  index: string;
  era: string;
  title: string;
  subtitle: string;
  narrative: string;
  quote: string;
  locationNote: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface Destination {
  id: string;
  index: string;
  name: string;
  kicker: string;
  era: string;
  location: string;
  summary: string;
  story: string;
  highlight: string;
  bestTime: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  aspectClass: string;
}

export interface LifestyleChapter {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  detailTitle: string;
  detailBody: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface GalleryFrame {
  id: string;
  index: string;
  title: string;
  location: string;
  category: 'Heritage' | 'Coast & Life';
  moodTag: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  widthClass: string;
  aspectClass: string;
}

export const IMAGES = {
  heroRibat: '/src/assets/images/sousse_hero_ribat_coast_1795964501881.jpg',
  medinaAlley: '/src/assets/images/sousse_medina_alley_1795964502353.jpg',
  greatMosque: '/src/assets/images/sousse_great_mosque_1795964503126.jpg',
  mosaicMuseum: '/src/assets/images/sousse_mosaic_museum_1795964503981.jpg',
  portKantaoui: '/src/assets/images/sousse_port_kantaoui_1795964504521.jpg',
  lifestyleCoast: '/src/assets/images/sousse_tunisian_lifestyle_1795964505324.jpg',
} as const;

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'hadrumetum',
    index: '01',
    era: 'Ancient Times',
    title: 'Hadrumetum by the Sea',
    subtitle: 'From Phoenician port to Roman coastal city',
    narrative:
      'Long ago, Phoenician sailors built a trading port here called Hadrumetum. Later, it grew into a wealthy Roman city. Artists decorated grand homes with colorful stone mosaics of sea gods and ocean life that visitors can still admire today.',
    quote: 'Every wave along the shore carries thousands of years of Mediterranean stories.',
    locationNote: 'Ancient Hadrumetum · Sousse Coast',
    image: IMAGES.mosaicMuseum,
    imageAlt: 'Colorful Roman sea mosaic on display inside the Sousse Archaeological Museum',
    objectPosition: 'center center',
  },
  {
    id: 'aghlabid',
    index: '02',
    era: '9th Century CE',
    title: 'Golden Walls & Towers',
    subtitle: 'Stone fortresses watching over the coast',
    narrative:
      'During the 9th century, the Aghlabid rulers shaped the heart of Sousse. They built strong golden-stone walls, the Ribat fortress, and the Great Mosque. From the Ribat watchtower, guards watched the horizon to keep the coastal town safe.',
    quote: 'Warm stone built to stand for centuries, glowing softly in the afternoon sun.',
    locationNote: 'Medina Quarter · Central Sousse',
    image: IMAGES.greatMosque,
    imageAlt: 'Peaceful stone courtyard and arches of the Great Mosque of Sousse',
    objectPosition: 'center center',
  },
  {
    id: 'pearl-sahel',
    index: '03',
    era: 'Sousse Today',
    title: 'The Pearl of the Sahel',
    subtitle: 'Where timeless streets meet coastal life',
    narrative:
      'Today, Sousse blends its proud past with a lively, welcoming spirit. Morning sunlight shines on whitewashed Medina lanes and blue wooden doors. By evening, families stroll along the seafront and enjoy fresh seafood beside the boats at Port El Kantaoui.',
    quote: 'A historic city that stays warm, colorful, and full of everyday life.',
    locationNote: 'Gulf of Hammamet · Tunisia',
    image: IMAGES.medinaAlley,
    imageAlt: 'Charming whitewashed alleyway with a blue wooden door and flowers in the Medina of Sousse',
    objectPosition: 'center 38%',
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'medina',
    index: '01',
    name: 'The Medina of Sousse',
    kicker: 'UNESCO World Heritage Site · Recognized in 1988',
    era: '9th Century Walls',
    location: 'Historic Center of Sousse',
    summary:
      'Surrounded by golden stone walls, this charming old town is filled with whitewashed houses, bright blue doors, shaded arches, and welcoming local markets.',
    story:
      'Walking through the Medina feels like stepping into another time. Its stone walls, mostly built in the 9th century, stretch for more than two kilometers around narrow cobblestone streets. People still live and work here every day—artisans shape copper lamps, shopkeepers arrange colorful spices, and red bougainvillea blooms beside quiet stone doorways.',
    highlight: 'Over 2 km of historic stone walls, traditional souks, and vaulted stone alleys',
    bestTime: 'Morning, when soft sunlight brightens the white walls and markets come alive',
    image: IMAGES.medinaAlley,
    imageAlt: 'Sunlit cobblestone lane inside the UNESCO Medina of Sousse with a turquoise door and red flowers',
    objectPosition: 'center 35%',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ribat',
    index: '02',
    name: 'The Ribat of Sousse',
    kicker: 'Historic Coastal Fortress & Watchtower',
    era: 'Late 8th Century – 821 CE',
    location: 'Edge of the Medina, Sousse',
    summary:
      'One of North Africa’s oldest and best-kept Islamic fortresses, crowned by a tall round tower with stunning views over the Medina rooftops and the sea.',
    story:
      'Built in the late 8th century and expanded in 821 CE with its famous Nador watchtower, the Ribat served as both a coastal fortress and a peaceful place for prayer and study. Climbing the stone steps to the top rewards you with one of the finest views in Tunisia: the Great Mosque below, white rooftops all around, and the deep blue Mediterranean stretching ahead.',
    highlight: 'The 821 CE cylindrical watchtower, inner stone courtyard, and panoramic sea terrace',
    bestTime: 'Late afternoon, when golden sunlight warms the stone walls and towers',
    image: IMAGES.heroRibat,
    imageAlt: 'The ancient stone Ribat fortress and tall watchtower overlooking the Medina and Mediterranean Sea in Sousse',
    objectPosition: '22% 35%',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'great-mosque',
    index: '03',
    name: 'The Great Mosque of Sousse',
    kicker: '9th-Century Landmark · Peaceful Stone Courtyard',
    era: 'Built in 851 CE',
    location: 'Opposite the Ribat, Sousse',
    summary:
      'Built in 851 CE with strong stone walls and elegant rounded arches, this peaceful mosque stands across from the Ribat as a masterpiece of early Islamic architecture.',
    story:
      'Ordered by the Aghlabid ruler Abu al-Abbas Muhammad I in 851 CE, the Great Mosque looks different from most mosques because it has corner towers instead of a tall minaret. Inside, its large open courtyard feels calm and welcoming, framed by graceful stone arches and warm limestone paving that glows in the morning sun.',
    highlight: 'Spacious open courtyard, horseshoe stone arches, and carved Arabic stone inscriptions',
    bestTime: 'Early morning, when long shadows fall calmly across the stone courtyard',
    image: IMAGES.greatMosque,
    imageAlt: 'Golden sandstone arches and peaceful courtyard of the Great Mosque of Sousse',
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'archaeological-museum',
    index: '04',
    name: 'Sousse Archaeological Museum',
    kicker: 'Inside the Historic Kasbah Fortress',
    era: 'Roman Era Treasures',
    location: 'Upper Kasbah Hill, Sousse',
    summary:
      'Set inside a hilltop stone fortress, this museum protects Tunisia’s second-largest collection of Roman mosaics—vivid artworks made from thousands of tiny colored stones.',
    story:
      'Perched at the highest point of the Medina inside the Kasbah fortress, the museum brings ancient Tunisia vividly to life. Its sunlit stone rooms showcase remarkable Roman mosaics found in Sousse and nearby towns, including scenes of Neptune, fishing boats, sea creatures, and daily coastal life crafted nearly two thousand years ago.',
    highlight: 'The famous Triumph of Neptune mosaic and Tunisia’s second-largest Roman mosaic collection',
    bestTime: 'Midday, offering a cool and quiet escape inside thick stone galleries',
    image: IMAGES.mosaicMuseum,
    imageAlt: 'Ancient Roman floor mosaic showing Neptune inside the stone rooms of Sousse Archaeological Museum',
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'port-el-kantaoui',
    index: '05',
    name: 'Port El Kantaoui',
    kicker: 'Scenic Seaside Marina & Garden Village',
    era: 'Built in 1979',
    location: 'North Coast of Sousse',
    summary:
      'A charming harbor village built around clear turquoise water, where white Tunisian arches, palm trees, and moored sailboats create a relaxing coastal escape.',
    story:
      'Opened in 1979 just north of the city center, Port El Kantaoui was designed to reflect traditional Tunisian coastal architecture rather than tall modern towers. Visitors come to walk beside swaying masts, browse small craft shops, dine outdoors along the water, or board a boat trip into the calm bay.',
    highlight: 'Whitewashed coastal arches, palm-lined walkways, and a lively yacht harbor',
    bestTime: 'Sunset and evening, when warm lights reflect across the calm harbor water',
    image: IMAGES.portKantaoui,
    imageAlt: 'White arches, palm trees, and sailboats along the turquoise harbor of Port El Kantaoui',
    objectPosition: 'center center',
    aspectClass: 'aspect-[16/9]',
  },
];

export const LIFESTYLE_CHAPTERS: LifestyleChapter[] = [
  {
    id: 'beaches',
    index: '01',
    title: 'Golden Beaches & Clear Sea',
    kicker: 'Boujaafar Beach · Seafront Walks',
    description:
      'Right beside the old city walls, Boujaafar Beach offers soft golden sand and clear, gentle turquoise water. It is an ideal spot for a morning swim or a relaxing walk along the palm-lined shore.',
    detailTitle: 'Where the City Meets the Waves',
    detailBody:
      'From the historic harbor all the way north toward Port El Kantaoui, Sousse’s coastline invites you to slow down and enjoy bright Mediterranean skies.',
    image: IMAGES.lifestyleCoast,
    imageAlt: 'Sunny coastal view over Boujaafar beach and the historic walls of Sousse',
    objectPosition: 'center 25%',
  },
  {
    id: 'gastronomy',
    index: '02',
    title: 'Fresh Flavors & Mint Tea',
    kicker: 'Grilled Fish · Warm Bread · Sweet Mint Tea',
    description:
      'Food in Sousse celebrates fresh Mediterranean ingredients: grilled sea fish drizzled with golden Tunisian olive oil, crispy brik, warm oven-baked bread, and flavorful harissa.',
    detailTitle: 'Shared Around the Table',
    detailBody:
      'Meals often end slowly with colorful handmade ceramic bowls of fruit and traditional green mint tea topped with pine nuts.',
    image: IMAGES.lifestyleCoast,
    imageAlt: 'Traditional Tunisian seaside meal with grilled fish, fresh bread, olives, figs, and mint tea',
    objectPosition: 'center 78%',
  },
  {
    id: 'markets',
    index: '03',
    title: 'Colorful Markets & Crafts',
    kicker: 'Medina Souks · Handmade Treasures',
    description:
      'Inside the shaded Medina alleys, friendly shopkeepers sell hand-painted pottery, carved olive wood, woven carpets, brass lanterns, and fragrant jasmine flowers.',
    detailTitle: 'Crafted by Local Hands',
    detailBody:
      'Every corner brings new colors and scents, offering a true taste of Tunisian hospitality and everyday tradition.',
    image: IMAGES.medinaAlley,
    imageAlt: 'Sunlit Medina market street with colorful flowers and traditional blue wooden door',
    objectPosition: 'center 48%',
  },
  {
    id: 'architecture',
    index: '04',
    title: 'White Walls & Blue Doors',
    kicker: 'Timeless Stone · Bright Coastal Light',
    description:
      'Sousse is known for its harmony of colors: warm golden sandstone, bright whitewashed walls that reflect the summer heat, and cheerful sky-blue doors and windows.',
    detailTitle: 'Built for Sun and Sea Breeze',
    detailBody:
      'Shaded stone arches and quiet courtyards keep homes cool and peaceful even on the sunniest afternoons.',
    image: IMAGES.greatMosque,
    imageAlt: 'Warm golden stone arches and sunlit courtyard in Sousse',
    objectPosition: 'center center',
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'frame-1',
    index: '01',
    title: 'Guardians of the Bay',
    location: 'The Ribat & Harbor, Sousse',
    category: 'Heritage',
    moodTag: 'Golden Hour',
    caption: 'The ancient watchtower rises above golden stone walls, white rooftops, and the shimmering port.',
    image: IMAGES.heroRibat,
    imageAlt: 'Sousse Ribat tower and coastal harbor bathed in golden sunlight',
    objectPosition: 'center center',
    widthClass: 'w-[82vw] sm:w-[60vw] lg:w-[46vw]',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'frame-2',
    index: '02',
    title: 'Blue Doors of the Medina',
    location: 'Old City Lanes, Sousse',
    category: 'Heritage',
    moodTag: 'Morning Light',
    caption: 'Bright flowers and patterned blue doors bring vibrant color to the peaceful stone streets.',
    image: IMAGES.medinaAlley,
    imageAlt: 'Whitewashed Medina alleyway with a turquoise door and red flowers',
    objectPosition: 'center 35%',
    widthClass: 'w-[72vw] sm:w-[46vw] lg:w-[30vw]',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'frame-3',
    index: '03',
    title: 'Peace in Golden Stone',
    location: 'Great Mosque Courtyard',
    category: 'Heritage',
    moodTag: 'Morning Calm',
    caption: 'Graceful stone arches frame a quiet open courtyard built more than eleven centuries ago.',
    image: IMAGES.greatMosque,
    imageAlt: 'Courtyard and sandstone arches of the Great Mosque of Sousse',
    objectPosition: 'center center',
    widthClass: 'w-[80vw] sm:w-[56vw] lg:w-[42vw]',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'frame-4',
    index: '04',
    title: 'Stories in Stone',
    location: 'Sousse Archaeological Museum',
    category: 'Heritage',
    moodTag: 'Roman Art',
    caption: 'Ancient Roman artists created lifelike scenes of Neptune and sea creatures using tiny colored stones.',
    image: IMAGES.mosaicMuseum,
    imageAlt: 'Roman mosaic of Neptune in the Sousse Archaeological Museum',
    objectPosition: 'center center',
    widthClass: 'w-[78vw] sm:w-[54vw] lg:w-[40vw]',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'frame-5',
    index: '05',
    title: 'Sailboats by the Arches',
    location: 'Port El Kantaoui Marina',
    category: 'Coast & Life',
    moodTag: 'Late Afternoon',
    caption: 'White coastal buildings curve gently around calm turquoise water and resting yachts.',
    image: IMAGES.portKantaoui,
    imageAlt: 'Port El Kantaoui harbor with white buildings and sailboats',
    objectPosition: 'center center',
    widthClass: 'w-[84vw] sm:w-[62vw] lg:w-[48vw]',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'frame-6',
    index: '06',
    title: 'A Taste of the Coast',
    location: 'Boujaafar Seafront, Sousse',
    category: 'Coast & Life',
    moodTag: 'Sea Breeze',
    caption: 'Fresh grilled fish, warm bread, ripe figs, and mint tea served overlooking Boujaafar Bay.',
    image: IMAGES.lifestyleCoast,
    imageAlt: 'Tunisian seaside dining table overlooking Boujaafar beach in Sousse',
    objectPosition: 'center center',
    widthClass: 'w-[78vw] sm:w-[52vw] lg:w-[38vw]',
    aspectClass: 'aspect-[4/3]',
  },
];
