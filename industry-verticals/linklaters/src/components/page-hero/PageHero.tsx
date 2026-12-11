import { JSX } from 'react';
import { Image, ImageField, Link, LinkField, Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = {
  Title?: TextField;
  Intro?: TextField;
  Image?: ImageField;
  Cta?: LinkField;
};

type PageHeroProps = ComponentProps & { fields?: Fields };

const PageHero = ({
  fields,
  params,
  showCta,
}: PageHeroProps & { showCta?: boolean }): JSX.Element => (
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
      {showCta && fields?.Cta ? (
        <p className="ll-page-hero-cta">
          <Link field={fields.Cta} />
        </p>
      ) : null}
    </div>
  </section>
);

export const Default = (props: PageHeroProps): JSX.Element => <PageHero {...props} />;

export const WithCta = (props: PageHeroProps): JSX.Element => <PageHero {...props} showCta />;

export default Default;
