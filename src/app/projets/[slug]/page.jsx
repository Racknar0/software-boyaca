import LbddCaseStudy from "./components/CaseStudies/LbddCaseStudy";
import FormindCaseStudy from "./components/CaseStudies/FormindCaseStudy";
import CyrussCaseStudy from "./components/CaseStudies/CyrussCaseStudy";
import GigiCaseStudy from "./components/CaseStudies/GigiCaseStudy";
import IleoCaseStudy from "./components/CaseStudies/IleoCaseStudy";
import JokoCaseStudy from "./components/CaseStudies/JokoCaseStudy";
import KaliBioYr4BnCaseStudy from "./components/CaseStudies/KaliBioYr4BnCaseStudy";
import PaxityCaseStudy from "./components/CaseStudies/PaxityCaseStudy";
import SiffletDataCaseStudy from "./components/CaseStudies/SiffletDataCaseStudy";
import SupplyCaseStudy from "./components/CaseStudies/SupplyCaseStudy";
import TomorroCaseStudy from "./components/CaseStudies/TomorroCaseStudy";
import VerlinghemImmoCaseStudy from "./components/CaseStudies/VerlinghemImmoCaseStudy";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import SiteRuntime from "@/components/SiteRuntime/SiteRuntime";
import "@/styles/reference/project.css";

const projects = {"lbdd": {Component: LbddCaseStudy, metadata: {"title": "Rediseño SEO de Le Blog du Dirigeant: el reto técnico | Askane", "description": "¿Cómo rediseñar un sitio con millones de visitantes sin perder su posicionamiento SEO? Descubre el caso de estudio de Askane para Le Blog du Dirigeant. Rendimiento y diseño."}},
"formind": {Component: FormindCaseStudy, metadata: {"title": "Diseño y desarrollo de una aplicación web de ciberseguridad: Formind Muniro | Askane", "description": "Descubre Muniro, la aplicación web de diagnóstico de ciberseguridad de Formind. Askane diseñó la experiencia UX/UI, el sistema de diseño y el desarrollo de la interfaz de esta herramienta estratégica."}},
"cyruss": { Component: CyrussCaseStudy, metadata: {"title": "Diseño de aplicación móvil y SaaS inmobiliario: el caso CYRUSS | Askane", "description": "Caso de estudio de CYRUSS: creación de una experiencia de confianza mediante puntuaciones de fiabilidad y compatibilidad. Sistema de diseño y UX/UI de alto rendimiento de Askane Agency."} },
"gigi": { Component: GigiCaseStudy, metadata: {"title": "Identidad de marca y animación: el caso Gigi de Clara Gold | Askane", "description": "Despierta el interés por tu aplicación con animación. Descubre cómo Askane potenció Gigi (Clara Gold) con animaciones UX/UI y un diseño de alta calidad en Figma."} },
"ileo": { Component: IleoCaseStudy, metadata: {"title": "iLeo x Askane: diseño Webflow multilingüe para SaaS de recursos humanos", "description": "Askane reinventa la imagen de marca de iLeo. Sitio Webflow de alto rendimiento, arquitectura multilingüe y diseño UX/UI para una solución inteligente de recursos humanos. Descubre el proyecto."} },
"joko": { Component: JokoCaseStudy, metadata: {"title": "Rediseño web de JOKO: diseño Webflow B2B y B2C | Askane Agency", "description": "Descubre el rediseño del sitio de JOKO realizado por Askane con precisión de píxel. Experiencia UX/UI en Figma y Webflow para una plataforma híbrida B2B/B2C de gran tráfico. Descubre el proyecto."} },
"kali-bio-yr4bn": { Component: KaliBioYr4BnCaseStudy, metadata: {"title": "Rediseño web de Kali’Bio y Kali’Air: experiencia medioambiental | Askane", "description": "Askane acompaña al grupo Kali'environnement. Rediseño web, diseño UX/UI y estrategia digital para los líderes en biodiversidad y calidad del aire."} },
"paxity": { Component: PaxityCaseStudy, metadata: {"title": "Diseño UX/UI de Paxity: seguridad y accesibilidad | Askane", "description": "Descubre cómo Askane diseñó la experiencia UX/UI de Paxity. Una aplicación de avisos inclusiva y eficaz, pensada para la seguridad de jóvenes y personas mayores."} },
"sifflet-data": { Component: SiffletDataCaseStudy, metadata: {"title": "Identidad de marca y rediseño web de Sifflet Data: caso de estudio | Askane", "description": "Descubre cómo Askane impulsó Sifflet Data: identidad de marca, rediseño web UX/UI y animación estratégica para un líder del sector de los datos. Explora nuestra experiencia."} },
"supply": { Component: SupplyCaseStudy, metadata: {"title": "SupplyOS: UX/UI de un SaaS logístico | Askane", "description": "Descubre cómo Askane diseñó la interfaz de SupplyOS. Un diseño UX/UI estratégico para unificar transporte, comercio y logística en un sistema operativo completo."} },
"tomorro": { Component: TomorroCaseStudy, metadata: {"title": "UX/UI y animación: el caso Tomorro | Askane", "description": "Vídeo de animación realizado por Askane para Tomorro: un formato dinámico que pone en valor a Oro, el asistente de IA dedicado a la gestión de contratos."} },
"verlinghem-immo": { Component: VerlinghemImmoCaseStudy, metadata: {"title": "Identidad de marca de Verlinghem Immobilier: identidad y logotipo | Askane", "description": "Descubre la identidad visual de Verlinghem Immobilier creada por Askane. Una identidad de marca única inspirada en el patrimonio local: del león rojo a la estrella."} }};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return Object.hasOwn(projects, slug) ? projects[slug].metadata : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = Object.hasOwn(projects, slug) ? projects[slug] : null;
  if (!project) notFound();
  const { Component } = project;
  return (
    <div className="page-wrapper">
      <SiteHeader active="projects" />
      <Component />
      <SiteFooter />
      <SiteRuntime page="project" pageId="680a388aff2f04785121b36c" collectionId="680a388aff2f04785121b342" />
    </div>
  );
}
