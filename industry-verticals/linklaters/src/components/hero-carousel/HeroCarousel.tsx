import { JSX, useState } from 'react';
import { Image, ImageField, Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = Record<string, TextField | ImageField | undefined>;

const HeroCarousel = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => {
  const slides = [1, 2, 3]
    .map((slot) => ({
      title: fields?.[`Slide${slot}Title`] as TextField | undefined,
      image: fields?.[`Slide${slot}Image`] as ImageField | undefined,
      cta: fields?.[`Slide${slot}Cta`] as TextField | undefined,
    }))
    .filter((slide) => slide.title?.value);
  const [index, setIndex] = useState(0);
  const safeIndex = slides.length ? index % slides.length : 0;
  const slide = slides[safeIndex];

  return (
    <section className="ll-hero" key={params?.RenderingIdentifier}>
      {slide?.image?.value?.src ? <Image field={slide.image} className="ll-hero-image" /> : null}
      <div className="ll-hero-copy">
        <h1>
          <Text field={slide?.title} />
        </h1>
        {slide?.cta?.value ? (
          <p className="ll-cta">
            <Text field={slide.cta} />
          </p>
        ) : null}
      </div>
      {slides.length > 1 ? (
        <div className="ll-hero-nav">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIndex((safeIndex + slides.length - 1) % slides.length)}
          >
            ‹
          </button>
          <span>
            {safeIndex + 1} / {slides.length}
          </span>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIndex((safeIndex + 1) % slides.length)}
          >
            ›
          </button>
        </div>
      ) : null}
    </section>
  );
};

export const Default = HeroCarousel;
export default HeroCarousel;
