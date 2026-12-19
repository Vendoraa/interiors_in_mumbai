import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as CookieConsent from 'vanilla-cookieconsent';

const CONSENT_CHANGE_EVENT = 'tracking-consent-change';

const MetaPixel = () => {
    const location = useLocation();
    const initialized = useRef(false);
    const [marketingConsent, setMarketingConsent] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const syncConsent = () => {
            const accepted = CookieConsent.acceptedCategory('marketing');
            setMarketingConsent(accepted);

            if (window.fbq) {
                window.fbq('consent', accepted ? 'grant' : 'revoke');
            }
        };

        window.addEventListener(CONSENT_CHANGE_EVENT, syncConsent);
        syncConsent();

        return () => window.removeEventListener(CONSENT_CHANGE_EVENT, syncConsent);
    }, []);

    useEffect(() => {
        if (!marketingConsent || initialized.current) return;

        const pixelId = process.env.REACT_APP_META_PIXEL_ID || '2045773609581642';

        if (window.fbq) {
            window.fbq('consent', 'grant');
        } else {
            const script = document.createElement('script');
            script.innerHTML = `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${pixelId}');
                fbq('consent', 'grant');
            `;
            document.head.appendChild(script);
        }

        initialized.current = true;
        setReady(true);
    }, [marketingConsent]);

    useEffect(() => {
        if (!marketingConsent || !ready || !window.fbq) return;

        window.fbq('track', 'PageView');
    }, [location, marketingConsent, ready]);

    return null;
};

export default MetaPixel;
