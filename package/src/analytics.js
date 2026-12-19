import * as CookieConsent from 'vanilla-cookieconsent';

export const getContactMethod = (href) => {
  if (typeof href !== 'string') return null;

  const normalizedHref = href.trim().toLowerCase();
  if (normalizedHref.startsWith('tel:')) return 'phone';
  if (normalizedHref.includes('wa.me/') || normalizedHref.includes('api.whatsapp.com')) {
    return 'whatsapp';
  }

  return null;
};

export const trackContactClick = (href) => {
  const method = getContactMethod(href);
  if (!method || !CookieConsent.acceptedCategory('analytics') || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'contact_click', { method });
};

export const trackLeadFormSubmit = () => {
  if (!CookieConsent.acceptedCategory('analytics') || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'generate_lead', { method: 'contact_form' });
};
