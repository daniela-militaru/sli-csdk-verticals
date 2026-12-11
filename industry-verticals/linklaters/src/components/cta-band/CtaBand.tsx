import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = {
  Title?: TextField;
  Text?: TextField;
};

const CtaBand = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-cta-band" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <h2>
        <Text field={fields?.Title} />
      </h2>
      <p>
        <Text field={fields?.Text} />
      </p>
    </div>
  </section>
);

export const Default = CtaBand;
export default CtaBand;
