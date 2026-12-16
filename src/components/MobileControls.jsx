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
 <span>{String(i+1).padStart(2,'0')}</span>{name}<ChevronRight size={17}/>
 </button>)}
 {!room&&<div className="phone-personal">{['about','resume','contact'].map((id,i)=><button key={id} onClick={()=>choose(id)}>{['About me','Résumé','Contact'][i]}</button>)}</div>}
 </section>
}
