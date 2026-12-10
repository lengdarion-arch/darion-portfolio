import React from 'react';
import {byId} from '../data/projects';
const ivory='#eee2c5';
const click=(id,name,fn,children)=><g key={id} className="office-object redrawn-target" tabIndex="0" role="button" aria-label={'Open '+name} onClick={()=>fn(id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(id)}}}><title>{name}</title>{children}</g>;
const mark=(x,y)=><g transform={'translate('+x+' '+y+')'} className="marker"><circle r="9" fill="#eadeba" fillOpacity=".14" stroke="#f2e6c7" strokeWidth="1.2"/><circle r="2.5" fill="#f2e6c7"/></g>;
const plate=(name,x,y,w=180,small=11)=><g transform={'translate('+x+' '+y+')'}><rect x={-w/2} y="-13" width={w} height="26" fill="#243c38" stroke="#ad9975" strokeWidth="1.5"/><text fill={ivory} fontSize={small} fontWeight="bold" textAnchor="middle" letterSpacing=".85" y="4">{name}</text></g>;
const art=(Artwork,id,x,y,w,h)=><svg x={x} y={y} width={w} height={h} viewBox="0 0 225 145" preserveAspectRatio="xMidYMid slice"><Artwork id={id}/></svg>;
const block=(x,y,w,h,color='#334e4e')=><rect x={x} y={y} width={w} height={h} fill={color}/>;
function D(){return <defs>
 <linearGradient id="phoneEnamel" x2=".3" y2="1"><stop stopColor="#91b49a"/><stop offset=".32" stopColor="#4e806b"/><stop offset=".7" stopColor="#28554a"/><stop offset="1" stopColor="#17362f"/></linearGradient><filter id="contactBlur" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="3"/></filter><linearGradient id="glassReflection" x2="1" y2="1"><stop stopColor="#e7e8d5" stopOpacity=".24"/><stop offset=".45" stopColor="#e7e8d5" stopOpacity="0"/><stop offset=".7" stopColor="#e7e8d5" stopOpacity=".09"/><stop offset="1" stopColor="#e7e8d5" stopOpacity="0"/></linearGradient><pattern id="walnutGrain" width="100" height="17" patternUnits="userSpaceOnUse"><path d="M0 3Q25 0 50 4T100 3M0 10Q30 15 60 10T100 10" fill="none" stroke="#402b22" strokeOpacity=".23" strokeWidth=".8"/></pattern><linearGradient id="metalCase" x2="1" y2=".4"><stop stopColor="#aab6a1"/><stop offset=".5" stopColor="#778e80"/><stop offset="1" stopColor="#435e56"/></linearGradient><linearGradient id="rWall" x2="0" y2="1"><stop stopColor="#53776d"/><stop offset="1" stopColor="#375c55"/></linearGradient>
 <linearGradient id="rWood" x2=".7" y2="1"><stop stopColor="#b5895c"/><stop offset="1" stopColor="#80533c"/></linearGradient>
 <linearGradient id="rDusk" x2="0" y2="1"><stop stopColor="#556077"/><stop offset=".65" stopColor="#938c9c"/><stop offset="1" stopColor="#bd978d"/></linearGradient>
 <linearGradient id="rSunset" x2="0" y2="1"><stop stopColor="#66536b"/><stop offset=".48" stopColor="#b67684"/><stop offset="1" stopColor="#e0a37b"/></linearGradient>
 <linearGradient id="rNight" x2="0" y2="1"><stop stopColor="#141f34"/><stop offset="1" stopColor="#36465d"/></linearGradient>
 <linearGradient id="rSpot" x2="0" y2="1"><stop stopColor="#fff5d2" stopOpacity=".4"/><stop offset="1" stopColor="#fff5d2" stopOpacity="0"/></linearGradient>
 <linearGradient id="rRed" x2="0" y2="1"><stop stopColor="#df614e" stopOpacity=".37"/><stop offset="1" stopColor="#df614e" stopOpacity="0"/></linearGradient>
 <radialGradient id="wallWash" cx=".5" cy=".12" r=".8"><stop stopColor="#ffe2a5" stopOpacity=".19"/><stop offset="1" stopColor="#101b1c" stopOpacity=".22"/></radialGradient><radialGradient id="lampHalo"><stop stopColor="#ffe8b0" stopOpacity=".23"/><stop offset="1" stopColor="#ffe8b0" stopOpacity="0"/></radialGradient><radialGradient id="rVignette"><stop offset=".52" stopColor="#101918" stopOpacity="0"/><stop offset="1" stopColor="#101918" stopOpacity=".32"/></radialGradient><pattern id="rGrain" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".45" fill="#fff" opacity=".15"/><circle cx="4" cy="5" r=".5" fill="#132a29" opacity=".16"/></pattern>
 <pattern id="rScan" width="3" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H3" stroke="#172f30" opacity=".35" strokeWidth=".7"/></pattern>
 <filter id="rNoise"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" stitchTiles="stitch"/></filter><linearGradient id="rFloorLight" x2="0" y2="1"><stop stopColor="#111d20" stopOpacity=".25"/><stop offset="1" stopColor="#e6c99a" stopOpacity=".13"/></linearGradient><clipPath id="rAdWindow"><rect x="130" y="80" width="740" height="388"/></clipPath>
 <clipPath id="rMainWindow"><rect x="249" y="56" width="502" height="264"/></clipPath>
 </defs>}
function Cabinet({x,y,w,h,depth=22,color='#79543e',drawers=3}){return <g transform={'translate('+x+' '+y+')'}><ellipse cx={w/2} cy={h+25} rx={w*.56} ry="9" fill="#101c1c" opacity=".36" filter="url(#contactBlur)"/><ellipse cx={w/2} cy={h+24} rx={w*.44} ry="3" fill="#101c1c" opacity=".42"/><path d={`M8 ${h}l4 24h5l6-24M${w-23} ${h}l6 24h5l4-24`} fill="#342e29"/><path d={`M0 0L${depth} ${-depth}H${w-depth}L${w} 0Z`} fill="#b18b61"/><rect width={w} height={h} fill={color}/><rect width={w} height={h} fill="url(#walnutGrain)"/>{Array.from({length:drawers},(_,i)=><g key={i}><rect x={5+i*w/drawers} y="5" width={w/drawers-10} height={h-10} fill="url(#rWood)" stroke="#513b30" strokeWidth="1.5"/><path d={`M${(i+.5)*w/drawers-13} 20h26`} stroke="#c6aa79" strokeWidth="3"/></g>)}<path d={`M0 1H${w}`} stroke="#e0b77e" strokeWidth="2"/></g>}
function RoomShell({wall='#3f6860',side='#254a46',ceiling='#1e3837',floor='#7e7763',children}){
 return <><rect width="1000" height="625" fill={side}/><rect x="98" y="60" width="804" height="362" fill={wall}/><rect x="98" y="60" width="804" height="362" fill="url(#wallWash)"/><path d="M108 391H892M108 399H892" stroke="#c4b18c" strokeOpacity=".18" strokeWidth="2"/><path d="M0 0H1000L902 60H98Z" fill={ceiling}/><path d="M0 0L98 60V422L0 515Z" fill={side}/><path d="M1000 0L902 60V422L1000 515Z" fill={side} opacity=".87"/><path d="M98 422H902L1000 515V625H0V515Z" fill={floor}/><path d="M65 453H935M34 490H966M0 542H1000M0 608H1000M250 422L-13 625M375 422L244 625M500 422V625M625 422L756 625M750 422L1013 625" stroke="#263c36" strokeWidth="1.2" opacity=".29" fill="none"/><path d="M98 416H902" stroke="#182a29" strokeWidth="8" opacity=".6"/><path d="M98 410H902" stroke="#d0b99a" strokeWidth="1" opacity=".25"/><path d="M98 60H902" stroke="#101b20" strokeWidth="8" opacity=".35"/><path d="M0 515L98 422M902 422L1000 515" stroke="#142a29" strokeWidth="5" opacity=".55"/><path d="M98 422H902L1000 515V625H0V515Z" fill="url(#rFloorLight)" pointerEvents="none"/>{children}</>;
}
const buildings=(bottom=320,night=false)=>Array.from({length:17},(_,i)=>{const x=i*45-25,h=48+(i*47)%118;return <g key={i}><rect x={x} y={bottom-h} width={32+i%3*6} height={h} fill={night?'#253648':i%2?'#4f636a':'#4a6063'}/>{Array.from({length:9},(_,j)=><rect key={j} x={x+7+j%2*11} y={bottom-h+9+Math.floor(j/2)*16} width="4" height="7" fill="#e8c88f" className={j%3===0?'window-lit':''} style={{animationDelay:`-${(i*7+j*3)%19}s`,animationDuration:`${12+(i+j)%9}s`}} opacity={j%4===0?.95:.35}/>)}</g>});
function City({x,y,w,h,night=false,sunset=false,panes=4}){
 return <g><svg x={x} y={y} width={w} height={h} viewBox="0 0 740 320" preserveAspectRatio="none"><rect width="740" height="320" fill={night?'url(#rNight)':sunset?'url(#rSunset)':'url(#rDusk)'}/>{(night||!sunset)&&Array.from({length:28},(_,i)=><circle key={i} className="r-star" cx={23+i*31%733} cy={8+i*17%132} r={i%3===0?1.5:.8} fill="#eee6d3" style={{animationDelay:`-${i%7}s`,animationDuration:`${5+i%6}s`}}/>)}{sunset&&<circle cx="615" cy="158" r="65" fill="#f4c67e"/>}{!night&&!sunset&&<path d="M0 164L125 105L210 128L350 74L501 117L615 65L740 127V198H0Z" fill="#b3acaf" opacity=".63"/>}<g className="sky-drift" opacity=".52"><path d="M-200 75Q-120 40-40 75T120 75T280 75T440 75T600 75T760 75T920 75V94H-200Z" fill="#c8b7ad"/></g><g transform="translate(0 8)">{buildings(sunset?232:312,night)}</g></svg><rect x={x} y={y} width={w} height={h} fill="url(#glassReflection)" pointerEvents="none"/><rect x={x} y={y} width={w} height={h} fill="none" stroke={night?'#526873':'#29483f'} strokeWidth="9"/>{Array.from({length:panes-1},(_,i)=><path key={i} d={'M'+(x+(i+1)*w/panes)+' '+y+'V'+(y+h)} stroke={night?'#526873':'#29483f'} strokeWidth="8"/>)}<path d={'M'+x+' '+(y+h*.36)+'H'+(x+w)} stroke={night?'#526873':'#29483f'} strokeWidth="8"/></g>;
}
const lamp=(cx,y,shade='#bf9a6c')=><g><ellipse cx={cx} cy={y+75} rx="150" ry="115" fill="url(#lampHalo)" pointerEvents="none"/><path d={'M'+cx+' 0V'+y} stroke="#b0a080" strokeWidth="3"/><path d={'M'+(cx-52)+' '+(y+25)+'Q'+(cx-47)+' '+y+' '+cx+' '+y+'Q'+(cx+47)+' '+y+' '+(cx+52)+' '+(y+25)+'Z'} fill={shade}/><ellipse cx={cx} cy={y+25} rx="52" ry="9" fill="#eadbb3"/></g>;
function Hub({onObject}){
 const O=(id,n,c)=>click(id,n,onObject,c);
 return <RoomShell wall="url(#rWall)" side="#31584f" ceiling="#1f3936" floor="#95816a">
 <g clipPath="url(#rMainWindow)"><rect x="249" y="56" width="502" height="264" fill="url(#rDusk)"/><g className="sky-drift" opacity=".62"><path d="M90 105Q180 75 270 105T450 105T630 105T810 105T990 105V122H90Z" fill="#d5b8aa"/></g><path d="M249 182L326 140L412 165L484 115L570 139L645 106L751 175V236H249Z" fill="#bab0b0" opacity=".65"/>{[0,1,2,3,4,5,6,7,8,9].map(i=><rect key={i} x={257+i*49} y={260-(i*39)%85} width={29+i%2*6} height={115+(i*39)%85} fill="#455b5e"/>)}</g>
 <rect x="249" y="56" width="502" height="264" fill="none" stroke="#203e37" strokeWidth="11"/>{[375,500,625].map(x=><path key={x} d={'M'+x+' 56V320'} stroke="#203e37" strokeWidth="8"/>)}<path d="M249 102H751" stroke="#203e37" strokeWidth="8"/><g clipPath="url(#rMainWindow)" pointerEvents="none">{Array.from({length:10},(_,i)=><g key={i}>{Array.from({length:5},(_,j)=><rect key={j} x={264+i*49+j%2*10} y={269-(i*39)%85+Math.floor(j/2)*15} width="4" height="7" fill="#e6c38a" opacity=".5" className="window-lit" style={{animationDelay:`-${(i*3+j*7)%17}s`}}/>)}</g>)}</g>
 {lamp(500,19)}
 <path d="M254 314L270 301H744L760 314V327H254Z" fill="#a87d53"/><path d="M254 314H760" stroke="#d2a675" strokeWidth="2"/>
 <rect x="263" y="324" width="480" height="105" fill="url(#rWood)"/><rect x="263" y="324" width="480" height="105" fill="url(#walnutGrain)"/>
 <ellipse cx="503" cy="449" rx="251" ry="12" fill="#172b26" opacity=".35" filter="url(#contactBlur)"/><path d="M273 449H733" stroke="#172b26" strokeWidth="4" opacity=".3"/><path d="M273 429V449M733 429V449" stroke="#513d2c" strokeWidth="9"/><path d="M263 324H743V338H263Z" fill="#be9265"/><path d="M264 429H743V445H264Z" fill="#6a4835"/>{[406,554].map(x=><path key={x} d={'M'+x+' 341V427'} stroke="#754e39" strokeWidth="5"/>)}{[318,466,615].map(x=><path key={x} d={'M'+x+' 363h40'} stroke="#d9bc8f" strokeWidth="5"/>)}
 {O('ad','Advertising & Campaigns',<g><rect x="129" y="103" width="95" height="123" fill="#172d29" opacity=".38"/><rect x="126" y="100" width="95" height="123" fill="#96724e" stroke="#d2b98b" strokeWidth="6"/><rect x="139" y="109" width="35" height="49" fill="#eee3c8"/><circle cx="157" cy="130" r="10" fill="#ab694e"/><rect x="181" y="143" width="27" height="49" fill="#547568"/><path d="M185 185L195 160L206 185Z" fill="#cbb57a"/><rect x="138" y="173" width="39" height="33" fill="#eee2c5"/><path d="M145 180H171M145 187H166M145 194H171" stroke="#6d654d" strokeWidth="2"/>{mark(227,110)}</g>)}
 {O('ux','UX & Interactive Design',<g><path d="M96 335L105 449M235 335L242 449M106 392H237M120 338L127 431M220 338L224 431" stroke="#815b40" strokeWidth="9"/><path d="M102 294H227L246 342H90Z" fill="#916b49" stroke="#5e4735" strokeWidth="5"/><path d="M112 301H217L233 330H99Z" fill="#e9ddc0"/><rect x="118" y="306" width="50" height="21" fill="none" stroke="#82978a" strokeWidth="2"/><rect x="180" y="306" width="43" height="21" fill="none" stroke="#82978a" strokeWidth="2"/><path d="M201 327l27-21" stroke="#b8a466" strokeWidth="4"/><ellipse cx="164" cy="472" rx="34" ry="8" fill="#27352e" opacity=".4"/><path d="M146 414L136 470M180 414L192 470M150 440H184" stroke="#624a3b" strokeWidth="6"/><ellipse cx="163" cy="412" rx="25" ry="9" fill="#a67b5b"/>{mark(245,301)}</g>)}
 {O('map','Office Directory',<g transform="translate(173 256)"><rect x="-49" y="-24" width="102" height="47" rx="1" fill="#172d29" opacity=".35" transform="translate(3 4)"/><rect x="-49" y="-24" width="102" height="47" fill="#b18b5c" stroke="#493b2e" strokeWidth="2"/><rect x="-44" y="-19" width="92" height="37" fill="#e5d9b9"/><text x="2" y="-9" fontSize="7" letterSpacing="1.2" textAnchor="middle" fill="#35483e">OFFICE DIRECTORY</text>{Array.from({length:6},(_,i)=><rect key={i} x={-34+i%3*24} y={-4+Math.floor(i/3)*9} width="20" height="7" fill="#708b79" stroke="#e5d9b9"/>)}{mark(61,-15)}</g>)}
 {O('about','About Me',<g><rect x="788" y="96" width="86" height="118" fill="#172d29" opacity=".38"/><rect x="785" y="93" width="86" height="118" fill="#99734b" stroke="#d6bb87" strokeWidth="6"/><rect x="795" y="103" width="66" height="81" fill="#b6bb9e"/><circle cx="828" cy="133" r="14" fill="#d8d8b7"/><path d="M808 179V166Q808 148 829 148Q850 148 850 166V179Z" fill="#536a5d"/><rect x="797" y="190" width="62" height="12" fill="#e4d1aa"/><text x="828" y="199" textAnchor="middle" fontSize="8" letterSpacing="1" fill="#483727">ABOUT ME</text>{mark(882,113)}</g>)}
 {O('research','Research & Strategy',<g><ellipse cx="833" cy="454" rx="61" ry="8" fill="#182c29" opacity=".45"/><path d="M882 263L895 252V438L882 452Z" fill="#35554d"/><path d="M777 263L790 252H895L882 263Z" fill="#a0ad91"/><path d="M777 263H882V452H777Z" fill="#628478" stroke="#355a52" strokeWidth="6"/>{[275,339,403].map(y=><g key={y}><rect x="789" y={y} width="81" height="55" fill="#829d8e" stroke="#42675d" strokeWidth="3"/><path d={'M818 '+(y+27)+'h23'} stroke="#d3c49d" strokeWidth="4"/></g>)}{mark(891,296)}</g>)}
 {O('video','Video & Content Production',<g transform="translate(0 -24)"><path d="M627 278L642 248M656 278L642 248" stroke="#a5a895" strokeWidth="3"/><rect x="605" y="266" width="127" height="86" rx="9" fill="#9d704b" stroke="#674935" strokeWidth="5"/><rect x="612" y="274" width="87" height="64" rx="13" fill="#233d3d" stroke="#b6b5a1" strokeWidth="4"/><rect x="618" y="280" width="75" height="51" rx="9" filter="url(#rNoise)" className="crt-noise"/><path d="M623 287L683 280" stroke="#829d90" strokeWidth="5" opacity=".18"/>{[296,321].map(y=><circle key={y} cx="714" cy={y} r="7" fill="#d4c5a1"/>)}{mark(724,259)}</g>)}
 {O('resume','Résumé',<g transform="translate(0 -25)"><path d="M448 311h90l9-13h42l8 13v42H448Z" fill="#b9975e"/><path d="M454 304H585L577 337H459Z" fill="#d4ae75"/><rect x="493" y="325" width="57" height="14" fill="#e8ddc2"/><text x="521" y="335" fontSize="9" textAnchor="middle" fill="#61472e">RÉSUMÉ</text>{mark(555,292)}</g>)}
 {O('music','Music',<g transform="translate(0 -13)"><rect x="292" y="288" width="122" height="53" fill="#a97b50"/><ellipse cx="337" cy="309" rx="39" ry="21" fill="#26302e"/><ellipse cx="337" cy="309" rx="32" ry="16" fill="none" stroke="#6e7066"/><ellipse cx="337" cy="309" rx="9" ry="5" fill="#d5ad73"/><g className="record-orbit"><circle cx="366" cy="309" r="3" fill="#e6d5a6"/></g><path d="M396 290L374 309" stroke="#d7ccaa" strokeWidth="4"/>{mark(414,277)}</g>)}
 <path d="M224 478H779L862 625H139Z" fill="#725b4d" stroke="#a88c72" strokeWidth="3"/>
 <path d="M270 540H735L773 608H226Z" fill="#7e6252" stroke="#c2ab8a" strokeWidth="3"/>
 <path d="M285 570H716L768 591H250Z" fill="#283630" opacity=".32" filter="url(#contactBlur)"/>
 <path d="M298 438H703L727 500H270Z" fill="url(#rWood)" stroke="#6e4b35" strokeWidth="4"/>
 <path d="M305 517H410V565H305Z" fill="#82583e"/><path d="M315 531H400M315 548H400" stroke="#533b2e" strokeWidth="2"/><path d="M340 538h34M340 555h34" stroke="#c5a779" strokeWidth="3"/><path d="M298 438H703L727 500H270Z" fill="url(#walnutGrain)" pointerEvents="none"/><path d="M270 500H727V517H270Z" fill="#714c36"/><path d="M288 517V577M712 517V577" stroke="#5c4032" strokeWidth="13"/>
 <ellipse cx="500" cy="615" rx="62" ry="9" fill="#292a25" opacity=".4"/><path d="M456 548Q499 519 543 548V603H456Z" fill="#92704f" stroke="#604737" strokeWidth="5"/><path d="M472 604L459 623M527 604L540 623" stroke="#5c4435" strokeWidth="7"/>
 {O('photo','Photography',<g><ellipse cx="373" cy="491" rx="43" ry="5" fill="#39291f" opacity=".55"/><rect x="334" y="447" width="77" height="45" rx="5" fill="#263334"/><path d="M338 451H407V458H338Z" fill="#a7aaa0"/><path d="M338 482H407" stroke="#64716b" strokeWidth="2"/><path d="M346 447L355 438H372L380 447" fill="#b5b5a6"/><circle cx="369" cy="469" r="23" fill="#a6b4a8"/><circle cx="369" cy="469" r="17" fill="#385e5f"/><circle cx="369" cy="469" r="9" fill="#1e3e40"/><circle cx="369" cy="469" r="14" fill="none" stroke="#a9c2ba" strokeWidth=".7"/><path d="M359 461Q369 454 378 461" stroke="#e1e5cf" opacity=".6" fill="none" strokeWidth="2"/><rect x="394" y="454" width="9" height="8" fill="#b2baac"/>{mark(417,422)}</g>)}
 {O('graphic','Graphic Design',<g><path d="M453 449L493 442L534 450L568 443L561 490L508 480L461 492Z" fill="#e4dec6" stroke="#beab88" strokeWidth="2"/><path d="M507 452V481" stroke="#c1b18f" strokeWidth="2"/><rect x="467" y="460" width="25" height="19" fill="#ad7052"/><circle cx="480" cy="468" r="6" fill="#e6cb8f"/><rect x="518" y="458" width="31" height="24" fill="#507b75"/>{mark(554,422)}</g>)}
 {O('contact','Contact',<g><ellipse cx="655" cy="491" rx="48" ry="7" fill="#201e19" opacity=".55" filter="url(#contactBlur)"/><path d="M610 477Q611 451 626 444Q655 431 684 444Q700 454 701 477L696 489Q655 499 614 489Z" fill="#173c36" stroke="#152d29" strokeWidth="2"/><path d="M614 472Q618 449 638 444Q667 435 689 451L696 475Q655 487 614 472Z" fill="url(#phoneEnamel)"/><ellipse cx="655" cy="465" rx="27" ry="19" fill="#b6a88a" stroke="#e5d7b7" strokeWidth="2"/><ellipse cx="655" cy="465" rx="22" ry="15" fill="#344d43"/>{Array.from({length:10},(_,i)=><circle key={i} cx={655+16*Math.cos(i*Math.PI/5)} cy={465+11*Math.sin(i*Math.PI/5)} r="3" fill="#d9cfb4" stroke="#253d34" strokeWidth=".7"/>)}<ellipse cx="655" cy="465" rx="8" ry="6" fill="#e4d5ad"/><path d="M609 447Q607 439 618 433L629 430Q654 418 682 430L694 435Q704 442 698 450L688 455Q681 455 675 447Q655 437 635 447Q628 457 618 454Z" fill="url(#phoneEnamel)" stroke="#203b32" strokeWidth="2"/><path d="M625 433Q655 420 684 433" fill="none" stroke="#a2c3a3" strokeWidth="2" opacity=".65"/><path d="M699 481q18 0 13 7t-12 3t-6 5t10 2" fill="none" stroke="#263b32" strokeWidth="2"/>{mark(704,445)}</g>)}
 </RoomShell>;
}
function UX({onProject,Artwork}){
 return <RoomShell wall="#314651" side="#233743" ceiling="#1a2b38" floor="#475453">
 <City x={117} y={82} w={767} h={272} night panes={4}/><Cabinet x={360} y={366} w={280} h={67} drawers={3}/>
 {['pokepals','home-at-hokkien'].map((id,i)=>{const x=i?734:265;return click(id,byId[id].name,onProject,<g>
 <ellipse cx={x} cy="556" rx="170" ry="12" fill="#13272b" opacity=".55"/>
 <path d={'M'+(x-144)+' 431L'+(x-164)+' 553M'+(x+144)+' 431L'+(x+164)+' 553'} stroke="#8a6648" strokeWidth="13"/>
 <path d={'M'+(x-171)+' 245H'+(x+171)+'V439H'+(x-171)+'Z'} fill="#a47d54" stroke="#4b4034" strokeWidth="7"/>
 <rect x={x-157} y="258" width="314" height="165" fill="#ede2c4"/>
 {art(Artwork,id,x-142,268,284,145)}
 <path d={'M'+(x-165)+' 429H'+(x+165)} stroke="#c1a777" strokeWidth="9"/>
 <path d={'M'+(x-145)+' 439H'+(x+145)} stroke="#6f5037" strokeWidth="7"/>
 <path d={'M'+(x-157)+' 245V207H'+(x-116)} stroke="#a3b4ac" strokeWidth="6" fill="none"/>
 <path d={'M'+(x-178)+' 216Q'+(x-172)+' 196 '+(x-145)+' 196Q'+(x-118)+' 196 '+(x-112)+' 216Z'} fill="#e1c995"/>
 <path d={'M'+(x-176)+' 216H'+(x-112)+'L'+(x-60)+' 275H'+(x-228)+'Z'} fill="url(#rSpot)" opacity=".42" className="lamp-glow"/>
 {plate(byId[id].name.toUpperCase(),x,448,174,13)}{mark(x+174,266)}
 </g>)})}
 <ellipse cx="500" cy="537" rx="35" ry="10" fill="#b18d65"/><path d="M477 543L467 590M523 543L533 590" stroke="#6f5945" strokeWidth="10"/>
 </RoomShell>;
}
function Photo({onProject,Artwork}){
 const ids=['product-photography','portrait-photography','architecture-photography','moving-in-melaka'];
 return <RoomShell wall="#5e383e" side="#29252d" ceiling="#211f26" floor="#55464b">
 <g className="darkroom-lamp">{lamp(500,70,'#61323b')}<ellipse cx="500" cy="95" rx="47" ry="10" fill="#ec6551"/><path d="M452 94H548L768 462H232Z" fill="url(#rRed)"/></g>
 <rect x="111" y="114" width="109" height="77" fill="#282e33" stroke="#9e8580" strokeWidth="4"/>{[124,137,150,163,176].map(y=><path key={y} d={'M123 '+y+'H208'} stroke="#8b6563" strokeWidth="4"/>)}
 <circle cx="846" cy="150" r="36" fill="#ded5bc" stroke="#393539" strokeWidth="9"/><path d="M846 127V150L865 160" stroke="#5c4d4a" strokeWidth="3" fill="none"/>
 <path d="M111 192Q500 224 889 190" stroke="#d2b08f" strokeWidth="3" fill="none"/>
 {ids.map((id,i)=>{const x=119+i*195,rot=i%2?1.5:-1.5;return click(id,byId[id].name,onProject,<g transform={'rotate('+rot+' '+(x+88)+' 293)'}>
  <rect x={x-5} y="192" width="178" height="228" fill="#e9dec8" stroke="#4b353a" strokeWidth="2"/>
  {art(Artwork,id,x+9,207,162,165)}
  <rect x={x+67} y="180" width="13" height="23" fill="#a99881"/>
  <text x={x+89} y="402" textAnchor="middle" fontSize="12" fill="#483b35" letterSpacing="1.5" fontWeight="800">{['PRODUCT','PORTRAIT','ARCHITECTURE','TRAVEL'][i]}</text>
  {mark(x+169,210)}
 </g>)})}
 <rect x="0" y="486" width="1000" height="139" fill="#41363b"/>{[120,360,600,840].map(x=><g key={x}><path d={`M${x} 545V625`} stroke="#29252d" strokeWidth="3"/><path d={`M${x+40} 568h55`} stroke="#a88d79" strokeWidth="4"/></g>)}<path d="M0 469H1000V488H0Z" fill="#b99b8f"/>
 {[130,386,645].map(x=><g key={x}><path d={'M'+(x-40)+' 474H'+(x+184)+'L'+(x+206)+' 486H'+(x-58)+'Z'} fill="#29252d"/><path d={'M'+(x-19)+' 477H'+(x+165)+'L'+(x+178)+' 483H'+(x-29)+'Z'} fill="#6e4c52"/></g>)}
 <g transform="translate(0 95)"><path d="M925 451V378M893 451H957" stroke="#272c2e" strokeWidth="9"/><rect x="895" y="350" width="58" height="32" fill="#70665b"/></g>
 </RoomShell>;
}
function Ads({onProject,Artwork}){
 const ids=['adidas','grabfood','handle-with-care'];
 return <RoomShell wall="#81586a" side="#6b455c" ceiling="#3d3047" floor="#796071">
 <g clipPath="url(#rAdWindow)"><City x={130} y={80} w={740} h={388} sunset panes={5}/><g className="flying-blimp"><use href="#rBlimp"/></g></g>
 <defs><g id="rBlimp"><g transform="translate(0 175) scale(1.2)"><path d="M-46-5L-72-17H-82L-68 0L-82 17H-72L-46 5Z" fill="#624057"/><ellipse rx="71" ry="21" fill="#dcb082"/><path d="M-69 8Q0 28 69 8" stroke="#ac7469" strokeWidth="5" fill="none"/><path d="M-17 20H17V29H-17Z" fill="#715248"/></g></g></defs>
 {lamp(500,44,'#d3a467')}
 {[23,895].map((x,i)=><g key={x}><rect x={x} y="135" width="85" height="171" fill="#6a425b" stroke="#d2ac83" strokeWidth="7"/><rect x={x+9} y="145" width="66" height="150" fill="#f0d9b2"/><circle cx={x+47} cy="194" r="26" fill="#d5ab6b"/><path d={'M'+(x+13)+' 272L'+(x+45)+' 224L'+(x+79)+' 277'} fill="#bd8165"/></g>)}
 {ids.map((id,i)=>{const x=163+i*234;return click(id,byId[id].name,onProject,<g><ellipse cx={x+106} cy="475" rx="100" ry="9" fill="#372e37" opacity=".49"/>
 <rect x={x-8} y="271" width="222" height="157" fill="#d2ad79" stroke="#6e4b42" strokeWidth="6"/>
 {art(Artwork,id,x,279,205,139)}
 <path d={'M'+(x+20)+' 429V474M'+(x+188)+' 429V474'} stroke="#a28054" strokeWidth="9"/>
 <rect x={x-3} y="434" width="212" height="28" fill="#e8d9b6"/>
 <text x={x+103} y="452" fontSize="12" fontWeight="800" fill="#5e4033" letterSpacing="1" textAnchor="middle">{id==='handle-with-care'?'KINDNESS MOVEMENT':byId[id].name.toUpperCase()}</text>
 {mark(x+104,476)}
 </g>)})}
 <Cabinet x={30} y={430} w={105} h={76} drawers={2}/>
 {[214,745].map(x=><g key={x} transform="translate(0 26)"><path d={'M'+x+' 566Q'+(x+12)+' 507 '+(x+67)+' 515Q'+(x+110)+' 530 '+(x+101)+' 581'} fill="#c88d57" stroke="#7b4c48" strokeWidth="8"/></g>)}
 <path d="M145 590Q500 530 855 590L969 625H31Z" fill="url(#rWood)" stroke="#ebba81" strokeWidth="4"/><g transform="translate(450 590)"><ellipse rx="28" ry="7" fill="#e0c7a0"/><path d="M-16-22H16L12 4H-12Z" fill="#f0ddbc"/><ellipse cy="-22" rx="16" ry="5" fill="#735038"/><path className="steam" d="M0-30Q-10-41 0-51" stroke="#ffedc9" strokeWidth="2" fill="none"/></g>
 <rect x="568" y="575" width="90" height="36" fill="#e9d5b7" transform="rotate(6 568 575)"/>
 </RoomShell>;
}
function Research({onProject,Artwork}){
 const ids=['nintendo','adidas','handle-with-care','instant-noodles','mr-bean'];
 return <RoomShell wall="#426660" side="#253f40" ceiling="#203a3b" floor="#65766b">
 <City x={132} y={83} w={735} h={207} panes={4}/>
 <g opacity=".48">{[104,128,152,176,200,224].map(y=><path key={y} d={'M137 '+y+'H862'} stroke="#e1ddc5" strokeWidth="8"/>)}</g>
 {lamp(280,30)}{lamp(720,30)}
 {[145,455].map((x,i)=><g key={x}><path d={`M${x} 292V219H${x+252}V292`} fill="#63877b" stroke="#9eaf96" strokeWidth="4"/><path d={`M${x} 292H${x+252}L${x+275} 337H${x-23}Z`} fill="url(#rWood)" stroke="#695542" strokeWidth="3"/><path d={`M${x-23} 337H${x+275}V351H${x-23}Z`} fill="#76573e"/><path d={`M${x-9} 351V426M${x+260} 351V426`} stroke="#594b3e" strokeWidth="10"/><rect x={x+65} y="239" width="89" height="65" rx="7" fill="#c0c4aa" stroke="#49584e" strokeWidth="3"/><rect x={x+73} y="247" width="65" height="46" rx="5" fill="#203e39"/><path className="research-chart" d={`M${x+80} 284l12 -12 12 5 23 -20`} stroke="#b8d69c" strokeWidth="2" fill="none"/><path d={`M${x+70} 310h85l12 12h-110Z`} fill="#d6d0b5"/><ellipse cx={x+125} cy="445" rx="43" ry="8" fill="#233c36" opacity=".45"/><path d={`M${x+98} 388V423H${x+152}V388`} fill="#385a50" stroke="#253f39" strokeWidth="5"/><path d={`M${x+125} 423V443m-25 0h50`} stroke="#3a4037" strokeWidth="5"/></g>)}
 <g transform="translate(760 275)"><ellipse cx="62" cy="188" rx="70" ry="10" fill="#1e3833" opacity=".4"/><path d="M0 0L20-15H130L112 0Z" fill="#9ba995"/><path d="M112 0L130-15V168L112 183Z" fill="#354e46"/><rect width="112" height="183" fill="url(#metalCase)" stroke="#304a42" strokeWidth="3"/>{ids.map((id,i)=>click(id,byId[id].name,onProject,<g className="file-drawer" transform={'translate(5 '+(5+i*35)+')'}><g className="drawer-slide"><path d="M0 0L9-7H111L102 0Z" fill="#c5c4a4"/><rect width="102" height="31" rx="1" fill="#849b85" stroke="#394e43" strokeWidth="2"/><rect x="8" y="6" width="86" height="13" fill="#e8ddbd"/><text x="51" y="15" fontSize="7.5" textAnchor="middle" fill="#33483c">{byId[id].name.slice(0,22)}</text><path d="M39 24h24" stroke="#d9c8a1" strokeWidth="3"/><path d="M4 3H98" stroke="#c7d0b7" opacity=".7"/></g></g>))}</g>
 <g transform="translate(110 380)"><ellipse cx="0" cy="75" rx="34" ry="8" fill="#23382f" opacity=".5"/><path d="M-22 32H22L16 73H-16Z" fill="#ad8058"/>{[-20,-10,0,10,20].map((n,i)=><path key={n} d={`M0 34Q${n*2} 0 ${n} ${-24-i%2*15}Q${n+22} 0 0 34`} fill={i%2?"#6b8960":"#8fa371"}/>)}</g><path d="M175 482H706L815 625H65Z" fill="#394e45" opacity=".5"/><path d="M240 480H660L730 555H170Z" fill="url(#rWood)" stroke="#654d38" strokeWidth="4"/><path d="M170 555H730V572H170Z" fill="#6b4d36"/><path d="M190 572V625M710 572V625" stroke="#5b4737" strokeWidth="12"/>
 {ids.slice(0,3).map((id,i)=>click(id,byId[id].name,onProject,<g transform={'translate('+(310+i*140)+' 519)'}><path d="M-58-27H-18L-10-34H48L63 21H-65Z" fill={['#b46b51','#777f70','#c4a16c'][i]} stroke="#e2cfaa" strokeWidth="2"/><path className="folder-paper" d="M-49-21H43L52 9H-55Z" fill="#e9dfc5"/><path className="folder-flap" d="M-65 21L63 21L52 4H-55Z" fill="#a27c4d" stroke="#72533a"/><text y="2" textAnchor="middle" fontSize="10" fill="#34483d">{byId[id].name.slice(0,18)}</text></g>))}
 </RoomShell>;
}
function Video({onProject,Artwork}){
 const tvs=[['business-as-usual',295,186,.78],['sp-mad-video',705,186,.78],['delete-this-memory',295,407,.98],['moving-in-melaka',705,407,.98]];
 return <RoomShell wall="#2a4a4a" side="#1c3538" ceiling="#1d3234" floor="#4b5752">
 <rect x="80" y="102" width="840" height="421" fill="#1d393b"/><path d="M80 106H920V135H80Z" fill="#9e734d"/><path d="M112 271H888V286H112Z" fill="#ad8962"/><path d="M126 286V302M874 286V302" stroke="#6c513d" strokeWidth="8"/><path d="M60 512H940V558H60Z" fill="#a47b53"/><path d="M80 558V600M920 558V600" stroke="#704c38" strokeWidth="12"/>
 {lamp(268,35)}{lamp(740,35)}
 {tvs.map(([id,x,y,s])=>click(id,byId[id].name,onProject,<g transform={'translate('+x+' '+y+') scale('+s+')'}>
 <ellipse cy="108" rx="160" ry="5" fill="#152c2d" opacity=".72"/>
 <rect x="-174" y="-108" width="348" height="211" rx="19" fill={id==='business-as-usual'?'#727c72':id==='moving-in-melaka'?'#d2c7aa':'#916548'} stroke="#4d4438" strokeWidth="6"/>
 <rect x="-163" y="-97" width="272" height="182" rx="29" fill="#243b39" stroke="#d5d0af" strokeWidth="6"/>
 {art(Artwork,id,-153,-86,252,158)}
 <svg x="-153" y="-86" width="252" height="158" viewBox="0 0 252 158" overflow="hidden" pointerEvents="none"><rect width="252" height="158" filter="url(#rNoise)" className="crt-noise"/><rect width="252" height="158" fill="url(#rScan)"/><rect width="252" height="12" fill="#d8ead5" className="crt-roll"/></svg><circle cx="155" cy="84" r="3" fill="#e7a96b" className="equipment-led"/>
 <path d="M-149-56L94-80V-52L-149 5Z" fill="#dce3d0" opacity=".1"/>
 <circle cx="140" cy="-52" r="16" fill="#d0c5a9" stroke="#514a3d" strokeWidth="4"/><circle cx="140" cy="2" r="11" fill="#c8c0a8"/>
 {[36,51,66].map(n=><path key={n} d={'M116 '+n+'H162'} stroke="#483f35" strokeWidth="5"/>)}
 
 {mark(170,-92)}
 </g>))}
 </RoomShell>;
}
function Graphic({onProject,Artwork}){
 const ids=['toastology','wellplayed','moving-in-melaka','kopi-kompanion','connections-that-care','handle-with-care'];
 return <RoomShell wall="#978564" side="#5c5545" ceiling="#4d473a" floor="#776e5c">
 {lamp(300,35)}{lamp(700,35)}
 <rect x="114" y="99" width="772" height="337" fill="#b7a47d" stroke="#6c5b46" strokeWidth="8"/>
 {ids.map((id,i)=>{const x=143+i%3*242,y=124+Math.floor(i/3)*156;return click(id,byId[id].name,onProject,<g>
 <rect x={x-7} y={y-7} width="220" height="124" fill="#e2cfab" stroke="#896f4f" strokeWidth="2"/>
 {art(Artwork,id,x,y,206,110)}
 {plate(byId[id].name,x+102,y+131,212,byId[id].name.length>19?10:12)}
 {mark(x+201,y+6)}
 </g>)})}
 <path d="M200 480H800L891 568H109Z" fill="url(#rWood)" stroke="#664a36" strokeWidth="5"/><rect x="110" y="568" width="780" height="19" fill="#735039"/><path d="M141 587V625M858 587V625" stroke="#674b34" strokeWidth="13"/>
 <g transform="translate(410 524)"><path d="M-92-28Q-46-41 0-23Q46-41 92-28L84 38Q42 25 0 44Q-42 25-84 38Z" fill="#e8ddc4"/><path d="M0-23V44" stroke="#b39d78" strokeWidth="3"/><circle cx="-36" cy="-3" r="17" fill="#b56a51"/><path d="M20-15H70M20 0H70M20 15H60" stroke="#688777" strokeWidth="4"/></g><g transform="translate(670 520)"><path d="M-55-19H46L63 13H-68Z" fill="#e5d4ac" stroke="#795c42"/><path d="M-46-12H38M-39-4H43M-32 4H49" stroke="#a28e6c" strokeWidth="2"/><path d="M-40 21L40-25" stroke="#a95f42" strokeWidth="5"/></g>
 </RoomShell>;
}
export default function RedrawnRooms({department,onObject,onProject,Artwork,Definitions}){
 const render=department==='ux'?<UX onProject={onProject} Artwork={Artwork}/>:department==='photo'?<Photo onProject={onProject} Artwork={Artwork}/>:department==='ad'?<Ads onProject={onProject} Artwork={Artwork}/>:department==='research'?<Research onProject={onProject} Artwork={Artwork}/>:department==='video'?<Video onProject={onProject} Artwork={Artwork}/>:department==='graphic'?<Graphic onProject={onProject} Artwork={Artwork}/>:<Hub onObject={onObject}/>;
 return <svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid meet" className="office-svg redrawn-office" role="group" aria-label={department?'Interactive '+department+' office':'Interactive creative office'}><D/><Definitions/>{render}<rect width="1000" height="625" fill="url(#rVignette)" pointerEvents="none"/>{department&&<g transform="translate(18 22)" pointerEvents="none"><rect width="272" height="32" fill="#1b3434" fillOpacity=".86" stroke="#d1bb92" strokeOpacity=".6"/><text x="136" y="21" textAnchor="middle" fontSize="11" letterSpacing="2.1" fill="#f4e6cb">{({ux:"UX & INTERACTIVE DESIGN",photo:"PHOTOGRAPHY",ad:"ADVERTISING & CAMPAIGNS",research:"RESEARCH & STRATEGY",graphic:"GRAPHIC DESIGN",video:"VIDEO & CONTENT PRODUCTION"})[department]}</text></g>}<rect width="1000" height="625" filter="url(#rNoise)" opacity=".055" pointerEvents="none" style={{mixBlendMode:"soft-light"}}/><rect width="1000" height="625" fill="url(#rGrain)" opacity=".32" pointerEvents="none"/></svg>;
}