import Viewer from './Viewer'
import React,{useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,BookOpen,UserRound,FileText} from 'lucide-react';
import {getDepartment} from '../data/projects';
import {Artwork} from '../rooms/OfficeWorld';
import MediaGallery from './MediaGallery';
import CompactMediaGallery from './CompactMediaGallery';
const headings={ad:['Campaign objective','Audience and insight','Concept and executions'],research:['Research objective','Approach and evidence','Key findings and implications'],photo:['Creative direction','Selected imagery','Technical decisions'],graphic:['Design purpose','Visual decisions','Deliverables'],ux:['Problem and audience','Research and design','Interactive experience'],video:['Concept and story','Personal role','Production and output']};
export default function ProjectPage({project,originDepartment,onBack,onOpenRelated}){
 const [view,setView]=useState(false)
 const [dark,setDark]=useState(true)
 const [discipline,setDiscipline]=useState(originDepartment&&project.categories.includes(originDepartment)?originDepartment:project.categories[0]);
 useEffect(()=>setDiscipline(originDepartment&&project.categories.includes(originDepartment)?originDepartment:project.categories[0]),[project.id,originDepartment]);
 useEffect(()=>{window.scrollTo?.({top:0,behavior:'instant'})},[project.id,discipline]);
 const bulletPoints=project.sections[discipline]||[];
 const label=getDepartment(discipline)?.name||project.discipline;
 const dateLabel=project.status==='client'?'Client project':project.status==='academic'?'Academic project / Concept work':'Student-led project';
 if(project.caseStudy){
  const study=project.caseStudy;
  return <div className={`project-page detailed-case ${dark?'case-dark':''}`}>
   <div className="project-chrome"><button className="back-link" onClick={onBack}><ArrowLeft size={17}/> Back</button><button className="case-theme-toggle" aria-pressed={dark} onClick={()=>setDark(d=>!d)}>{dark?'☀ Light mode':'☾ Dark mode'}</button></div>
   <header className="case-header"><div className="eyebrow">{dateLabel}</div><h1>{project.name}</h1><p className="case-lead">{project.discipline}</p></header>
   <main className="detailed-case-grid">
    <div className="detailed-case-media">
      {study.prototypeUrl&&<section className="gallery" style={{marginBottom:'1.25rem'}}><div className="gallery-top" style={{flexWrap:'wrap',gap:'0.5rem'}}><h3>Interactive prototype</h3><a href={study.prototypeUrl} target="_blank" rel="noopener noreferrer" className="back-link">Open full prototype <ArrowUpRight size={16}/></a></div><iframe src={study.prototypeUrl} title={`${project.name} interactive prototype`} loading="lazy" style={{display:'block',width:'100%',height:'clamp(460px, 75vh, 820px)',border:0,background:'#fff'}} allow="fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/><div className="gallery-bottom"><p>Explore the prototype here or open it in a separate tab.</p></div></section>}
      {project.id==='pokepals'?<CompactMediaGallery key={project.id} media={project.media} title={project.name}/>:<MediaGallery media={project.media} title={project.name} discipline={discipline}/>}</div>
    <div className="detailed-case-copy">
      <details open><summary>About</summary><p>{study.about}</p></details>
      <details open><summary>Creative Process</summary>{study.process.map(part=><div className="case-process-part" key={part.title}><h3>{part.title}</h3>{part.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>)}</details>
      <details open><summary>Project Highlights</summary><ul>{study.highlights.map(([title,description])=><li key={title}><strong>{title}:</strong> {description}</li>)}</ul></details>
      <details open><summary>Skills</summary><div className="skill-tags">{study.skills.map(skill=><span key={skill}>{skill}</span>)}</div></details>
    </div>
   </main>
   {study.prototypeLink&&<section className="case-bottom-prototype" aria-label="Interactive prototype"><div className="gallery-top"><h3>Interactive prototype</h3><a href={study.prototypeLink} target="_blank" rel="noopener noreferrer" className="back-link">Open in Figma <ArrowUpRight size={16}/></a></div><iframe title={`${project.name} interactive Figma prototype`} src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(study.prototypeLink)}`} loading="lazy" allow="fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/><p>Explore the original prototype or open it in Figma if the embedded preview is unavailable.</p></section>}
   <footer className="case-footer"><button onClick={onBack}><ArrowLeft size={16}/> Return to {originDepartment?getDepartment(originDepartment)?.short:'Selected Work'}</button><button onClick={()=>onOpenRelated()}>More work <ArrowRight size={16}/></button></footer>
  </div>;
 }
 return <div className="project-page"><div className="project-chrome"><button className="back-link" onClick={onBack}><ArrowLeft size={17}/> Back</button><span className="eyebrow">DARION LENG / SELECTED WORK</span><button className="back-link" onClick={()=>onOpenRelated()}>All projects <ArrowUpRight size={15}/></button></div>
 <header className="case-header"><div className="eyebrow">{dateLabel}</div><h1>{project.id==='moving-in-melaka'&&originDepartment==='video'?'Melaka Promo Videos':project.name}</h1><p className="case-lead">{project.summary}</p><div className="skill-tags">{project.categories.map(id=><span key={id}>{getDepartment(id)?.name}</span>)}</div></header>
 <div className="case-hero"><Artwork id={project.id}/><button className="case-hero-label" aria-label="Expand illustrative preview" onClick={()=>setView(true)}>Illustrative preview</button></div>
 {view&&<Viewer caption={project.id==='moving-in-melaka'&&originDepartment==='video'?'Melaka Promo Videos':project.name} close={()=>setView(false)}><Artwork id={project.id}/></Viewer>}
 <div className="case-facts"><div><small>Project focus</small><strong>{project.discipline}</strong></div><div><small>My contribution</small><strong>{project.contribution}</strong></div></div>
 {project.categories.length>1&&<nav className="discipline-tabs" aria-label="Project disciplines">{project.categories.map(id=><button key={id} className={id===discipline?'selected':''} onClick={()=>setDiscipline(id)}>{getDepartment(id)?.short}</button>)}</nav>}
 <main className="case-content"><div className="section-intro"><h2>{label}</h2></div>
 {project.media?.length>0&&<MediaGallery media={project.media} title={project.id==='moving-in-melaka'&&originDepartment==='video'?'Melaka Promo Videos':project.name} discipline={discipline}/>} 
 {project.id==='pokepals'&&<a className="solid-button prototype-link" href="https://www.figma.com/proto/mvIGoYGNQwmP02NclDqPwS?node-id=1-3" target="_blank" rel="noreferrer">Explore interactive prototype <ArrowUpRight size={16}/></a>}
 <section className="project-findings"><div className="eyebrow">PROJECT HIGHLIGHTS</div><h2>{headings[discipline]?.[0]||'Project overview'}</h2><div className="insight-grid">{bulletPoints.map(([heading,detail])=><article key={heading} className="insight"><h3>{heading}</h3><p>{detail}</p></article>)}</div></section>
 <section className="process-detail"><div><div className="eyebrow">PROCESS & CONTRIBUTION</div><h2>What I worked on</h2></div><div><p>{project.contribution}</p></div></section>
 <section className="process-detail end-section"><div><div className="eyebrow">PROJECT CONTEXT</div><h2>About the work</h2></div><div><p>{project.summary}</p><p className="muted">{project.status==='academic'?'An academic project or proposed concept, not a commissioned brand campaign.':'A student-led project.'}</p></div></section>
 </main><footer className="case-footer"><button onClick={onBack}><ArrowLeft size={16}/> Return to {originDepartment?getDepartment(originDepartment)?.short:'Selected Work'}</button><button onClick={()=>onOpenRelated()}>More work <ArrowRight size={16}/></button></footer></div>;
}