export type Locale = 'en' | 'es';

export const LOCALES: readonly Locale[] = ['en', 'es'] as const;

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'es';
}

export type PlatformId = 'ios' | 'android' | 'desktop';

export interface StepItem {
  number: string;
  icon: 'smartphone' | 'share' | 'square-plus' | 'download' | 'monitor';
  title: string;
  body: string;
}

export interface FeatureItem {
  id: string;
  icon: 'compass' | 'camera' | 'package' | 'book-open' | 'heart';
  title: string;
  description: string;
  screenshot: string;
  screenshotAlt: string;
  reverse?: boolean;
}

export interface LandingCopy {
  metaTitle: string;
  metaDescription: string;
  nav: {
    features: string;
    howItWorks: string;
    install: string;
    faq: string;
    openApp: string;
    toggleTheme: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    openApp: string;
    installApp: string;
    footnote: string;
    desktopAlt: string;
    phoneAlt: string;
  };
  features: {
    eyebrow: string;
    title: string;
    items: FeatureItem[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: { number: string; title: string; description: string }[];
  };
  install: {
    eyebrow: string;
    title: string;
    subtitle: string;
    installApp: string;
    openInBrowser: string;
    tabs: { id: PlatformId; label: string; icon: 'smartphone' | 'monitor' }[];
    stepsByPlatform: Record<PlatformId, StepItem[]>;
    otherDevices: {
      icon: 'smartphone' | 'monitor';
      title: string;
      description: string;
    }[];
  };
  whyWebApp: {
    eyebrow: string;
    title: string;
    benefits: {
      icon: 'wifi-off' | 'refresh-cw' | 'smartphone';
      title: string;
      description: string;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  cta: {
    title: string;
    subtitle: string;
    openApp: string;
    installApp: string;
  };
  footer: {
    privacy: string;
    terms: string;
    contact: string;
    copyright: string;
  };
  legal: {
    backHome: string;
    privacyTitle: string;
    privacyBody: string[];
    termsTitle: string;
    termsBody: string[];
    contactTitle: string;
    contactBody: string[];
  };
}

export function getLandingCopy(locale: Locale, appDomain: string): LandingCopy {
  if (locale === 'es') {
    return {
      metaTitle: 'Colorly',
      metaDescription:
        'Explora miles de pinturas de Vallejo, Citadel, AK, AMMO, Green Stuff World y Monument, iguala colores con tu cámara, controla tus botes y guarda recetas de mezcla.',
      nav: {
        features: 'Funciones',
        howItWorks: 'Cómo funciona',
        install: 'Instalar',
        faq: 'Preguntas',
        openApp: 'Abrir app',
        toggleTheme: 'Cambiar tema',
      },
      hero: {
        badge: 'Gratis · App web instalable',
        title: 'Encuentra, iguala y mezcla pinturas para miniaturas entre marcas.',
        subtitle:
          'Busca miles de pinturas de Vallejo, Citadel, AK, AMMO, Green Stuff World y Monument, iguala un color con tu cámara, lleva control de los botes que tienes y crea recetas de mezcla.',
        openApp: 'Abrir app',
        installApp: 'Instalar app',
        footnote: 'No necesitas cuenta para explorar. Funciona sin conexión al instalarla.',
        desktopAlt: 'Vista de escritorio de Colorly mostrando el catálogo de pinturas',
        phoneAlt: 'Vista móvil de Colorly mostrando el catálogo de pinturas',
      },
      features: {
        eyebrow: 'FUNCIONES',
        title: 'Todo lo que necesita tu mesa de pintura',
        items: [
          {
            id: 'explore',
            icon: 'compass',
            title: 'Explora cada pintura, marca por marca',
            description:
              'Recorre el catálogo por marca y categoría, o busca por nombre o código. Filtra por acabado y disponibilidad para ver solo lo que puedes comprar.',
            screenshot: '/images/phone-explore.png',
            screenshotAlt: 'Pantalla Explorar de Colorly en móvil',
          },
          {
            id: 'match',
            icon: 'camera',
            title: 'Iguala un color con tu cámara',
            description:
              'Apunta a una pintura o escanea un bote, calibra una vez con papel blanco y obtén las pinturas más cercanas en todas las marcas. Luego llévalo a la rueda de color y encuentra las que combinan.',
            screenshot: '/images/phone-match.png',
            screenshotAlt: 'Pantalla Igualar color de Colorly en móvil',
            reverse: true,
          },
          {
            id: 'existences',
            icon: 'package',
            title: 'Sabe exactamente qué tienes',
            description:
              'Escanea un código de barras para añadir un bote a tu colección y ve al instante qué pinturas de una receta ya tienes.',
            screenshot: '/images/phone-existences.png',
            screenshotAlt: 'Pantalla Existencias de Colorly en móvil',
          },
          {
            id: 'recipes',
            icon: 'book-open',
            title: 'Guarda mezclas y conviértelas',
            description:
              'Conserva proporciones y orden, y convierte una receta a otra marca con la equivalencia más cercana para cada ingrediente. Planea un proyecto paso a paso, con fotos del modelo.',
            screenshot: '/images/phone-recipes.png',
            screenshotAlt: 'Pantalla Recetas de Colorly en móvil',
            reverse: true,
          },
          {
            id: 'favorites',
            icon: 'heart',
            title: 'Mantén cerca tus favoritas',
            description:
              'Marca con corazón cualquier pintura y encuéntrala de nuevo en todos los dispositivos donde inicies sesión.',
            screenshot: '/images/phone-favorites.png',
            screenshotAlt: 'Pantalla Favoritos de Colorly en móvil',
          },
        ],
      },
      howItWorks: {
        eyebrow: 'CÓMO FUNCIONA LA IGUALACIÓN',
        title: 'De un bote a la equivalencia perfecta en tres pasos',
        steps: [
          {
            number: '1',
            title: 'Calibra',
            description:
              'Coloca una hoja de papel blanco en el recuadro una sola vez para que los colores se lean fieles bajo tu lámpara.',
          },
          {
            number: '2',
            title: 'Mide',
            description:
              'Centra la pintura en el marco o escanea el código de barras impreso en el bote.',
          },
          {
            number: '3',
            title: 'Elige una equivalencia',
            description:
              'Consulta las pinturas más cercanas entre marcas con su porcentaje de coincidencia y guárdala en una receta.',
          },
        ],
      },
      install: {
        eyebrow: 'INSTALAR',
        title: 'Añade Colorly a tu pantalla de inicio en segundos',
        subtitle:
          'Colorly es una aplicación web progresiva. No necesitas descargar nada de una tienda de apps: ábrela en tu navegador e instálala en tu móvil o escritorio.',
        installApp: 'Instalar app',
        openInBrowser: 'Abrir en navegador',
        tabs: [
          { id: 'ios', label: 'iPhone y iPad', icon: 'smartphone' },
          { id: 'android', label: 'Android', icon: 'smartphone' },
          { id: 'desktop', label: 'Escritorio', icon: 'monitor' },
        ],
        stepsByPlatform: {
          ios: [
            {
              number: '1',
              icon: 'smartphone',
              title: 'Abre la app en Safari',
              body: `Toca Abrir app arriba o visita ${appDomain} en Safari antes de añadirla (no desde esta página). Otros navegadores de iOS no pueden instalar apps web.`,
            },
            {
              number: '2',
              icon: 'share',
              title: 'Toca Compartir',
              body: 'Toca el botón Compartir en la barra inferior y desplázate hasta Añadir a pantalla de inicio.',
            },
            {
              number: '3',
              icon: 'square-plus',
              title: 'Añadir',
              body: 'Confirma el nombre y toca Añadir. Colorly ahora se abrirá a pantalla completa, como cualquier otra app.',
            },
          ],
          android: [
            {
              number: '1',
              icon: 'smartphone',
              title: 'Abre en Chrome',
              body: `Abre ${appDomain} en Google Chrome para Android.`,
            },
            {
              number: '2',
              icon: 'download',
              title: 'Toca Instalar app',
              body: 'Toca Instalar app cuando aparezca el aviso, o abre el menú de tres puntos y elige Instalar app.',
            },
            {
              number: '3',
              icon: 'square-plus',
              title: 'Abre desde inicio',
              body: 'Colorly aparecerá con su propio icono en tu pantalla de inicio y cajón de aplicaciones.',
            },
          ],
          desktop: [
            {
              number: '1',
              icon: 'monitor',
              title: 'Abre en Chrome o Edge',
              body: `Abre ${appDomain} en Google Chrome o Microsoft Edge.`,
            },
            {
              number: '2',
              icon: 'download',
              title: 'Haz clic en Instalar',
              body: 'Haz clic en el icono de instalación al extremo derecho de la barra de direcciones.',
            },
            {
              number: '3',
              icon: 'square-plus',
              title: 'Confirma',
              body: 'Elige Instalar para abrir Colorly en su propia ventana dedicada sin barras del navegador.',
            },
          ],
        },
        otherDevices: [
          {
            icon: 'smartphone',
            title: 'Android (Chrome)',
            description:
              'Toca Instalar app cuando aparezca el aviso, o abre el menú de tres puntos y elige Instalar app.',
          },
          {
            icon: 'monitor',
            title: 'Escritorio (Chrome o Edge)',
            description:
              'Haz clic en el icono de instalación al extremo derecho de la barra de direcciones y elige Instalar.',
          },
        ],
      },
      whyWebApp: {
        eyebrow: 'POR QUÉ UNA APP WEB',
        title: 'Toda la app, sin tienda de aplicaciones',
        benefits: [
          {
            icon: 'wifi-off',
            title: 'Funciona sin conexión',
            description:
              'Tus pinturas, favoritos y recetas siguen disponibles en tu mesa de pintura incluso sin señal.',
          },
          {
            icon: 'refresh-cw',
            title: 'Siempre actualizada',
            description:
              'Nuevas pinturas y marcas llegan solas. Nada que actualizar, nada que reinstalar.',
          },
          {
            icon: 'smartphone',
            title: 'Se siente como una app',
            description:
              'Su propio icono, pantalla completa sin barras del navegador y pantalla de inicio al abrirla.',
          },
        ],
      },
      faq: {
        eyebrow: 'PREGUNTAS FRECUENTES',
        title: 'Tus dudas, resueltas',
        items: [
          {
            question: '¿Necesito una cuenta?',
            answer:
              'No para explorar el catálogo. Para igualar colores, guardar favoritos, recetas y proyectos, o llevar la cuenta de las pinturas que tienes, inicia sesión: es gratis.',
          },
          {
            question: '¿Funciona sin conexión?',
            answer:
              'Sí. Una vez instalada, Colorly almacena en caché la interfaz de la app para que puedas consultar tus pinturas y recetas en tu mesa incluso sin señal.',
          },
          {
            question: '¿Qué marcas están cubiertas?',
            answer:
              'Seis por ahora, con más de 2,400 pinturas: Vallejo, Citadel, AK, AMMO by Mig Jimenez (ATOM e Ionic), Green Stuff World y Monument.',
          },
          {
            question: '¿Cómo la desinstalo?',
            answer:
              'Igual que cualquier otra app: mantén presionado el icono de Colorly en la pantalla de inicio de tu teléfono y elige Eliminar o Desinstalar.',
          },
          {
            question: '¿Qué tan precisa es la igualación de color?',
            answer:
              'Calibrar una vez con papel blanco corrige la luz de tu lámpara para calcular equivalencias perceptuales (Delta-E) entre todas las marcas del catálogo.',
          },
        ],
      },
      cta: {
        title: '¿Listo para encontrar tu próxima pintura?',
        subtitle:
          'Abre Colorly en tu navegador ahora o instálala para tenerla siempre a un toque.',
        openApp: 'Abrir app',
        installApp: 'Instalar app',
      },
      footer: {
        privacy: 'Privacidad',
        terms: 'Términos',
        contact: 'Contacto',
        copyright: '© 2026 Colorly',
      },
      legal: {
        backHome: 'Volver a Colorly',
        privacyTitle: 'Política de privacidad',
        privacyBody: [
          'Puedes explorar el catálogo de pinturas sin crear una cuenta. Cuando igualas un color con la cámara, la imagen se usa solo para leer el color y no se guarda.',
          'Si inicias sesión, guardamos tu perfil, tus pinturas favoritas, tus existencias, tu lista de compras, tus recetas y tus proyectos para que los tengas en todos tus dispositivos. Puedes eliminar tu cuenta en cualquier momento desde Configuración.',
          'Las fotos que añades a un proyecto son privadas: solo tú puedes verlas. Quitamos los datos que el teléfono guarda en la foto, como el lugar. Se borran para siempre cuando eliminas la foto, el proyecto o tu cuenta.',
          'Este sitio cuenta visitas y clics sin usar cookies.',
        ],
        termsTitle: 'Términos de uso',
        termsBody: [
          'Colorly se ofrece tal cual para ayudarte a organizar y comparar pinturas para miniaturas. Los nombres de marcas y pinturas pertenecen a sus respectivos fabricantes.',
          'Al usar Colorly aceptas hacer un uso responsable del servicio y no automatizar solicitudes abusivas contra la API.',
        ],
        contactTitle: 'Contacto',
        contactBody: [
          '¿Tienes comentarios, sugerencias de nuevas gamas de pintura o encontraste un error?',
          'Escríbenos a hello@colorly.dev y con gusto te responderemos.',
        ],
      },
    };
  }

  return {
    metaTitle: 'Colorly',
    metaDescription:
      'Search thousands of Vallejo, Citadel, AK, AMMO, Green Stuff World and Monument paints, match a color with your camera, keep track of the pots you own and build mixing recipes.',
    nav: {
      features: 'Features',
      howItWorks: 'How it works',
      install: 'Install',
      faq: 'FAQ',
      openApp: 'Open app',
      toggleTheme: 'Toggle theme',
    },
    hero: {
      badge: 'Free · Installable web app',
      title: 'Find, match and mix miniature paints across brands.',
      subtitle:
        'Search thousands of Vallejo, Citadel, AK, AMMO, Green Stuff World and Monument paints, match a color with your camera, keep track of the pots you own and build mixing recipes.',
      openApp: 'Open app',
      installApp: 'Install app',
      footnote: 'No account needed to explore. Works offline once installed.',
      desktopAlt: 'Colorly desktop view showing the paint catalog',
      phoneAlt: 'Colorly mobile view showing the paint catalog',
    },
    features: {
      eyebrow: 'FEATURES',
      title: 'Everything a painter’s desk needs',
      items: [
        {
          id: 'explore',
          icon: 'compass',
          title: 'Browse every paint, brand by brand',
          description:
            'Walk the catalog by brand and category, or search by name or code. Filter by finish and availability to see only what you can buy.',
          screenshot: '/images/phone-explore.png',
          screenshotAlt: 'Colorly Explore screen on mobile',
        },
        {
          id: 'match',
          icon: 'camera',
          title: 'Match a color with your camera',
          description:
            'Point at a paint or scan a pot, calibrate once with white paper and get the closest paints across every brand. Then take it to the color wheel and find the ones that go with it.',
          screenshot: '/images/phone-match.png',
          screenshotAlt: 'Colorly Match screen on mobile',
          reverse: true,
        },
        {
          id: 'existences',
          icon: 'package',
          title: 'Know exactly what you own',
          description:
            'Scan a barcode to add a pot to your collection, then see which paints in a recipe you already have.',
          screenshot: '/images/phone-existences.png',
          screenshotAlt: 'Colorly Existences screen on mobile',
        },
        {
          id: 'recipes',
          icon: 'book-open',
          title: 'Save mixes and convert them',
          description:
            'Keep ratios and order, then convert a recipe to another brand with the closest match for each ingredient. Plan a project step by step, with photos of the model.',
          screenshot: '/images/phone-recipes.png',
          screenshotAlt: 'Colorly Recipes screen on mobile',
          reverse: true,
        },
        {
          id: 'favorites',
          icon: 'heart',
          title: 'Keep the ones you love close',
          description:
            'Heart any paint and find it again on every device you sign in with.',
          screenshot: '/images/phone-favorites.png',
          screenshotAlt: 'Colorly Favorites screen on mobile',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'HOW MATCHING WORKS',
      title: 'From a pot to a perfect match in three steps',
      steps: [
        {
          number: '1',
          title: 'Calibrate',
          description:
            'Hold a sheet of white paper in the box once, so colors read true under your desk lamp.',
        },
        {
          number: '2',
          title: 'Measure',
          description:
            'Center the paint in the frame, or scan the barcode printed on the pot.',
        },
        {
          number: '3',
          title: 'Pick a match',
          description:
            'See the closest paints across brands with a match percentage, then save one to a recipe.',
        },
      ],
    },
    install: {
      eyebrow: 'INSTALL',
      title: 'Add Colorly to your home screen in seconds',
      subtitle:
        'Colorly is a progressive web app. There is nothing to download from an app store: open it in your browser, then install it to your home screen or desktop.',
      installApp: 'Install app',
      openInBrowser: 'Open in browser',
      tabs: [
        { id: 'ios', label: 'iPhone & iPad', icon: 'smartphone' },
        { id: 'android', label: 'Android', icon: 'smartphone' },
        { id: 'desktop', label: 'Desktop', icon: 'monitor' },
      ],
      stepsByPlatform: {
        ios: [
          {
            number: '1',
            icon: 'smartphone',
            title: 'Open the app in Safari',
            body: `Tap Open app above or visit ${appDomain} in Safari before adding it (not from this landing page). Other iOS browsers cannot install web apps.`,
          },
          {
            number: '2',
            icon: 'share',
            title: 'Tap Share',
            body: 'Tap the Share button in the toolbar, then scroll to Add to Home Screen.',
          },
          {
            number: '3',
            icon: 'square-plus',
            title: 'Add',
            body: 'Confirm the name and tap Add. Colorly now opens full screen, like any other app.',
          },
        ],
        android: [
          {
            number: '1',
            icon: 'smartphone',
            title: 'Open in Chrome',
            body: `Open ${appDomain} in Google Chrome on your Android phone or tablet.`,
          },
          {
            number: '2',
            icon: 'download',
            title: 'Tap Install app',
            body: 'Tap Install app when the prompt appears, or open the three-dot menu and choose Install app.',
          },
          {
            number: '3',
            icon: 'square-plus',
            title: 'Launch full screen',
            body: 'Colorly appears on your home screen and app drawer with its own icon and full-screen view.',
          },
        ],
        desktop: [
          {
            number: '1',
            icon: 'monitor',
            title: 'Open in Chrome or Edge',
            body: `Open ${appDomain} in Google Chrome or Microsoft Edge.`,
          },
          {
            number: '2',
            icon: 'download',
            title: 'Click Install',
            body: 'Click the install icon at the right end of the address bar, then choose Install.',
          },
          {
            number: '3',
            icon: 'square-plus',
            title: 'Pin to dock or taskbar',
            body: 'Colorly runs in its own clean window with no browser bars and stays one click away.',
          },
        ],
      },
      otherDevices: [
        {
          icon: 'smartphone',
          title: 'Android (Chrome)',
          description:
            'Tap Install app when the prompt appears, or open the three-dot menu and choose Install app.',
        },
        {
          icon: 'monitor',
          title: 'Desktop (Chrome or Edge)',
          description:
            'Click the install icon at the right end of the address bar, then choose Install.',
        },
      ],
    },
    whyWebApp: {
      eyebrow: 'WHY A WEB APP',
      title: 'All the app, none of the app store',
      benefits: [
        {
          icon: 'wifi-off',
          title: 'Works offline',
          description:
            'Your owned paints, favorites and recipes stay available at the painting desk, even without a signal.',
        },
        {
          icon: 'refresh-cw',
          title: 'Always up to date',
          description:
            'New paints and brands arrive on their own. Nothing to update, nothing to reinstall.',
        },
        {
          icon: 'smartphone',
          title: 'Feels like an app',
          description:
            'Its own icon, full screen with no browser bars, and a splash screen when it opens.',
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions, answered',
      items: [
        {
          question: 'Do I need an account?',
          answer:
            'Not to explore the catalog. To match colors, save favorites, recipes and projects, or keep track of the paints you own, sign in: it is free.',
        },
        {
          question: 'Does it work offline?',
          answer:
            'Yes. Once installed, Colorly caches the app shell so your owned paints, favorites, and recipes stay accessible at your desk even without a signal.',
        },
        {
          question: 'Which brands are covered?',
          answer:
            'Six so far, with more than 2,400 paints: Vallejo, Citadel, AK, AMMO by Mig Jimenez (ATOM and Ionic), Green Stuff World and Monument.',
        },
        {
          question: 'How do I uninstall it?',
          answer:
            'Just like any regular app: press and hold the Colorly icon on your home screen and choose Remove or Uninstall, or uninstall it from Chrome or Edge on desktop.',
        },
        {
          question: 'How accurate is the color matching?',
          answer:
            'Calibrating once with white paper under your desk lamp corrects ambient lighting shifts so Colorly computes perceptual (Delta-E) matches across every brand.',
        },
      ],
    },
    cta: {
      title: 'Ready to find your next paint?',
      subtitle: 'Open Colorly in your browser now, or install it and keep it one tap away.',
      openApp: 'Open app',
      installApp: 'Install app',
    },
    footer: {
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      copyright: '© 2026 Colorly',
    },
    legal: {
      backHome: 'Back to Colorly',
      privacyTitle: 'Privacy Policy',
      privacyBody: [
        'You can explore the paint catalog without creating an account. When you match a color with the camera, the picture is used only to read the color and is not kept.',
        'If you sign in, we keep your profile, favorite paints, the paints you own, your shopping list, recipes and projects, so you have them on all your devices. You can delete your account anytime from Account settings.',
        'The photos you add to a project are private: only you can see them. We remove what your phone writes in the photo, such as the place. They are deleted for good when you delete the photo, the project or your account.',
        'This site counts visits and clicks without cookies.',
      ],
      termsTitle: 'Terms of Use',
      termsBody: [
        'Colorly is provided as-is to help hobbyists browse, match, and organize miniature paints. Brand and paint names belong to their respective manufacturers.',
        'By using Colorly you agree to use the service responsibly and avoid automated scraping or abusive traffic.',
      ],
      contactTitle: 'Contact',
      contactBody: [
        'Have feedback, paint brand requests, or spotted a bug?',
        'Reach out at hello@colorly.dev and we will get back to you.',
      ],
    },
  };
}
