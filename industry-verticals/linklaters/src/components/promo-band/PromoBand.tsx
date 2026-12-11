import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = {
  Eyebrow?: TextField;
  Title?: TextField;
  Text?: TextField;
  Cta?: TextField;
};

const PromoBand = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-promo" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <p className="ll-eyebrow">
        <Text field={fields?.Eyebrow} />
      </p>
      <h2>
        <Text field={fields?.Title} />
      </h2>
      <p>
        <Text field={fields?.Text} />
      </p>
      {fields?.Cta?.value ? (
        <p className="ll-cta">
          <Text field={fields.Cta} />
        </p>
      ) : null}
    </div>
  </section>
);

export const Default = PromoBand;
export default PromoBand;
