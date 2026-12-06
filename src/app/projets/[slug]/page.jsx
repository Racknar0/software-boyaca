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

const projects = {"lbdd": {Component: LbddCaseStudy, metadata: {"title": "Refonte SEO Le Blog du Dirigeant : Le Défi Technique | Askane", "description": "Comment refondre un site aux millions de visiteurs sans perdre son SEO ? Découvrez l’étude de cas Askane pour Le Blog du Dirigeant. Performance et design."}},
"formind": {Component: FormindCaseStudy, metadata: {"title": "Design & Dev Web App Cybersécurité : Formind Muniro | Askane", "description": "écouvrez Muniro, la web app de diagnostic cyber de Formind. Askane a réalisé l'UX/UI, le Design System et le développement Front-end de cet outil stratégique."}},
"cyruss": { Component: CyrussCaseStudy, metadata: {"title": "Design App Mobile & SaaS Immobilier : Le Cas CYRUSS | Askane", "description": "Étude de cas CYRUSS : création d'un parcours de confiance via le trust-scoring et le matching. Design System et UX/UI haute performance par Askane Agency."} },
"gigi": { Component: GigiCaseStudy, metadata: {"title": "Branding & Motion Design : Le cas Gigi de Clara Gold | Askane", "description": "Boostez la hype de votre app avec le Motion Design. Découvrez comment Askane a sublimé Gigi (Clara Gold) via des animations UI/UX et un design Figma premium."} },
"ileo": { Component: IleoCaseStudy, metadata: {"title": "iLeo x Askane : Design Webflow Multilingue pour SaaS RH", "description": "Askane réinvente l'image de marque d'iLeo. Site Webflow haute performance, architecture multilingue et UI/UX Design pour une solution RH intelligente. Voir le projet."} },
"joko": { Component: JokoCaseStudy, metadata: {"title": "Refonte Web JOKO : Design Webflow B2B & B2C | Askane Agency", "description": "Découvrez la refonte pixel-perfect du site JOKO par Askane. Expertise UI/UX sur Figma et Webflow pour une plateforme hybride B2B/B2C à fort trafic. Voir le projet."} },
"kali-bio-yr4bn": { Component: KaliBioYr4BnCaseStudy, metadata: {"title": "Refonte Web Kali’Bio & Kali’Air : Expertise Environnement | Askane", "description": "Askane accompagne le groupe Kali'environnement. Refonte web, UX/UI design et stratégie digitale pour les leaders de la biodiversité et de la qualité de l'air."} },
"paxity": { Component: PaxityCaseStudy, metadata: {"title": "UX/UI Design Paxity : Sécurité & Accessibilité | Askane", "description": "Découvrez comment Askane a conçu l'UX/UI de Paxity. Une application de signalement inclusive et efficace, pensée pour la sécurité des jeunes et des seniors."} },
"sifflet-data": { Component: SiffletDataCaseStudy, metadata: {"title": "Branding & Refonte Web Sifflet Data : Étude de Cas | Askane", "description": "Découvrez comment Askane a propulsé Sifflet Data : Branding, refonte web UX/UI et Motion Design stratégique pour un leader de la Data. Explorez notre expertise."} },
"supply": { Component: SupplyCaseStudy, metadata: {"title": "SupplyOS : UX/UI d’un SaaS logistique | Askane", "description": "Découvrez comment Askane a conçu l'interface de SupplyOS. Un design UX/UI stratégique pour unifier transport, commerce et logistique dans un OS complet."} },
"tomorro": { Component: TomorroCaseStudy, metadata: {"title": "UX UI & Motion Design : Le cas Tomorro | Askane", "description": "Vidéo en motion design réalisée par Askane pour Tomorro : un format dynamique qui valorise Oro, l'assistant IA dédié à la gestion des contrats."} },
"verlinghem-immo": { Component: VerlinghemImmoCaseStudy, metadata: {"title": "Branding Verlinghem Immobilier : Identité & Logo | Askane", "description": "Découvrez la création de l'identité visuelle de Verlinghem Immobilier par Askane. Un branding unique inspiré du patrimoine local : du lion rouge à l'étoile."} }};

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
