import { JSX } from 'react';
import { Link, LinkField, Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = {
  Wordmark?: TextField;
  FindALawyer?: TextField;
  Expertise?: TextField;
  Insights?: TextField;
  OurFirm?: TextField;
  Career?: TextField;
  SearchLabel?: TextField;
  FintechLink?: LinkField;
  PrivateCapitalLink?: LinkField;
};

const Header = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <header className="ll-header" id="top" key={params?.RenderingIdentifier}>
    <div className="ll-wrap ll-header-bar">
      <a className="ll-wordmark" href="/">
        <Text field={fields?.Wordmark} />
      </a>
      <nav className="ll-nav" aria-label="Primary">
        <span>
          <Text field={fields?.FindALawyer} />
        </span>
        <span className="ll-nav-menu">
          <Text field={fields?.Expertise} />
          <span className="ll-menu">
            {fields?.FintechLink ? <Link field={fields.FintechLink} /> : null}
            {fields?.PrivateCapitalLink ? <Link field={fields.PrivateCapitalLink} /> : null}
          </span>
        </span>
        <span>
          <Text field={fields?.Insights} />
        </span>
        <span>
          <Text field={fields?.OurFirm} />
        </span>
        <span>
          <Text field={fields?.Career} />
        </span>
      </nav>
      <button className="ll-search" type="button" aria-label="Search">
        <Text field={fields?.SearchLabel} />
      </button>
    </div>
  </header>
);

export const Default = Header;
export default Header;
