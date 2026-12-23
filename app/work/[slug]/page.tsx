import {notFound} from 'next/navigation';
import Link from 'next/link';
import type {Metadata} from 'next';
import {projects} from '@/data/portfolio';
import {Navigation,Diagram} from '@/components/PortfolioUI';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(x=>x.slug===slug);return p?{title:p.title,description:p.summary}:{title:'Case study'}}
export default async function CaseStudy({params}:Props){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();return <><Navigation/><main className="shell case-study"><Link className="text-link" href="/#work">← All projects</Link><p className="eyebrow">CASE STUDY / {p.category}</p><h1>{p.title}</h1><p className="case-intro">{p.summary}</p><Diagram project={p}/><div className="case-content"><aside><p className="eyebrow">CONTEXT</p><p>Professional contribution / Dynamic Dreamz</p><p className="eyebrow">TOOLS</p><div className="tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div></aside><div><h2>Business requirement</h2><p>{p.challenge}</p><h2>My contributions</h2><ul>{p.contributions.map(c=><li key={c}>{c}</li>)}</ul><h2>Functional outcome</h2><p>{p.outcome}</p><p className="form-note">This case study describes selected contributions, not ownership of the entire client website. Workflow illustrations are conceptual.</p><Link className="button" href="/#contact">Discuss a similar project ↗</Link></div></div></main></>}
