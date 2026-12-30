import Viewer,{swipe} from './Viewer'
import React,{useEffect,useState} from 'react';
import {Images,Film,ChevronLeft,ChevronRight,Expand} from 'lucide-react';
export default function MediaGallery({media=[],title,discipline,imageHeading='Images'}){
 const pics=media.filter(m=>m.type==='image'&&(!m.category||m.category===discipline));
 const videos=media.filter(m=>m.type==='video'&&(!m.category||m.category===discipline));
 const [index,setIndex]=useState(0),[expanded,setExpanded]=useState(false),[videoIndex,setVideoIndex]=useState(0);
 useEffect(()=>{setIndex(0);setVideoIndex(0);setExpanded(false)},[title,discipline]);
 const current=pics[index], start=React.useRef(null);
 const navigate=d=>setIndex(i=>(i+d+pics.length)%pics.length);
 return <div className="gallery-stack">
 {(pics.length>0||videos.length===0)&&<section className="gallery"><div className="gallery-top"><h3><Images size={18}/> {imageHeading}</h3><span className="eyebrow">{pics.length?`${index+1} / ${pics.length}`:'Awaiting original work'}</span></div>
 {current?<><div className="gallery-stage" {...swipe(start,navigate)}><img src={current.src} alt={current.alt||current.caption||title} loading="lazy" decoding="async"/><button className="round-arrow prev" aria-label="Previous photo" onClick={()=>navigate(-1)} disabled={pics.length<2}><ChevronLeft/></button><button className="round-arrow next" aria-label="Next photo" onClick={()=>navigate(1)} disabled={pics.length<2}><ChevronRight/></button><button className="expand-button" onClick={()=>setExpanded(true)} aria-label="Enlarge image"><Expand size={16}/></button></div><div className="gallery-bottom"><p>{current.caption||current.alt||title}</p><span>{index+1} of {pics.length}</span></div>{pics.length>1&&<div className="filmstrip">{pics.map((m,i)=><button key={i} className={`filmstrip-item ${i===index?'selected':''}`} aria-label={`View image ${i+1}`} onClick={()=>setIndex(i)}><img src={m.thumbnail||m.src} alt={m.alt||`Image ${i+1}`} loading="lazy"/></button>)}</div>}</>:<div className="gallery-placeholder" aria-label="Original photographs and project images have not yet been uploaded"><Images size={38}/><p>Original images will appear here.</p><small>Media has not been uploaded to this development version.</small></div>}
 </section>}
 {videos.length>0&&<section className="gallery video-gallery"><div className="gallery-top"><h3><Film size={18}/> Videos</h3><span className="eyebrow">{videos.length} {videos.length===1?'video':'videos'}</span></div><video className={videos[videoIndex]?.portrait?"portrait-video":undefined} key={videos[videoIndex]?.src} controls preload="none" onPlay={e=>document.querySelectorAll("video").forEach(v=>{if(v!==e.currentTarget)v.pause()})} playsInline poster={videos[videoIndex]?.poster||undefined} aria-label={videos[videoIndex]?.caption||`${title} video`}><source src={videos[videoIndex]?.src}/><p>Your browser does not support embedded video playback.</p></video><div className="gallery-bottom"><p>{videos[videoIndex]?.caption||'Video'}</p><span>{videoIndex+1} of {videos.length}</span></div>{videos.length>1&&<div className="video-select">{videos.map((v,i)=><button key={i} className={i===videoIndex?'current':''} onClick={()=>setVideoIndex(i)}>{v.caption||`Video ${i+1}`}</button>)}</div>}</section>}
 {expanded&&current&&<Viewer close={()=>setExpanded(false)} move={pics.length>1?navigate:null} caption={current.caption||current.alt||title}><img src={current.full||current.src} alt={current.alt||title}/></Viewer>}
 </div>;
}
