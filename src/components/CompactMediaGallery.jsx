import React,{useRef,useState} from 'react';
import {Images,Film,ChevronLeft,ChevronRight,Expand} from 'lucide-react';
import Viewer,{swipe} from './Viewer';

export default function CompactMediaGallery({media=[],title}){
 const images=media.filter(m=>m.type==='image'),videos=media.filter(m=>m.type==='video');
 const [mode,setMode]=useState('image'),[imageIndex,setImageIndex]=useState(0),[videoIndex,setVideoIndex]=useState(0),[expanded,setExpanded]=useState(false);
 const items=mode==='image'?images:videos,index=mode==='image'?imageIndex:videoIndex,setIndex=mode==='image'?setImageIndex:setVideoIndex,current=items[index],start=useRef(null);
 const move=delta=>setIndex(i=>(i+delta+items.length)%items.length);
 const changeMode=next=>{setExpanded(false);setMode(next)};
 return <section className="gallery compact-media-gallery" aria-label={title+' media showcase'}>
  <div className="compact-media-tabs" role="group" aria-label="Media type">
    <button type="button" aria-pressed={mode==='image'} onClick={()=>changeMode('image')}><Images size={16}/> Images <span>{images.length}</span></button>
    <button type="button" aria-pressed={mode==='video'} onClick={()=>changeMode('video')}><Film size={16}/> Videos <span>{videos.length}</span></button>
  </div>
  {current&&<><div className="compact-media-stage" {...(mode==='image'?swipe(start,move):{})}>
    {mode==='image'?<><img src={current.src} alt={current.alt||current.caption||title} decoding="async"/><button className="expand-button" aria-label="Enlarge image" onClick={()=>setExpanded(true)}><Expand size={17}/></button></>:<video key={current.src} controls playsInline preload="none" poster={current.poster} aria-label={current.caption} src={current.src}/>}
  </div>
  <div className="compact-media-controls">
    <button type="button" onClick={()=>move(-1)} aria-label={'Previous '+mode} disabled={items.length<2}><ChevronLeft size={20}/></button>
    <select aria-label={mode==='image'?'Choose an image':'Choose a video'} value={index} onChange={e=>setIndex(Number(e.target.value))}>{items.map((m,i)=><option key={m.src} value={i}>{i+1}. {m.caption||title}</option>)}</select>
    <button type="button" onClick={()=>move(1)} aria-label={'Next '+mode} disabled={items.length<2}><ChevronRight size={20}/></button>
  </div>
  <div className="compact-media-caption"><span>{current.caption}</span><small>{index+1} / {items.length}</small></div>
  {mode==='image'&&<div className="filmstrip compact-media-filmstrip">{images.map((m,i)=><button key={m.src} className={'filmstrip-item '+(i===imageIndex?'selected':'')} type="button" aria-current={i===imageIndex?'true':undefined} aria-label={m.caption} onClick={()=>setImageIndex(i)}><img src={m.thumbnail||m.src} alt="" loading="lazy"/></button>)}</div>}
  </>}
  {expanded&&mode==='image'&&current&&<Viewer close={()=>setExpanded(false)} move={images.length>1?move:null} caption={current.caption}><img src={current.full||current.src} alt={current.alt||current.caption}/></Viewer>}
 </section>
}
