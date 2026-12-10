import React,{useState} from 'react';
import {ArrowLeft,Map,Layers} from 'lucide-react';
import {forDepartment} from '../data/projects';
const tiles=[
 ['ux','UX Design',0,0,'#607a86','✎'],['ad','Advertising',1,0,'#a86872','✦'],['research','Research',2,0,'#53766f','▥'],
 ['photo','Photography',0,1,'#784a51','◉'],['graphic','Graphic Design',1,1,'#ae9368','▤'],['video','Video',2,1,'#476b71','▣']];
const iso=(x,y)=>[400+(x-y)*.86,70+(x+y)*.43];
const poly=(pts)=>pts.map(([x,y,z=0])=>{const [a,b]=iso(x,y);return a+','+(b-z)}).join(' ');
function Furniture({x,y,w,d,h,color='#b18b61'}){return <g pointerEvents="none"><polygon points={poly([[x,y],[x+w,y],[x+w,y+d],[x,y+d]])} fill="#182b29" opacity=".35"/><polygon points={poly([[x,y+d],[x+w,y+d],[x+w,y+d,h],[x,y+d,h]])} fill="#6c5140"/><polygon points={poly([[x+w,y],[x+w,y+d],[x+w,y+d,h],[x+w,y,h]])} fill="#493e34"/><polygon points={poly([[x,y,h],[x+w,y,h],[x+w,y+d,h],[x,y+d,h]])} fill={color} stroke="#e2cba1" strokeWidth=".8"/></g>}
function MiniRoom({id,x,y}){
 const F=({u,v,w,d,h,color})=><Furniture x={x+u} y={y+v} w={w} d={d} h={h} color={color}/>;
 const desk=(u,v,w=72)=><><F u={u} v={v} w={w} d={38} h={24}/><F u={u+8} v={v+5} w={w-16} d={20} h={26} color="#d8c9a6"/></>;
 const chair=(u,v)=><><F u={u} v={v} w={25} d={25} h={12} color="#718a78"/><F u={u} v={v+20} w={25} d={5} h={28} color="#718a78"/></>;
 return <g pointerEvents="none"><F u={8} v={8} w={191} d={7} h={40} color="#c6bca0"/><F u={8} v={15} w={7} d={145} h={40} color="#a8b4a2"/>
 {id==='ux'&&<>{desk(27,28,135)}<F u={38} v={34} w={55} d={5} h={47} color="#e4dfc7"/><F u={107} v={34} w={45} d={5} h={43} color="#354e58"/>{chair(72,78)}<F u={125} v={116} w={55} d={36} h={25} color="#b99b73"/></>}
 {id==='ad'&&<><F u={25} v={18} w={145} d={6} h={57} color="#d6b68b"/>{desk(40,70,120)}{chair(53,117)}{chair(122,117)}<F u={165} v={35} w={20} d={30} h={33} color="#a96c57"/></>}
 {id==='research'&&<>{desk(24,26,70)}{desk(111,26,70)}<F u={101} v={19} w={6} d={78} h={42} color="#b4bca3"/>{[35,122].map(u=><g key={u}><F u={u} v={31} w={36} d={15} h={42} color="#3d5551"/>{chair(u+7,75)}</g>)}<F u={146} v={115} w={39} d={35} h={55} color="#829a89"/><F u={24} v={125} w={75} d={30} h={24}/></>}
 {id==='photo'&&<><F u={23} v={25} w={155} d={34} h={26} color="#60464a"/>{[32,80,128].map(u=><F key={u} u={u} v={31} w={34} d={23} h={28} color="#b97568"/>)}<F u={35} v={86} w={28} d={25} h={49} color="#393b3e"/><F u={105} v={112} w={75} d={37} h={24} color="#a38b77"/></>}
 {id==='graphic'&&<>{desk(25,30,145)}<F u={38} v={35} w={52} d={27} h={35} color="#e6d5af"/><F u={105} v={35} w={47} d={27} h={35} color="#d3a87a"/>{chair(72,78)}<F u={30} v={120} w={145} d={30} h={18} color="#b69a70"/></>}
 {id==='video'&&<><F u={25} v={23} w={145} d={35} h={26} color="#8c735d"/>{[35,83,131].map(u=><F key={u} u={u} v={28} w={35} d={14} h={48} color="#354c50"/>)}{chair(77,78)}<F u={32} v={120} w={28} d={25} h={48} color="#485351"/><F u={112} v={112} w={66} d={42} h={22} color="#698078"/></>}
 </g>;
}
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