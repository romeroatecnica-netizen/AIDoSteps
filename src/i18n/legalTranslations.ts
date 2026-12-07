import type {LangCode} from '../types/workflow';

export type LegalTabId = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface LegalSectionContent {
  title: string;
  updatedLabel: string;
  paragraphs: string[];
  bullets?: string[];
  adsenseHighlight?: {
    heading: string;
    body: string;
    links: Array<{label: string; href: string}>;
  };
}

export interface WorkedExampleContent {
  heading: string;
  intro: string;
  inputLabel: string;
  inputText: string;
  promptLabel: string;
  promptText: string;
  checkLabel: string;
  checkText: string;
  aboutHeading: string;
  aboutBody: string;
  aboutLinkLabel: string;
}

export interface CookieBannerContent {
  title: string;
  description: string;
  acceptAll: string;
  essentialOnly: string;
  customize: string;
  savePreferences: string;
  essentialLabel: string;
  essentialDesc: string;
  alwaysActive: string;
  advertisingLabel: string;
  advertisingDesc: string;
  policyLink: string;
  manageButton: string;
}

export interface ContactFormStrings {
  heading: string;
  subheading: string;
  nameLabel: string;
  namePlaceholder: string;
  topicLabel: string;
  topics: string[];
  messageLabel: string;
  messagePlaceholder: string;
  openMailBtn: string;
  copyMessageBtn: string;
  copiedMessageBtn: string;
  helperNote: string;
}

export interface LegalTranslations {
  labels: Record<LegalTabId, string>;
  backToApp: string;
  pageGroupTitle: string;
  footerHeading: string;
  copyEmailBtn: string;
  copiedEmailBtn: string;
  contactEmail: string;
  cookieBanner: CookieBannerContent;
  contactForm: ContactFormStrings;
  workedExample: WorkedExampleContent;
  sections: Record<LegalTabId, LegalSectionContent>;
}

export const LEGAL_TRANSLATIONS: Record<LangCode, LegalTranslations> = {
  en: {
    labels: {
      about: 'About Us',
      privacy: 'Privacy Policy',
      cookies: 'Cookies Policy',
      legal: 'Legal Notice',
      contact: 'Contact',
    },
    backToApp: 'Back to the 40 AI Workflows',
    pageGroupTitle: 'Trust, Legal & Contact Information',
    footerHeading: 'About, Legal & Contact',
    copyEmailBtn: 'Copy email',
    copiedEmailBtn: 'Copied',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'Privacy & Cookie Preferences (GDPR)',
      description:
        'AIDoSteps stores your workflow progress locally in your browser. Advertising partners such as Google AdSense may use cookies if consented. Choose your preference below.',
      acceptAll: 'Accept all',
      essentialOnly: 'Essential only',
      customize: 'Customize',
      savePreferences: 'Save preferences',
      essentialLabel: 'Essential local storage',
      essentialDesc: 'Saves language, checklist progress, favorites, and local prompt drafts on your device.',
      alwaysActive: 'Always active',
      advertisingLabel: 'Advertising cookies (Google AdSense)',
      advertisingDesc: 'Used by Google and partners to serve and measure ads according to GDPR / IAB TCF v2.2.',
      policyLink: 'Cookies Policy',
      manageButton: 'Cookie settings',
    },
    contactForm: {
      heading: 'Send a Direct Message',
      subheading: 'Write to us for technical support, workflow suggestions, translation fixes, or GDPR privacy requests.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Alex Rivera',
      topicLabel: 'Topic',
      topics: ['Technical support / Bug report', 'Workflow or translation suggestion', 'Privacy / GDPR request', 'Legal notice inquiry'],
      messageLabel: 'Message',
      messagePlaceholder: 'Describe your question, feedback, or privacy request...',
      openMailBtn: 'Open Email Client',
      copyMessageBtn: 'Copy Formatted Message',
      copiedMessageBtn: 'Copied',
      helperNote: 'Clicking "Open Email Client" prepares a pre-addressed email to contacto@bastelar.com with your details.',
    },
    workedExample: {
      heading: 'Worked Example: From Rough Notes to a Verified Email in 3 Minutes',
      intro:
        'Suppose you need to reschedule a Thursday meeting with a client without sounding abrupt or vague. Instead of typing "write an email moving Thursday meeting", follow the 4-step AIDoSteps workflow:',
      inputLabel: '1. Raw facts & boundaries',
      inputText: 'Recipient: long-term client · Move Thursday 10:00 call to Friday 11:30 · Keep under 95 words · Warm, direct tone.',
      promptLabel: '2. Assembled local prompt',
      promptText:
        'Write a polite, direct email to a long-term client under 95 words. Ask to move Thursday 10:00 call to Friday 11:30 because of an urgent delivery overlap. Include a clear subject line and one question confirming availability.',
      checkLabel: '3. Human verification gate',
      checkText:
        'Before clicking send, confirm the client name, Friday 11:30 time zone, and remove any stiff phrasing like "I hope this email finds you well."',
      aboutHeading: 'About AIDoSteps & Bastelar',
      aboutBody:
        'AIDoSteps is part of bastelar.com, an independent suite of practical client-side web tools and step-by-step guides created in Madrid (Spain, EU). Every workflow, SVG flow diagram, and prompt builder is authored and manually reviewed to help people get reliable everyday results while keeping full control over their privacy.',
      aboutLinkLabel: 'Read more about our editorial approach',
    },
    sections: {
      about: {
        title: 'About Us — AIDoSteps & Bastelar',
        updatedLabel: 'Editorial & technical project · bastelar.com',
        paragraphs: [
          'bastelar.com is an independent digital publishing and web-utility project based in Madrid, Spain (European Union), dedicated to building fast, accessible, client-side tools and clear educational guides for everyday productivity.',
          'AIDoSteps (https://aidosteps.bastelar.com) was created to solve a common frustration with generative AI: most people either get generic answers from one-line prompts or feel overwhelmed by overly complex jargon. Our 40 interactive workflows break everyday tasks—clear emails, reading summaries, meal planning, structured comparisons, slide outlines, and spreadsheet formulas—into visual 4-step SVG diagrams and editable local prompt templates.',
          'Editorial selection and verification: every workflow on AIDoSteps is drafted without paid AI hype, translated across 10 languages, and paired with an explicit Human Verification Gate highlighting the factual, numerical, privacy, or tone risks to check before using any generated output.',
        ],
        bullets: [
          '100% browser-based architecture: no accounts, no hidden server logs, and no runtime AI API calls.',
          'Multilingual clarity: full native support for English, Spanish, French, German, Portuguese, Arabic (RTL), Hindi, Russian, Chinese, and Japanese.',
          'Publisher contact: contacto@bastelar.com.',
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        updatedLabel: 'Last updated: December 2026',
        paragraphs: [
          'AIDoSteps (https://aidosteps.bastelar.com), operated by Bastelar (Madrid, Spain), is a 100% client-side static web application. We do not require user accounts, do not execute AI API calls from our servers, and never collect or store the text you enter into the Prompt Builder or Personal Notes.',
          'All workspace preferences—selected language, favorites, completed checklist steps, customized prompt fields, and personal notes—stay exclusively inside your own browser via localStorage. You can export or delete this local data at any time.',
        ],
        bullets: [
          'Zero server-side prompt logging: your prompt inputs never leave your browser.',
          'Technical delivery logs: our static hosting provider (Cloudflare Pages) processes standard technical connection data (IP address, request headers) strictly for security and availability.',
          'GDPR rights: under EU data protection law you may request information, rectification, or deletion regarding any email correspondence by writing to contacto@bastelar.com.',
        ],
        adsenseHighlight: {
          heading: 'Google AdSense & Third-Party Advertising Privacy Clause',
          body: 'This website displays advertisements served by Google AdSense and authorized third-party vendors. Third-party vendors, including Google, use cookies (such as the DoubleClick advertising cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet. Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.',
          links: [
            {label: 'Opt out of personalized advertising in Google Ads Settings', href: 'https://adssettings.google.com'},
            {label: 'Opt out of third-party vendor cookies (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Cookies & Consent Policy (GDPR / TCF v2.2)',
        updatedLabel: 'Last updated: December 2026',
        paragraphs: [
          'When visiting from Spain, the European Economic Area (EEA), or the UK, AIDoSteps provides a GDPR-compliant consent banner compatible with Google CMP / IAB TCF v2.2 standards so you can accept, reject, or customize non-essential advertising cookies before they load.',
          'Below is the exact breakdown of browser storage and third-party cookies used on this domain:',
        ],
        bullets: [
          'Strictly necessary local storage (localStorage): "aidosteps_workspace_v1" (language, favorites, notes, prompt drafts) and "aidosteps_cookie_consent_v1" (stores your consent choice). Never shared with external servers.',
          'Advertising cookies (Google AdSense / DoubleClick): placed only subject to your consent preferences to cap ad frequency, combat invalid traffic, and serve contextual or personalized ads.',
          'Managing or revoking consent: click "Cookie settings" in the footer at any time, adjust your browser privacy settings, or visit https://adssettings.google.com.',
        ],
      },
      legal: {
        title: 'Legal Notice',
        updatedLabel: 'Controller & Publisher: Bastelar · Madrid, Spain (EU)',
        paragraphs: [
          'In accordance with Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE) and applicable EU regulations, notice is hereby given that https://aidosteps.bastelar.com is published and managed by Bastelar (independent digital publishing project led by Romero Technical Publishing), domiciled in Madrid, Spain (EU).',
          'Direct legal and administrative contact email: contacto@bastelar.com. Formal tax identification details for legal notifications are available upon verified written request.',
        ],
        bullets: [
          'Informational purpose & human verification: AIDoSteps provides educational workflow guides and local prompt builders without running AI models. Users are solely responsible for verifying dates, figures, formulas, and legal or sensitive outputs.',
          'Intellectual property: the source structure, SVG workflow diagrams, localized text, and guides belong to Bastelar / AIDoSteps.',
          'Discreet affiliate disclosures: optional physical desk resource links are clearly labeled with rel="sponsored nofollow noopener" and incur zero extra cost.',
        ],
      },
      contact: {
        title: 'Contact',
        updatedLabel: 'Support, Feedback & Privacy Rights · contacto@bastelar.com',
        paragraphs: [
          'If you have questions about any workflow, spot a translation error in one of the 10 languages, want to suggest a new everyday task, or wish to exercise your GDPR privacy rights, write directly to contacto@bastelar.com or use the direct message composer below.',
        ],
        bullets: [
          'Direct email: contacto@bastelar.com',
          'Canonical website: https://aidosteps.bastelar.com',
          'Publisher location: Madrid, Spain (EU)',
        ],
      },
    },
  },
  es: {
    labels: {
      about: 'Sobre nosotros',
      privacy: 'Privacidad',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
    },
    backToApp: 'Volver a los 40 flujos con IA',
    pageGroupTitle: 'Información Legal, Confianza y Contacto',
    footerHeading: 'Sobre nosotros, Legal y Contacto',
    copyEmailBtn: 'Copiar correo',
    copiedEmailBtn: 'Copiado',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'Privacidad y Cookies (RGPD)',
      description:
        'AIDoSteps guarda tu progreso localmente en tu navegador. Los socios publicitarios como Google AdSense pueden usar cookies solo según tu consentimiento.',
      acceptAll: 'Aceptar todo',
      essentialOnly: 'Solo esenciales',
      customize: 'Configurar',
      savePreferences: 'Guardar preferencias',
      essentialLabel: 'Almacenamiento local esencial',
      essentialDesc: 'Guarda tu idioma, pasos completados, favoritos y borradores locales en tu dispositivo.',
      alwaysActive: 'Siempre activo',
      advertisingLabel: 'Cookies publicitarias (Google AdSense)',
      advertisingDesc: 'Permiten a Google y sus socios mostrar y medir anuncios conforme al marco RGPD / IAB TCF v2.2.',
      policyLink: 'Política de Cookies',
      manageButton: 'Configurar cookies',
    },
    contactForm: {
      heading: 'Enviar un Mensaje Directo',
      subheading: 'Escríbenos para soporte técnico, sugerencias de nuevos flujos, correcciones de idioma o consultas de privacidad (RGPD).',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'ej. Lucía Romero',
      topicLabel: 'Motivo de la consulta',
      topics: ['Soporte técnico / Reportar error', 'Sugerencia de flujo o traducción', 'Derechos de privacidad (RGPD)', 'Consulta sobre Aviso Legal'],
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntanos en qué podemos ayudarte...',
      openMailBtn: 'Abrir Correo (mailto)',
      copyMessageBtn: 'Copiar Mensaje Formateado',
      copiedMessageBtn: 'Copiado',
      helperNote: 'Al pulsar «Abrir Correo» se preparará un mensaje dirigido a contacto@bastelar.com en tu aplicación de correo.',
    },
    workedExample: {
      heading: 'Ejemplo Práctico: De Notas Sueltas a un Correo Verificado en 3 Minutos',
      intro:
        'Imagina que necesitas mover la reunión del jueves con un cliente sin sonar brusco ni dar rodeos. En lugar de pedir «escribe un correo cambiando la reunión», sigue el flujo de 4 pasos de AIDoSteps:',
      inputLabel: '1. Datos reales y límites',
      inputText: 'Destinatario: cliente habitual · Pasar llamada del jueves 10:00 al viernes 11:30 · Máximo 95 palabras · Tono cordial y directo.',
      promptLabel: '2. Prompt ensamblado en local',
      promptText:
        'Redacta un correo educado y directo para un cliente habitual en menos de 95 palabras. Pide mover la llamada del jueves a las 10:00 al viernes a las 11:30 por un solapamiento urgente. Incluye asunto claro y una sola pregunta de confirmación.',
      checkLabel: '3. Control de verificación humana',
      checkText:
        'Antes de enviar, revisa el nombre del destinatario, confirma que la franja horaria del viernes 11:30 es correcta y elimina frases impersonales.',
      aboutHeading: 'Sobre AIDoSteps y Bastelar',
      aboutBody:
        'AIDoSteps forma parte de bastelar.com, una colección independiente de herramientas web prácticas y guías paso a paso desarrollada en Madrid (España, UE). Cada flujo, diagrama SVG y constructor de prompts se redacta y revisa manualmente para aportar utilidad real respetando al 100 % tu privacidad.',
      aboutLinkLabel: 'Conoce más sobre quiénes somos y nuestro criterio editorial',
    },
    sections: {
      about: {
        title: 'Sobre Nosotros — Qué es Bastelar y AIDoSteps',
        updatedLabel: 'Proyecto editorial y utilidades web · bastelar.com',
        paragraphs: [
          'bastelar.com es un proyecto independiente de utilidades web y divulgación práctica radicado en Madrid (España, Unión Europea), orientado a crear herramientas ligeras que funcionan directamente en el navegador sin registros ni fricciones.',
          'AIDoSteps (https://aidosteps.bastelar.com) nace para resolver un problema cotidiano al usar inteligencia artificial: las peticiones improvisadas suelen devolver respuestas genéricas, mientras que las guías técnicas resultan poco prácticas. Aquí reunimos 40 flujos paso a paso con diagramas SVG interactivos y constructores locales de prompts para tareas reales de escritura, estudio, planificación, decisiones y hojas de cálculo.',
          'Cómo seleccionamos y verificamos los contenidos: cada guía evita el sensacionalismo tecnológico, ofrece ejemplos concretos, se revisa en 10 idiomas y finaliza siempre con una compuerta de Verificación Humana para recordar qué cifras, fechas o fórmulas debe comprobar la persona antes de utilizar el resultado.',
        ],
        bullets: [
          'Arquitectura 100 % local en el navegador: sin cuentas, sin rastreo de tus textos y sin llamadas a APIs externas.',
          'Accesibilidad multilingüe real: soporte completo en 10 idiomas, incluido diseño RTL automático en árabe.',
          'Contacto directo con el equipo editorial: contacto@bastelar.com.',
        ],
      },
      privacy: {
        title: 'Política de Privacidad',
        updatedLabel: 'Última actualización: diciembre de 2026',
        paragraphs: [
          'AIDoSteps (https://aidosteps.bastelar.com), proyecto editado por Bastelar (Madrid, España), funciona 100 % en el lado del cliente. No solicitamos registro, no ejecutamos llamadas a APIs de IA desde servidores propios ni almacenamos en la nube lo que escribes en el constructor de prompts o en tus notas personales.',
          'Toda la personalización del espacio de trabajo —idioma, favoritos, pasos marcados, variables de prompts y notas— se guarda exclusivamente en el almacenamiento local (localStorage) de tu dispositivo.',
        ],
        bullets: [
          'Cero registro de prompts en servidor: tus borradores nunca salen de tu navegador.',
          'Registros técnicos de entrega: el proveedor de alojamiento estático (Cloudflare Pages) puede procesar metadatos técnicos básicos de conexión (IP y cabeceras HTTP) exclusivamente por seguridad y disponibilidad.',
          'Derechos RGPD: puedes solicitar acceso, rectificación o supresión respecto a cualquier comunicación escribiendo a contacto@bastelar.com.',
        ],
        adsenseHighlight: {
          heading: 'Cláusula Específica de Google AdSense y Publicidad de Terceros',
          body: 'Este sitio web muestra anuncios gestionados a través de Google AdSense y proveedores publicitarios autorizados. Terceros, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios basados en visitas anteriores del usuario a este sitio web o a otros sitios web en Internet. El uso de cookies publicitarias permite a Google y a sus socios mostrar anuncios basados en las visitas realizadas a este sitio o a otros sitios de Internet.',
          links: [
            {label: 'Inhabilitar la publicidad personalizada en Google Ads Settings (adssettings.google.com)', href: 'https://adssettings.google.com'},
            {label: 'Inhabilitar cookies de publicidad de terceros en aboutads.info', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Política de Cookies y Consentimiento (RGPD / TCF v2.2)',
        updatedLabel: 'Última actualización: diciembre de 2026',
        paragraphs: [
          'Al operar desde España / Unión Europea, AIDoSteps incorpora un banner de consentimiento conforme al RGPD y compatible con el marco IAB TCF v2.2 / CMP de Google, permitiéndote aceptar, rechazar o configurar las cookies publicitarias antes de su activación.',
          'Detalle exacto del almacenamiento local y cookies utilizadas en este dominio:',
        ],
        bullets: [
          'Almacenamiento local estrictamente necesario (localStorage): «aidosteps_workspace_v1» (idioma, favoritos, checklist, prompts y notas) y «aidosteps_cookie_consent_v1» (preferencia de consentimiento). Nunca se envía a servidores externos.',
          'Cookies publicitarias (Google AdSense / DoubleClick): se activan únicamente según tu consentimiento para limitar frecuencia, prevenir tráfico inválido y mostrar anuncios contextuales o personalizados.',
          'Gestión y revocación: puedes reabrir «Configurar cookies» en el pie de página en cualquier momento, ajustar la privacidad de tu navegador o visitar https://adssettings.google.com.',
        ],
      },
      legal: {
        title: 'Aviso Legal e Identidad del Responsable',
        updatedLabel: 'Titular: Bastelar · Madrid, España (UE)',
        paragraphs: [
          'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que el sitio web https://aidosteps.bastelar.com es editado por el proyecto independiente Bastelar (Romero Technical Publishing), con domicilio de actividad en Madrid, España (Unión Europea).',
          'Correo electrónico de contacto real del dominio: contacto@bastelar.com. Los datos identificativos fiscales completos (NIF/CIF) para notificaciones legales formales están disponibles previa solicitud motivada a dicha dirección.',
        ],
        bullets: [
          'Finalidad informativa y verificación humana: AIDoSteps ofrece guías metodológicas y constructores locales sin ejecutar modelos de IA. El usuario es responsable de revisar hechos, cifras, fechas o fórmulas antes de usar cualquier resultado externo.',
          'Propiedad intelectual: el código de interfaz, diagramas SVG, textos originales y traducciones pertenecen a Bastelar / AIDoSteps.',
          'Enlaces de afiliación discretos: los enlaces recomendados se identifican con rel="sponsored nofollow noopener" sin coste adicional para el visitante.',
        ],
      },
      contact: {
        title: 'Contacto',
        updatedLabel: 'Soporte, Sugerencias y Privacidad · contacto@bastelar.com',
        paragraphs: [
          'Puedes escribirnos para comunicar errores en algún flujo, proponer nuevas tareas prácticas, corregir matices en cualquiera de los 10 idiomas o ejercer tus derechos de protección de datos.',
        ],
        bullets: [
          'Correo directo: contacto@bastelar.com',
          'Dominio canónico: https://aidosteps.bastelar.com',
          'Ubicación del responsable: Madrid, España (UE)',
        ],
      },
    },
  },
  fr: {
    labels: {
      about: 'À propos',
      privacy: 'Confidentialité',
      cookies: 'Cookies',
      legal: 'Mentions légales',
      contact: 'Contact',
    },
    backToApp: 'Retour aux 40 flux IA',
    pageGroupTitle: 'Informations légales, confiance et contact',
    footerHeading: 'À propos, Légal & Contact',
    copyEmailBtn: 'Copier l’e-mail',
    copiedEmailBtn: 'Copié',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'Confidentialité et Cookies (RGPD)',
      description:
        'AIDoSteps enregistre votre progression localement dans le navigateur. Google AdSense peut utiliser des cookies publicitaires selon votre choix.',
      acceptAll: 'Tout accepter',
      essentialOnly: 'Essentiels uniquement',
      customize: 'Personnaliser',
      savePreferences: 'Enregistrer',
      essentialLabel: 'Stockage local essentiel',
      essentialDesc: 'Mémorise la langue, vos favoris, étapes et brouillons localement.',
      alwaysActive: 'Toujours actif',
      advertisingLabel: 'Cookies publicitaires (Google AdSense)',
      advertisingDesc: 'Utilisés par Google et ses partenaires conformément au RGPD / IAB TCF v2.2.',
      policyLink: 'Politique de Cookies',
      manageButton: 'Paramètres cookies',
    },
    contactForm: {
      heading: 'Envoyer un Message Direct',
      subheading: 'Écrivez-nous pour le support technique, des suggestions de flux, des corrections linguistiques ou vos droits RGPD.',
      nameLabel: 'Votre nom',
      namePlaceholder: 'ex. Camille Martin',
      topicLabel: 'Sujet',
      topics: ['Support technique', 'Suggestion de flux ou traduction', 'Droits RGPD / Confidentialité', 'Mentions légales'],
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez votre demande...',
      openMailBtn: 'Ouvrir la Messagerie',
      copyMessageBtn: 'Copier le Message',
      copiedMessageBtn: 'Copié',
      helperNote: 'Prépare un e-mail adressé à contacto@bastelar.com.',
    },
    workedExample: {
      heading: 'Exemple Pratique : D’Idées en Vrac à un E-mail Vérifié en 3 Minutes',
      intro: 'Au lieu d’écrire une requête vague, assemblez vos faits bruts avec des limites précises :',
      inputLabel: '1. Faits et limites',
      inputText: 'Destinataire : client régulier · Déplacer l’appel de jeudi 10h à vendredi 11h30 · Max 95 mots · Ton cordial et direct.',
      promptLabel: '2. Prompt généré localement',
      promptText: 'Rédige un e-mail poli et direct de moins de 95 mots pour décaler notre appel de jeudi 10h à vendredi 11h30 avec un objet clair.',
      checkLabel: '3. Contrôle humain',
      checkText: 'Vérifiez le nom du destinataire, le fuseau horaire et le naturel des formules avant l’envoi.',
      aboutHeading: 'À propos d’AIDoSteps et Bastelar',
      aboutBody:
        'AIDoSteps fait partie de bastelar.com, un projet indépendant basé à Madrid (Espagne, UE) proposant des guides pratiques et outils 100 % côté client.',
      aboutLinkLabel: 'En savoir plus sur notre approche éditoriale',
    },
    sections: {
      about: {
        title: 'À propos — Qui sommes-nous (Bastelar & AIDoSteps)',
        updatedLabel: 'Projet éditorial et utilitaires web · bastelar.com',
        paragraphs: [
          'bastelar.com est un projet indépendant basé à Madrid (Espagne, Union européenne) dédié aux outils web rapides côté client et aux guides pratiques sans jargon inutile.',
          'AIDoSteps (https://aidosteps.bastelar.com) décompose 40 tâches quotidiennes en schémas SVG clairs, listes de contrôle et générateurs de prompts utilisables sans compte ni API payante.',
          'Chaque contenu est relu pour la clarté, traduit en 10 langues et complété par un rappel de vérification humaine.',
        ],
        bullets: ['Fonctionnement 100 % navigateur sans suivi serveur.', 'Contact éditorial : contacto@bastelar.com.'],
      },
      privacy: {
        title: 'Politique de Confidentialité',
        updatedLabel: 'Mise à jour : décembre 2026',
        paragraphs: [
          'AIDoSteps (https://aidosteps.bastelar.com), édité par Bastelar (Madrid, Espagne), ne collecte ni vos prompts ni vos notes personnelles sur ses serveurs. Tout reste dans votre navigateur (localStorage).',
        ],
        bullets: [
          'Aucune journalisation des prompts côté serveur.',
          'Contact RGPD : contacto@bastelar.com.',
        ],
        adsenseHighlight: {
          heading: 'Clause Spécifique Google AdSense et Publicité',
          body: 'Des fournisseurs tiers, y compris Google, utilisent des cookies (tels que le cookie DoubleClick) pour diffuser des annonces en fonction des visites antérieures des utilisateurs sur ce site Web ou sur d’autres sites Internet. L’utilisation des cookies publicitaires par Google permet à Google et à ses partenaires de diffuser des annonces adaptées.',
          links: [
            {label: 'Désactiver la personnalisation via Google Ads Settings', href: 'https://adssettings.google.com'},
            {label: 'Gérer les cookies publicitaires tiers (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Politique de Cookies (RGPD / TCF v2.2)',
        updatedLabel: 'Mise à jour : décembre 2026',
        paragraphs: ['AIDoSteps utilise le stockage local essentiel et propose une bannière de consentement conforme au RGPD / IAB TCF v2.2 pour les cookies publicitaires.'],
        bullets: [
          'Stockage localStorage (« aidosteps_workspace_v1 », « aidosteps_cookie_consent_v1 »).',
          'Cookies publicitaires Google AdSense / DoubleClick soumis à votre consentement.',
        ],
      },
      legal: {
        title: 'Mentions Légales',
        updatedLabel: 'Éditeur : Bastelar · Madrid, Espagne (UE)',
        paragraphs: [
          'Conformément à la LSSI-CE et au droit européen, https://aidosteps.bastelar.com est édité par Bastelar (Romero Technical Publishing), Madrid, Espagne (UE). E-mail : contacto@bastelar.com.',
        ],
        bullets: ['Vérification humaine obligatoire pour tout contenu généré.', 'Liens affiliés discrets avec attribut rel="sponsored nofollow noopener".'],
      },
      contact: {
        title: 'Contact',
        updatedLabel: 'Support & droits RGPD · contacto@bastelar.com',
        paragraphs: ['Écrivez-nous pour signaler une erreur, suggérer un flux ou exercer vos droits de confidentialité.'],
        bullets: ['E-mail : contacto@bastelar.com', 'Site : https://aidosteps.bastelar.com'],
      },
    },
  },
  de: {
    labels: {
      about: 'Über uns',
      privacy: 'Datenschutz',
      cookies: 'Cookies',
      legal: 'Impressum',
      contact: 'Kontakt',
    },
    backToApp: 'Zurück zu den 40 KI-Workflows',
    pageGroupTitle: 'Vertrauen, Rechtliches & Kontakt',
    footerHeading: 'Über uns, Rechtliches & Kontakt',
    copyEmailBtn: 'E-Mail kopieren',
    copiedEmailBtn: 'Kopiert',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'Datenschutz & Cookie-Einstellungen (DSGVO)',
      description:
        'AIDoSteps speichert Ihren Fortschritt lokal im Browser. Werbepartner wie Google AdSense verwenden Cookies nur gemäß Ihrer Einwilligung.',
      acceptAll: 'Alle akzeptieren',
      essentialOnly: 'Nur notwendige',
      customize: 'Anpassen',
      savePreferences: 'Speichern',
      essentialLabel: 'Notwendiger lokaler Speicher',
      essentialDesc: 'Speichert Sprache, Checklisten, Favoriten und Entwürfe lokal auf Ihrem Gerät.',
      alwaysActive: 'Immer aktiv',
      advertisingLabel: 'Werbe-Cookies (Google AdSense)',
      advertisingDesc: 'Dienen der Anzeigenauslieferung gemäß DSGVO / IAB TCF v2.2.',
      policyLink: 'Cookie-Richtlinie',
      manageButton: 'Cookie-Einstellungen',
    },
    contactForm: {
      heading: 'Direkte Nachricht senden',
      subheading: 'Kontaktieren Sie uns für Support, Workflow-Vorschläge, Übersetzungskorrekturen oder DSGVO-Anfragen.',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'z. B. Lukas Weber',
      topicLabel: 'Thema',
      topics: ['Technischer Support', 'Workflow- oder Übersetzungsvorschlag', 'Datenschutz / DSGVO', 'Impressum-Anfrage'],
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Ihr Anliegen...',
      openMailBtn: 'E-Mail-Programm öffnen',
      copyMessageBtn: 'Nachricht kopieren',
      copiedMessageBtn: 'Kopiert',
      helperNote: 'Öffnet eine voradressierte E-Mail an contacto@bastelar.com.',
    },
    workedExample: {
      heading: 'Praxisbeispiel: Von Stichpunkten zur geprüften E-Mail in 3 Minuten',
      intro: 'Statt einer vagen Bitte kombinieren Sie Fakten, Format und menschliche Prüfung:',
      inputLabel: '1. Fakten & Grenzen',
      inputText: 'Empfänger: Stammkunde · Termin von Do 10:00 auf Fr 11:30 verschieben · Unter 95 Wörtern · Freundlich-direkt.',
      promptLabel: '2. Lokal erzeugter Prompt',
      promptText: 'Schreibe eine höfliche, direkte E-Mail unter 95 Wörtern zur Verschiebung des Termins von Do 10:00 auf Fr 11:30 mit klarem Betreff.',
      checkLabel: '3. Menschliche Prüfschleife',
      checkText: 'Prüfen Sie Namen, Zeitzone und Tonfall vor dem Versand.',
      aboutHeading: 'Über AIDoSteps & Bastelar',
      aboutBody:
        'AIDoSteps gehört zu bastelar.com, einem unabhängigen Projekt aus Madrid (Spanien, EU) für schnelle, datensparsame Browser-Werkzeuge.',
      aboutLinkLabel: 'Mehr über uns und unsere Arbeitsweise',
    },
    sections: {
      about: {
        title: 'Über uns — Bastelar & AIDoSteps',
        updatedLabel: 'Redaktionelles Web-Projekt · bastelar.com',
        paragraphs: [
          'bastelar.com ist ein unabhängiges Web-Projekt mit Sitz in Madrid (Spanien, Europäische Union), das praxisnahe Browser-Werkzeuge und Anleitungen ohne Konto-Zwang entwickelt.',
          'AIDoSteps (https://aidosteps.bastelar.com) zerlegt 40 Alltagsaufgaben in verständliche SVG-Abläufe, Checklisten und lokale Prompt-Vorlagen in 10 Sprachen.',
          'Jeder Ablauf wird manuell auf Klarheit und menschliche Prüfpunkte kontrolliert.',
        ],
        bullets: ['100 % clientseitig ohne Server-Prompt-Tracking.', 'Kontakt: contacto@bastelar.com.'],
      },
      privacy: {
        title: 'Datenschutzerklärung',
        updatedLabel: 'Stand: Dezember 2026',
        paragraphs: [
          'AIDoSteps (https://aidosteps.bastelar.com), betrieben von Bastelar (Madrid, Spanien), speichert Eingaben ausschließlich lokal im localStorage Ihres Browsers.',
        ],
        bullets: ['Keine serverseitige Prompt-Speicherung.', 'DSGVO-Kontakt: contacto@bastelar.com.'],
        adsenseHighlight: {
          heading: 'Datenschutzklausel zu Google AdSense',
          body: 'Drittanbieter einschließlich Google verwenden Cookies (wie das DoubleClick-Cookie), um Anzeigen auf Grundlage vorheriger Besuche eines Nutzers auf dieser Website oder anderen Websites im Internet zu schalten. Durch die Verwendung von Werbe-Cookies können Google und seine Partner Anzeigen basierend auf Ihren Besuchen ausliefern.',
          links: [
            {label: 'Personalisierte Werbung in Google Ads Settings deaktivieren', href: 'https://adssettings.google.com'},
            {label: 'Drittanbieter-Cookies verwalten (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Cookie-Richtlinie (DSGVO / TCF v2.2)',
        updatedLabel: 'Stand: Dezember 2026',
        paragraphs: ['AIDoSteps verwendet ein DSGVO-/IAB-TCF-v2.2-konformes Einwilligungsbanner sowie lokalen Browser-Speicher.'],
        bullets: ['Notwendiger localStorage („aidosteps_workspace_v1“, „aidosteps_cookie_consent_v1“).', 'Werbe-Cookies (Google AdSense / DoubleClick) nur nach Einwilligung.'],
      },
      legal: {
        title: 'Impressum',
        updatedLabel: 'Verantwortlich: Bastelar · Madrid, Spanien (EU)',
        paragraphs: [
          'Verantwortlich gemäß LSSI-CE / EU-Recht: Bastelar (Romero Technical Publishing), Madrid, Spanien (EU). E-Mail: contacto@bastelar.com.',
        ],
        bullets: ['Menschliche Kontrolle aller Ergebnisse bleibt erforderlich.', 'Affiliate-Links tragen rel="sponsored nofollow noopener".'],
      },
      contact: {
        title: 'Kontakt',
        updatedLabel: 'Support & Datenschutz · contacto@bastelar.com',
        paragraphs: ['Kontaktieren Sie uns direkt per E-Mail oder über das Formular unten.'],
        bullets: ['E-Mail: contacto@bastelar.com', 'Website: https://aidosteps.bastelar.com'],
      },
    },
  },
  pt: {
    labels: {
      about: 'Sobre nós',
      privacy: 'Privacidade',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contato',
    },
    backToApp: 'Voltar aos 40 fluxos de IA',
    pageGroupTitle: 'Informações Legais, Confiança e Contato',
    footerHeading: 'Sobre nós, Legal e Contato',
    copyEmailBtn: 'Copiar e-mail',
    copiedEmailBtn: 'Copiado',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'Privacidade e Cookies (RGPD)',
      description:
        'O AIDoSteps salva seu progresso localmente no navegador. O Google AdSense pode usar cookies apenas conforme sua escolha.',
      acceptAll: 'Aceitar tudo',
      essentialOnly: 'Somente essenciais',
      customize: 'Personalizar',
      savePreferences: 'Salvar preferências',
      essentialLabel: 'Armazenamento local essencial',
      essentialDesc: 'Salva idioma, favoritos, checklist e rascunhos locais no dispositivo.',
      alwaysActive: 'Sempre ativo',
      advertisingLabel: 'Cookies de publicidade (Google AdSense)',
      advertisingDesc: 'Usados pelo Google e parceiros conforme RGPD / IAB TCF v2.2.',
      policyLink: 'Política de Cookies',
      manageButton: 'Configurar cookies',
    },
    contactForm: {
      heading: 'Enviar Mensagem Direta',
      subheading: 'Escreva para suporte técnico, sugestões de fluxos, correções de idioma ou direitos de privacidade.',
      nameLabel: 'Seu nome',
      namePlaceholder: 'ex. Marina Costa',
      topicLabel: 'Assunto',
      topics: ['Suporte técnico', 'Sugestão de fluxo ou tradução', 'Direitos de privacidade (RGPD)', 'Aviso Legal'],
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva sua mensagem...',
      openMailBtn: 'Abrir Aplicativo de E-mail',
      copyMessageBtn: 'Copiar Mensagem',
      copiedMessageBtn: 'Copiado',
      helperNote: 'Prepara um e-mail direto para contacto@bastelar.com.',
    },
    workedExample: {
      heading: 'Exemplo Prático: De Notas Soltas a um E-mail Verificado em 3 Minutos',
      intro: 'Em vez de pedir algo vago, estruture fatos, formato e revisão humana:',
      inputLabel: '1. Fatos e limites',
      inputText: 'Destinatário: cliente recorrente · Mudar reunião de quinta 10h para sexta 11h30 · Máx 95 palavras · Tom cordial.',
      promptLabel: '2. Prompt montado localmente',
      promptText: 'Escreva um e-mail educado e direto com menos de 95 palavras pedindo para remarcar a ligação de quinta 10h para sexta 11h30.',
      checkLabel: '3. Verificação humana',
      checkText: 'Confirme nome, fuso horário e naturalidade antes de enviar.',
      aboutHeading: 'Sobre o AIDoSteps e Bastelar',
      aboutBody:
        'O AIDoSteps integra o projeto bastelar.com, sediado em Madri (Espanha, UE), focado em ferramentas práticas e guias 100% locais.',
      aboutLinkLabel: 'Saiba mais sobre quem somos',
    },
    sections: {
      about: {
        title: 'Sobre Nós — Bastelar e AIDoSteps',
        updatedLabel: 'Projeto editorial e utilitários web · bastelar.com',
        paragraphs: [
          'bastelar.com é um projeto independente em Madri (Espanha, União Europeia) dedicado a utilidades web rápidas e guias práticos sem necessidade de conta.',
          'O AIDoSteps (https://aidosteps.bastelar.com) organiza 40 tarefas cotidianas com diagramas SVG interativos, checklists e construtores locais de prompts em 10 idiomas.',
          'Seleção e verificação editorial: cada guia evita promessas exageradas, traz exemplos concretos e termina com uma etapa explícita de Verificação Humana para conferir datas, cifras e fórmulas.',
        ],
        bullets: ['100% no navegador sem coleta de prompts.', 'Contato: contacto@bastelar.com.'],
      },
      privacy: {
        title: 'Política de Privacidade',
        updatedLabel: 'Atualizado em: dezembro de 2026',
        paragraphs: [
          'O AIDoSteps (https://aidosteps.bastelar.com), operado pela Bastelar (Madri, Espanha), mantém seus prompts e notas exclusivamente no localStorage do navegador.',
        ],
        bullets: ['Zero registro de prompts em servidor.', 'Contato RGPD: contacto@bastelar.com.'],
        adsenseHighlight: {
          heading: 'Cláusula Específica do Google AdSense',
          body: 'Fornecedores terceiros, incluindo o Google, utilizam cookies (como o cookie DoubleClick) para veicular anúncios com base em visitas anteriores dos usuários a este site ou a outros sites na Internet. O uso de cookies de publicidade pelo Google permite que ele e seus parceiros exibam anúncios com base nessas visitas.',
          links: [
            {label: 'Desativar anúncios personalizados em Google Ads Settings', href: 'https://adssettings.google.com'},
            {label: 'Gerenciar cookies de terceiros em aboutads.info', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Política de Cookies (RGPD / TCF v2.2)',
        updatedLabel: 'Atualizado em: dezembro de 2026',
        paragraphs: ['Utilizamos banner de consentimento compatível com RGPD / IAB TCF v2.2 e armazenamento local essencial.'],
        bullets: ['localStorage ("aidosteps_workspace_v1", "aidosteps_cookie_consent_v1").', 'Cookies publicitários Google AdSense / DoubleClick conforme consentimento.'],
      },
      legal: {
        title: 'Aviso Legal',
        updatedLabel: 'Titular: Bastelar · Madri, Espanha (UE)',
        paragraphs: ['Conforme a LSSI-CE e normas da UE, https://aidosteps.bastelar.com é publicado por Bastelar (Romero Technical Publishing), Madri, Espanha. Contato: contacto@bastelar.com.'],
        bullets: ['Verificação humana obrigatória nos resultados.', 'Links de afiliado marcados com rel="sponsored nofollow noopener".'],
      },
      contact: {
        title: 'Contato',
        updatedLabel: 'Suporte e Privacidade · contacto@bastelar.com',
        paragraphs: ['Entre em contato por e-mail para suporte, sugestões ou solicitações de privacidade.'],
        bullets: ['E-mail: contacto@bastelar.com', 'Site: https://aidosteps.bastelar.com'],
      },
    },
  },
  ar: {
    labels: {
      about: 'من نحن',
      privacy: 'الخصوصية',
      cookies: 'ملفات الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
    },
    backToApp: 'العودة إلى 40 مساراً',
    pageGroupTitle: 'المعلومات القانونية والثقة والتواصل',
    footerHeading: 'من نحن والقانونية والتواصل',
    copyEmailBtn: 'نسخ البريد',
    copiedEmailBtn: 'تم النسخ',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'الخصوصية وملفات الارتباط (GDPR)',
      description: 'يحفظ AIDoSteps تقدمك محلياً في المتصفح. قد تستخدم شبكات مثل Google AdSense ملفات تعريف الارتباط وفق موافقتك.',
      acceptAll: 'قبول الكل',
      essentialOnly: 'الأساسية فقط',
      customize: 'تخصيص',
      savePreferences: 'حفظ التفضيلات',
      essentialLabel: 'التخزين المحلي الأساسي',
      essentialDesc: 'يحفظ اللغة والمفضلة وقوائم التحقق والمسودات على جهازك.',
      alwaysActive: 'نشط دائماً',
      advertisingLabel: 'ملفات تعريف ارتباط الإعلانات (Google AdSense)',
      advertisingDesc: 'تُستخدم وفق إطار الموافقة الأوروبي GDPR / IAB TCF v2.2.',
      policyLink: 'سياسة ملفات الارتباط',
      manageButton: 'إعدادات الكوكيز',
    },
    contactForm: {
      heading: 'إرسال رسالة مباشرة',
      subheading: 'راسلنا للدعم التقني أو اقتراحات المسارات أو تصحيح الترجمة أو طلبات الخصوصية.',
      nameLabel: 'الاسم',
      namePlaceholder: 'مثال: سارة أحمد',
      topicLabel: 'الموضوع',
      topics: ['دعم تقني', 'اقتراح مسار أو ترجمة', 'حقوق الخصوصية (GDPR)', 'استفسار قانوني'],
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا...',
      openMailBtn: 'فتح تطبيق البريد',
      copyMessageBtn: 'نسخ نص الرسالة',
      copiedMessageBtn: 'تم النسخ',
      helperNote: 'يُجهز رسالة موجهة إلى contacto@bastelar.com.',
    },
    workedExample: {
      heading: 'مثال عملي: من ملاحظات سريعة إلى رسالة بريد موثقة في 3 دقائق',
      intro: 'بدلاً من طلب عام غامض، اجمع الحقائق والحدود مع التحقق البشري:',
      inputLabel: '1. الحقائق والحدود',
      inputText: 'المستلم: عميل دائم · نقل مكالمة الخميس 10:00 إلى الجمعة 11:30 · أقل من 95 كلمة · نبرة مهذبة.',
      promptLabel: '2. الأمر المجمع محلياً',
      promptText: 'اكتب بريداً إلكترونياً مهذباً ومباشراً بأقل من 95 كلمة لتأجيل المكالمة من الخميس 10:00 إلى الجمعة 11:30 مع عنوان واضح.',
      checkLabel: '3. التحقق البشري',
      checkText: 'تحقق من الاسم والوقت وصياغة العبارات قبل الإرسال.',
      aboutHeading: 'حول AIDoSteps و Bastelar',
      aboutBody: 'يندرج AIDoSteps ضمن bastelar.com، وهو مشروع مستقل مقره مدريد (إسبانيا، الاتحاد الأوروبي) لتطوير أدوات متصفح عملية.',
      aboutLinkLabel: 'اقرأ المزيد عن مشروعنا ومنهجيتنا',
    },
    sections: {
      about: {
        title: 'من نحن — Bastelar و AIDoSteps',
        updatedLabel: 'مشروع تحريري وأدوات ويب · bastelar.com',
        paragraphs: [
          'bastelar.com مشروع مستقل في مدريد (إسبانيا، الاتحاد الأوروبي) يطوّر أدوات متصفح سريعة وأدلة عملية دون اشتراك.',
          'يقدم AIDoSteps (https://aidosteps.bastelar.com) 40 مسار عمل تفاعلياً بمخططات SVG ومنشئ أوامر محلي بـ 10 لغات.',
          'الاختيار والمراجعة التحريرية: كل مسار مُصاغ بأسلوب عملي ومترجم بدقة ومزود ببوابة تحقق بشري لتدقيق الحقائق والأرقام قبل الاعتماد.',
        ],
        bullets: ['يعمل 100% محلياً دون خوادم تتبع.', 'البريد المباشر: contacto@bastelar.com.'],
      },
      privacy: {
        title: 'سياسة الخصوصية',
        updatedLabel: 'آخر تحديث: ديسمبر 2026',
        paragraphs: ['لا يجمع AIDoSteps أوامر المستخدمين أو ملاحظاتهم على خوادم خارجية؛ كل شيء يبقى في localStorage بالمتصفح.'],
        bullets: ['لا تسجيل للأوامر على الخادم.', 'للاستفسارات: contacto@bastelar.com.'],
        adsenseHighlight: {
          heading: 'بند الخصوصية الخاص بـ Google AdSense',
          body: 'يستخدم الموردون الخارجيون، بمن فيهم Google، ملفات تعريف الارتباط (مثل ملف تعريف ارتباط DoubleClick) لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو مواقع أخرى على الإنترنت.',
          links: [
            {label: 'إلغاء الإعلانات المخصصة عبر Google Ads Settings', href: 'https://adssettings.google.com'},
            {label: 'إدارة ملفات الارتباط الإعلانية (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'سياسة ملفات الارتباط (GDPR / TCF v2.2)',
        updatedLabel: 'آخر تحديث: ديسمبر 2026',
        paragraphs: ['يوفر الموقع شريط موافقة متوافق مع GDPR / IAB TCF v2.2 وتخزيناً محلياً أساسياً.'],
        bullets: ['تخزين localStorage الأساسي.', 'ملفات تعريف ارتباط Google AdSense / DoubleClick حسب موافقتك.'],
      },
      legal: {
        title: 'الإشعار القانوني',
        updatedLabel: 'المسؤول: Bastelar · مدريد، إسبانيا (الاتحاد الأوروبي)',
        paragraphs: ['يُنشر موقع https://aidosteps.bastelar.com بواسطة Bastelar (Romero Technical Publishing)، مدريد، إسبانيا. البريد: contacto@bastelar.com.'],
        bullets: ['المستخدم مسؤول عن مراجعة النتائج بشرياً.', 'روابط الإحالة تحمل السمة rel="sponsored nofollow noopener".'],
      },
      contact: {
        title: 'تواصل معنا',
        updatedLabel: 'الدعم والخصوصية · contacto@bastelar.com',
        paragraphs: ['راسلنا عبر البريد الإلكتروني للدعم أو اقتراحات المسارات أو طلبات الخصوصية.'],
        bullets: ['البريد الإلكتروني: contacto@bastelar.com', 'الموقع: https://aidosteps.bastelar.com'],
      },
    },
  },
  hi: {
    labels: {
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता नीति',
      cookies: 'कुकीज़ नीति',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क करें',
    },
    backToApp: '40 AI वर्कफ़्लो पर वापस जाएं',
    pageGroupTitle: 'कानूनी, विश्वास और संपर्क जानकारी',
    footerHeading: 'हमारे बारे में, कानूनी और संपर्क',
    copyEmailBtn: 'ईमेल कॉपी करें',
    copiedEmailBtn: 'कॉपी हो गया',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'गोपनीयता और कुकी प्राथमिकताएं (GDPR)',
      description: 'AIDoSteps आपकी प्रगति ब्राउज़र में सहेजता है। Google AdSense आपकी सहमति से विज्ञापन कुकीज़ का उपयोग कर सकता है।',
      acceptAll: 'सभी स्वीकार करें',
      essentialOnly: 'केवल आवश्यक',
      customize: 'अनुकूलित करें',
      savePreferences: 'सहेजें',
      essentialLabel: 'आवश्यक स्थानीय संग्रहण',
      essentialDesc: 'भाषा, पसंदीदा और नोट्स आपके डिवाइस पर सहेजता है।',
      alwaysActive: 'हमेशा सक्रिय',
      advertisingLabel: 'विज्ञापन कुकीज़ (Google AdSense)',
      advertisingDesc: 'GDPR / IAB TCF v2.2 के अनुसार विज्ञापन दिखाने के लिए।',
      policyLink: 'कुकीज़ नीति',
      manageButton: 'कुकी सेटिंग्स',
    },
    contactForm: {
      heading: 'सीधा संदेश भेजें',
      subheading: 'सहायता, सुझाव या गोपनीयता अनुरोधों के लिए संपर्क करें।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'जैसे: आरव शर्मा',
      topicLabel: 'विषय',
      topics: ['तकनीकी सहायता', 'वर्कफ़्लो या अनुवाद सुझाव', 'गोपनीयता / GDPR', 'कानूनी सूचना'],
      messageLabel: 'संदेश',
      messagePlaceholder: 'अपना संदेश लिखें...',
      openMailBtn: 'ईमेल ऐप खोलें',
      copyMessageBtn: 'संदेश कॉपी करें',
      copiedMessageBtn: 'कॉपी हो गया',
      helperNote: 'contacto@bastelar.com पर ईमेल तैयार करता है।',
    },
    workedExample: {
      heading: 'व्यावहारिक उदाहरण: 3 मिनट में सत्यापित ईमेल तैयार करना',
      intro: 'अधूरे अनुरोध के बजाय तथ्य, सीमा और मानव जांच जोड़ें:',
      inputLabel: '1. मुख्य तथ्य व सीमाएं',
      inputText: 'प्राप्तकर्ता: नियमित ग्राहक · मीटिंग गुरुवार 10:00 से शुक्रवार 11:30 पर बदलें · 95 शब्दों से कम।',
      promptLabel: '2. तैयार प्रॉम्प्ट',
      promptText: 'नियमित ग्राहक को मीटिंग गुरुवार 10:00 से शुक्रवार 11:30 पर बदलने के लिए 95 शब्दों के भीतर स्पष्ट ईमेल लिखें।',
      checkLabel: '3. मानव सत्यापन',
      checkText: 'भेजने से पहले नाम, समय और टोन की जांच करें।',
      aboutHeading: 'AIDoSteps और Bastelar के बारे में',
      aboutBody: 'AIDoSteps, मैड्रिड (स्पेन, EU) आधारित bastelar.com का हिस्सा है जो 100% ब्राउज़र-आधारित व्यावहारिक उपकरण बनाता है।',
      aboutLinkLabel: 'हमारे संपादकीय दृष्टिकोण के बारे में पढ़ें',
    },
    sections: {
      about: {
        title: 'हमारे बारे में — Bastelar और AIDoSteps',
        updatedLabel: 'संपादकीय वेब प्रोजेक्ट · bastelar.com',
        paragraphs: [
          'bastelar.com मैड्रिड, स्पेन (EU) से संचालित एक स्वतंत्र परियोजना है जो बिना अकाउंट के तेज़ क्लाइंट-साइड वेब टूल बनाती है।',
          'AIDoSteps (https://aidosteps.bastelar.com) 10 भाषाओं में 40 व्यावहारिक वर्कफ़्लो और SVG आरेख प्रदान करता है।',
          'संपादकीय चयन और सत्यापन: प्रत्येक वर्कफ़्लो की स्पष्टता के लिए मैन्युअल समीक्षा की जाती है और उपयोग से पहले मानव सत्यापन चरण शामिल होता है।',
        ],
        bullets: ['100% ब्राउज़र-आधारित गोपनीयता।', 'संपर्क: contacto@bastelar.com।'],
      },
      privacy: {
        title: 'गोपनीयता नीति',
        updatedLabel: 'अद्यतन: दिसंबर 2026',
        paragraphs: ['AIDoSteps आपके प्रॉम्प्ट या नोट्स को सर्वर पर सहेजता नहीं है; सब कुछ आपके ब्राउज़र के localStorage में रहता है।'],
        bullets: ['कोई सर्वर प्रॉम्प्ट संग्रहण नहीं।', 'संपर्क: contacto@bastelar.com।'],
        adsenseHighlight: {
          heading: 'Google AdSense विज्ञापन गोपनीयता खंड',
          body: 'Google सहित तृतीय-पक्ष विक्रेता इस वेबसाइट या इंटरनेट पर अन्य वेबसाइटों पर उपयोगकर्ता की पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ (जैसे DoubleClick कुकी) का उपयोग करते हैं।',
          links: [
            {label: 'Google Ads Settings में वैयक्तिकृत विज्ञापन बंद करें', href: 'https://adssettings.google.com'},
            {label: 'तृतीय-पक्ष कुकीज़ नियंत्रित करें (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'कुकीज़ नीति (GDPR / TCF v2.2)',
        updatedLabel: 'अद्यतन: दिसंबर 2026',
        paragraphs: ['हम GDPR / IAB TCF v2.2 सहमति बैनर और आवश्यक ब्राउज़र localStorage का उपयोग करते हैं।'],
        bullets: ['आवश्यक localStorage।', 'सहमति के अनुसार Google AdSense / DoubleClick कुकीज़।'],
      },
      legal: {
        title: 'कानूनी सूचना',
        updatedLabel: 'प्रकाशक: Bastelar · मैड्रिड, स्पेन (EU)',
        paragraphs: ['https://aidosteps.bastelar.com का संचालन Bastelar (Romero Technical Publishing), मैड्रिड, स्पेन (EU) द्वारा किया जाता है। ईमेल: contacto@bastelar.com।'],
        bullets: ['परिणामों का मानव सत्यापन आवश्यक है।', 'सहयोगी लिंक rel="sponsored nofollow noopener" के साथ हैं।'],
      },
      contact: {
        title: 'संपर्क',
        updatedLabel: 'सहायता व गोपनीयता · contacto@bastelar.com',
        paragraphs: ['सुझाव, अनुवाद सुधार या गोपनीयता अनुरोधों के लिए ईमेल करें।'],
        bullets: ['ईमेल: contacto@bastelar.com', 'वेबसाइट: https://aidosteps.bastelar.com'],
      },
    },
  },
  ru: {
    labels: {
      about: 'О нас',
      privacy: 'Конфиденциальность',
      cookies: 'Cookies',
      legal: 'Правовая информация',
      contact: 'Контакты',
    },
    backToApp: 'Вернуться к 40 сценариям ИИ',
    pageGroupTitle: 'О проекте, правовая информация и контакты',
    footerHeading: 'О нас, Право и Контакты',
    copyEmailBtn: 'Копировать email',
    copiedEmailBtn: 'Скопировано',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'Конфиденциальность и Cookies (GDPR)',
      description: 'AIDoSteps хранит прогресс локально. Рекламные партнёры (Google AdSense) используют cookie только согласно вашему выбору.',
      acceptAll: 'Принять все',
      essentialOnly: 'Только необходимые',
      customize: 'Настроить',
      savePreferences: 'Сохранить',
      essentialLabel: 'Локальное хранилище',
      essentialDesc: 'Сохраняет язык, избранное и заметки на вашем устройстве.',
      alwaysActive: 'Всегда активно',
      advertisingLabel: 'Рекламные cookie (Google AdSense)',
      advertisingDesc: 'Используются в соответствии с GDPR / IAB TCF v2.2.',
      policyLink: 'Политика Cookies',
      manageButton: 'Настройки cookies',
    },
    contactForm: {
      heading: 'Отправить сообщение',
      subheading: 'Напишите нам по вопросам поддержки, переводов или прав GDPR.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'напр. Анна Соколова',
      topicLabel: 'Тема',
      topics: ['Техническая поддержка', 'Предложение сценария или перевода', 'Запрос GDPR / конфиденциальность', 'Правовой запрос'],
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Опишите ваш вопрос...',
      openMailBtn: 'Открыть почту',
      copyMessageBtn: 'Копировать текст',
      copiedMessageBtn: 'Скопировано',
      helperNote: 'Подготовит письмо на адрес contacto@bastelar.com.',
    },
    workedExample: {
      heading: 'Практический пример: из заметок в проверенное письмо за 3 минуты',
      intro: 'Укажите факты, ограничения и выполните проверку человеком:',
      inputLabel: '1. Факты и рамки',
      inputText: 'Адресат: постоянный клиент · Перенос звонка с чт 10:00 на пт 11:30 · До 95 слов.',
      promptLabel: '2. Локальный промпт',
      promptText: 'Напиши вежливое письмо до 95 слов о переносе звонка с четверга 10:00 на пятницу 11:30 с понятной темой.',
      checkLabel: '3. Проверка человеком',
      checkText: 'Проверьте имя, время и естественность формулировок.',
      aboutHeading: 'О проекте AIDoSteps и Bastelar',
      aboutBody: 'AIDoSteps входит в bastelar.com — независимый проект из Мадрида (Испания, ЕС), создающий клиентские веб-инструменты.',
      aboutLinkLabel: 'Подробнее о проекте и методологии',
    },
    sections: {
      about: {
        title: 'О нас — Bastelar и AIDoSteps',
        updatedLabel: 'Редакционный веб-проект · bastelar.com',
        paragraphs: [
          'bastelar.com — независимый проект в Мадриде (Испания, ЕС), создающий быстрые браузерные инструменты и практические руководства без регистрации.',
          'AIDoSteps (https://aidosteps.bastelar.com) включает 40 сценариев с SVG-схемами и конструктором промптов на 10 языках.',
          'Отбор и проверка материалов: каждый сценарий проверяется вручную на ясность формулировок и дополняется обязательным этапом человеческой проверки фактов, дат и расчётов.',
        ],
        bullets: ['100% в браузере без серверного сбора промптов.', 'Контакт: contacto@bastelar.com.'],
      },
      privacy: {
        title: 'Политика конфиденциальности',
        updatedLabel: 'Обновлено: декабрь 2026',
        paragraphs: ['AIDoSteps не сохраняет ваши промпты и заметки на сервере; всё хранится локально в localStorage.'],
        bullets: ['Никаких логов промптов на сервере.', 'Контакты GDPR: contacto@bastelar.com.'],
        adsenseHighlight: {
          heading: 'Положение о Google AdSense и рекламе',
          body: 'Сторонние поставщики, включая Google, используют файлы cookie (например, cookie DoubleClick) для показа объявлений на основе предыдущих посещений пользователем этого или других сайтов в Интернете.',
          links: [
            {label: 'Отключить персонализированную рекламу (Google Ads Settings)', href: 'https://adssettings.google.com'},
            {label: 'Управление рекламными cookie (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Политика Cookies (GDPR / TCF v2.2)',
        updatedLabel: 'Обновлено: декабрь 2026',
        paragraphs: ['Используется баннер согласия GDPR / IAB TCF v2.2 и локальное хранилище localStorage.'],
        bullets: ['Обязательный localStorage.', 'Рекламные cookie Google AdSense / DoubleClick при вашем согласии.'],
      },
      legal: {
        title: 'Правовая информация',
        updatedLabel: 'Издатель: Bastelar · Мадрид, Испания (ЕС)',
        paragraphs: ['Сайт https://aidosteps.bastelar.com издаётся Bastelar (Romero Technical Publishing), Мадрид, Испания (ЕС). Email: contacto@bastelar.com.'],
        bullets: ['Необходима ручная проверка итоговых текстов.', 'Партнёрские ссылки отмечены rel="sponsored nofollow noopener".'],
      },
      contact: {
        title: 'Контакты',
        updatedLabel: 'Поддержка и конфиденциальность · contacto@bastelar.com',
        paragraphs: ['Свяжитесь с нами по электронной почте по любым вопросам, исправлениям или запросам GDPR.'],
        bullets: ['Email: contacto@bastelar.com', 'Сайт: https://aidosteps.bastelar.com'],
      },
    },
  },
  zh: {
    labels: {
      about: '关于我们',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
    },
    backToApp: '返回 40 个 AI 工作流',
    pageGroupTitle: '关于项目、法律信息与联系方式',
    footerHeading: '关于我们、法律与联系',
    copyEmailBtn: '复制邮箱',
    copiedEmailBtn: '已复制',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: '隐私与 Cookie 偏好设置 (GDPR)',
      description: 'AIDoSteps 在本地浏览器保存您的进度。仅在您同意的情况下，Google AdSense 等广告合作伙伴才会使用 Cookie。',
      acceptAll: '全部接受',
      essentialOnly: '仅必要存储',
      customize: '自定义',
      savePreferences: '保存偏好',
      essentialLabel: '必要本地存储',
      essentialDesc: '在设备本地保存语言、收藏、清单进度与个人笔记。',
      alwaysActive: '始终启用',
      advertisingLabel: '广告 Cookie (Google AdSense)',
      advertisingDesc: '依据 GDPR / IAB TCF v2.2 规范用于广告展示与效果衡量。',
      policyLink: 'Cookie 政策',
      manageButton: 'Cookie 设置',
    },
    contactForm: {
      heading: '发送直接消息',
      subheading: '欢迎就技术支持、流程建议、翻译纠错或隐私权利联系我们。',
      nameLabel: '您的姓名',
      namePlaceholder: '例如：林晨',
      topicLabel: '主题',
      topics: ['技术支持', '流程或翻译建议', '隐私与 GDPR 权利', '法律声明咨询'],
      messageLabel: '消息内容',
      messagePlaceholder: '请填写您的具体需求...',
      openMailBtn: '打开邮件客户端',
      copyMessageBtn: '复制格式文本',
      copiedMessageBtn: '已复制',
      helperNote: '将生成发送至 contacto@bastelar.com 的预设邮件。',
    },
    workedExample: {
      heading: '实战示例：3 分钟把零散要点变成核查无误的邮件',
      intro: '与其输入模糊的一句话，不如按以下 4 步结构化输入与人工核查：',
      inputLabel: '1. 事实与限制',
      inputText: '对象：长期客户 · 将周四 10:00 通话改至周五 11:30 · 95 字以内 · 礼貌直接。',
      promptLabel: '2. 本地组装的提示词',
      promptText: '写一封不超过 95 字的礼貌直接邮件给长期客户，申请将周四 10:00 通话改至周五 11:30，并附明确主题。',
      checkLabel: '3. 人工核查关口',
      checkText: '发送前核对客户姓名、周五 11:30 时区并删去生硬客套话。',
      aboutHeading: '关于 AIDoSteps 与 Bastelar',
      aboutBody: 'AIDoSteps 隶属于 bastelar.com，位于西班牙马德里（欧盟），专注打造无需账号、100% 本地运行的实用网页工具与教程。',
      aboutLinkLabel: '了解更多关于我们与内容审核标准',
    },
    sections: {
      about: {
        title: '关于我们 — Bastelar 与 AIDoSteps',
        updatedLabel: '独立编辑与网页工具项目 · bastelar.com',
        paragraphs: [
          'bastelar.com 位于西班牙马德里（欧盟），致力于开发快速、尊重隐私、无需注册的纯前端日常工具与实践指南。',
          'AIDoSteps（https://aidosteps.bastelar.com）提供 40 个带交互 SVG 流程图、核查清单与本地提示词构造器的多语言工作流。',
          '编辑筛选与核查标准：每项流程均经过人工审校以确保步骤清晰实用，并强制附带人工核查关口提醒核对事实、日期与公式。',
        ],
        bullets: ['100% 浏览器运行，无服务器端提示词收集。', '联系邮箱：contacto@bastelar.com。'],
      },
      privacy: {
        title: '隐私政策',
        updatedLabel: '更新日期：2026年12月',
        paragraphs: ['AIDoSteps 不收集或上传您的提示词与笔记，所有工作区数据均保存于浏览器的 localStorage 中。'],
        bullets: ['服务器端零提示词记录。', '隐私联系：contacto@bastelar.com。'],
        adsenseHighlight: {
          heading: 'Google AdSense 专项隐私条款',
          body: '包括 Google 在内的第三方供应商会使用 Cookie（例如 DoubleClick Cookie），根据用户之前对本网站或其他网站的访问记录向用户投放广告。Google 使用广告 Cookie 使其及其合作伙伴能够根据用户的访问情况展示广告。',
          links: [
            {label: '在 Google 广告设置中停用个性化广告', href: 'https://adssettings.google.com'},
            {label: '管理第三方广告 Cookie（aboutads.info）', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Cookie 政策 (GDPR / TCF v2.2)',
        updatedLabel: '更新日期：2026年12月',
        paragraphs: ['本站提供符合 GDPR 与 IAB TCF v2.2 标准的同意横幅，并使用必要的本地存储。'],
        bullets: ['必要 localStorage。', '依据您授权启用的 Google AdSense / DoubleClick Cookie。'],
      },
      legal: {
        title: '法律声明',
        updatedLabel: '运营主体：Bastelar · 西班牙马德里（欧盟）',
        paragraphs: ['依据欧盟及西班牙 LSSI-CE 法规，https://aidosteps.bastelar.com 由 Bastelar（Romero Technical Publishing，马德里）运营。邮箱：contacto@bastelar.com。'],
        bullets: ['使用外部工具生成的内容须经人工核查。', '联盟链接均标注 rel="sponsored nofollow noopener"。'],
      },
      contact: {
        title: '联系我们',
        updatedLabel: '支持与隐私权利 · contacto@bastelar.com',
        paragraphs: ['欢迎通过电子邮件联系我们反馈问题、提出建议或行使隐私权利。'],
        bullets: ['邮箱：contacto@bastelar.com', '网站：https://aidosteps.bastelar.com'],
      },
    },
  },
  ja: {
    labels: {
      about: '運営者情報',
      privacy: 'プライバシーポリシー',
      cookies: 'Cookieポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
    },
    backToApp: '40のAI手順に戻る',
    pageGroupTitle: '運営情報・法的表記・お問い合わせ',
    footerHeading: '運営情報・法的表記・お問い合わせ',
    copyEmailBtn: 'メールをコピー',
    copiedEmailBtn: 'コピー完了',
    contactEmail: 'contacto@bastelar.com',
    cookieBanner: {
      title: 'プライバシーとCookie設定 (GDPR)',
      description: 'AIDoStepsは進捗をブラウザ内に保存します。Google AdSense等の広告Cookieは同意設定に基づき使用されます。',
      acceptAll: 'すべて同意',
      essentialOnly: '必須のみ',
      customize: '設定',
      savePreferences: '保存する',
      essentialLabel: '必須ローカルストレージ',
      essentialDesc: '言語、お気に入り、チェック状態、下書きを端末内に保存します。',
      alwaysActive: '常に有効',
      advertisingLabel: '広告Cookie (Google AdSense)',
      advertisingDesc: 'GDPR / IAB TCF v2.2 に準拠して広告配信・計測に使用されます。',
      policyLink: 'Cookieポリシー',
      manageButton: 'Cookie設定',
    },
    contactForm: {
      heading: '直接メッセージを送る',
      subheading: '不具合報告、手順や翻訳の改善提案、GDPRに関するお問い合わせを受け付けています。',
      nameLabel: 'お名前',
      namePlaceholder: '例：佐藤 健太',
      topicLabel: 'お問い合わせ種別',
      topics: ['技術サポート・不具合報告', 'ワークフロー・翻訳の提案', 'プライバシー・GDPR請求', '法的表記に関する照会'],
      messageLabel: 'メッセージ',
      messagePlaceholder: 'お問い合わせ内容をご記入ください...',
      openMailBtn: 'メールアプリを開く',
      copyMessageBtn: '本文をコピー',
      copiedMessageBtn: 'コピー完了',
      helperNote: 'contacto@bastelar.com 宛のメール作成画面を開きます。',
    },
    workedExample: {
      heading: '実践例：メモ書きから3分で確認済みメールを作る手順',
      intro: '曖昧な指示ではなく、事実・制約・人間確認を組み合わせます：',
      inputLabel: '1. 事実と制約',
      inputText: '相手：取引先 · 木曜10:00を金曜11:30に変更 · 95語以内 · 丁寧かつ簡潔。',
      promptLabel: '2. 組み立てたプロンプト',
      promptText: '取引先向けに木曜10:00の打ち合わせを金曜11:30へ変更する丁寧で簡潔なメールを明確な件名付きで作成してください。',
      checkLabel: '3. 人間の確認ゲート',
      checkText: '送信前に宛名・日時・自然な表現を確認します。',
      aboutHeading: 'AIDoSteps と Bastelar について',
      aboutBody: 'AIDoStepsはマドリード（スペイン・EU）拠点の bastelar.com が運営する、完全クライアント動作の実用Webツール群です。',
      aboutLinkLabel: '運営者情報・編集方針の詳細を見る',
    },
    sections: {
      about: {
        title: '運営者情報 — Bastelar と AIDoSteps について',
        updatedLabel: '独立Webツール＆ガイドプロジェクト · bastelar.com',
        paragraphs: [
          'bastelar.comはスペイン・マドリード（EU）を拠点に、登録不要で高速に動作するクライアントサイドWebツールと実用ガイドを提供する独立プロジェクトです。',
          'AIDoSteps（https://aidosteps.bastelar.com）では40の日常タスクをSVGフロー図・チェックリスト・ローカルプロンプト作成ツールとして10言語で公開しています。',
          '編集方針と品質確認：すべての手順は分かりやすさと実用性を基準に手動で確認され、数値・日付・数式を見直すための人間確認ゲートを組み込んでいます。',
        ],
        bullets: ['100%ブラウザ完結でサーバー側へのプロンプト送信なし。', '連絡先: contacto@bastelar.com。'],
      },
      privacy: {
        title: 'プライバシーポリシー',
        updatedLabel: '最終更新: 2026年12月',
        paragraphs: ['AIDoStepsはプロンプトやメモをサーバーへ送信・保存せず、すべてブラウザの localStorage に保存します。'],
        bullets: ['サーバー側プロンプトログなし。', 'お問い合わせ: contacto@bastelar.com。'],
        adsenseHighlight: {
          heading: 'Google AdSense 広告プライバシー条項',
          body: 'Google を含む第三者配信事業者は、ユーザーが当サイトや他のウェブサイトに過去にアクセスした情報に基づいて広告を配信するため、Cookie（DoubleClick Cookie 等）を使用します。Google が広告 Cookie を使用することにより、当サイトや他のサイトへのアクセス情報に基づいた広告を表示できます。',
          links: [
            {label: 'Google 広告設定でパーソナライズ広告を無効にする', href: 'https://adssettings.google.com'},
            {label: '第三者配信事業者の Cookie を管理する (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          ],
        },
      },
      cookies: {
        title: 'Cookieポリシー (GDPR / TCF v2.2)',
        updatedLabel: '最終更新: 2026年12月',
        paragraphs: ['GDPR / IAB TCF v2.2 に準拠した同意バナーと必須ローカルストレージを使用しています。'],
        bullets: ['必須 localStorage。', '同意に基づく Google AdSense / DoubleClick Cookie。'],
      },
      legal: {
        title: '法的表記',
        updatedLabel: '運営者: Bastelar · マドリード（スペイン・EU）',
        paragraphs: ['https://aidosteps.bastelar.com は Bastelar（Romero Technical Publishing、マドリード）により運営されています。連絡先：contacto@bastelar.com。'],
        bullets: ['出力内容の事実確認は利用者ご自身の責任で行ってください。', 'アフィリエイトリンクには rel="sponsored nofollow noopener" を付与しています。'],
      },
      contact: {
        title: 'お問い合わせ',
        updatedLabel: 'サポート・プライバシー窓口 · contacto@bastelar.com',
        paragraphs: ['ご意見・不具合報告・GDPRに関するお問い合わせはメールにてご連絡ください。'],
        bullets: ['メール: contacto@bastelar.com', 'サイト: https://aidosteps.bastelar.com'],
      },
    },
  },
};
