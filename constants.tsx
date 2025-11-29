import React from 'react';
import { ScenarioPreset } from './types';
import { CarFront, Mountain, Building2, Sunset, Wand2, PaintBucket, Sparkles } from 'lucide-react';

export const SCENARIOS: ScenarioPreset[] = [
  {
    id: 'showroom',
    name: 'Luxury Showroom',
    icon: 'building',
    description: 'Pristine, bright dealer floor',
    promptTemplate: "Place this car in a modern, high-end luxury car showroom. Bright professional studio lighting, polished marble floors with reflections, clean white walls, and a minimalist architectural style. The car should look brand new and premium."
  },
  {
    id: 'mountain',
    name: 'Scenic Route',
    icon: 'mountain',
    description: 'Winding mountain road',
    promptTemplate: "Show this vehicle driving on a scenic winding mountain road during the day. majestic snow-capped mountains in the background, clear blue sky, asphalt road texture, photorealistic travel photography style."
  },
  {
    id: 'city-night',
    name: 'City Night',
    icon: 'city',
    description: 'Neon urban atmosphere',
    promptTemplate: "Place this car on a wet city street at night with neon lights reflecting off the vehicle's body. Cyberpunk aesthetics, bokeh city lights in the background, dramatic lighting, high contrast, cinematic automotive photography."
  },
  {
    id: 'sunset',
    name: 'Coastal Sunset',
    icon: 'sunset',
    description: 'Golden hour by the ocean',
    promptTemplate: "Visualize this car parked on a coastal road overlooking the ocean during a dramatic golden sunset. Warm lighting, lens flare, calm sea in the background, palm trees silhouette, lifestyle automotive photography."
  },
  {
    id: 'studio-grey',
    name: 'Studio Grey',
    icon: 'sparkles',
    description: 'Clean neutral background',
    promptTemplate: "A professional studio automotive shot of this car on a seamless neutral grey background. Softbox lighting, even shadows, commercial look, removing all distractions."
  }
];

export const ICONS: Record<string, React.ReactNode> = {
  building: <Building2 className="w-6 h-6" />,
  mountain: <Mountain className="w-6 h-6" />,
  city: <CarFront className="w-6 h-6" />,
  sunset: <Sunset className="w-6 h-6" />,
  sparkles: <Sparkles className="w-6 h-6" />,
  custom: <Wand2 className="w-6 h-6" />
};

export const SUGGESTED_EDITS = [
  "Change the car color to matte black",
  "Tint the windows",
  "Add racing stripes to the hood", 
  "Make the rims gold",
  "Turn on the headlights",
  "Add a 'For Sale' sign in the window"
];