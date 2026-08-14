import {
  names,
  requestTypesOptions,
  genders,
  cities,
  specialNeedsList,
  colorToKeywords,
} from "../shelter-form/fields/cityField/consts/unsorted_consts";

const DESIRED_CAT_COUNT = 55;
const imagesModules: Record<string, string> = import.meta.glob(
   "../../assets/images/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
  },
);
const allCatImagesPaths = Object.values(imagesModules);

export const INITIAL_CATS = generateInitialCats();

function generateInitialCats() {
  const cats = [];
  const shuffledPaths = shuffleCatsPaths(allCatImagesPaths);

  for (let i = 0; i < DESIRED_CAT_COUNT; i++) {
    cats.push(createCatFromImage(shuffledPaths[i % shuffledPaths.length]));
  }
  return cats;
}

export function createCatFromImage(imgPath: string) {
  const hasSpecialNeeds = Math.random() > 0.7;

  return {
    id: generateId(),
    img: imgPath,
    age: Math.floor(Math.random() * 41),
    name: names[Math.floor(Math.random() * names.length)],
    requestType:
      requestTypesOptions[Math.floor(Math.random() * requestTypesOptions.length)],
    gender: genders[Math.floor(Math.random() * genders.length)],
    city: cities[Math.floor(Math.random() * cities.length)],
    specialNeeds: hasSpecialNeeds,
    needs: hasSpecialNeeds
      ? [specialNeedsList[Math.floor(Math.random() * specialNeedsList.length)]]
      : undefined,
    color: detectCatColorByImg(imgPath),
  };
}

export function shuffleCatsPaths(arr: string[]) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function detectCatColorByImg(catImgPath: string) {
  if (!catImgPath) return "Разноцветный";
  const lowerPath = catImgPath.toLowerCase();
  for (const [colorName, keywords] of Object.entries(colorToKeywords)) {
    if (keywords.some((k) => lowerPath.includes(k))) return colorName;
  }
  return "Разноцветный";
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}