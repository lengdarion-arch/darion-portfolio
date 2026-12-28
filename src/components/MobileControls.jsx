import React,{useState,useEffect} from 'react'
import {Maximize,Minimize,ChevronRight} from 'lucide-react'
import {departments,forDepartment,getDepartment} from '../data/projects'

const landscape='(orientation:landscape) and (max-height:600px), (orientation:landscape) and (pointer:coarse)'

export function FullScreen(){
 const [supported,setSupported]=useState(false)
 const [active,setActive]=useState(false)
 const [message,setMessage]=useState('')
 useEffect(()=>{
 const mode=matchMedia(landscape)
 const sync=()=>{
 setSupported(Boolean(document.fullscreenEnabled||document.webkitFullscreenEnabled))
 setActive(Boolean(document.fullscreenElement||document.webkitFullscreenElement))
 setMessage('')
 }
 sync()
 mode.addEventListener('change',sync)
 document.addEventListener('fullscreenchange',sync)
 document.addEventListener('webkitfullscreenchange',sync)
 return ()=>{
 mode.removeEventListener('change',sync)
 document.removeEventListener('fullscreenchange',sync)
 document.removeEventListener('webkitfullscreenchange',sync)
 }
 },[])
 async function toggle(){
 try{
 const el=document.documentElement
 if(active)await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
 else await (el.requestFullscreen||el.webkitRequestFullscreen).call(el)
 }catch{setMessage('Full screen unavailable in this browser.')}
 }
 if(!supported)return null
 return <button className="phone-full" aria-label={active?'Exit full screen':'Full screen'} onClick={toggle}>
 {active?<Minimize size={18}/>:<Maximize size={18}/>}
 <span>{active?'Exit':'Full screen'}</span>
 {message&&<small role="status">{message}</small>}
 </button>
}

export function TouchList({room,choose}){
 const items=room?forDepartment(room):departments
 return <section className="phone-list" aria-label={room?'Projects in this room':'Departments'}>
 <h2>{room?getDepartment(room).name:'Departments'}</h2>
 {items.map(({id,name},i)=><button key={id} onClick={()=>choose(id)}>
 <span>{String(i+1).padStart(2,'0')}</span>{room==='video'&&id==='moving-in-melaka'?'Melaka Promo Videos':name}<ChevronRight size={17}/>
 </button>)}
 {!room&&<div className="phone-personal">{['about','resume','contact'].map((id,i)=><button key={id} onClick={()=>choose(id)}>{['About me','Résumé','Contact'][i]}</button>)}</div>}
 </section>
}

// The scene stays mounted when the device rotates, preserving lights, channels and drawers.
const centres={hub:.50,ux:.61,photo:.59,ad:.65,research:.50,graphic:.67,video:.50}
export function Camera({room='hub',children}){
 const view=React.useRef(null),gesture=React.useRef(null)
 const [fit,setFit]=useState(false), [detail,setDetail]=useState(false)
 React.useLayoutEffect(()=>{
   const el=view.current,svg=el.querySelector('svg')
   el.classList.toggle('economy',navigator.hardwareConcurrency<=4||navigator.deviceMemory<=2)
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   let visible=true
   const sync=()=>{
     const pause=document.hidden||!visible||motion.matches
     svg.toggleAttribute('data-asleep',pause)
     el.classList.toggle('paused',pause)
     if(pause)svg.pauseAnimations?.()
     else svg.unpauseAnimations?.()
   }
   let width=-1
   const resize=new ResizeObserver(()=>{
     if(el.clientWidth===width)return
     width=el.clientWidth
     el.scrollLeft=fit?0:el.scrollWidth*centres[room]-width/2
   })
   resize.observe(el);resize.observe(svg)
   const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
   observer.observe(svg)
   motion.addEventListener('change',sync)
   document.addEventListener('visibilitychange',sync)
   sync()
   return ()=>{observer.disconnect();resize.disconnect();motion.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
 },[room,fit,detail])
 return <>
 <div data-room-view={room} className={'scene-camera'+(fit?' fit':detail?' detail':'')} ref={view}
 onPointerDownCapture={e=>{gesture.current={x:e.clientX,y:e.clientY}}}
 onPointerMoveCapture={e=>{const g=gesture.current;if(g&&Math.hypot(g.x-e.clientX,g.y-e.clientY)>9)g.moved=true}}
 onPointerCancelCapture={()=>{gesture.current=null}}
 onClickCapture={e=>{if(e.detail&&gesture.current?.moved){e.preventDefault();e.stopPropagation()}gesture.current=null}}>
 {children}
 </div>
 <div className="camera-strip">
 <span>{fit?'Full view':'↔  Swipe to explore'}</span>
 <button aria-pressed={detail} onClick={()=>{setDetail(!detail);setFit(false)}}>{detail?'Reset':'Detail +'}</button>
 <button aria-pressed={fit} onClick={()=>{setFit(!fit);setDetail(false)}}>{fit?'Reset':'Whole room'}</button>
 </div>
 </>
}
