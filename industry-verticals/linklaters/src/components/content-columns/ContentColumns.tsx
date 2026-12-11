import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = Record<string, TextField | undefined>;

const ContentColumns = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-columns" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      {[1, 2, 3].map((slot) => {
        const title = fields?.[`Column${slot}Title`];
        const text = fields?.[`Column${slot}Text`];
        if (!title?.value) return null;
        return (
          <article key={slot}>
            <h2>
              <Text field={title} />
            </h2>
            <p>
              <Text field={text} />
            </p>
          </article>
        );
      })}
    </div>
  </section>
);

export const Default = ContentColumns;
export default ContentColumns;
