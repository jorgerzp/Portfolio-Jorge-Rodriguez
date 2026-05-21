import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        projects: 'Projects',
        stack: 'Stack',
        contact: 'Contact'
      },
      hero: {
        title: 'Full Stack Developer',
        subtitle: 'Welcome to my portfolio',
        name: 'Jorge Rodríguez Pérez',
        projects: 'View Projects',
        contact: 'Contact'
      },
      about: {
        tag: 'About me',
        title: 'A profile that unites logic and design.',
        description: 'From Administration and Finance to web development, with international experience and analytical mindset.',
        text1: 'Hi! I\'m Jorge Rodríguez, a web developer based in Seville passionate about the balance between functional logic and visual design.',
        text2: 'My path to programming was not linear, and that\'s precisely what makes me different. I come from the world of Administration and Finance, a stage that taught me the importance of order, data structure and process efficiency. After a vital year working in Australia, where I perfected my adaptability and English, I decided to channel all that analytical capacity into my true vocation: software development.',
        text3: 'I currently specialize in the Frontend ecosystem, creating dynamic and attractive interfaces using React, JavaScript (ES6+), HTML5, CSS3 and Git.',
        text4: 'Although my focus is on the visual and user experience, my training in the Superior Degree of DAW has given me a complete technical foundation in Java, PHP, SQL and MySQL. This 360º vision allows me to understand what happens "under the hood" and collaborate better with multidisciplinary teams.',
        cta: 'Let\'s talk!'
      },
      projects: {
        tag: 'Projects',
        title: 'Selected work.',
        description: 'Explore by stack or discover the entire catalog at a glance.',
        carouselTitle: 'Project Carousel',
        carouselDesc: 'Slide between important projects with a card-based visual design, arrow navigation and simple dot control.'
      },
      stack: {
        tag: 'Stack',
        title: 'Technologies I use',
        description: 'Languages, frameworks and tools I work with'
      },
      contact: {
        tag: 'Contact',
        title: 'Let\'s talk.',
        description: 'Tell me your idea and I\'ll respond as soon as possible.',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Error sending message. Please try again.'
      },
      footer: {
        copyright: '© 2026 Jorge Rodríguez Pérez'
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: 'Inicio',
        about: 'Sobre mí',
        projects: 'Proyectos',
        stack: 'Stack',
        contact: 'Contacto'
      },
      hero: {
        title: 'Desarrollador Full Stack',
        subtitle: 'Bienvenido a mi portfolio',
        name: 'Jorge Rodríguez Pérez',
        projects: 'Ver proyectos',
        contact: 'Contactar'
      },
      about: {
        tag: 'Sobre mí',
        title: 'Un perfil que une lógica y diseño.',
        description: 'De Administración y Finanzas al desarrollo web, con experiencia internacional y mentalidad analítica.',
        text1: '¡Hola! Soy Jorge Rodríguez, un desarrollador web con base en Sevilla apasionado por el equilibrio entre la lógica funcional y el diseño visual.',
        text2: 'Mi camino hacia la programación no fue lineal, y eso es precisamente lo que me hace diferente. Vengo del mundo de la Administración y Finanzas, una etapa que me enseñó la importancia del orden, la estructura de los datos y la eficiencia en los procesos. Tras una experiencia vital de un año trabajando en Australia, donde perfeccioné mi adaptabilidad y mi inglés, decidí volcar toda esa capacidad analítica en mi verdadera vocación: el desarrollo de software.',
        text3: 'Actualmente, me especializo en el ecosistema Frontend, creando interfaces dinámicas y atractivas utilizando React, JavaScript (ES6+), HTML5, CSS3 y Git.',
        text4: 'Aunque mi foco está en la parte visual y la experiencia de usuario, mi formación en el Grado Superior de DAW me ha dado una base técnica completa en Java, PHP, SQL y MySQL. Esta visión 360º me permite entender qué ocurre "bajo el capó" y colaborar mejor con equipos multidisciplinares.',
        cta: '¡Hablemos!'
      },
      projects: {
        tag: 'Proyectos',
        title: 'Trabajo seleccionado.',
        description: 'Explora por stack o descubre todo el catálogo en un vistazo.',
        carouselTitle: 'Carrusel de proyectos',
        carouselDesc: 'Desliza entre proyectos importantes con un diseño visual basado en tarjetas, navegación por flechas y un control de puntos sencillo.'
      },
      stack: {
        tag: 'Stack',
        title: 'Tecnologías que uso',
        description: 'Lenguajes, frameworks y herramientas con las que trabajo'
      },
      contact: {
        tag: 'Contacto',
        title: 'Hablemos.',
        description: 'Cuéntame tu idea y te responderé lo antes posible.',
        name: 'Nombre',
        email: 'Correo electrónico',
        message: 'Mensaje',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        success: '¡Mensaje enviado correctamente!',
        error: 'Error al enviar el mensaje. Intenta de nuevo.'
      },
      footer: {
        copyright: '© 2026 Jorge Rodríguez Pérez'
      }
    }
  }
};

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false
    }
  });

export default i18next;
