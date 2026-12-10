import React,{useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,BookOpen,UserRound,FileText} from 'lucide-react';
import {getDepartment} from '../data/projects';
import {Artwork} from '../rooms/OfficeWorld';
import MediaGallery from './MediaGallery';
const headings={ad:['Campaign objective','Audience and insight','Concept and executions'],research:['Research objective','Approach and evidence','Key findings and implications'],photo:['Creative direction','Selected imagery','Technical decisions'],graphic:['Design purpose','Visual decisions','Deliverables'],ux:['Problem and audience','Research and design','Interactive experience'],video:['Concept and story','Personal role','Production and output']};
export default function ProjectPage({project,originDepartment,onBack,onOpenRelated}){
 const [discipline,setDiscipline]=useState(originDepartment&&project.categories.includes(originDepartment)?originDepartment:project.categories[0]);
 useEffect(()=>setDiscipline(originDepartment&&project.categories.includes(originDepartment)?originDepartment:project.categories[0]),[project.id,originDepartment]);
 useEffect(()=>{window.scrollTo?.({top:0,behavior:'instant'})},[project.id,discipline]);
 const bulletPoints=project.sections[discipline]||[];
 const label=getDepartment(discipline)?.name||project.discipline;
 const dateLabel=project.status==='academic'?'Academic project / Concept work':'Student-led project';
 return <div className="project-page"><div className="project-chrome"><button className="back-link" onClick={onBack}><ArrowLeft size={17}/> Back</button><span className="eyebrow">DARION LENG / SELECTED WORK</span><button className="back-link" onClick={()=>onOpenRelated()}>All projects <ArrowUpRight size={15}/></button></div>
 <header className="case-header"><div className="eyebrow">{dateLabel}</div><h1>{project.name}</h1><p className="case-lead">{project.summary}</p><div className="skill-tags">{project.categories.map(id=><span key={id}>{getDepartment(id)?.name}</span>)}</div></header>
 <div className="case-hero"><Artwork id={project.id}/><div className="case-hero-label">PROJECT PREVIEW — ILLUSTRATIVE ARTWORK</div></div>
 <div className="case-facts"><div><small>Project focus</small><strong>{project.discipline}</strong></div><div><small>My contribution</small><strong>{project.contribution}</strong></div></div>
 {project.categories.length>1&&<nav className="discipline-tabs" aria-label="Project disciplines">{project.categories.map(id=><button key={id} className={id===discipline?'selected':''} onClick={()=>setDiscipline(id)}>{getDepartment(id)?.short}</button>)}</nav>}
 <main className="case-content"><div className="section-intro"><div className="eyebrow">PROJECT DETAILS</div><h2>{label}</h2><p>Selected work, key decisions and supporting details.</p></div>
 <MediaGallery media={project.media} title={project.name} discipline={discipline}/>
 <section className="project-findings"><div className="eyebrow">THE IMPORTANT DETAILS</div><h2>{headings[discipline]?.[0]||'Project overview'}</h2><div className="insight-grid">{bulletPoints.map(([heading,detail])=><article key={heading} className="insight"><h3>{heading}</h3><p>{detail}</p></article>)}</div></section>
 <section className="process-detail"><div><div className="eyebrow">PROCESS & CONTRIBUTION</div><h2>What I worked on</h2></div><div><p>{project.contribution}</p><p className="muted">Additional process documentation and personally contributed deliverables will be added when the original project materials are available.</p></div></section>
 <section className="process-detail end-section"><div><div className="eyebrow">PROJECT CONTEXT</div><h2>About the work</h2></div><div><p>{project.summary}</p><p className="muted">This page represents an academic project or personal work, not an official commission or brand partnership.</p></div></section>
 </main><footer className="case-footer"><button onClick={onBack}><ArrowLeft size={16}/> Return to {originDepartment?getDepartment(originDepartment)?.short:'Selected Work'}</button><button onClick={()=>onOpenRelated()}>More work <ArrowRight size={16}/></button></footer></div>;
}