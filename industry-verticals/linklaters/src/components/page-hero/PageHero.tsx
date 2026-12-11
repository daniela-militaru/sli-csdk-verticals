import { JSX } from 'react';
import { Image, ImageField, Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = {
  Title?: TextField;
  Intro?: TextField;
  Image?: ImageField;
};

const PageHero = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-page-hero" key={params?.RenderingIdentifier}>
    {fields?.Image?.value?.src ? (
      <Image field={fields.Image} className="ll-page-hero-image" />
    ) : null}
    <div className="ll-page-hero-panel">
      <h1>
        <Text field={fields?.Title} />
      </h1>
      <p>
        <Text field={fields?.Intro} />
      </p>
    </div>
  </section>
);

export const Default = PageHero;
export default PageHero;
