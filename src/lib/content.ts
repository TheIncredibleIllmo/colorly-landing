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
  icon: 'compass' | 'camera' | 'palette' | 'package' | 'book-open' | 'image' | 'heart';
  title: string;
  description: string;
  screenshot: string;
  screenshotAlt: string;
  reverse?: boolean;
}

export interface GuideTaskItem {
  name: string;
  description: string;
}

export interface GuideRowItem {
  id: 'explore' | 'match' | 'recipes' | 'existences' | 'favorites';
  icon: 'compass' | 'camera' | 'book-open' | 'package' | 'heart';
  name: string;
  tagline: string;
  tasks: GuideTaskItem[];
}

export interface LandingCopy {
  metaTitle: string;
  metaDescription: string;
  nav: {
    features: string;
    guide: string;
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
  guide: {
    eyebrow: string;
    title: string;
    intro: string;
    closing: string;
    items: GuideRowItem[];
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
        'Explora pinturas de Vallejo, Citadel, AK, AMMO by Mig Jimenez, Green Stuff World y Monument, identifica colores con tu cámara, controla tus botes y planea recetas y proyectos.',
      nav: {
        features: 'Funciones',
        guide: 'Guía',
        install: 'Instalar',
        faq: 'Preguntas',
        openApp: 'Abrir app',
        toggleTheme: 'Cambiar tema',
      },
      hero: {
        badge: 'Gratis · App web instalable',
        title: 'Encuentra, iguala y mezcla pinturas para miniaturas entre marcas.',
        subtitle:
          'Busca miles de pinturas de Vallejo, Citadel, AK, AMMO by Mig Jimenez, Green Stuff World y Monument, identifica un color con tu cámara, controla tus botes y planea mezclas y proyectos.',
        openApp: 'Abrir app',
        installApp: 'Instalar app',
        footnote:
          'No necesitas cuenta para explorar. Consulta tus Existencias, lista de compras y favoritas sin conexión.',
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
              'Escanea el código de barras de un bote, lee el código impreso o mide un color con tu cámara. Verás las pinturas más parecidas de cada marca.',
            screenshot: '/images/phone-match.png',
            screenshotAlt: 'Pantalla Identificar de Colorly en móvil',
            reverse: true,
          },
          {
            id: 'wheel',
            icon: 'palette',
            title: 'Encuentra colores que combinan',
            description:
              'Elige un color en la rueda del pintor y obtén sombras, luces y contrastes, cada uno con pinturas reales.',
            screenshot: '/images/phone-wheel.png',
            screenshotAlt: 'Pantalla Rueda de color de Colorly en móvil',
          },
          {
            id: 'existences',
            icon: 'package',
            title: 'Sabe exactamente qué tienes',
            description:
              'Escanea un código de barras para añadir un bote a tu colección, ve qué pinturas de una receta ya tienes y lleva una lista de compras.',
            screenshot: '/images/phone-existences.png',
            screenshotAlt: 'Pantalla Existencias de Colorly en móvil',
            reverse: true,
          },
          {
            id: 'recipes',
            icon: 'book-open',
            title: 'Guarda mezclas y conviértelas',
            description:
              'Conserva proporciones y orden, mira cómo quedará una mezcla y convierte una receta a otra marca con la equivalencia más cercana para cada ingrediente.',
            screenshot: '/images/phone-recipes.png',
            screenshotAlt: 'Pantalla Recetas de Colorly en móvil',
          },
          {
            id: 'projects',
            icon: 'image',
            title: 'Pinta un modelo paso a paso',
            description:
              'Planea las etapas con sus pinturas, agrega fotos de tu modelo y tócalas para obtener las pinturas más parecidas.',
            screenshot: '/images/phone-projects.png',
            screenshotAlt: 'Pantalla Proyectos de Colorly en móvil',
            reverse: true,
          },
          {
            id: 'favorites',
            icon: 'heart',
            title: 'Mantén cerca tus favoritas',
            description:
              'Marca con corazón cualquier pintura y encuéntrala de nuevo en todos los dispositivos donde inicies sesión.',
            screenshot: '/images/phone-favorites.png',
            screenshotAlt: 'Pantalla Favoritas de Colorly en móvil',
          },
        ],
      },
      guide: {
        eyebrow: 'GUÍA RÁPIDA',
        title: 'Cómo usar Colorly',
        intro: 'Los cinco botones de abajo en la app. Toca uno para ver qué hace.',
        closing: 'Explorar no pide cuenta. Lo demás te pide iniciar sesión.',
        items: [
          {
            id: 'explore',
            icon: 'compass',
            name: 'Explorar',
            tagline: 'Encuentra cualquier pintura',
            tasks: [
              {
                name: 'Encuentra una pintura',
                description: 'Elige una marca y una gama, o escribe un nombre o código.',
              },
              {
                name: 'Parecidas de otras marcas',
                description: 'Toca una pintura para ver las más parecidas de otras marcas.',
              },
            ],
          },
          {
            id: 'match',
            icon: 'camera',
            name: 'Identificar',
            tagline: 'Usa tu cámara',
            tasks: [
              {
                name: 'Escanear bote',
                description:
                  'Apunta al código de barras para encontrar la pintura y añadirla a tus Existencias.',
              },
              {
                name: 'Leer código de marca',
                description:
                  '¿Sin código de barras? Toma una foto del código impreso, como 70.597.',
              },
              {
                name: 'Medir color',
                description: 'Apunta a cualquier cosa pintada y toca Capturar.',
              },
              {
                name: 'Rueda de color',
                description: 'Elige un color y una armonía para ver pinturas que combinan.',
              },
            ],
          },
          {
            id: 'recipes',
            icon: 'book-open',
            name: 'Recetas',
            tagline: 'Mezcla y planea',
            tasks: [
              {
                name: 'Recetas',
                description:
                  'Agrega pinturas y partes, y guarda. Conviértela a otra marca cuando quieras.',
              },
              {
                name: 'Mezclar',
                description:
                  'Mira cómo quedan mezcladas, o consigue una mezcla con los botes que tienes.',
              },
              {
                name: 'Proyectos',
                description: 'Planea un modelo paso a paso, y saca colores de tus fotos.',
              },
            ],
          },
          {
            id: 'existences',
            icon: 'package',
            name: 'Existencias',
            tagline: 'Sabe lo que tienes',
            tasks: [
              {
                name: 'Tus botes',
                description:
                  'Toca la caja de una pintura para añadirla, y lleva la cuenta de tus botes.',
              },
              {
                name: 'Lista de compras',
                description:
                  'Agrega lo que te falta o lo que piden tus recetas, y cópiala para la tienda.',
              },
            ],
          },
          {
            id: 'favorites',
            icon: 'heart',
            name: 'Favoritas',
            tagline: 'Ten cerca las que te gustan',
            tasks: [
              {
                name: 'Favoritas',
                description:
                  'Toca el corazón de cualquier pintura. La verás en todos los dispositivos donde inicies sesión.',
              },
            ],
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
            title: 'Consulta tus listas sin conexión',
            description:
              'Tus Existencias, tu lista de compras y tus favoritas siguen disponibles para consulta en tu mesa o en la tienda, incluso sin señal.',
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
              'No para explorar el catálogo. Necesitas iniciar sesión para Identificar, Mezclar, Proyectos y la lista de compras, o para guardar cualquier cosa. Las cuentas son por invitación y las crea un administrador.',
          },
          {
            question: '¿Funciona sin conexión?',
            answer:
              'Solo para consultar tus Existencias, tu lista de compras y tus favoritas una vez instalada. Todo lo demás necesita conexión.',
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
          'Puedes explorar el catálogo de pinturas sin tener cuenta. Cuando igualas un color con la cámara, la imagen se usa solo para leer el color y no se guarda.',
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
      'Search Vallejo, Citadel, AK, AMMO by Mig Jimenez, Green Stuff World and Monument paints, match colors with your camera, track your pots and plan recipes and projects.',
    nav: {
      features: 'Features',
      guide: 'Guide',
      install: 'Install',
      faq: 'FAQ',
      openApp: 'Open app',
      toggleTheme: 'Toggle theme',
    },
    hero: {
      badge: 'Free · Installable web app',
      title: 'Find, match and mix miniature paints across brands.',
      subtitle:
        'Search thousands of Vallejo, Citadel, AK, AMMO by Mig Jimenez, Green Stuff World and Monument paints, match a color with your camera, track the pots you own, and plan mixes and projects.',
      openApp: 'Open app',
      installApp: 'Install app',
      footnote:
        'No account needed to explore. Read your Existences, shopping list and favorites offline.',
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
            "Scan a pot's barcode, read the code printed on it, or measure a color with your camera. You see the closest paints from each brand.",
          screenshot: '/images/phone-match.png',
          screenshotAlt: 'Colorly Match screen on mobile',
          reverse: true,
        },
        {
          id: 'wheel',
          icon: 'palette',
          title: 'Find colors that go together',
          description:
            "Pick a color on the painter's wheel and get shadows, highlights and contrasts, each with real paints.",
          screenshot: '/images/phone-wheel.png',
          screenshotAlt: 'Colorly Color wheel screen on mobile',
        },
        {
          id: 'existences',
          icon: 'package',
          title: 'Know exactly what you own',
          description:
            'Scan a barcode to add a pot to your collection, see which paints of a recipe you already have, and keep a shopping list.',
          screenshot: '/images/phone-existences.png',
          screenshotAlt: 'Colorly Existences screen on mobile',
          reverse: true,
        },
        {
          id: 'recipes',
          icon: 'book-open',
          title: 'Save mixes and convert them',
          description:
            'Keep ratios and order, see how a mix will look, and convert a recipe to another brand with the closest match for each ingredient.',
          screenshot: '/images/phone-recipes.png',
          screenshotAlt: 'Colorly Recipes screen on mobile',
        },
        {
          id: 'projects',
          icon: 'image',
          title: 'Paint a model, step by step',
          description:
            'Plan the stages with their paints, add photos of your model and tap them to get the closest paints.',
          screenshot: '/images/phone-projects.png',
          screenshotAlt: 'Colorly Projects screen on mobile',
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
    guide: {
      eyebrow: 'QUICK GUIDE',
      title: 'How to use Colorly',
      intro: 'The five buttons at the bottom of the app. Tap one to see what it does.',
      closing: 'Exploring needs no account. The rest asks you to sign in.',
      items: [
        {
          id: 'explore',
          icon: 'compass',
          name: 'Explore',
          tagline: 'Find any paint',
          tasks: [
            {
              name: 'Find a paint',
              description: 'Pick a brand and a range, or type a name or code.',
            },
            {
              name: 'Similar in other brands',
              description: 'Tap a paint to see the closest ones from other brands.',
            },
          ],
        },
        {
          id: 'match',
          icon: 'camera',
          name: 'Match',
          tagline: 'Use your camera',
          tasks: [
            {
              name: 'Scan pot',
              description:
                'Point at the barcode to find the paint and add it to your Existences.',
            },
            {
              name: 'Read brand code',
              description: 'No barcode? Take a photo of the printed code, like 70.597.',
            },
            {
              name: 'Measure color',
              description: 'Point at anything painted, then tap Capture.',
            },
            {
              name: 'Color wheel',
              description: 'Pick a color and a harmony to get paints that go together.',
            },
          ],
        },
        {
          id: 'recipes',
          icon: 'book-open',
          name: 'Recipes',
          tagline: 'Mix and plan',
          tasks: [
            {
              name: 'Recipes',
              description:
                'Add paints and parts, then save. Convert it to another brand any time.',
            },
            {
              name: 'Mix',
              description: 'See how paints look mixed, or get a mix from the pots you own.',
            },
            {
              name: 'Projects',
              description: 'Plan a model step by step, and pick colors from your photos.',
            },
          ],
        },
        {
          id: 'existences',
          icon: 'package',
          name: 'Existences',
          tagline: 'Know what you own',
          tasks: [
            {
              name: 'Your pots',
              description: 'Tap the box on a paint to add it, and count your pots.',
            },
            {
              name: 'Shopping list',
              description:
                'Add what you are missing or what your recipes need, and copy it for the store.',
            },
          ],
        },
        {
          id: 'favorites',
          icon: 'heart',
          name: 'Favorites',
          tagline: 'Keep the ones you love',
          tasks: [
            {
              name: 'Favorites',
              description:
                'Tap the heart on any paint. It follows you to every device you sign in on.',
            },
          ],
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
          title: 'Read your lists offline',
          description:
            'Your Existences, shopping list and favorites stay readable at the desk or store, even without a signal.',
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
            'Not to explore the catalog. You need to sign in for Match, Mix, Projects and the shopping list, or to save anything. Accounts are by invitation and created by an admin.',
        },
        {
          question: 'Does it work offline?',
          answer:
            'Only for reading your Existences, shopping list and favorites once installed. Everything else needs a connection.',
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
        'You can explore the paint catalog without an account. When you match a color with the camera, the picture is used only to read the color and is not kept.',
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
