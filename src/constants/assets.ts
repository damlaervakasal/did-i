export const mascot = {
  default: require('../../assets/illustrations/mascot/cloud-default.png'),
  happy: require('../../assets/illustrations/mascot/cloud-happy.png'),
  wave: require('../../assets/illustrations/mascot/cloud-wave.png'),
  thinking: require('../../assets/illustrations/mascot/cloud-thinking.png'),
  excited: require('../../assets/illustrations/mascot/cloud-excited.png'),
  love: require('../../assets/illustrations/mascot/cloud-love.png'),
  calm: require('../../assets/illustrations/mascot/cloud-calm.png'),
} as const;

export const shapes = {
  lavender: require('../../assets/illustrations/shapes/blob-lavender.png'),
  peach: require('../../assets/illustrations/shapes/blob-peach.png'),
  mint: require('../../assets/illustrations/shapes/blob-mint.png'),
  yellow: require('../../assets/illustrations/shapes/blob-yellow.png'),
  blue: require('../../assets/illustrations/shapes/blob-blue.png'),
  hearts: require('../../assets/illustrations/shapes/decorative-hearts.png'),
  sparkles: require('../../assets/illustrations/shapes/decorative-sparkles.png'),
  squiggle: require('../../assets/illustrations/shapes/decorative-squiggle.png'),
  scribbleLines: require('../../assets/illustrations/shapes/scribble-lines.png'),
} as const;

export const activityIcons = {
  lock: require('../../assets/icons/activities/lock.png'),
  cat: require('../../assets/icons/activities/cat.png'),
  plant: require('../../assets/icons/activities/plant.png'),
  bed: require('../../assets/icons/activities/bed.png'),
  workout: require('../../assets/icons/activities/workout.png'),
  vitamin: require('../../assets/icons/activities/vitamin.png'),
  'makeup-brush': require('../../assets/icons/activities/makeup-brush.png'),
  'shopping-bag': require('../../assets/icons/activities/shopping-bag.png'),
  book: require('../../assets/icons/activities/book.png'),
  paw: require('../../assets/icons/activities/paw.png'),
  heart: require('../../assets/icons/activities/heart.png'),
  tooth: require('../../assets/icons/activities/tooth.png'),
} as const;

export type MascotPose = keyof typeof mascot;
export type ShapeName = keyof typeof shapes;
