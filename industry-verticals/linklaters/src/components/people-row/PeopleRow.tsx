import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = Record<string, TextField | undefined>;

const PeopleRow = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <section className="ll-people" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <h2>
        <Text field={fields?.Title} />
      </h2>
      <ul>
        {[1, 2, 3, 4, 5, 6].map((slot) => {
          const name = fields?.[`Person${slot}Name`];
          const role = fields?.[`Person${slot}Role`];
          const office = fields?.[`Person${slot}Office`];
          if (!name?.value) return null;
          return (
            <li key={slot}>
              <strong>
                <Text field={name} />
              </strong>
              <span>
                <Text field={role} />
              </span>
              <span>
                <Text field={office} />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export const Default = PeopleRow;
export default PeopleRow;
