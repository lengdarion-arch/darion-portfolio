import React,{useLayoutEffect,useRef} from 'react'
import {createPortal} from 'react-dom'

export function swipe(start,move){
 return {
   onTouchStart:e=>{start.current=e.touches.length===1?e.touches[0]:null},
   onTouchCancel:()=>{start.current=null},
   onTouchEnd:e=>{
     const origin=start.current
     start.current=null
     if(!origin||e.touches.length)return
     const dx=e.changedTouches[0].clientX-origin.clientX
     const dy=e.changedTouches[0].clientY-origin.clientY
     if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.6)move(dx<0?1:-1)
   }
 }
}
export default function Viewer({children,caption,move,close}){
 const dialog=useRef(null),start=useRef(null)
 const dismiss=()=>history.state?.viewer?history.back():close()
 useLayoutEffect(()=>{
   const node=dialog.current
   node.showModal()
   history.pushState({...history.state,viewer:true},'')
   const onBack=()=>close()
   window.addEventListener('popstate',onBack)
   return ()=>{window.removeEventListener('popstate',onBack);node.close()}
 },[])
 return createPortal(<dialog ref={dialog} className="office-viewer" aria-label={caption||'Project image'}
 onCancel={e=>{e.preventDefault();dismiss()}}
 onKeyDown={e=>{if(move&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
 <button onClick={dismiss}>Close ×</button>
 <div className="viewer-image" {...(move?swipe(start,move):{})}>{children}</div>
 <footer>{move&&<button aria-label="Previous photo" onClick={()=>move(-1)}>←</button>}<span>{caption}</span>{move&&<button aria-label="Next photo" onClick={()=>move(1)}>→</button>}</footer>
 </dialog>,document.body)
}
