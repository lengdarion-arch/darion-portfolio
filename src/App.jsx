import {VinylProvider,useMusic} from './components/Vinyl';
import React,{useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,BriefcaseBusiness,RotateCcw,VolumeX,X,Menu,Play,Mail,Phone,Download,Info} from 'lucide-react';
import OfficeWorld,{Definitions,Artwork} from './rooms/OfficeWorld';
import {byId,departments,getDepartment} from './data/projects';
const ProjectPage=React.lazy(()=>import('./components/ProjectPage'));
const Directory=React.lazy(()=>import('./components/Directory'));
const OfficeMap=React.lazy(()=>import('./components/OfficeMap'));
import {FullScreen,TouchList,Camera} from './components/MobileControls';
import './styles/mobile.css';
import './styles/navigation.css';
const objectMap={ux:'draft',photo:'camera',ad:'noticeboard',research:'filingcabinet',graphic:'sketchbook',video:'television',about:'portrait',resume:'resume',contact:'phone'};
const officeTabs=[
 ['about','About Me'],['graphic','Graphic Design'],['ad','Advertising'],['ux','UX & Interactive Design'],
 ['research','Research & Strategy'],['photo','Photography'],['video','Video & Content']
];
function OfficeNavigation({active,onNavigate}){
 const [expanded,setExpanded]=useState(false);
 const navRef=useRef(null),toggleRef=useRef(null);
 useEffect(()=>{
   if(!expanded)return;
   const outside=e=>{if(!navRef.current?.contains(e.target))setExpanded(false)};
   document.addEventListener('pointerdown',outside);
   return ()=>document.removeEventListener('pointerdown',outside);
 },[expanded]);
 useEffect(()=>setExpanded(false),[active]);
 const choose=id=>{setExpanded(false);onNavigate(id)};
 const activeLabel=officeTabs.find(([id])=>id===active)?.[1]||'Office';
 return <nav className="office-navigation" aria-label="Portfolio navigation" ref={navRef}
   onKeyDown={e=>{if(e.key==='Escape'&&expanded){e.preventDefault();setExpanded(false);toggleRef.current?.focus()}}}>
   <button className="office-home-tab" aria-current={active==='hub'?'page':undefined} onClick={()=>choose('hub')}>Office</button>
   <button className="office-menu-toggle" ref={toggleRef} aria-expanded={expanded} aria-controls="office-room-tabs" onClick={()=>setExpanded(v=>!v)}>
     <span>{active==='hub'?'Explore rooms':activeLabel+' · Explore'}</span>{expanded?<X size={18}/>:<Menu size={18}/>}
   </button>
   <div id="office-room-tabs" className={'office-room-tabs'+(expanded?' is-open':'')}>
     {officeTabs.map(([id,label])=><button key={id} aria-current={active===id?'page':undefined} onClick={()=>choose(id)}>{label}</button>)}
   </div>
 </nav>
}
function Intro({onEnter,onSkip,exiting}){const [pulled,setPulled]=useState(false),[lit,setLit]=useState(false),[ready,setReady]=useState(false),[drag,setDrag]=useState(0);const start=useRef(null);const readyTimer=useRef(), skipTimer=useRef();useEffect(()=>()=>{clearTimeout(readyTimer.current);clearTimeout(skipTimer.current)},[]);const ignite=()=>{if(ready){onEnter();return}if(lit)return;setLit(true);readyTimer.current=window.setTimeout(()=>setReady(true),window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:1400)};const pull=()=>{if(pulled||exiting)return;setPulled(true);setDrag(70);skipTimer.current=window.setTimeout(onSkip,window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:420)};return <div className={`intro-cover ${exiting?'exiting':''} ${pulled?'cord-pulled':''} ${lit?'cover-lit':''}`} aria-label="Portfolio introduction"><svg viewBox="0 0 1000 625" role="img" aria-label="Portfolio title revealing a sunset sky"><defs><linearGradient id="cover-sunset-gradient" x2="0" y2="1"><stop stopColor="#42385e"/><stop offset=".36" stopColor="#ad607b"/><stop offset=".53" stopColor="#f6ac75"/><stop offset="1" stopColor="#c45f55"/></linearGradient><clipPath id="letter-mask"><text x="500" y="325" fill="white" fontFamily="Arial,sans-serif" fontSize="140" fontWeight="900" textAnchor="middle" textLength="925" lengthAdjust="spacingAndGlyphs">PORTFOLIO</text></clipPath></defs><g clipPath="url(#letter-mask)" className="cover-sunset"><rect width="1000" height="625" fill="url(#cover-sunset-gradient)"/><circle cx="760" cy="285" r="105" fill="#ffd29a"/><g className="cover-clouds far" fill="#ffe1c1">{[-300,0,300,600,900,1200].map((x,i)=><path key={x} transform={`translate(${x} ${225+i%2*24})`} d="M0 36Q18 12 65 18Q98-9 145 15Q195 3 222 27Q260 21 290 43Q150 56 0 36Z"/>)}</g><g className="cover-clouds near" fill="#634765" opacity=".94">{[-300,0,300,600,900,1200].map((x,i)=><path key={x} transform={`translate(${x} ${280+i%2*25})`} d="M0 36Q25 15 80 22Q110-7 165 12Q225 0 260 27Q270 15 300 43V62H0Z"/>)}</g></g><text className="bulb-letters" x="500" y="325" fill="none" stroke="#f3e3bf" strokeWidth="4.5" strokeDasharray="1 11" strokeLinecap="round" fontFamily="Arial,sans-serif" fontSize="140" fontWeight="900" textAnchor="middle" textLength="925" lengthAdjust="spacingAndGlyphs">PORTFOLIO</text><text x="500" y="171" textAnchor="middle" fontSize="24" letterSpacing="9" fill="#bca07d">DARION LENG</text></svg><button className="rocker-switch" aria-label={ready?"Enter office":"Switch on the office lights"} aria-pressed={ready?undefined:lit} disabled={exiting||(lit&&!ready)} onClick={ignite}>{ready?<span className="cover-play">▶</span>:<span className="switch-plate"><span className="switch-toggle"/></span>}</button><button className="pull-cord impatient-cord" aria-label="Express mode: skip to all projects" style={{'--cord-extension':drag+'px'}} onPointerDown={e=>{start.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(start.current!==null)setDrag(Math.max(0,Math.min(110,e.clientY-start.current)))}} onPointerUp={e=>{const distance=start.current===null?0:e.clientY-start.current;start.current=null;if(distance>24)pull();else setDrag(0)}} onPointerCancel={()=>{start.current=null;setDrag(0)}} onClick={pull} disabled={exiting||pulled}><span className="cord-line"/><span className="cord-grip"/><span className="impatient-label">EXPRESS MODE<small>Tap or pull for projects</small></span></button><p style={{position:'absolute',bottom:'5%',left:0,right:0,textAlign:'center',color:'#f3e3bf',letterSpacing:'.12em',fontSize:'clamp(10px,1.3vw,14px)',pointerEvents:'none'}}>{ready?"PRESS PLAY TO ENTER THE OFFICE":lit?"LIGHTING UP…":"SWITCH ON THE LIGHTS TO EXPLORE"}</p></div>}
function OfficeCord({onPull,department=false}){const timer=useRef();useEffect(()=>()=>clearTimeout(timer.current),[]);const start=useRef(null),[drag,setDrag]=useState(0),[pulled,setPulled]=useState(false);const pull=()=>{if(pulled)return;setPulled(true);setDrag(70);timer.current=window.setTimeout(onPull,window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:420)};return <button className={department?"office-impatient-cord room-express-cord":"office-impatient-cord"} style={{pointerEvents:"auto",position:'absolute',top:0,right:'6%',zIndex:5,background:'transparent',border:0,color:'#f3e3bf',cursor:pulled?'default':'grab',touchAction:'none',userSelect:'none'}} aria-label={department?"Express Mode: skip to room projects":"Express Mode: skip to all projects"} disabled={pulled} onPointerDown={e=>{start.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(start.current!==null)setDrag(Math.max(0,Math.min(110,e.clientY-start.current)))}} onPointerUp={e=>{const d=start.current===null?0:e.clientY-start.current;start.current=null;if(d>24)pull();else setDrag(0)}} onPointerCancel={()=>{start.current=null;setDrag(0)}} onClick={pull}><span style={{display:'block',height:(department?12:65)+drag,width:2,background:'#bda16b',margin:'auto',transition:start.current===null?'height .2s ease':'none'}}/><span style={{width:25,height:department?70:112,borderRadius:8,background:'linear-gradient(90deg,#bda57c,#f0dfbd 45%,#c7ad85)',border:'1px solid #e0bc82',boxShadow:'2px 4px 7px #21180f88',margin:'auto',display:'grid',placeItems:'center',color:'#65452e',fontSize:department?8:10,fontWeight:700,letterSpacing:'.02em',whiteSpace:'nowrap',writingMode:'vertical-rl'}}>Express Mode</span><span className="impatient-label office-skip-label" style={department?{top:85}:undefined}>EXPRESS MODE<small>{department?"Tap or pull for projects":"Tap or pull for projects"}</small></span></button>}
function Spotlight({focus,onBack,onExplore}){let d=focus.kind==='department'?getDepartment(focus.id):byId[focus.id];let artwork=focus.kind==='department'?<svg viewBox="-210 -190 420 380" preserveAspectRatio="xMidYMid meet" aria-label={`${d.name} object`}><Definitions/><use href={`#${objectMap[focus.id]}`} transform="scale(.92)"/></svg>:<Artwork id={focus.id}/>;return <div className="spotlight-page"><div className="spotlight-cone"/><button className="focus-back" onClick={onBack}><ArrowLeft size={16}/> Back</button><div className="spotlight-object" key={`${focus.kind}-${focus.id}`}>{artwork}</div><div className="focus-information"><h2>{focus.kind==='project'&&focus.id==='moving-in-melaka'&&focus.department==='video'?'Melaka Promo Videos':d.name}</h2><p>{focus.kind==='department'?d.description:d.summary}</p><button className="solid-button" onClick={onExplore}>{focus.kind==='department'?'Explore department':'View project'} <ArrowRight size={16}/></button></div></div>}
function Personal({type,onBack,onOpen}){
 const portrait=import.meta.env.BASE_URL+'media/profile/darion-leng.webp';
 const bio=[
 "I am currently a Year 2 Media, Arts & Design student at Singapore Polytechnic, specialising in Digital Media & Communications.",
 "I enjoy exploring how words, visuals and creative ideas come together to communicate a message. I am particularly interested in researching different subjects, understanding diverse perspectives and finding creative ways to express ideas.",
 "Throughout my studies, I have gained experience in creative copywriting, consumer research, strategic planning, visual communication and user experience (UX) design. My academic projects have ranged from analysing consumer behaviour and exploring Singapore's cultural heritage to developing mock brand campaigns, conceptualising social awareness initiatives and designing user-centred experiences.",
 "I have developed practical skills in Canva, Figma, Adobe Photoshop and Adobe Illustrator, applying them to campaign visuals, brand assets and interactive digital experiences. My experience in photography, video editing and data analysis also allows me to approach projects from both analytical and creative perspectives.",
 "Outside of my studies, I enjoy exploring various genres of music, television series, films and video games, from mainstream favourites to independent works, both old and new (old's still gold). I believe that we sometimes need to look back before looking forward. Exposure to different media, styles and perspectives broadens my creative outlook, inspires my work and helps me approach ideas with greater authenticity and depth.",
 "I look forward to exploring different creative disciplines, refining my skills and gaining new perspectives through opportunities within the media and communications industry."
 ];
 return <div className={'personal-page profile-page profile-'+type} key={type}>
 <div className="profile-toolbar"><button className="back-link" onClick={onBack}><ArrowLeft size={17}/> Back</button><nav aria-label="Personal information"><button aria-current={type==='about'?'page':undefined} onClick={()=>onOpen('about')}>About Me</button><button aria-current={type==='resume'?'page':undefined} onClick={()=>onOpen('resume')}>Résumé</button><button aria-current={type==='contact'?'page':undefined} onClick={()=>onOpen('contact')}>Contact</button></nav></div>
 {type==='about'?<main className="profile-shell">
 <aside className="profile-identity"><img className="profile-portrait" src={portrait} alt="Portrait of Darion Leng" width="1254" height="1254"/><div className="profile-identity-copy"><h1>Darion Leng</h1><p>Budding Content Writer</p><span>Digital Media &amp; Communications<br/>Singapore Polytechnic</span><button className="solid-button" onClick={()=>onOpen('contact')}>Get in touch <ArrowRight size={16}/></button></div></aside>
 <article className="profile-bio"><h2>About Me</h2><p className="profile-intro">{bio[0]}</p><p>{bio[1]}</p><section><h3>Experience &amp; Skills</h3><p>{bio[2]}</p><p>{bio[3]}</p></section><section><h3>Beyond the Classroom</h3><p>{bio[4]}</p><p>{bio[5]}</p></section></article>
 </main>:type==='resume'?<main className="profile-resume"><div className="resume-heading"><h1>Résumé</h1><a className="solid-button resume-download" href={import.meta.env.BASE_URL+"media/profile/darion-leng-resume.pdf"} download="Darion_Leng_Resume.pdf"><Download size={18}/> Download PDF</a></div><a className="resume-preview" href={import.meta.env.BASE_URL+"media/profile/darion-leng-resume.webp"} target="_blank" rel="noopener noreferrer" aria-label="Open full-size résumé"><img src={import.meta.env.BASE_URL+"media/profile/darion-leng-resume.webp"} alt="Darion Leng’s résumé: education, core skills, relevant experience, selected projects, awards and achievements" width="1414" height="2000"/></a></main>:<main className="profile-contact-shell"><div className="contact-portrait" aria-hidden="true" style={{display:"grid",placeItems:"center",background:"#453529",color:"#ead3a3",boxShadow:"inset 0 0 0 6px #453529,inset 0 0 0 7px #b99a68"}}><svg viewBox="0 0 120 120" width="78%" height="78%" fill="none"><rect x="17" y="34" width="86" height="56" rx="3" stroke="currentColor" strokeWidth="2.5"/><path d="M18 36L60 67L102 36M18 88L45 57M102 88L75 57" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M43 22H77M49 16H71" stroke="currentColor" strokeWidth="1.5" opacity=".65"/><path d="M43 101H77" stroke="currentColor" strokeWidth="1.5" opacity=".65"/></svg></div><div><h1>Contact</h1><p>Darion Leng</p><p className="contact-intro">For internship opportunities, collaborations or enquiries about my work, feel free to get in touch.</p><a className="contact-link" href="mailto:lengdarion@gmail.com"><span className="contact-icon"><Mail size={20}/></span><span><strong>Email</strong><small>lengdarion@gmail.com</small></span><ArrowUpRight size={20}/></a><a className="contact-link" href="tel:+6588369752"><span className="contact-icon"><Phone size={20}/></span><span><strong>Phone</strong><small>+65 8836 9752</small></span><ArrowUpRight size={20}/></a><a className="contact-link" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/darion-leng/"><span className="linkedin-mark" aria-hidden="true">in</span><span><strong>LinkedIn</strong><small>Darion Leng</small></span><ArrowUpRight size={20}/></a></div></main>}
 </div>
}
export default function App(){return <VinylProvider><Portfolio/></VinylProvider>}
function Portfolio(){
 const music=useMusic();
 const guideRef=useRef(null);
 const [spotifyReturn]=useState(()=>{try{const raw=sessionStorage.getItem('office.spotify.return');sessionStorage.removeItem('office.spotify.return');const v=JSON.parse(raw);return v?.office&&Date.now()-v.savedAt<600000?v.office:null}catch{return null}});
 const [page,setPage]=useState(spotifyReturn?.page||'hub'),[intro,setIntro]=useState(spotifyReturn?.intro??true),[introLift,setIntroLift]=useState(false),[directoryDrop,setDirectoryDrop]=useState(false),[room,setRoom]=useState(spotifyReturn?.room??null),[focus,setFocus]=useState(spotifyReturn?.focus??null),[project,setProject]=useState(spotifyReturn?.project??null),[projectOrigin,setProjectOrigin]=useState(spotifyReturn?.projectOrigin||'quick'),[quickOrigin,setQuickOrigin]=useState(spotifyReturn?.quickOrigin||'hub'),[quickFilter,setQuickFilter]=useState(spotifyReturn?.quickFilter||'all'),[person,setPerson]=useState(spotifyReturn?.person??null),[personOrigin,setPersonOrigin]=useState(spotifyReturn?.personOrigin||'hub'),[musicTip,setMusicTip]=useState(false);
 const scrollRef=useRef(0);
 const frameRef=useRef(null);
 useEffect(()=>{if(intro||page==='map')return;const el=frameRef.current;el?.focus({preventScroll:true})},[page,intro]);
 const liftTimer=useRef();useEffect(()=>()=>clearTimeout(liftTimer.current),[])
 const enter=()=>{if(introLift)return;setIntroLift(true);setPage('hub');setIntro(true);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;liftTimer.current=window.setTimeout(()=>setIntro(false),reduced?0:850)};
 const indexMemory=useRef(null)
 const quick=(from='hub',filter='all',drop=false)=>{indexMemory.current=null;setDirectoryDrop(drop);setQuickOrigin(from);setQuickFilter(filter);setPage('quick');setIntro(false)};
 const [fromMap,setFromMap]=useState(Boolean(spotifyReturn?.fromMap));
 // Keep serializable navigation snapshots so browser Forward restores the original context.
 const restoring=useRef(false), lastRoute=useRef(null)
 React.useLayoutEffect(()=>{
   const restore=({state})=>{
     const saved=state?.office
     if(!saved||state.viewer||document.querySelector('dialog[open]'))return
     clearTimeout(liftTimer.current)
     restoring.current=true
     setIntroLift(false);setDirectoryDrop(false);setMusicTip(false)
     setPage(saved.page);setIntro(saved.intro);setRoom(saved.room);setFocus(saved.focus)
     setProject(saved.project);setProjectOrigin(saved.projectOrigin);setQuickOrigin(saved.quickOrigin)
     setQuickFilter(saved.quickFilter);setPerson(saved.person);setPersonOrigin(saved.personOrigin);setFromMap(saved.fromMap)
   }
   window.addEventListener('popstate',restore)
   return ()=>window.removeEventListener('popstate',restore)
 },[])
 React.useLayoutEffect(()=>{
   const office={page,intro,room,focus,project,projectOrigin,quickOrigin,quickFilter,person,personOrigin,fromMap}
   const key=JSON.stringify([page,intro,page==='focus'&&focus,page==='room'&&room,page==='person'&&person,page==='project'&&project])
   if(!restoring.current){
     const replace=!lastRoute.current||key===lastRoute.current
     const previous=lastRoute.current
     history[replace?'replaceState':'pushState']({office,previous},'')
   }
   restoring.current=false
   lastRoute.current=key
 },[page,intro,room,focus,project,person,fromMap,quickOrigin,quickFilter,projectOrigin,personOrigin])
 const showMap=()=>setPage('map');
 const selectObject=id=>{if(id==='map'){setPage('map');return}if(id==='music'){return}if(['about','resume','contact'].includes(id)){openPersonal(id,page);return}setFromMap(false);setFocus({kind:'department',id});setPage('focus')};
 const selectProject=id=>{setFocus({kind:'project',id,department:room});setPage('focus')};
 const explore=()=>{if(focus?.kind==='department'){setRoom(focus.id);setPage('room')}else if(focus?.kind==='project'){openProject(focus.id,'room',room)}};
 const openProject=(id,from='quick',department=null)=>{if(!byId[id])return;setProject({id,department:department&&byId[id].categories.includes(department)?department:null});setProjectOrigin(from);scrollRef.current=window.scrollY;setPage('project')};
 const openPersonal=(id,from=page)=>{setPerson(id);setPersonOrigin(from);setPage('person')};
 const back=()=>{
   const last=history.state?.previous
   const target=page==='person'?personOrigin:page==='focus'?(focus.kind==='project'?'room':fromMap?'map':'hub'):page==='quick'?quickOrigin:page==='project'?projectOrigin:page==='map'?'hub':null
   if(last&&target&&JSON.parse(last)[0]===target){history.back();return}
   if(page==='focus')setPage(focus?.kind==='department'?(fromMap?'map':'hub'):'room');else if(page==='project')setPage(projectOrigin);else if(page==='person')setPage(personOrigin);else if(page==='map'){setFromMap(false);setRoom(null);setPage('hub')}else if(page==='quick'){if(quickOrigin==='cover'){setPage('hub');setIntroLift(false);setIntro(true);setDirectoryDrop(false)}else setPage(quickOrigin)}else if(page==='room'){if(fromMap)showMap();else{setRoom(null);setPage('hub')}}else setPage('hub')};
 useEffect(()=>{const fn=e=>{if(!document.querySelector('dialog[open]')&&!e.defaultPrevented&&e.key==='Escape'&&!document.fullscreenElement&&!document.webkitFullscreenElement){if(intro){enter();return}if(page!=='hub')back()}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[intro,page,focus,projectOrigin,quickOrigin,room,personOrigin,fromMap]);
 useEffect(()=>{if(page!=='project')window.scrollTo?.(0,0);setMusicTip(false)},[page]);
 const currentProject=project&&byId[project.id];
 const activeSection=intro?'hub':page==='person'?'about':page==='project'?(project?.department||room):page==='focus'?(focus?.kind==='department'?focus.id:room):page==='room'?room:page==='quick'&&quickFilter!=='all'?quickFilter:'hub';
 const navigateTop=id=>{
   clearTimeout(liftTimer.current);setIntro(false);setIntroLift(false);setDirectoryDrop(false);
   if(id==='about'){
     if(!intro&&page==='person'&&person==='about')return;
     openPersonal('about',intro?'hub':page==='person'?personOrigin:page);
     return;
   }
   setFromMap(false);setFocus(null);setProject(null);setPerson(null);
   if(id==='hub'){setRoom(null);setPage('hub');return}
   if(getDepartment(id)){setRoom(id);setPage('room')}
 };
 return <div className="app-root" data-view={intro?"intro":page}><div className="office-shell">{!intro&&<OfficeNavigation active={activeSection} onNavigate={navigateTop}/>}<div className="portfolio-frame" ref={frameRef} tabIndex={-1} aria-label="Creative portfolio">
 <React.Suspense fallback={<div className="tuning" role="status">Tuning in…</div>}>
 {page==='hub'&&(!intro||introLift)&&<div className="scene-panel hub-panel" inert={intro?true:undefined}><Camera><OfficeWorld onObject={selectObject}/></Camera><OfficeCord onPull={()=>quick('hub','all',true)}/><nav className="hub-rail" aria-label="Office navigation"><button onClick={()=>setPage('map')}><Menu size={16}/> Office directory</button><span className="scene-hint">Hover over an object to explore</span><button className="hub-all-work" onClick={()=>quick('hub','all')}><BriefcaseBusiness size={16}/> All work</button><button className="portfolio-guide-button" onClick={()=>guideRef.current?.showModal()}><Info size={15}/> Portfolio guide</button><button className="cover-return-button" aria-label="Back to cover" onClick={()=>{setIntroLift(false);setIntro(true)}}><RotateCcw size={15}/> Back to cover</button></nav><TouchList choose={selectObject}/></div>}
 {page==='room'&&<div className="scene-panel" key={room}><Camera room={room}><OfficeWorld department={room} onProject={selectProject} onObject={selectObject}/></Camera><div className="room-express-overlay" style={{position:"absolute",top:0,right:0,width:"min(130px,18%)",height:"42%",zIndex:40,pointerEvents:"none"}}><OfficeCord department onPull={()=>quick("room",room,true)}/></div><nav className="room-navbar od-room-nav" aria-label="Department navigation"><button onClick={()=>{setRoom(null);setFromMap(false);setPage('hub')}}><ArrowLeft size={15}/> Main office</button><button onClick={()=>{setFromMap(true);showMap()}}>Office directory</button><button onClick={()=>quick('room',room)}><Menu size={15}/> Room projects</button></nav><TouchList room={room} choose={selectProject}/></div>}
 {page==='map'&&<OfficeMap lastRoom={fromMap?room:null} onClose={()=>{setRoom(null);setFromMap(false);setPage('hub')}} onChoose={id=>{setFromMap(true);setRoom(id);setFocus({kind:'department',id});setPage('focus')}} onQuick={()=>quick('map','all')}/>}
 {page==='focus'&&<Spotlight focus={focus} onBack={back} onExplore={explore}/>}
 {page==='quick'&&<div className={directoryDrop?'directory-drop':'directory-wrap'}><Directory memory={indexMemory} key={quickFilter} initialFilter={quickFilter} backLabel={quickOrigin==='cover'?'Back':quickOrigin==='room'?'Return to room':quickOrigin==='map'?'Return to directory':'Return to office'} onBack={back} onSelect={(id,f)=>openProject(id,'quick',f)} onPerson={id=>openPersonal(id,'quick')}/></div>}
 {page==='project'&&currentProject&&<ProjectPage key={currentProject.id} project={currentProject} originDepartment={project.department} onBack={back} onOpenRelated={()=>quick('project','all')}/>}
 {page==='person'&&<Personal type={person} onBack={back} onOpen={id=>openPersonal(id,personOrigin)}/>}
 </React.Suspense>
 <dialog ref={guideRef} className="portfolio-guide" aria-labelledby="portfolio-guide-title" onClick={event=>{if(event.target===event.currentTarget)guideRef.current?.close()}}>
 <header><h2 id="portfolio-guide-title">About this portfolio</h2><button className="guide-close" aria-label="Close portfolio guide" onClick={()=>guideRef.current?.close()} autoFocus><X size={20}/></button></header>
 <p>This portfolio is designed as an interactive creative office. Each of its six rooms represents a different creative discipline and contains selected projects.</p>
 <section><h3>Explore the office</h3><p>Click or tap objects and framed artwork to discover projects. Use the top navigation or Office directory to move between rooms.</p></section>
 <section><h3>Prefer a quicker visit?</h3><p>Select All work or pull an Express Mode cord to browse projects directly, without entering each room. In every case study, expand the process sections to learn more about the work.</p></section>
 <section><h3>Personal information</h3><p>Visit About Me to read my background, view or download my résumé, and find my contact details.</p></section>
 <p className="guide-note">You can also interact with room objects, lighting and music controls as you explore. These are optional.</p>
 <button className="guide-done" onClick={()=>guideRef.current?.close()}>Continue exploring <ArrowRight size={16}/></button>
 </dialog>
 {intro&&<Intro exiting={introLift} onEnter={enter} onSkip={()=>quick("cover","all",true)}/>}
 
 {['hub','room','map'].includes(page)&&<FullScreen/>}
 {musicTip&&<div className="music-notice" role="status"><span>Music controls are ready for a licensed track. No audio file has been added yet.</span><button aria-label="Dismiss message" onClick={()=>setMusicTip(false)}><X size={15}/></button></div>}
 </div><div className="below-frame"><span>© Darion Leng · Creative portfolio</span><span>Immersive office <span className="tiny-divider">/</span> Quick navigation</span></div></div></div>;
}