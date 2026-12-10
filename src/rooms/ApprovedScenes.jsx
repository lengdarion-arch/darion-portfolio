import React from 'react';

// 1000×625 stage, aligned to the approved user-supplied artwork.
// The original perspective and furniture placement are preserved in /public/scenes/.
const scenes={
 hub:{file:'main-office.webp',targets:[
 ['ad','Advertising & Campaigns',125,96,110,132],['ux','UX & Interactive Design',86,244,164,180],['photo','Photography',331,412,86,69],['graphic','Graphic Design',443,410,126,70],['contact','Contact',589,407,96,72],['video','Video & Content Production',605,242,120,92],['research','Research & Strategy',768,253,120,193],['about','About Me',780,83,99,140],['resume','Résumé',437,274,130,58],['music','Music',292,278,96,59]]},
 ux:{file:'ux-room.webp',targets:[['pokepals','PokéPals',83,230,350,275],['home-at-hokkien','Home@Hokkien',582,230,344,275]]},
 photo:{file:'photo-room.webp',targets:[['product-photography','Product photography',77,159,205,260],['portrait-photography','Portrait photography',290,159,205,260],['architecture-photography','Architectural photography',500,159,204,260],['moving-in-melaka','Moving in Melaka',714,151,209,262]]},
 ad:{file:'advertising-room.webp',targets:[['adidas','Adidas',149,263,238,214],['grabfood','GrabFood',388,263,229,214],['handle-with-care','Handle With Care',615,263,230,214]]},
 research:{file:'research-room.webp',targets:[['nintendo','Nintendo',58,301,170,186],['instant-noodles','Instant noodles',231,298,174,188],['mr-bean','Mr Bean',405,298,171,188],['adidas','Adidas',578,296,180,192],['handle-with-care','Handle With Care',761,295,183,194]]},
 video:{file:'video-room.webp',targets:[['business-as-usual','Business as Usual',200,93,253,182],['sp-mad-video','SP MAD Promotional Video',549,96,276,198],['delete-this-memory','Delete This Memory',113,258,400,280],['moving-in-melaka','Moving in Melaka',539,292,364,232]]}
};
export const approvedSceneFiles=Object.fromEntries(Object.entries(scenes).map(([k,v])=>[k,v.file]));
export default function ApprovedScenes({department,onObject,onProject}){
 const key=department||'hub',scene=scenes[key];if(!scene)return null;
 const handle=id=>department?onProject(id):onObject(id);
 return <svg viewBox="0 0 1000 625" className="office-svg approved-scene" role="group" aria-label={department||'Main office'}>
 <defs>
  <radialGradient id="approved-hover"><stop stopColor="#fff4d4" stopOpacity=".24"/><stop offset="1" stopColor="#fff4d4" stopOpacity="0"/></radialGradient>
  <radialGradient id="approved-lamp"><stop stopColor="#fff1c5" stopOpacity=".16"/><stop offset="1" stopColor="#fff1c5" stopOpacity="0"/></radialGradient>
  <clipPath id="approved-window"><rect x="134" y="102" width="732" height="355"/></clipPath>
 </defs>
 <image href={`/scenes/${scene.file}`} width="1000" height="625" preserveAspectRatio="none"/>
 {key==='hub'&&<ellipse className="ambient-light" cx="500" cy="94" rx="165" ry="156" fill="url(#approved-lamp)" pointerEvents="none"/>}
 {key==='ad'&&<g clipPath="url(#approved-window)" pointerEvents="none"><g className="approved-blimp"><g transform="translate(0 166) scale(.74)"><path d="M-44-5L-69-18H-82L-66 0L-82 18H-69L-44 5Z" fill="#653f54"/><ellipse rx="66" ry="19" fill="#ddb17d"/><path d="M-63 6Q0 23 64 6" fill="none" stroke="#b3766a" strokeWidth="5"/><path d="M-19 17H19V26H-19Z" fill="#704d48"/><path d="M-30-8Q0-16 33-8" fill="none" stroke="#f8d7a0" strokeWidth="3"/></g></g></g>}
 {key==='ux'&&<g className="ambient-stars" pointerEvents="none">{[[223,146],[335,174],[422,123],[594,143],[687,172],[809,133],[875,168]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%2?1.3:1.9} fill="#f4edd9" opacity=".25" style={{animationDelay:`${i*1.1}s`}}/>)}</g>}
 {key==='photo'&&<ellipse cx="500" cy="209" rx="222" ry="174" fill="url(#approved-lamp)" className="ambient-light" pointerEvents="none"/>}
 {scene.targets.map(([id,name,x,y,w,h])=><g key={id} className="approved-hotspot" tabIndex="0" role="button" aria-label={`Open ${name}`} onClick={()=>handle(id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();handle(id)}}}>
 <title>{name}</title><rect x={x} y={y} width={w} height={h} fill="#fff" fillOpacity="0"/><ellipse className="hotspot-glow" cx={x+w/2} cy={y+h/2} rx={w*.59} ry={h*.63} fill="url(#approved-hover)" pointerEvents="none"/><rect className="hotspot-outline" x={x+2} y={y+2} width={w-4} height={h-4} rx="4" fill="none" stroke="#f6e7c7" strokeWidth="1.4" pointerEvents="none"/>
 </g>)}
 </svg>
}