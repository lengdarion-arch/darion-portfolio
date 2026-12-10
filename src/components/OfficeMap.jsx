import React,{useState} from 'react';
import {ArrowLeft,Map,Layers} from 'lucide-react';
import {forDepartment} from '../data/projects';
const tiles=[
 ['ux','UX Design',0,0,'#607a86','✎'],['ad','Advertising',1,0,'#a86872','✦'],['research','Research',2,0,'#53766f','▥'],
 ['photo','Photography',0,1,'#784a51','◉'],['graphic','Graphic Design',1,1,'#ae9368','▤'],['video','Video',2,1,'#476b71','▣']];
const iso=(x,y)=>[400+(x-y)*.86,70+(x+y)*.43];
const poly=(pts)=>pts.map(([x,y,z=0])=>{const [a,b]=iso(x,y);return a+','+(b-z)}).join(' ');
function Furniture({x,y,w,d,h,color='#b18b61'}){return <g pointerEvents="none"><polygon points={poly([[x,y],[x+w,y],[x+w,y+d],[x,y+d]])} fill="#182b29" opacity=".35"/><polygon points={poly([[x,y+d],[x+w,y+d],[x+w,y+d,h],[x,y+d,h]])} fill="#6c5140"/><polygon points={poly([[x+w,y],[x+w,y+d],[x+w,y+d,h],[x+w,y,h]])} fill="#493e34"/><polygon points={poly([[x,y,h],[x+w,y,h],[x+w,y+d,h],[x,y+d,h]])} fill={color} stroke="#e2cba1" strokeWidth=".8"/></g>}
function MiniRoom({id,x,y}){return <g pointerEvents="none"><Furniture x={x+8} y={y+8} w={191} d={8} h={40} color="#c6bca0"/><Furniture x={x+8} y={y+16} w={8} d={145} h={40} color="#a8b4a2"/>{[0,1].map(i=><g key={i}><Furniture x={x+29+i*86} y={y+30} w={69} d={45} h={23}/><Furniture x={x+43+i*86} y={y+39} w={36} d={15} h={id==='video'?51:35} color={id==='photo'?'#503b40':'#324e50'}/><Furniture x={x+48+i*86} y={y+88} w={30} d={28} h={13} color="#738c79"/></g>)}<Furniture x={x+150} y={y+120} w={40} d={44} h={31} color="#9b8060"/>{id==='research'&&<Furniture x={x+105} y={y+24} w={6} d={90} h={38} color="#c0c6ad"/>}{id==='graphic'&&<Furniture x={x+27} y={y+125} w={76} d={32} h={18} color="#e3d2ad"/>}</g>}
export default function OfficeMap({onClose,onChoose,onQuick}){
 const [hover,setHover]=useState(null);
 const chosen=tiles.find(t=>t[0]===hover);
 return <div className="office-map-view" role="dialog" aria-modal="true" aria-label="Office directory">
  <div className="map-top"><button onClick={onClose}><ArrowLeft size={17}/> Back to office</button><span><Map size={16}/> OFFICE DIRECTORY</span><button onClick={onQuick}><Layers size={16}/> All work</button></div>
  <svg className="office-map-svg" viewBox="-35 0 1050 625" role="group" aria-label="Isometric map of creative departments">
  <defs><pattern id="office-map-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ced8c6" opacity=".14"/></pattern></defs>
  <rect width="1000" height="625" fill="#233c3c"/><rect width="1000" height="625" fill="url(#office-map-grid)"/>
  <ellipse cx="500" cy="379" rx="340" ry="158" fill="#112a2b" opacity=".62"/>
  <polygon points={poly([[-12,28],[660,28],[660,456],[-12,456]])} fill="#8e9b85" stroke="#c6b591" strokeWidth="3"/>
  {tiles.map(([id,title,col,row,color,symbol])=>{
   const x=col*220,y=40+row*208,w=207,h=195;
   const A=iso(x,y),B=iso(x+w,y),C=iso(x+w,y+h),D=iso(x,y+h);
   const center=[(A[0]+C[0])/2,(A[1]+C[1])/2];const raise=hover===id?28:17;
   const pts=[A,B,C,D].map(v=>v.join(',')).join(' ');
   return <g key={id} className="map-tile" role="button" tabIndex="0" aria-label={'Go to '+title} onMouseEnter={()=>setHover(id)} onMouseLeave={()=>setHover(null)} onFocus={()=>setHover(id)} onBlur={()=>setHover(null)} onClick={()=>onChoose(id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onChoose(id)}}}>
    <polygon points={D.join(',')+' '+C.join(',')+' '+C[0]+','+(C[1]+raise)+' '+D[0]+','+(D[1]+raise)} fill="#304541"/>
    <polygon points={B.join(',')+' '+C.join(',')+' '+C[0]+','+(C[1]+raise)+' '+B[0]+','+(B[1]+raise)} fill="#1b3331"/>
    <polygon points={pts} fill={color} stroke="#ecdcb6" strokeWidth="3" strokeLinejoin="round"/>
    <path d={'M'+(A[0]+11)+' '+(A[1]+9)+'L'+(B[0]-13)+' '+(B[1]-9)} stroke="#f4edd8" opacity=".33" strokeWidth="3"/>
    <MiniRoom id={id} x={x} y={y}/><g visibility="hidden" transform={'translate('+center[0]+' '+(center[1]+42)+')'}>
     <rect x="-65" y="-10" width="130" height="24" rx="2" fill="#243d39" stroke="#bfae88"/>
     <text textAnchor="middle" y="6" fontSize="12" fontWeight="800" fill="#fbf1d9" paintOrder="stroke" stroke="#203b38" strokeWidth="4">{title}</text>
    </g>
   </g>;
  })}
  {tiles.map(([id,title,col,row])=>{const [x,y]=iso(col*220+103,40+row*208+175);return <g key={id} pointerEvents="none" transform={'translate('+x+' '+y+')'}><rect x="-65" y="-10" width="130" height="23" rx="2" fill="#243d39" stroke="#bfae88"/><text y="6" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fbf1d9">{title}</text></g>})}
  <path d="M479 517L500 529L521 517L500 505Z" fill="#e6d8b5"/><text x="500" y="554" textAnchor="middle" fill="#e9dfc7" fontSize="11" letterSpacing="2">MAIN OFFICE</text>
  </svg>
  <div className="map-bottom"><span>{chosen?chosen[1]:'Select a department'}</span><span>{chosen?forDepartment(chosen[0]).length+' projects':'Six departments · One portfolio'}</span></div>
 </div>;
}