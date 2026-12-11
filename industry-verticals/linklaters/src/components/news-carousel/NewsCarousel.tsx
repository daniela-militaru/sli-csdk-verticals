import { JSX } from 'react';
import { Image, ImageField, Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = Record<string, TextField | ImageField | undefined>;

const NewsCarousel = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-news" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <p className="ll-eyebrow">
        <Text field={fields?.Eyebrow as TextField | undefined} />
      </p>
      <div className="ll-news-head">
        <h2>
          <Text field={fields?.Intro as TextField | undefined} />
        </h2>
      </div>
      <ul>
        {[1, 2, 3, 4, 5, 6].map((slot) => {
          const title = fields?.[`Card${slot}Title`] as TextField | undefined;
          const tags = fields?.[`Card${slot}Tags`] as TextField | undefined;
          const image = fields?.[`Card${slot}Image`] as ImageField | undefined;
          if (!title?.value) return null;
          return (
            <li key={slot}>
              <div className="ll-card-media">
                {image?.value?.src ? <Image field={image} /> : null}
                <strong>
                  <Text field={title} />
                </strong>
              </div>
              {tags?.value ? (
                <p>
                  <Text field={tags} />
                </p>
              ) : null}
              <span className="ll-more">Find out more</span>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export const Default = NewsCarousel;
export default NewsCarousel;
