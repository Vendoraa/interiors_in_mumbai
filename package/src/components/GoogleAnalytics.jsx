import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as CookieConsent from 'vanilla-cookieconsent';
import { trackContactClick } from '../analytics';

const CONSENT_CHANGE_EVENT = 'tracking-consent-change';

const GoogleAnalytics = () => {
    const location = useLocation();
    const initialized = useRef(false);
    const [analyticsConsent, setAnalyticsConsent] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const syncConsent = () => {
            const accepted = CookieConsent.acceptedCategory('analytics');
            setAnalyticsConsent(accepted);

            if (window.gtag) {
                window.gtag('consent', 'update', {
                    analytics_storage: accepted ? 'granted' : 'denied',
                });
            }
        };

        window.addEventListener(CONSENT_CHANGE_EVENT, syncConsent);
        syncConsent();

        return () => window.removeEventListener(CONSENT_CHANGE_EVENT, syncConsent);
    }, []);

    useEffect(() => {
        if (!analyticsConsent || initialized.current) return;

        const gaId = process.env.REACT_APP_GA_MEASUREMENT_ID || 'G-CW4NTXNVXX';

        if (window.gtag) {
            window.gtag('consent', 'update', { analytics_storage: 'granted' });
        } else {
            const inlineScript = document.createElement('script');
            inlineScript.innerHTML = `
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('consent', 'default', { analytics_storage: 'denied' });
                gtag('consent', 'update', { analytics_storage: 'granted' });
                gtag('js', new Date());
                gtag('config', '${gaId}', { send_page_view: false });
            `;
            document.head.appendChild(inlineScript);

            const externalScript = document.createElement('script');
            externalScript.async = true;
            externalScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
            document.head.appendChild(externalScript);
        }

        initialized.current = true;
        setReady(true);
    }, [analyticsConsent]);

    useEffect(() => {
        if (!analyticsConsent || !ready || !window.gtag) return;

        window.gtag('event', 'page_view', {
            page_path: location.pathname + location.search,
        });
    }, [location, analyticsConsent, ready]);

    useEffect(() => {
        const handleContactClick = (event) => {
            if (!(event.target instanceof Element)) return;

            const link = event.target.closest('a[href]');
            if (!link) return;

            trackContactClick(link.getAttribute('href'));
        };

        document.addEventListener('click', handleContactClick);
        return () => document.removeEventListener('click', handleContactClick);
    }, []);

    return null;
};

export default GoogleAnalytics;
