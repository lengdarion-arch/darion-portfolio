import React,{useState} from 'react';
import {ArrowLeft,Map,Layers} from 'lucide-react';
import {forDepartment} from '../data/projects';
const tiles=[
 ['ux','UX Design',0,0,'#607a86','✎'],['ad','Advertising',1,0,'#a86872','✦'],['research','Research',2,0,'#53766f','▥'],
 ['photo','Photography',0,1,'#784a51','◉'],['graphic','Graphic Design',1,1,'#ae9368','▤'],['video','Video',2,1,'#476b71','▣']];
const iso=(x,y)=>[500+(x-y)*.83,115+(x+y)*.43];
export default function OfficeMap({onClose,onChoose,onQuick}){
 const [hover,setHover]=useState(null);
 const chosen=tiles.find(t=>t[0]===hover);
 return <div className="office-map-view" role="dialog" aria-modal="true" aria-label="Office directory">
  <div className="map-top"><button onClick={onClose}><ArrowLeft size={17}/> Back to office</button><span><Map size={16}/> OFFICE DIRECTORY</span><button onClick={onQuick}><Layers size={16}/> All work</button></div>
  <svg className="office-map-svg" viewBox="0 0 1000 625" role="group" aria-label="Isometric map of creative departments">
  <defs><pattern id="office-map-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ced8c6" opacity=".14"/></pattern></defs>
  <rect width="1000" height="625" fill="#233c3c"/><rect width="1000" height="625" fill="url(#office-map-grid)"/>
  <ellipse cx="500" cy="379" rx="340" ry="158" fill="#112a2b" opacity=".62"/>
  <path d="M500 115L820 285L500 464L180 285Z" fill="#8e9b85" stroke="#c6b591" strokeWidth="5"/>
  {tiles.map(([id,title,col,row,color,symbol])=>{
   const x=145+col*220,y=80+row*208,w=207,h=195;
   const A=iso(x,y),B=iso(x+w,y),C=iso(x+w,y+h),D=iso(x,y+h);
   const center=[(A[0]+C[0])/2,(A[1]+C[1])/2];const raise=hover===id?28:17;
   const pts=[A,B,C,D].map(v=>v.join(',')).join(' ');
   return <g key={id} className="map-tile" role="button" tabIndex="0" aria-label={'Go to '+title} onMouseEnter={()=>setHover(id)} onMouseLeave={()=>setHover(null)} onFocus={()=>setHover(id)} onBlur={()=>setHover(null)} onClick={()=>onChoose(id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onChoose(id)}}}>
    <polygon points={D.join(',')+' '+C.join(',')+' '+C[0]+','+(C[1]+raise)+' '+D[0]+','+(D[1]+raise)} fill="#304541"/>
    <polygon points={B.join(',')+' '+C.join(',')+' '+C[0]+','+(C[1]+raise)+' '+B[0]+','+(B[1]+raise)} fill="#1b3331"/>
    <polygon points={pts} fill={color} stroke="#ecdcb6" strokeWidth="3" strokeLinejoin="round"/>
    <path d={'M'+(A[0]+11)+' '+(A[1]+9)+'L'+(B[0]-13)+' '+(B[1]-9)} stroke="#f4edd8" opacity=".33" strokeWidth="3"/>
    <g transform={'translate('+center[0]+' '+(center[1]-6)+')'}>
     <circle r="19" fill="#eaddbc"/><text textAnchor="middle" y="7" fontSize="23" fontWeight="bold" fill="#344943">{symbol}</text>
     <text textAnchor="middle" y="40" fontSize="12" fontWeight="800" fill="#fbf1d9" paintOrder="stroke" stroke="#203b38" strokeWidth="4">{title}</text>
    </g>
   </g>;
  })}
  <path d="M479 517L500 529L521 517L500 505Z" fill="#e6d8b5"/><text x="500" y="554" textAnchor="middle" fill="#e9dfc7" fontSize="11" letterSpacing="2">MAIN OFFICE</text>
  </svg>
  <div className="map-bottom"><span>{chosen?chosen[1]:'Select a department'}</span><span>{chosen?forDepartment(chosen[0]).length+' projects':'Six departments · One portfolio'}</span></div>
 </div>;
}