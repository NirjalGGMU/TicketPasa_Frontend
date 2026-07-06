// Curated pool of verified, stable Unsplash CDN photo IDs.
// Every key below was visually checked against its actual photo content
// (not guessed from the URL) so genre/context assignments in movies.js and
// cinemas.js are accurate rather than coincidental.
export function unsplash(id, { w = 800, h = 1200, q = 80 } = {}) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=${q}&auto=format`
}

export const PHOTO = {
  neonCinemaFacade: '1536440136628-849c177e76a1', // pink neon "CINEMA" storefront at night
  darkSmokeAbstract: '1478760329108-5c3ed9d495a0', // dark teal smoky abstract texture
  planetNebula: '1462331940025-496dfbfc7564', // blue planet / nebula sphere
  auroraPurpleSky: '1419242902214-272b3f66ee7a', // purple-pink starry aurora sky
  greenMountainRidge: '1470071459604-3b5ec3a7fe05', // green mountain ridge, daytime clouds
  snowPeakClouds: '1506905925346-21bda4d32df4', // snow peak above clouds, warm light
  starryMountainNight: '1519681393784-d120267933ba', // starry night over mountain silhouette
  mistyValley: '1482938289607-e9573fc25ebb', // foggy valley with river
  cityStreetDay: '1449824913935-59a10b8d2000', // city street, skyscrapers, daytime
  oceanWaveCloseup: '1518837695005-2083093ee35b', // ocean wave close-up, blue
  forestCanopySun: '1440342359743-84fcb8c21f21', // forest canopy, sunburst through trees
  spiralGalaxy: '1543722530-d2c3201371e7', // actual spiral galaxy
  colorfulNebula: '1502134249126-9f3755a50d78', // colorful nebula / deep space
  dslrCamera: '1502920917128-1aa500764cbd', // DSLR camera on white background
  starryNightSky: '1534796636912-3b95b3ab5986', // dark starry night sky
  cityNightTrails: '1493514789931-586cb221d7a7', // city at night, light trails
  bandConcertStage: '1521337581100-8ca9a73a5f79', // musicians performing on stage
  fieryMountainPeaks: '1508739773434-c26b3d09e071', // dramatic red/orange mountain peaks
  womanPortraitCloseup: '1440589473619-3cde28941638', // woman face close-up portrait
  goldenGateBridgeDay: '1501594907352-04cda38ebc29', // Golden Gate bridge, daytime
  cityStreetNight: '1519501025264-65ba15a82390', // skyscrapers at night, cars
  cyclistRace: '1517649763962-0c623066013b', // group of cyclists racing
  personOceanRocks: '1526779259212-939e64788e3c', // person sitting on rocks by ocean
  pinkRoseCloseup: '1518895949257-7621c3c786d7', // pink rose close-up
  vintageFilmMailer: '1571847140471-1d7766e825ea', // vintage "leave your films here" Kodak sign
  filmProjectorSmoke: '1478720568477-152d9b164e26', // old film projector with smoke
  mistyGreenValley: '1536152470836-b943b246224c', // misty mountain valley, teal tone
  personHeadphonesLaptop: '1610484826967-09c5720778c7', // person with headphones and laptop
  tropicalMistyMountains: '1517322048670-4fba75cbbb62', // palm trees, misty mountains
  goldenGateBridgeTeal: '1449034446853-66c86144b0ad', // Golden Gate bridge, teal tone
  vintageFilmReels: '1440404653325-ab127d49abc1', // vintage film reel canisters
  noirManWalking: '1536243298747-ea8874136d64', // man in dark suit, silhouette on street
  desertRoadStraight: '1518623001395-125242310d0c', // long straight desert road
  emptyRedAuditorium: '1489599849927-2ee91cede3ba', // empty red cinema auditorium, screen visible
  crowdedTheaterRed: '1517604931442-7e0c8ed2963c', // crowd watching screen, red lighting
  abstractEyeGeometric: '1585951237318-9ea5e175b891', // abstract geometric shapes with eye
  concertCrowdHands: '1517457373958-b7bdd4587205', // concert crowd, hands up
  purpleBlueGradient: '1614854262340-ab1ca7d079c7', // abstract purple/blue gradient
  emptyCinemaScreen: '1595769816263-9b910be24d5f', // big empty cinema screen, theater seats
  abstractGoldStreaks: '1478147427282-58a87a120781', // dark abstract with gold light streaks
  santoriniBuildings: '1533105079780-92b9be482077', // white/blue Mediterranean buildings
  hotelNeonNight: '1517840901100-8179e982acb7', // neon hotel sign at night
  clapperboardHandBW: '1594909122845-11baa439b7bf', // hand holding film clapperboard
  phoneEditingApp: '1615680022647-99c397cbcaea', // hand holding phone with colorful app
  vintageTV: '1509281373149-e957c6296406', // old television on wooden table
  clapperboardPink: '1594908900066-3f47337549d8', // clapperboard, pink background
  carnivalRide: '1502136969935-8d8eef54d77b', // carousel / fairground ride at dusk
  violinHandsBW: '1517832606299-7ae9b720a186', // elderly hands playing violin, black & white
  ornateGoldTheater: '1560184611-ff3e53f00e8f', // ornate vintage theater, red seats, gold decor
  homeOfficeDesk: '1524749292158-7540c2494485', // person working at a computer desk
  futuristicBlueCorridor: '1508361727343-ca787442dcd7', // futuristic blue-lit corridor / tunnel
  blondeWomanNeon: '1524638431109-93d95c968f03', // woman portrait, neon lighting
}

export const p = (id, w, h) => unsplash(PHOTO[id], { w, h })
