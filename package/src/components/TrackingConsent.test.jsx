import { act, cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import * as CookieConsent from 'vanilla-cookieconsent';
import GoogleAnalytics from './GoogleAnalytics';
import MetaPixel from './MetaPixel';

jest.mock('vanilla-cookieconsent', () => ({
  acceptedCategory: jest.fn(),
}));

const CONSENT_CHANGE_EVENT = 'tracking-consent-change';

describe('third-party tracking consent', () => {
  beforeEach(() => {
    CookieConsent.acceptedCategory.mockReturnValue(false);
    window.gtag = undefined;
    window.fbq = undefined;
  });

  afterEach(() => {
    cleanup();
    document.querySelectorAll('script').forEach((script) => {
      if (script.src.includes('googletagmanager.com') || script.src.includes('connect.facebook.net') || script.textContent.includes('connect.facebook.net/en_US/fbevents.js')) {
        script.remove();
      }
    });
    window.gtag = undefined;
    window.fbq = undefined;
  });

  it('does not load Google Analytics until analytics consent is granted', () => {
    render(
      <MemoryRouter>
        <GoogleAnalytics />
      </MemoryRouter>
    );

    expect(document.querySelector('script[src*="googletagmanager.com"]')).toBeNull();

    CookieConsent.acceptedCategory.mockReturnValue(true);
    act(() => window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT)));

    expect(document.querySelector('script[src*="googletagmanager.com"]')).not.toBeNull();
  });

  it('revokes Google Analytics consent and stops page views when consent is withdrawn', () => {
    const gtag = jest.fn();
    window.gtag = gtag;

    render(
      <MemoryRouter>
        <GoogleAnalytics />
      </MemoryRouter>
    );

    CookieConsent.acceptedCategory.mockReturnValue(true);
    act(() => window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT)));
    const pageViewsBeforeRevocation = gtag.mock.calls.filter(([type, name]) => type === 'event' && name === 'page_view').length;

    CookieConsent.acceptedCategory.mockReturnValue(false);
    act(() => window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT)));

    expect(gtag).toHaveBeenCalledWith('consent', 'update', { analytics_storage: 'denied' });
    expect(gtag.mock.calls.filter(([type, name]) => type === 'event' && name === 'page_view')).toHaveLength(pageViewsBeforeRevocation);
  });

  it('does not load Meta Pixel until marketing consent is granted', () => {
    render(
      <MemoryRouter>
        <MetaPixel />
      </MemoryRouter>
    );

    expect(document.querySelector('script[src*="connect.facebook.net"]')).toBeNull();

    CookieConsent.acceptedCategory.mockReturnValue(true);
    act(() => window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT)));

    expect(document.head.innerHTML).toContain('connect.facebook.net/en_US/fbevents.js');
  });

  it('revokes Meta Pixel consent and stops page views when consent is withdrawn', () => {
    const fbq = jest.fn();
    window.fbq = fbq;

    render(
      <MemoryRouter>
        <MetaPixel />
      </MemoryRouter>
    );

    CookieConsent.acceptedCategory.mockReturnValue(true);
    act(() => window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT)));
    const pageViewsBeforeRevocation = fbq.mock.calls.filter(([type, name]) => type === 'track' && name === 'PageView').length;

    CookieConsent.acceptedCategory.mockReturnValue(false);
    act(() => window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT)));

    expect(fbq).toHaveBeenCalledWith('consent', 'revoke');
    expect(fbq.mock.calls.filter(([type, name]) => type === 'track' && name === 'PageView')).toHaveLength(pageViewsBeforeRevocation);
  });
});
