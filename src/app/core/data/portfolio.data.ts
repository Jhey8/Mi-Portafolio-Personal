import { NavLink, Profile, SkillGroup, SystemProduct } from '../models/portfolio.model';

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'inicio', label: 'Sobre mí', icon: 'lucideUser' },
  { id: 'proyectos', label: 'Proyectos', icon: 'lucideBoxes' },
  { id: 'tecnologias', label: 'Tecnologías', icon: 'lucideCpu' },
  { id: 'contacto', label: 'Contacto', icon: 'lucideMail' },
];

export const PROFILE: Profile = {
  name: 'Jheymy Barboza Mondragón',
  shortName: 'Jheymy Barboza',
  role: 'Desarrollo aplicaciones web.',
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
        'Ventas del día y del mes, clientes frecuentes, productos y categorías mas vendidas, y cuentas por cobrar.',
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

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Backend',
    icon: 'lucideServer',
    skills: [
      { icon: 'simpleSpringboot', text: 'Spring Boot', color: '#4f8a2b' },
      { icon: 'faBrandJava', text: 'Java', color: '#c85f00' },
      { icon: 'tablerBrandMysql', text: 'MySQL', color: '#31688f' },
      { icon: 'simplePostgresql', text: 'PostgreSQL', color: '#336791' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'lucideMonitor',
    skills: [
      { icon: 'simpleAngular', text: 'Angular', color: '#dd0031' },
      { icon: 'simpleReact', text: 'React', color: '#0e84ad' },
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
