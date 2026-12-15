import {
  ContactTopic,
  NavLink,
  Profile,
  SideProject,
  SkillGroup,
  SystemProduct,
} from '../models/portfolio.model';

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'inicio', label: 'Sobre mí', icon: 'lucideUser' },
  { id: 'proyectos', label: 'Proyectos', icon: 'lucideBoxes' },
  { id: 'tecnologias', label: 'Tecnologías', icon: 'lucideCpu' },
  { id: 'contacto', label: 'Contacto', icon: 'lucideMail' },
];

export const PROFILE: Profile = {
  name: 'Jheymy Barboza Mondragón',
  shortName: 'Jheymy Barboza',
  role: 'Desarrollo aplicaciones web y móviles',
  about:
    'Estudio Ingeniería de Sistemas e Informática. Trabajo el backend con Spring Boot y la interfaz con Angular o React y Tailwind CSS. Aprendo construyendo proyectos propios.',
  facts: [
    { icon: 'lucideMapPin', text: 'Chiclayo, Perú' },
    { icon: 'lucideGraduationCap', text: '9.° ciclo en la UTP' },
  ],
  email: 'jheymybm@hotmail.com',
  phone: '+51 942 231 107',
  whatsappUrl: 'https://wa.me/51942231107',
  githubUrl: 'https://github.com/Jhey8',
  linkedinUrl: 'https://www.linkedin.com/in/jheymy-barboza-mondragon-423132387/',
  instagramUrl: 'https://www.instagram.com/jhey_barboza10/',
  cvPath: 'docs/CV_Jheymy_Barboza_Mondragon_Desarrollador_Web.pdf',
};

export const SYSTEM: SystemProduct = {
  name: 'Sistema de inventario y ventas',
  description:
    'Punto de venta, control de almacén y tienda en línea para minimarkets, tiendas y otros negocios.',
  technologies: [
    { icon: 'faBrandJava', text: 'Java 21', color: '#c85f00' },
    { icon: 'simpleSpringboot', text: 'Spring Boot 4', color: '#4f8a2b' },
    { icon: 'tablerBrandMysql', text: 'MySQL', color: '#00758f' },
    { icon: 'simpleFlyway', text: 'Flyway', color: '#cc0200' },
    { icon: 'simpleThymeleaf', text: 'Thymeleaf', color: '#005f0f' },
    { icon: 'simpleJavascript', text: 'JavaScript', color: '#a16207' },
    { icon: 'simpleBootstrap', text: 'Bootstrap', color: '#7952b3' },
  ],
  devices: [
    {
      id: 'tablet',
      label: 'Tienda web en tablet',
      src: 'img/sistema-tablet.webp',
      width: 800,
      height: 1108,
    },
    {
      id: 'laptop',
      label: 'Panel en computadora',
      src: 'img/sistema-laptop.webp',
      width: 1600,
      height: 920,
    },
    {
      id: 'movil',
      label: 'Panel en teléfono',
      src: 'img/sistema-movil.webp',
      width: 560,
      height: 1154,
    },
  ],
  demoMessage: 'Hola Jheymy, quiero solicitar una demo del sistema de inventario y ventas.',
  modules: [
    {
      id: 'panel',
      icon: 'lucideLayoutDashboard',
      title: 'Panel',
      features: [
        'Ventas del día y del mes, clientes frecuentes, productos y categorías más vendidas, y cuentas por cobrar.',
        'Alertas de productos agotados, con stock bajo o por vencer.',
        'Pedidos web pendientes de confirmar.',
        'Reportes de ventas, utilidad, movimientos y reabastecimiento.',
      ],
    },
    {
      id: 'ventas',
      icon: 'lucideShoppingCart',
      title: 'Ventas y caja',
      features: [
        'Punto de venta al contado y crédito con pago simple o mixto.',
        'Apertura, movimientos y cierre de caja.',
        'Créditos en cuotas con recordatorios al cliente.',
        'Cotizaciones por correo y WhatsApp en PDF.',
        'Comprobantes electrónicos mediante Nubefact.',
      ],
    },
    {
      id: 'inventario',
      icon: 'lucidePackage',
      title: 'Inventario',
      features: [
        'Kardex de cada entrada y salida.',
        'Lotes y fechas de vencimiento.',
        'Compras y proveedores.',
        'Traslados entre sedes.',
        'Toma de inventario con escaneo y etiquetas con código de barras.',
      ],
    },
    {
      id: 'tienda',
      icon: 'lucideStore',
      title: 'Tienda web',
      features: [
        'Catálogo con categorías, ofertas y más vendidos.',
        'Pedidos con pago por Yape o transferencia.',
        'Recojo en tienda por horarios con cupos.',
        'Libro de reclamaciones.',
      ],
    },
  ],
};

/** Captura de teléfono; su miniatura está en la carpeta mini/ junto a la imagen. */
const phone = (src: string, label: string) => ({
  src,
  label,
  width: 800,
  height: 1644,
  thumb: src.replace(/([^/]+)$/, 'mini/$1'),
});

export const SIDE_PROJECTS: readonly SideProject[] = [
  {
    id: 'gym-tracker',
    name: 'Gym Tracker',
    kind: 'Proyecto en equipo',
    description:
      'Aplicación web para registrar entrenamientos y seguir el progreso. Cada persona tiene su cuenta, y se instala en el teléfono como una app.',
    url: 'https://gymtracker.jheybm.online',
    technologies: [
      { icon: 'simpleAstro', text: 'Astro', color: '#bc52ee' },
      { icon: 'simpleReact', text: 'React', color: '#0e84ad' },
      { icon: 'simpleTailwindcss', text: 'Tailwind CSS', color: '#0891b2' },
      { icon: 'simplePrisma', text: 'Prisma', color: '#2d3748' },
      { icon: 'tablerBrandMysql', text: 'MySQL', color: '#00758f' },
      { icon: 'simpleBetterauth', text: 'Better Auth', color: '#17191c' },
      { icon: 'simpleZod', text: 'Zod', color: '#3e67b1' },
      { icon: 'simpleCloudinary', text: 'Cloudinary', color: '#3448c5' },
    ],
    features: [
      {
        icon: 'lucideCalendarDays',
        text: 'Rutina para cada día de la semana, armada a mano, con plantillas o con un asistente.',
      },
      { icon: 'lucideTimer', text: 'Registro de series con cronómetro de descanso.' },
      {
        icon: 'lucideDumbbell',
        text: 'Catálogo de 1324 ejercicios con imagen y animación de la técnica.',
      },
      {
        icon: 'lucideTrendingUp',
        text: 'Récords, 1RM estimado y gráficas de progreso por ejercicio.',
      },
      { icon: 'lucideTrophy', text: 'Logros, rangos de fuerza, calendario y mapa muscular.' },
      { icon: 'lucideRuler', text: 'Peso y medidas corporales con su historial.' },
      { icon: 'lucideShare2', text: 'Compartir la rutina por enlace o como imagen.' },
      { icon: 'lucideSmartphone', text: 'Se instala en el teléfono y funciona sin conexión.' },
    ],
    screens: [
      phone('img/gym/resumen.webp', 'Resumen'),
      phone('img/gym/dia.webp', 'Rutina del día'),
      phone('img/gym/serie.webp', 'Registrar serie'),
      phone('img/gym/progreso.webp', 'Progreso'),
      phone('img/gym/logros.webp', 'Logros'),
      phone('img/gym/calendario.webp', 'Calendario'),
      phone('img/gym/resumen-oscuro.webp', 'Resumen en tema oscuro'),
    ],
    cover: [4, 0, 3],
    collaborators: [
      {
        name: 'Fabricio Urrutia Bernuy',
        role: 'Ing. Sistemas e Informática',
        photo: 'img/colaboradores/fabricio-urrutia.webp',
        links: [
          { type: 'linkedin', url: 'https://www.linkedin.com/in/fabriciourrutia2504' },
          { type: 'github', url: 'https://github.com/Fabricio-12-style' },
          { type: 'instagram', url: 'https://www.instagram.com/ub.fabri/' },
        ],
      },
      {
        name: 'Gabriel Roque Rivera',
        role: 'Ing. Sistemas e Informática',
        photo: 'img/colaboradores/gabriel-roque.webp',
        links: [
          { type: 'linkedin', url: 'https://www.linkedin.com/in/gabriel-roque-003961321' },
          { type: 'github', url: 'https://github.com/Gabitoo04' },
          { type: 'instagram', url: 'https://www.instagram.com/gabrielroque04' },
        ],
      },
      {
        name: 'Fernando Diaz Paredes',
        role: 'Ing. Sistemas e Informática',
        photo: 'img/colaboradores/fernando-diaz.webp',
        links: [
          {
            type: 'linkedin',
            url: 'https://www.linkedin.com/in/fernando-karlo-d%C3%ADaz-paredes-0866b2292/',
          },
          { type: 'github', url: 'https://github.com/NandOwO' },
          { type: 'instagram', url: 'https://www.instagram.com/ferdiazparedes' },
        ],
      },
    ],
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Backend',
    icon: 'lucideServer',
    skills: [
      { icon: 'simpleSpringboot', text: 'Spring Boot', color: '#4f8a2b' },
      { icon: 'faBrandJava', text: 'Java', color: '#c85f00' },
      { icon: 'simpleNodedotjs', text: 'Node.js', color: '#3f8b2f' },
      { icon: 'tablerBrandMysql', text: 'MySQL', color: '#31688f' },
      { icon: 'simplePostgresql', text: 'PostgreSQL', color: '#336791' },
      { icon: 'simplePrisma', text: 'Prisma', color: '#2d3748' },
      { icon: 'simpleSequelize', text: 'Sequelize', color: '#2f7fbd' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'lucideMonitor',
    skills: [
      { icon: 'simpleAngular', text: 'Angular', color: '#dd0031' },
      { icon: 'simpleReact', text: 'React', color: '#0e84ad' },
      { icon: 'simpleAstro', text: 'Astro', color: '#bc52ee' },
      { icon: 'simpleTypescript', text: 'TypeScript', color: '#3178c6' },
      { icon: 'simpleJavascript', text: 'JavaScript', color: '#a16207' },
      { icon: 'simpleTailwindcss', text: 'Tailwind CSS', color: '#0891b2' },
      { icon: 'simpleHtml5', text: 'HTML', color: '#e34f26' },
      { icon: 'simpleCss', text: 'CSS', color: '#663399' },
      { icon: 'simpleBootstrap', text: 'Bootstrap', color: '#7952b3' },
    ],
  },
  {
    title: 'Herramientas',
    icon: 'lucideWrench',
    skills: [
      { icon: 'simpleGit', text: 'Git', color: '#f05032' },
      { icon: 'simpleGithub', text: 'GitHub', color: '#181717' },
      { icon: 'tablerBrandVscode', text: 'VS Code', color: '#007acc' },
      { icon: 'simpleFigma', text: 'Figma', color: '#f24e1e' },
    ],
  },
];

export const CONTACT_TOPICS: readonly ContactTopic[] = [
  {
    id: 'demo',
    icon: 'lucideMonitorPlay',
    title: 'Ver una demo',
    hint: 'Del sistema de inventario y ventas',
    starter:
      'Hola Jheymy, me interesa ver una demo del sistema de inventario y ventas para mi negocio.',
  },
  {
    id: 'proyecto',
    icon: 'lucideCode',
    title: 'Un proyecto web',
    hint: 'Una web o un sistema para tu negocio',
    starter: 'Hola Jheymy, tengo un proyecto web en mente y me gustaría contarte la idea.',
  },
  {
    id: 'trabajo',
    icon: 'lucideBriefcase',
    title: 'Trabajo o colaboración',
    hint: 'Una oferta o un proyecto en equipo',
    starter: 'Hola Jheymy, quiero hablarte de una oportunidad de trabajo o colaboración.',
  },
  {
    id: 'otro',
    icon: 'lucideMessageCircle',
    title: 'Otra cosa',
    hint: 'Cuéntame lo que necesites',
    starter: '',
  },
];
