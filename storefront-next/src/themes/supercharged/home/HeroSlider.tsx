'use client';

import { useEffect, useState } from 'react';

type Slide = {
  heading?: string;
  subheading?: string;
  image?: string;
  buttonLabel?: string;
  buttonLink?: string;
};

const DEFAULT_SLIDES: Slide[] = [
  {
    heading: 'New Season Arrivals',
    subheading: 'Fresh styles, up to 30% off',
    image: 'https://picsum.photos/seed/hero1/1600/700',
    buttonLabel: 'Shop New In',
    buttonLink: '/products',
  },
  {
    heading: 'Best Sellers',
    subheading: 'Customer favourites, back in stock',
    image: 'https://picsum.photos/seed/hero2/1600/700',
    buttonLabel: 'Shop Best Sellers',
    buttonLink: '/products',
  },
  {
    heading: 'Bundle & Save',
    subheading: 'More value with every bundle',
    image: 'https://picsum.photos/seed/hero3/1600/700',
    buttonLabel: 'Shop Bundles',
    buttonLink: '/products',
  },
];

export default function HeroSlider({ slides }: { slides?: Slide[] }) {
  const items = slides && slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [index, setIndex] = useState(0);

  // Settings can change (slides added/removed) while this component stays
  // mounted in the live preview, so clamp instead of letting index go stale.
  useEffect(() => {
    if (index >= items.length) setIndex(0);
  }, [items.length, index]);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % items.length), 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="relative w-full h-[70vh] min-h-[420px] overflow-hidden">
      {items.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={slide.image} alt={slide.heading || ''} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight">{slide.heading}</h1>
            {slide.subheading && <p className="mt-3 text-lg text-gray-100">{slide.subheading}</p>}
            {slide.buttonLabel && (
              <a
                href={slide.buttonLink || '#'}
                className="mt-6 bg-white text-gray-900 font-semibold px-6 py-3 rounded-md hover:bg-gray-100 inline-block"
              >
                {slide.buttonLabel}
              </a>
            )}
          </div>
        </div>
      ))}

      {items.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/40'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
