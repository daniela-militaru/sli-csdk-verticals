import { JSX } from 'react';
import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type Fields = {
  Tagline?: TextField;
  QuickLinksTitle?: TextField;
  SocialTitle?: TextField;
  LegalTitle?: TextField;
  AboutLabel?: TextField;
  SectorsLabel?: TextField;
  InsightsLabel?: TextField;
  ServicesLabel?: TextField;
  ContactLabel?: TextField;
  LinkedInLabel?: TextField;
  XLabel?: TextField;
  WeChatLabel?: TextField;
  YouTubeLabel?: TextField;
  AccessibilityLabel?: TextField;
  AttorneyLabel?: TextField;
  NoticesLabel?: TextField;
  SlaveryLabel?: TextField;
  FraudLabel?: TextField;
  Copyright?: TextField;
  Privacy?: TextField;
  BackToTop?: TextField;
};

const Label = ({ field }: { field?: TextField }): JSX.Element | null =>
  field?.value ? (
    <span>
      <Text field={field} />
    </span>
  ) : null;

const Footer = ({ fields, params }: ComponentProps & { fields?: Fields }): JSX.Element => (
  <footer className="ll-footer" key={params?.RenderingIdentifier}>
    <div className="ll-wrap">
      <div className="ll-footer-top">
        <p className="ll-footer-brand">Linklaters</p>
        <a className="ll-back" href="#top">
          <Text field={fields?.BackToTop} />
        </a>
      </div>
      <p className="ll-tagline">
        <Text field={fields?.Tagline} />
      </p>
      <div className="ll-footer-cols">
        <div>
          <h2>
            <Text field={fields?.QuickLinksTitle} />
          </h2>
          <Label field={fields?.AboutLabel} />
          <Label field={fields?.SectorsLabel} />
          <Label field={fields?.InsightsLabel} />
          <Label field={fields?.ServicesLabel} />
          <Label field={fields?.ContactLabel} />
        </div>
        <div>
          <h2>
            <Text field={fields?.SocialTitle} />
          </h2>
          <Label field={fields?.LinkedInLabel} />
          <Label field={fields?.XLabel} />
          <Label field={fields?.WeChatLabel} />
          <Label field={fields?.YouTubeLabel} />
        </div>
        <div>
          <h2>
            <Text field={fields?.LegalTitle} />
          </h2>
          <Label field={fields?.AccessibilityLabel} />
          <Label field={fields?.AttorneyLabel} />
          <Label field={fields?.NoticesLabel} />
          <Label field={fields?.SlaveryLabel} />
          <Label field={fields?.FraudLabel} />
        </div>
      </div>
      <div className="ll-footer-base">
        <span>
          <Text field={fields?.Copyright} />
        </span>
        <span>
          <Text field={fields?.Privacy} />
        </span>
      </div>
    </div>
  </footer>
);

export const Default = Footer;
export default Footer;
