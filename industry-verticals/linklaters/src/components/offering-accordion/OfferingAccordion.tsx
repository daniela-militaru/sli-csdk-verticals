import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = Record<string, TextField | undefined>;

const OfferingAccordion = ({
  fields,
  params,
}: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-offer" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <h2>
        <Text field={fields?.Title} />
      </h2>
      {[1, 2, 3, 4, 5, 6, 7, 8].map((slot) => {
        const title = fields?.[`Item${slot}Title`];
        const text = fields?.[`Item${slot}Text`];
        if (!title?.value) return null;
        return (
          <details key={slot} open={slot === 1}>
            <summary>
              <Text field={title} />
            </summary>
            <p>
              <Text field={text} />
            </p>
          </details>
        );
      })}
    </div>
  </section>
);

export const Default = OfferingAccordion;
export default OfferingAccordion;
