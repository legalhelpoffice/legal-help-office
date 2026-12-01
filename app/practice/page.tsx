import type {Metadata} from "next";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import Reveal from "@/components/Reveal";
import {practices} from "@/lib/site";
export const metadata:Metadata={title:"Areas of Practice | Legal Help Office",description:"Civil and commercial litigation, financial recovery, matrimonial disputes, property, real estate, contracts and dispute resolution in Ahmedabad, Gujarat."};
export default function Practice(){
 return <article className="page-shell">
  <div className="page-hero"><div className="section-label">LEGAL HELP OFFICE / PRACTICE</div><h1>Legal matters.<br/><em>Strategic representation.</em></h1><p>Litigation. Advisory. Negotiation. Resolution.</p></div>
  <div className="practice-intro page-content"><p className="lead">Every dispute has its own facts, legal dimensions and practical consequences. Our practice focuses on considered assessment and the remedies available before competent authorities.</p><p>Legal representation is subject to professional obligations, jurisdiction, conflict checks and acceptance of engagement.</p></div>
  <div className="practice-detail-list">{practices.map(p=><Reveal key={p.title}><section className="practice-detail">
   <figure className="practice-detail-visual"><img src={p.image} alt={p.imageAlt} loading="lazy"/><figcaption>{p.title}</figcaption></figure>
   <div className="practice-detail-main"><div className="practice-detail-head"><h2>{p.title}</h2></div><div className="practice-detail-copy"><p className="lead">{p.desc}</p><ul className="clean-list">{p.items.map(i=><li key={i}>{i}</li>)}</ul></div></div>
  </section></Reveal>)}</div>
  <div className="page-content disclaimer-note">The scope of any legal work depends on the facts, applicable law, jurisdiction and professional engagement. No outcome is guaranteed.</div>
  <div className="page-content"><Link href="/contact" className="solid-link">Contact information <ArrowUpRight size={16}/></Link></div>
 </article>
}