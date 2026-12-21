// Sentry client keys on project 4 (public, they end up in the browser bundle).
// The dev server sets API_BASE_URL to dev.telegram.hr both when building and
// when running, and `nuxt dev` runs with NODE_ENV=development. Everything
// else, including production where API_BASE_URL is unset at runtime, uses
// the production key.
const SENTRY_DSN_DEV = 'https://5499783af5390fd4ed4f7eed0e63daa6@sentry.smartcode.rocks/4'
const SENTRY_DSN_PRODUCTION = 'https://c1db1d7c2b48a8a00ccb3f9ee626a0dd@sentry.smartcode.rocks/4'
const sentryDsn =
    /\/\/dev\./.test(process.env.API_BASE_URL || '') ||
    process.env.NODE_ENV === 'development'
        ? SENTRY_DSN_DEV
        : SENTRY_DSN_PRODUCTION

export default {
    // Global page headers (https://go.nuxtjs.dev/config-head)
    globalName: 'telegram',
    modern: 'client',
    telemetry: false,
    // ssr: false,
    head: {
        title: 'Telegram.hr',
        meta: [
            { charset: 'utf-8' },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1, maximum-scale=1',
            },
            {
                hid: 'description',
                name: 'description',
                content: 'Nekad je nužno odabrati stranu',
            },
            { hid: 'twitter:dnt', name: 'twitter:dnt', content: 'on' },
            {
                hid: 'twitter:widgets:csp',
                name: 'twitter:widgets:csp',
                content: 'on',
            },
            {
                hid: 'twitter:site',
                name: 'twitter:site',
                content: '@TelegramHR',
            },
            { property: 'fb:pages', content: '688325737947866' },
        ],
        link: [
            { hid: 'canonical', rel: 'canonical', href: 'https://www.telegram.hr/' },
            {
                rel: 'me',
                href: 'https://twitter.com/TelegramHR',
            },
            { rel: 'dns-prefetch', href: 'https://script.dotmetrics.net' },
            { rel: 'preconnect', href: 'https://script.dotmetrics.net' },
            // NOTE: static door.js preloads removed. The dotmetrics.client.js plugin
            // dynamically injects exactly one path-based door.js per URL (id 1182 default, 1173 homepage,
            // 15854 news, 15855 kultura/zivot, 4136 super1, 1175 sport). Two static preloads
            // (15854 + 1182) fired on every page produced a second, always-dead door.js
            // request, and on kultura/super1/sport paths BOTH preloads were dead. Removing
            // both guarantees a single door.js request per URL. preconnect above keeps the
            // connection warm so the plugin-injected script still loads promptly.
            // DNS prefetch for ad networks
            { rel: 'dns-prefetch', href: '//securepubads.g.doubleclick.net' },
            { rel: 'dns-prefetch', href: '//pagead2.googlesyndication.com' },
            { rel: 'dns-prefetch', href: '//micro.rubiconproject.com' },
            { rel: 'preconnect', href: 'https://micro.rubiconproject.com' },
            // Demand Manager is fetched at parse time but executed only once the CMP
            // API exists (see the prebid-dm-loader script). No crossorigin here and
            // none on the inserted <script>, or the browser fetches it twice.
            { rel: 'preload', as: 'script', href: 'https://micro.rubiconproject.com/prebid/dynamic/26072.js' },
            { rel: 'dns-prefetch', href: '//www.googletagmanager.com' },
            { rel: 'dns-prefetch', href: '//adservice.google.com' },
            {
                rel: 'stylesheet',
                href: 'https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,900;1,400&family=Gloock&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&family=IBM+Plex+Mono:wght@500;600&family=Poppins:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&display=swap',
            },
            {
                rel: 'stylesheet',
                href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&text=%E2%80%9C%E2%80%9D&display=swap',
            },
            {
                rel: 'stylesheet',
                href: '/wp-content/themes/telegram2-desktop/assets/fonts/nyght/nyght.css',
            },
        ],
        script: [
            // Restore the referrer across the post-consent reload (see
            // plugins/gtm.client.js). location.reload() makes document.referrer
            // self-referential, and because Consent Mode starts denied the GA4
            // session only begins on the reloaded page — so the session would
            // take telegram.hr as its own source. Dotmetrics (rurl), Marfeel and
            // Gemius read the same property, so restoring it fixes all at once.
            // Must run before anything reads document.referrer, hence first.
            {
                hid: 'referrer-restore',
                innerHTML: '(function(){try{var k="cmp_ref";var raw=window.sessionStorage.getItem(k);' +
                    'if(raw===null){return}window.sessionStorage.removeItem(k);' +
                    'var d=JSON.parse(raw);if(!d||typeof d.r!=="string"){return}' +
                    'if(Date.now()-d.t>60000){return}' +
                    'Object.defineProperty(document,"referrer",{configurable:true,get:function(){return d.r}});' +
                    '}catch(e){}})();',
            },
            // Inject Dotmetrics door.js from the SSR'd head instead of waiting for
            // plugins/dotmetrics.client.js to hydrate. Measured against production
            // on 2026-08-19 (mobile viewport, 4x CPU, Fast 3G, medians of 4 paired
            // runs): door.js 33.7s -> 9.8s, hit.gif 34.9s -> 15.8s. The plugin is a
            // client plugin, so it was asking for the script ~24s after the CMP was
            // already ready. On desktop the same change is worth 1.8-3.4s.
            //
            // door.js does its OWN consent gating — checkTCF() handles tcloaded /
            // useractioncomplete / cmpuishown — so we only need __tcfapi to EXIST,
            // not the user's decision. Since 2026-12-21 door.js reads vendor 896
            // consent from the TC string on cmpuishown as well as tcloaded, so a
            // re-shown banner that retains prior consent counts as consented. A
            // first visit, a full consent reset, and the no-consent stub below
            // are still counted as anonymous.
            //
            // Gate on googlefc's CONSENT_API_READY. It is event-driven and fired in
            // 6/6 throttled runs; a 50ms __tcfapi poll with an 8s ceiling gave up
            // before the CMP was ready (__tcfapi lands at ~9.9s on 3G) and injected
            // nothing at all, losing the visitor outright. The poll below is only a
            // secondary gate and its ceiling is deliberately well past that.
            //
            // Never inject bare. With __tcfapi undefined, door.js reads it as "cmp
            // does not use TCF", assumes FULL CONSENT and writes DomainCookie +
            // DeviceKey + UniqueUserIdentityCookie. That is not a slow-CMP race: any
            // ad blocker that blocks fundingchoicesmessages.google.com reproduces it
            // deterministically (measured c=true, dc=<uuid>, all three cookies).
            // So if the CMP never arrives we install a minimal TCF v2 API that
            // answers no-consent and inject behind it — measured c=false with zero
            // cookies, and the visitor still gets counted. This must only ever
            // happen AFTER the CMP has failed: an early stub makes Funding Choices
            // stand down completely and nothing is measured at all.
            {
                hid: 'dotmetrics-door',
                innerHTML: '(function(){try{' +
                    "var p=location.pathname,id='1182';" +
                    "if(p==='/')id='1173';" +
                    "if(/politika-kriminal|biznis-tech|komentari|vijesti/.test(p))id='15854';" +
                    "if(/kultura|zivot|pitanje-zdravlja|velike-price/.test(p))id='15855';" +
                    "if(/super1|superone/.test(p))id='4136';" +
                    "if(/telesport|sport/.test(p))id='1175';" +
                    'window.dm=window.dm||{AjaxData:[]};' +
                    'if(!window.dm.AjaxEvent){window.dm.AjaxEvent=function(et,d,ssid,ad){' +
                    'window.dm.AjaxData.push({et:et,d:d,ssid:ssid,ad:ad});' +
                    'if(window.DotMetricsObj&&window.DotMetricsObj.onAjaxDataUpdate){' +
                    'window.DotMetricsObj.onAjaxDataUpdate()}}}' +
                    'function inject(){if(window.__dmDoorInjected)return;' +
                    'window.__dmDoorInjected=true;' +
                    "var s=document.createElement('script');s.async=true;" +
                    "s.src='https://script.dotmetrics.net/door.js?id='+id;" +
                    '(document.head||document.documentElement).appendChild(s)}' +
                    "if(typeof window.__tcfapi==='function'){inject();return}" +
                    'window.googlefc=window.googlefc||{};' +
                    'window.googlefc.callbackQueue=window.googlefc.callbackQueue||[];' +
                    'window.googlefc.callbackQueue.push({CONSENT_API_READY:function(){inject()}});' +
                    'var t0=Date.now();var iv=setInterval(function(){' +
                    'if(window.__dmDoorInjected){clearInterval(iv);return}' +
                    "if(typeof window.__tcfapi==='function'){clearInterval(iv);inject();return}" +
                    'if(Date.now()-t0<=20000)return;clearInterval(iv);' +
                    "var t={eventStatus:'tcloaded',cmpStatus:'loaded',gdprApplies:true,tcString:''," +
                    'purpose:{consents:{},legitimateInterests:{}},' +
                    'vendor:{consents:{},legitimateInterests:{}},listenerId:1};' +
                    'window.__tcfapi=function(cmd,ver,cb){' +
                    "if(typeof cb!=='function')return;" +
                    "if(cmd==='addEventListener'){cb(t,true)}" +
                    "else if(cmd==='removeEventListener'){cb(true)}" +
                    "else if(cmd==='getTCData'){cb(t,true)}" +
                    'else{cb(null,false)}};' +
                    'inject()},100);' +
                    '}catch(e){}})();',
            },
            // Google Privacy & messaging (Funding Choices) — must stay ahead of
            // the ad and analytics tags.
            // Loaded standalone rather than as a downstream fetch of adsbygoogle.js
            // so that __tcfapi exists at parse time instead of ~1.8s after
            // hydration, and so consent no longer depends on the ad tag loading
            // (premium users, ad blockers, in-app browsers).
            {
                hid: 'googlefc',
                src: 'https://fundingchoicesmessages.google.com/i/pub-2317149376955370?ers=1',
                async: true,
            },
            {
                // Signals to Google's ad tags that Funding Choices is on the page.
                // Required for ad block detection to work.
                hid: 'googlefc-present',
                innerHTML: '(function() {function signalGooglefcPresent() {if (!window.frames["googlefcPresent"]) {' +
                    'if (document.body) {const iframe = document.createElement("iframe"); ' +
                    'iframe.style = "width: 0; height: 0; border: none; z-index: -1000; left: -1000px; top: -1000px;"; ' +
                    'iframe.style.display = "none"; iframe.name = "googlefcPresent"; document.body.appendChild(iframe);} ' +
                    'else {setTimeout(signalGooglefcPresent, 0);}}}signalGooglefcPresent();})();',
            },
            {
                hid: 'coral',
                src: 'https://talk.telegram.hr/assets/js/embed.js',
                async: false,
                defer: true,
            },
            {
                hid: 'remplib',
                innerHTML: 'function mock(fn) {\n' +
                    '    return function () {\n' +
                    '      this._.push([fn, arguments])\n' +
                    '    }\n' +
                    '  }\n' +
                    '  window.remplib = window.remplib || {}\n' +
                    '  const mockFuncs = {\n' +
                    "    campaign: 'init',\n" +
                    "    tracker: 'init trackEvent trackPageview trackCommerce',\n" +
                    "    iota: 'init',\n" +
                    '  }\n' +
                    '\n' +
                    '  Object.keys(mockFuncs).forEach(function (key) {\n' +
                    '    if (!window.remplib[key]) {\n' +
                    '      let fn\n' +
                    '      let i\n' +
                    "      const funcs = mockFuncs[key].split(' ')\n" +
                    '      window.remplib[key] = { _: [] }\n' +
                    '\n' +
                    '      for (i = 0; i < funcs.length; i++) {\n' +
                    '        fn = funcs[i]\n' +
                    '        window.remplib[key][fn] = mock(fn)\n' +
                    '      }\n' +
                    '    }\n' +
                    '  })',
            },
            // Header bidding: Magnite Demand Manager (Prebid wrapper) and the
            // fresh-atl refresh script, loaded from SSR head instead of a client
            // plugin so they start downloading at parse time (~1.5s earlier than
            // after hydration). The inline stub makes pbjs.que.push safe before
            // DM arrives; store/ads.js reads window.prebid for GAM targeting.
            // Amazon APS (apstag) is intentionally gone: no revenue, ~150-300ms cost.
            //
            // DM is not a plain <script src> any more. When the wrapper file runs it
            // checks typeof window.__tcfapi exactly once and only then configures
            // consentManagement.gdpr; if Funding Choices has not installed __tcfapi
            // yet, Prebid runs that pageview with USP-only consent and no bidder
            // gets the TC string. So the file is preloaded (link above) and executed
            // by the loader below on googlefc CONSENT_API_READY. The 2500 ms timer
            // covers adblock / a CMP that never loads and must stay below the 3000 ms
            // CMP guard in store/ads.js refreshSlots so DM is parsed before initPBJS
            // queues requestBids. Known gap: a CMP that arrives after the timer still
            // leaves that pageview without gdpr config; window.__tmgDmPath records
            // which path won (immediate / cmp / timeout) and store/ads.js sends it to
            // GAM as atl_dm_path so the share can be measured.
            {
                hid: 'prebid-flag',
                innerHTML: "window.prebid='rubicon';window.pbjs=window.pbjs||{};window.pbjs.que=window.pbjs.que||[];",
            },
            {
                hid: 'prebid-dm-loader',
                innerHTML: '(function(){' +
                    "var u='https://micro.rubiconproject.com/prebid/dynamic/26072.js';" +
                    'function ins(){var s=document.createElement(\'script\');s.async=true;s.src=u;' +
                    '(document.head||document.documentElement).appendChild(s)}' +
                    'try{' +
                    'window.googlefc=window.googlefc||{};' +
                    'window.googlefc.callbackQueue=window.googlefc.callbackQueue||[];' +
                    'var t=null;' +
                    'var load=function(p){if(window.__tmgDmLoaded)return;window.__tmgDmLoaded=true;' +
                    'window.__tmgDmPath=p;if(t)clearTimeout(t);ins()};' +
                    "if(typeof window.__tcfapi==='function'){load('immediate');return}" +
                    "window.googlefc.callbackQueue.push({CONSENT_API_READY:function(){load('cmp')}});" +
                    "t=setTimeout(function(){load('timeout')},2500);" +
                    "}catch(e){if(!window.__tmgDmLoaded){window.__tmgDmLoaded=true;window.__tmgDmPath='error';ins()}}" +
                    '})();',
            },
            {
                hid: 'fresh-atl',
                src: 'https://freshatl.azurewebsites.net/js/fresh-atl.js',
                async: true,
            },
            {
                hid: 'gpt',
                src: 'https://securepubads.g.doubleclick.net/tag/js/gpt.js',
                async: true,
                defer: true,
            },
            {
                hid: 'remplib-camp',
                src: 'https://campaign.telegram.hr/assets/lib/js/remplib.js',
                async: true,
            },
            {
                hid: 'remplib-beam',
                src: 'https://beam.telegram.hr/assets/lib/js/remplib.js',
                async: true,
            },
            {
                hid: 'google',
                src: 'https://accounts.google.com/gsi/client',
                async: true,
            },
        ],
        __dangerouslyDisableSanitizersByTagID: {
            remplib: ['innerHTML'],
            didomi: ['innerHTML'],
            'googlefc-present': ['innerHTML'],
            'prebid-flag': ['innerHTML'],
            'prebid-dm-loader': ['innerHTML'],
            'referrer-restore': ['innerHTML'],
            'dotmetrics-door': ['innerHTML'],
        },
    },

    router: {
        middleware: ['adsclean', 'gemius', 'dotmetrics'],
    },

    loading: '~/components/loading.vue',

    // Global CSS (https://go.nuxtjs.dev/config-css)
    css: [
        '@/assets/tmg_framework.css',
        '@/assets/style.css',
        '@/assets/telegram-family.css',
        '@/assets/telesport-family.css',
        '@/assets/ads.css',
        'vue-slick-carousel/dist/vue-slick-carousel.css',
        '@fortawesome/fontawesome-svg-core/styles.css',
    ],

    // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
    plugins: [
        { src: '@/plugins/axios.js', ssr: false },
        { src: '@/plugins/filters.js' },
        { src: '@/plugins/persisted.client.js' },
        { src: '@/plugins/vue-slick-carousel.js' },
        { src: '@/plugins/mobile.js' },
        { src: '@/plugins/fontawesome.js' },
        { src: '@/plugins/dotmetrics.client.js' },
        { src: '@/plugins/marfeel.client.js' },
        { src: '@/plugins/ctr.client.js' },
        { src: '@/plugins/adsense.client.js', ssr: false },
        { src: '@/plugins/gtm.client.js', ssr: false },
    ],

    // Auto import components (https://go.nuxtjs.dev/config-components)
    components: [{ path: '~/components', pathPrefix: false }],

    // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
    buildModules: [
        '@nuxtjs/eslint-module',
        'nuxt-purgecss',
        '@nuxtjs/dotenv',
        '@vueuse/nuxt',
        // '@nuxtjs/google-fonts',
    ],

    // Modules (https://go.nuxtjs.dev/config-modules)
    modules: [
        '@nuxtjs/axios',
        '@nuxtjs/pwa',
        'cookie-universal-nuxt',
        '@nuxtjs/gtm',
        '@nuxtjs/onesignal',
        '@nuxtjs/sentry',
    ],

    oneSignal: {
        init: {
            appId: '4a5a4862-40d1-42f0-b324-85812703ccc5',
            allowLocalhostAsSecureOrigin: true,
            welcomeNotification: {
                disable: true,
            },
            requiresUserPrivacyConsent: false,
            promptOptions: {
                actionMessage: 'Prijavite na obavijesti s Telegram.hr',
                acceptButton: 'Prijavi se',
                acceptButtonText: 'Prijavi se',
                showCredit: false,
                cancelButton: 'Ne, hvala',
                cancelButtonText: 'Ne, hvala',
                autoPrompt: true,
                delay: { pageViews: 2, timeDelay: 20 },
            },
            notifyButton: {
                enable: false,
                showCredit: false,
            },
            autoResubscribe: true,
        },
    },

    googleFonts: {
        display: 'swap',
        download: false,
        overwriting: false,
        families: {
            Barlow: {
                wght: [300, 400, 600, 700],
                ital: [400],
            },
            Lora: {
                wght: [400, 500, 600, 700],
                ital: [400],
            },
            Merriweather: {
                wght: [300, 400, 700],
                ital: [300, 400, 700],
            },
        },
    },

    gtm: {
        id: 'GTM-TF4XJXD',
        pageTracking: true,
    },

    pwa: {
        workbox: false,
        meta: {
            lang: 'hr',
            title: 'Telegram.hr - Nekad je nužno odabrati stranu',
            description: 'Pročitajte najnovije vijesti iz Hrvatske i svijeta. Društvene analize, kolumne političkih stručnjaka, velike priče o malim ljudima. Portal bez treša i estrade, za ljude koji razmišljaju o svijetu budućnosti.',
            ogSiteName: 'Telegram.hr',
            ogHost: 'https://www.telegram.hr/',
            'fb:app_id': '1383786971938581',
            'og:locale': 'hr_HR',
            ogImage: 'https://www.telegram.hr/wp-content/uploads/2021/01/tg-background.jpg',
            mobileApp: false,
            appleStatusBarStyle: 'black',
            name: 'Telegram.hr',
            author: 'Telegram.hr',
        },
        manifest: {
            name: 'Telegram.hr',
            lang: 'hr',
            short_name: 'Telegram.hr',
            description: 'Nekad je nužno odabrati stranu',
            background_color: '#fcf1e7',
            display: 'browser',
            start_url: '/',
        },
    },

    publicRuntimeConfig: {
        apiBaseUrl: process.env.API_BASE_URL || 'https://www.telegram.hr',
        // CRM API token sent by the browser on users/create and users/update.
        // Each CRM instance has its own api_tokens table, so this differs per environment.
        crmApiToken: process.env.CRM_API_TOKEN,
        // The CRM's public address, for links the browser follows itself
        // (Google/Facebook login on the print form). Dev: https://crm-dev.telegram.hr
        crmPublicUrl: process.env.CRM_PUBLIC_URL || 'https://pretplata.telegram.hr',
    },

    // Axios module configuration (https://go.nuxtjs.dev/config-axios)
    axios: {
        credentials: true,
        proxy: true,
    },

    serverMiddleware: [
        { path: '/wcapi/books/featured', handler: '~/server-middleware/books.js' },
        {
            path: '/wcapi/unlock-december',
            handler: '~/server-middleware/unlock-december.js',
        },
    ],

    proxy: {
        '/api': {
            target: `${
        process.env.API_BASE_URL || 'https://www.telegram.hr'
      }/wp-json/telegram/pwa/v1/`,
            pathRewrite: { '^/api/': '' },
        },
        '/pretplate': {
            target: process.env.PRETPLATE_BASE_URL || 'https://pretplate.telegram.hr',
            pathRewrite: { '^/pretplate/': '' },
        },
        '/crm': {
            target: process.env.CRM_BASE_URL || 'https://pretplata.telegram.hr',
            pathRewrite: { '^/crm/': '' },
        },
        '/mailer': {
            target: process.env.MAILER_BASE_URL || 'https://mailer.telegram.hr',
            pathRewrite: { '^/mailer/': '' },
        },
        '/gscripts': {
            target: 'https://script.google.com/macros/s/',
            pathRewrite: { '^/gscripts/([^?]*)(.*)': '$1/exec$2' },
        },
        '/piano': {
            target: 'https://api.piano.io/',
            pathRewrite: { '^/piano/': '' },
        },
    },

    purgeCSS: {
        enabled: false,
        whitelistPatterns: [
            /slick/,
            /banner/,
            /yt-embed/,
            /fa.*/,
            /svg.*/,
            /fb_.*/,
            /twitter.*/,
            /ol/,
        ],
    },

    // Build Configuration (https://go.nuxtjs.dev/config-build)
    build: {
        // cache: true,
        // parallel: true,
        // hardSource: true,
        indicator: false,
        transpile: ['axios-retry'],
        loaders: {
            vue: {
                prettify: false,
            },
        },
        optimization: {
            minimize: true,
        },
        babel: {
            plugins: [
                ['@babel/plugin-proposal-private-methods', { loose: true }]
            ],
        },
        performance: {
            maxEntrypointSize: 1024000,
            maxAssetSize: 512000,
        },
        extend(config) {
            config.module.rules.push({
                test: /\.mjs$/,
                include: /node_modules/,
                type: 'javascript/auto',
            })
        },
    },

    sentry: {
        dsn: sentryDsn,
        config: {
            environment: process.env.NODE_ENV || 'development',
            tracesSampleRate: 0,
            // Sends 5% of errors. Before Sentry was switched off this
            // project stored 120-175K events a day at 100%.
            sampleRate: 0.05,
            ignoreErrors: [
                'library was not initialized within 5 seconds',
                '_AutofillCallbackHandler',
                'Java object is gone',
                'ResizeObserver loop',
            ],
            beforeSend(event, hint) {
                const error = hint && hint.originalException
                if (error && typeof error === 'object') {
                    const msg = error.message || ''
                    if (
                        msg.includes('Failed to fetch') ||
                        msg.includes('Network Error') ||
                        msg.includes('timeout of') ||
                        msg.includes('Request aborted') ||
                        msg.includes('Load failed')
                    ) {
                        return null
                    }
                }
                return event
            },
        },
        clientConfig: {
            // Only errors from our own bundles, not ads, Midas or blob: scripts.
            allowUrls: [/telegram\.hr\/_nuxt\//],
        },
        clientIntegrations: {
            Dedupe: {},
            ExtraErrorData: {},
            RewriteFrames: {},
            Vue: { attachProps: true },
        },
        serverIntegrations: {
            Dedupe: {},
            ExtraErrorData: {},
            RewriteFrames: {},
        },
        publishRelease: false,
        sourceMapStyle: 'hidden-source-map',
        lazy: false,
    },
}