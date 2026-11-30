import type { Planet } from "../types/planet";
import moveInReady from "../assets/moveInReady.webp";
import arcticWonderland from "../assets/arcticWonderland.webp";
import solarParadise from "../assets/solarParadise.webp";
import fixerUpper from "../assets/fixerUpper.webp";
import backgroundImage from "../assets/backgroundImage.webp";

const PLANET_IMAGES = {
  temperate: moveInReady,
  arctic: arcticWonderland,
  tropical: solarParadise,
  fixer: fixerUpper,
  background: backgroundImage,
};

interface CardVisuals {
  imageUrl: string;
  badgeText: string;
  badgeColor: string;
  cardStyle: { border: string };
}

/**
 * Determines card visuals using the dynamic front-end climate logic.
 */
export function getPlanetCardVisuals(planet: Planet): CardVisuals {
  const trait = planet.trait;
  const tempF: number | null | undefined = trait?.equilibriumTemperatureFahrenheit;

  if (
    !trait ||
    tempF === undefined ||
    tempF === null
  )
    return {
      imageUrl: PLANET_IMAGES.background,
      badgeColor: "#d3d3d3", // Light gray
      cardStyle: { border: "2px solid #d3d3d3" },
      badgeText: "No Data Available",
    };

  if (tempF < -500 || tempF > 1500) {
    return {
      imageUrl: PLANET_IMAGES.fixer,
      badgeText: "Cosmic Fixer-Upper",
      badgeColor: "#efe1b7",
      cardStyle: { border: "2px dashed #efe1b7" },
    };
  }

  if (tempF < 20 && tempF >= -500) {
    return {
      imageUrl: PLANET_IMAGES.arctic,
      badgeText: "Arctic Wonderland",
      badgeColor: "#a4bbf1", // Primary blue
      cardStyle: { border: "2px solid #a4bbf1" },
    };
  }

  if (tempF >= 20 && tempF < 80) {
    return {
      imageUrl: PLANET_IMAGES.temperate,
      badgeText: "Move-In Ready",
      badgeColor: "#beebc4",
      cardStyle: { border: "2px solid #beebc4" },
    };
  }

  return {
    imageUrl: PLANET_IMAGES.tropical,
    badgeText: "Solar Paradise",
    badgeColor: "#edd0cd", // Danger/pinkish red
    cardStyle: { border: "2px solid #edd0cd" },
  };
}
