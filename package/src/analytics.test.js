import * as CookieConsent from 'vanilla-cookieconsent';
import { getContactMethod, trackContactClick, trackLeadFormSubmit } from './analytics';

jest.mock('vanilla-cookieconsent', () => ({
  acceptedCategory: jest.fn(),
}));

describe('contact analytics', () => {
  beforeEach(() => {
    window.gtag = jest.fn();
    CookieConsent.acceptedCategory.mockReset();
  });

  afterEach(() => {
    delete window.gtag;
  });

  it('classifies phone and WhatsApp links without treating other links as leads', () => {
    expect(getContactMethod('tel:+919987241424')).toBe('phone');
    expect(getContactMethod('https://wa.me/919987241424')).toBe('whatsapp');
    expect(getContactMethod('https://example.com')).toBeNull();
  });

  it('tracks a contact click only with analytics consent and sends no contact details', () => {
    CookieConsent.acceptedCategory.mockReturnValue(true);

    trackContactClick('tel:+919987241424');

    expect(window.gtag).toHaveBeenCalledWith('event', 'contact_click', { method: 'phone' });
  });

  it('does not track contact actions when analytics consent is denied', () => {
    CookieConsent.acceptedCategory.mockReturnValue(false);

    trackContactClick('https://wa.me/919987241424');
    trackLeadFormSubmit();

    expect(window.gtag).not.toHaveBeenCalled();
  });

  it('tracks a successful form submission as a lead without sending form data', () => {
    CookieConsent.acceptedCategory.mockReturnValue(true);

    trackLeadFormSubmit();

    expect(window.gtag).toHaveBeenCalledWith('event', 'generate_lead', { method: 'contact_form' });
  });
});
