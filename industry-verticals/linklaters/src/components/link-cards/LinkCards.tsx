import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = Record<string, TextField | undefined>;

const LinkCards = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-links" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <h2>
        <Text field={fields?.Title} />
      </h2>
      <ul>
        {[1, 2, 3, 4, 5, 6].map((slot) => {
          const title = fields?.[`Card${slot}Title`];
          const text = fields?.[`Card${slot}Text`];
          if (!title?.value) return null;
          return (
            <li key={slot}>
              <h3>
                <Text field={title} />
              </h3>
              {text?.value ? (
                <p>
                  <Text field={text} />
                </p>
              ) : null}
              <span className="ll-more">Explore</span>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export const Default = LinkCards;
export default LinkCards;
