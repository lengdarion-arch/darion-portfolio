import React,{createContext,useContext,useState,useRef,useEffect,useCallback} from 'react';
import {createPortal} from 'react-dom';
import {Play,Pause,Menu,X,Shuffle,SkipBack,SkipForward} from 'lucide-react';
import spotifyTracks from '../data/spotify-tracks.json';
import {useSpotifyConnect} from './SpotifyConnect';
import './vinyl.css';
const FREE_TRACKS=["Apero Hour","Just As Soon","Backbay Lounge","Bossa Antigua","Bass Vibes","George Street Shuffle","Lobby Time","Vibing Over Venus","Shades of Spring","Crinoline Dreams","Sidewalk Shade","Intractable","I Knew a Guy","Jazz Brunch","Groove Grove","Smooth Lovin","Long Stroll","Night on the Docks - Trumpet","Modern Jazz Samba","Space Jazz"];
const freeUrl=i=>import.meta.env.BASE_URL+'audio/office-radio/'+i+'.mp3';
const Music=createContext(null);
export const useMusic=()=>useContext(Music);
export const PLAYLIST_URL='https://open.spotify.com/playlist/5wE7oVON0PUYTLSvwW3AVh';
// The snapshot may be refreshed by the optional GitHub Actions Spotify sync.
const PLAYLIST_TRACK_IDS=spotifyTracks.map(track=>track.id);
export function VinylTarget({children,label='Vinyl player'}){
 const music=useMusic();
 return <g className="vinyl-target" role="button" tabIndex={0} aria-label={label+' — show playback controls'} onPointerEnter={e=>{if(e.pointerType==='mouse')music?.show(e.currentTarget)}} onPointerLeave={e=>{if(e.pointerType==='mouse')music?.hideSoon()}} onFocus={e=>music?.show(e.currentTarget)} onBlur={()=>music?.hideSoon()} onClick={e=>{if(e.currentTarget.getRootNode()!==document)return;e.stopPropagation();music?.show(e.currentTarget)}} onKeyDown={e=>{if(e.currentTarget.getRootNode()!==document)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();music?.show(e.currentTarget,true)}}}>{children}</g>
}
const checkPlayback=new URLSearchParams(location.search).get('check')==='spotify';
// Only the explicit diagnostic link displays this local measurement.
// No account details, timers or playback data are sent to a server.
function measurePlayback(run,data,now){
 if(run.done||!run.started)return;
 const {position:p,duration:d,isPaused,isBuffering,playingURI}=data;
 if(!Number.isFinite(p)||p<0||isBuffering)return;
 const end=message=>{run.done=true;return message};
 const seconds=Math.floor(p/1000);
 const short=d>0&&d<=31000;
 if(run.last!=null){
  const changed=playingURI&&run.uri&&playingURI!==run.uri;
  if(changed||p<run.last-1500)return end('Track changed or restarted at '+Math.round(run.last/1000)+'s. '+(run.short?'Likely preview.':'Continuous playback unverified.'));
  if(p-run.last>now-run.time+3500)return end('Position jumped. Refresh and retry without seeking.');
 }
 if(isPaused){
  if(run.last!=null&&run.short&&run.last>=24000)return end('Short clip stopped near 30s. Likely preview.');
  if(run.last>0)return end('Paused before verification. Refresh to retry.');
  return;
 }
 if(run.last==null){
  if(p>6500)return end('Already partway through. Refresh and start from zero.');
  run.first=p;run.start=now;run.samples=0;
 }
 if(run.last==null||p>run.last)run.samples++;
 run.uri=playingURI||run.uri;run.last=p;run.time=now;run.short=short;
 if(!short&&run.samples>=4&&now-run.start>=31000&&p-run.first>=32000&&p<=now-run.start+run.first+3500)
  return end('Passed 30s without a reset. Spotify reached '+seconds+'s. Confirm the same song is audible.');
 return 'Spotify position '+seconds+'s'+(short?' · Short clip reported. Likely preview.':' · Keep listening without skipping.');
}
export function VinylProvider({children}){
 const trial=useRef({});
 const [result,setResult]=useState('Press Play below and listen for 45 seconds. Keep this tab open.');
 const resetTrial=()=>{trial.current={};setResult('Press Play below and listen for 45 seconds. Keep this tab open.')};
 const [playing,setPlaying]=useState(false),[demoPlaying,setDemoPlaying]=useState(false),[demoTrack,setDemoTrack]=useState(1),[panel,setPanel]=useState(()=>{try{const shouldOpen=sessionStorage.getItem('office.spotify.openPanel')==='1';sessionStorage.removeItem('office.spotify.openPanel');return shouldOpen||checkPlayback}catch{return checkPlayback}}),[anchor,setAnchor]=useState(null),[position,setPosition]=useState(null),[source,setSource]=useState(''),[name,setName]=useState(''),[volume,setVolume]=useState(.65),[status,setStatus]=useState('');
 const [mode,setMode]=useState('curated'),[freeIndex,setFreeIndex]=useState(0);
 const freeHistory=useRef([0]),freeCursor=useRef(0),freeRequest=useRef(0);
 const [available,setAvailable]=useState([]);
 useEffect(()=>{let active=true;fetch(import.meta.env.BASE_URL+'audio/office-radio/available.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('manifest');return r.json()}).then(ids=>{if(active){const valid=ids.filter(i=>Number.isInteger(i)&&i>=0&&i<FREE_TRACKS.length);setAvailable(valid);if(valid.length&&!valid.includes(0))setFreeIndex(valid[0])}}).catch(()=>{if(active)setStatus('Office Radio catalogue could not load. Refresh to retry.')});return()=>{active=false}},[]);
 const pendingPlay=useRef(false),spotify=useRef(null),embedHost=useRef(null),[spotifyReady,setSpotifyReady]=useState(false);
 const [restored]=useState(()=>{
  try{
   const saved=JSON.parse(sessionStorage.getItem('office.embed.selection'));
   if(saved && Date.now()-saved.at<600000 && PLAYLIST_TRACK_IDS.includes(saved.id))return saved.id;
  }catch{}
  return '';
 });
 const individual=useRef(Boolean(restored));
 const recentTracks=useRef([]),trackId=useRef(restored),pendingTrack=useRef('');
 const history=useRef(restored?[restored]:[]),historyIndex=useRef(restored?0:-1);
 const [selectedTrack,setSelectedTrack]=useState(()=>spotifyTracks.find(t=>t.id===restored)||null);
 const authStarted=useRef(false);
 const spotifyConnect=useSpotifyConnect(isPlaying=>{if(mode==='curated'){setPlaying(isPlaying);if(isPlaying)setStatus('')}},id=>{if(id&&PLAYLIST_TRACK_IDS.includes(id)&&id!==trackId.current){trackId.current=id;setSelectedTrack(spotifyTracks.find(t=>t.id===id));history.current=history.current.slice(0,historyIndex.current+1);history.current.push(id);historyIndex.current=history.current.length-1}});
 const playlistUri='spotify:playlist:5wE7oVON0PUYTLSvwW3AVh';
 const [embedRevision,setEmbedRevision]=useState(0),[signInPending,setSignInPending]=useState(false);
 // Keep reload recovery tab-local. Never persist Spotify credentials or playback entitlement.
 useEffect(()=>{
  try{sessionStorage.removeItem('office.embed.selection')}catch{}
  if(!panel||mode!=='curated'||source||spotifyConnect.configured)return;
  const saveOnReload=event=>{
   if(event.persisted)return;
   try{
    const office=window.history.state?.office;
    const savedAt=Date.now();
    if(office)sessionStorage.setItem('office.spotify.return',JSON.stringify({office,savedAt}));
    sessionStorage.setItem('office.spotify.openPanel','1');
    if(individual.current&&trackId.current)
     sessionStorage.setItem('office.embed.selection',JSON.stringify({id:trackId.current,at:savedAt}));
   }catch{}
  };
  window.addEventListener('pagehide',saveOnReload);
  return()=>window.removeEventListener('pagehide',saveOnReload);
 },[panel,mode,source,spotifyConnect.configured]);
 const signInAway=useRef(false);
 const refreshEmbed=()=>{if(checkPlayback)resetTrial();if(mode!=='curated'||source||spotifyConnect.ready)return;pendingPlay.current=false;pendingTrack.current='';setSpotifyReady(false);setPlaying(false);setSignInPending(false);setStatus('Reconnecting Spotify…');setEmbedRevision(v=>v+1)};
 useEffect(()=>{
  if(!signInPending)return;
  const back=event=>{
   if(!signInAway.current)return;
   if(document.hidden)return;
   if(event.type==='pointerdown'&&event.target.closest?.('.vinyl-spotify-auth-btn,.vinyl-spotify-refresh'))return;
   signInAway.current=false;
   refreshEmbed();
  };
  // Background tabs and embedded browsers sometimes omit window focus.
  window.addEventListener('focus',back);
  document.addEventListener('visibilitychange',back);
  document.addEventListener('pointerdown',back,true);
  window.addEventListener('pageshow',back);
  return()=>{
   window.removeEventListener('focus',back);
   document.removeEventListener('visibilitychange',back);
   document.removeEventListener('pointerdown',back,true);
   window.removeEventListener('pageshow',back);
  };
 },[signInPending,mode,source,spotifyConnect.ready]);
 useEffect(()=>{if(mode!=='curated'||source)setSignInPending(false)},[mode,source]);
 
 const audio=useRef(null),timer=useRef(null),toolbar=useRef(null),url=useRef(null);
 const hold=()=>clearTimeout(timer.current);
 const hideSoon=()=>{hold();timer.current=setTimeout(()=>{if(!toolbar.current?.contains(document.activeElement))setAnchor(null)},350)};
 const show=(el,keyboard=false)=>{if(el.getRootNode()!==document)return;hold();setAnchor(el);const r=el.getBoundingClientRect();setPosition({x:r.left+r.width/2,y:r.top});if(keyboard)setTimeout(()=>toolbar.current?.querySelector('button')?.focus(),0)};
 useEffect(()=>{if(!anchor)return;let frame;const tick=()=>{if(!anchor.isConnected){setAnchor(null);return}const r=anchor.getBoundingClientRect();setPosition(p=>p&&Math.abs(p.x-r.left-r.width/2)<.5&&Math.abs(p.y-r.top)<.5?p:{x:r.left+r.width/2,y:r.top});frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[anchor]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape'){setPanel(false);setAnchor(null)}};const outside=e=>{if(!toolbar.current?.contains(e.target)&&!e.target.closest?.('.vinyl-target'))setAnchor(null)};document.addEventListener('keydown',close);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',outside);clearTimeout(timer.current)}},[]);
 useEffect(()=>{document.documentElement.dataset.vinylPlaying=playing||demoPlaying?'yes':'no';return()=>delete document.documentElement.dataset.vinylPlaying},[playing,demoPlaying]);
 useEffect(()=>{if(audio.current)audio.current.volume=volume},[volume]);
 useEffect(()=>()=>{if(url.current)URL.revokeObjectURL(url.current)},[]);
 const play=async()=>{if(checkPlayback&&mode==='curated'&&!source&&!trial.current.started){trial.current={started:true};setResult('Waiting for Spotify playback…')}if(mode==='free'){if(!available.length){setStatus('Office Radio is loading.');return}startFree(available.includes(freeIndex)?freeIndex:available[0]);return}if(mode==='curated'&&!source){if(spotifyConnect.ready){try{if(authStarted.current)await spotifyConnect.resume();else{await spotifyConnect.start(trackId.current||undefined);authStarted.current=true}setStatus('')}catch(e){setStatus(e.message)}return}if(signInPending){refreshEmbed();pendingPlay.current=true;return}if(spotify.current&&spotifyReady){spotify.current.resume();setStatus('Starting Spotify…')}else{pendingPlay.current=true;setStatus('Loading Spotify…')}return}try{await audio.current.play();setStatus('')}catch{setStatus('Playback could not start. Try another audio file.')}};
 const pause=()=>{freeRequest.current++;pendingPlay.current=false;setDemoPlaying(false);if(mode==='curated'&&!source){if(spotifyConnect.ready){spotifyConnect.pause().catch(e=>setStatus(e.message))}else spotify.current?.pause();}else audio.current?.pause();};
 const stop=()=>{setDemoPlaying(false);if(audio.current){audio.current.pause();audio.current.currentTime=0}setStatus('Stopped')};
  const cycle=()=>playing||demoPlaying?pause():play();
 const selectSpotifyTrack=(id,addToHistory=true)=>{
  if(source){setStatus('Track navigation is for the Spotify playlist.');return}
  const track=spotifyTracks.find(item=>item.id===id);
  if(!track)return;
  if(addToHistory){if(historyIndex.current<0&&trackId.current&&trackId.current!==id){history.current=[trackId.current];historyIndex.current=0}history.current=history.current.slice(0,historyIndex.current+1);if(history.current.at(-1)!==id)history.current.push(id);historyIndex.current=history.current.length-1}
  individual.current=true;trackId.current=id;setSelectedTrack(track);if(spotifyConnect.ready){spotifyConnect.start(id).then(()=>{authStarted.current=true;setStatus('')}).catch(e=>setStatus(e.message));return}pendingTrack.current='spotify:track:'+id;pendingPlay.current=true;
  // The embed has no native skip commands. Switch content and request playback in the same gesture.
  if(signInPending)setSignInPending(false);
  if(spotifyReady&&spotify.current){setPlaying(false);(spotify.current.loadEntity||spotify.current.loadUri).call(spotify.current,pendingTrack.current);pendingTrack.current='';pendingPlay.current=false;spotify.current.play();setStatus('Starting selected track…');}
  else setStatus('Loading Spotify for the selected track…');
 };
 const startFree=i=>{const a=audio.current;if(!a)return;const request=++freeRequest.current;const target=new URL(freeUrl(i),document.baseURI).href;if(a.src!==target){a.pause();a.src=target;a.load();}setStatus('Loading recording…');a.play().then(()=>{if(request===freeRequest.current)setStatus('')}).catch(e=>{if(request===freeRequest.current&&e.name!=='AbortError')setStatus('Could not play this recording. Try another track.')})};
 const chooseFree=(i,record=true)=>{if(!available.includes(i))return;if(record){freeHistory.current=freeHistory.current.slice(0,freeCursor.current+1);freeHistory.current.push(i);freeCursor.current=freeHistory.current.length-1}setFreeIndex(i);startFree(i)};
 const shuffle=()=>{if(mode==='free'){const pool=available.filter(i=>i!==freeIndex);if(pool.length)chooseFree(pool[Math.floor(Math.random()*pool.length)]);return}
  if(source){setStatus('Shuffle is available for the Spotify playlist.');return}
  const avoid=new Set(recentTracks.current.slice(-10));if(trackId.current)avoid.add(trackId.current);
  const pool=PLAYLIST_TRACK_IDS.filter(id=>!avoid.has(id));
  const choices=pool.length?pool:PLAYLIST_TRACK_IDS.filter(id=>id!==trackId.current);
  const id=choices[Math.floor(Math.random()*choices.length)];
  if(!id)return;
  recentTracks.current=[...recentTracks.current,id].slice(-10);
  selectSpotifyTrack(id);
 };
 const skip=(direction)=>{if(mode==='free'){const n=freeCursor.current+direction;if(n>=0&&n<freeHistory.current.length&&available.includes(freeHistory.current[n])){freeCursor.current=n;chooseFree(freeHistory.current[n],false)}else if(available.length)chooseFree(available[(available.indexOf(freeIndex)+direction+available.length)%available.length]);return}
  if(source){setStatus('Track navigation is for the Spotify playlist.');return}
  if(!PLAYLIST_TRACK_IDS.length)return;
  if(direction<0&&historyIndex.current>0){historyIndex.current--;selectSpotifyTrack(history.current[historyIndex.current],false);return}
  if(direction>0&&historyIndex.current<history.current.length-1){historyIndex.current++;selectSpotifyTrack(history.current[historyIndex.current],false);return}
  const current=PLAYLIST_TRACK_IDS.indexOf(trackId.current);
  const index=current<0?(direction>0?0:PLAYLIST_TRACK_IDS.length-1):(current+direction+PLAYLIST_TRACK_IDS.length)%PLAYLIST_TRACK_IDS.length;
  if(direction<0){history.current.unshift(PLAYLIST_TRACK_IDS[index]);historyIndex.current=0;selectSpotifyTrack(PLAYLIST_TRACK_IDS[index],false);return}
  selectSpotifyTrack(PLAYLIST_TRACK_IDS[index]);
 };
 useEffect(()=>{if(spotifyConnect.ready){document.documentElement.setAttribute('data-spotify-full-ready','');spotify.current?.pause();pendingPlay.current=false;setStatus('Spotify full player connected.')}else{document.documentElement.removeAttribute('data-spotify-full-ready');authStarted.current=false}return()=>document.documentElement.removeAttribute('data-spotify-full-ready')},[spotifyConnect.ready]);
 const isPlaying=playing||demoPlaying;
 const nextLabel=playing||demoPlaying?'Pause':'Play';
 const load=e=>{const file=e.target.files?.[0];if(!file)return;stop();if(url.current)URL.revokeObjectURL(url.current);url.current=URL.createObjectURL(file);setSource(url.current);setName(file.name);setStatus('Ready to play')};
 const open=()=>{setPanel(true);setAnchor(null)};
 useEffect(()=>{if(mode!=='curated'||source||signInPending||!embedHost.current)return;let active=true;const host=embedHost.current;const mount=document.createElement('div');host.appendChild(mount); 
  const init=api=>{if(!active)return;const initialUri=pendingTrack.current||(individual.current&&trackId.current?'spotify:track:'+trackId.current:playlistUri);
  api.createController(mount,{uri:initialUri,width:'100%',height:352},controller=>{if(!active){controller.destroy();return}if(pendingTrack.current&&pendingTrack.current===initialUri)pendingTrack.current='';
  spotify.current=controller;controller.addListener('ready',()=>{if(active){setSpotifyReady(true);setStatus('Player ready. Press Play.');if(pendingTrack.current){(controller.loadEntity||controller.loadUri).call(controller,pendingTrack.current);pendingTrack.current='';}if(pendingPlay.current){pendingPlay.current=false;controller.play();setStatus('Starting Spotify… If blocked, press Play again.')}}});
  controller.addListener('playback_update',e=>{if(active&&!document.documentElement.hasAttribute('data-spotify-full-ready')){if(!e.data)return;
  if(checkPlayback){const reading=measurePlayback(trial.current,e.data,performance.now());if(reading)setResult(reading)}
  const id=(e.data.playingURI||e.data.uri||'').replace('spotify:track:','');
  // Ignore late updates from the old track during a controller content switch.
  if(individual.current && id && id!==trackId.current)return;
  if(!individual.current && e.data.isPaused===false && !e.data.isBuffering){
    // Playlist embeds may report just the playlist URI. Seed navigation from
    // the first item without displaying an unconfirmed title.
    const confirmed=PLAYLIST_TRACK_IDS.includes(id);
    const cursor=confirmed?id:(trackId.current||PLAYLIST_TRACK_IDS[0]);
    if(confirmed)setSelectedTrack(spotifyTracks.find(t=>t.id===id));
    if(cursor && cursor!==trackId.current){trackId.current=cursor;history.current=history.current.slice(0,historyIndex.current+1);history.current.push(cursor);historyIndex.current=history.current.length-1}
  }
  setPlaying(e.data.isPaused===false&&!e.data.isBuffering);if(e.data.isPaused===false&&!e.data.isBuffering)setStatus('')}});})};
  if(window.__officeSpotifyAPI)init(window.__officeSpotifyAPI);else{window.onSpotifyIframeApiReady=api=>{window.__officeSpotifyAPI=api;init(api)};if(!document.getElementById('office-spotify-api')){const script=document.createElement('script');script.id='office-spotify-api';script.src='https://open.spotify.com/embed/iframe-api/v1';script.async=true;script.onerror=()=>{script.remove();if(active)setStatus('Spotify could not load. Open the playlist directly below.')};document.body.appendChild(script)}}
  return()=>{active=false;spotify.current?.pause();spotify.current?.destroy();spotify.current=null;host.replaceChildren();setSpotifyReady(false);setPlaying(false)}},[source,mode,embedRevision,signInPending]);
 return <Music.Provider value={{playing:playing||demoPlaying,show,hideSoon,open}}>{children}<audio ref={audio} src={mode==='free'?undefined:source||undefined} preload="none" onWaiting={()=>setPlaying(false)} onPlaying={()=>{setPlaying(true);setStatus('')}} onPause={()=>setPlaying(false)} onEnded={()=>{setPlaying(false);if(mode==='free')skip(1)}} onError={()=>{if(audio.current?.error){setPlaying(false);setStatus('Could not load this recording. Choose another track.')}}}/>
 {createPortal(<>{anchor&&position&&<div ref={toolbar} className="vinyl-toolbar" style={{left:Math.max(100,Math.min(window.innerWidth-100,position.x)),top:Math.max(48,position.y-5)}} onPointerEnter={hold} onPointerLeave={hideSoon} onFocus={hold} onBlur={hideSoon} role="group" aria-label="Vinyl playback controls"><button className="vinyl-hover-shuffle" title="Play a random song" aria-label="Play a random song" onClick={e=>{e.stopPropagation();shuffle()}}><Shuffle/></button><button title="Previous playlist song" aria-label="Previous playlist song" onClick={e=>{e.stopPropagation();skip(-1)}}><SkipBack/></button><button className="vinyl-hover-play" title={nextLabel} aria-label={nextLabel} onClick={e=>{e.stopPropagation();cycle()}} data-transport="play-pause-v2">{isPlaying?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button><button title="Next playlist song" aria-label="Next playlist song" onClick={e=>{e.stopPropagation();skip(1)}}><SkipForward/></button><button title="Music settings" aria-label="Music settings" onClick={e=>{e.stopPropagation();open()}}><Menu/></button></div>}
 <aside inert={!panel?true:undefined} style={{visibility:panel?"visible":"hidden",pointerEvents:panel?"auto":"none",animation:panel?undefined:"none"}} className="vinyl-panel" aria-label="Hi-fi settings"><header><span>HI-FI / OFFICE RADIO</span><button aria-label="Close music settings" onClick={()=>setPanel(false)}><X/></button></header><div role="group" aria-label="Music source" style={{display:'flex',gap:8}}>{[['curated','Curated'],['free','Copyright-free']].map(([id,label])=><button key={id} aria-pressed={mode===id} style={{flex:1,padding:8,opacity:mode===id?1:.65}} onClick={()=>{if(mode===id)return;pause();setSignInPending(false);pendingTrack.current='';if(audio.current){audio.current.removeAttribute('src');audio.current.load()}setPlaying(false);setStatus('');setMode(id)}}>{label}</button>)}</div><div className="vinyl-panel-display"><small>{playing?'NOW PLAYING':demoPlaying?'SILENT DEMO':'STANDBY'}</small><strong>{mode==='free'?FREE_TRACKS[freeIndex]:name||(selectedTrack?selectedTrack.title:'Office playlist')}</strong>{mode==='curated'&&selectedTrack&&!source&&<small>{selectedTrack.artist}</small>}<span role="status">{status||'Choose a song or use the playback controls.'}</span></div>{checkPlayback&&mode==='curated'&&!source&&<div style={{padding:10,border:'1px solid #b99a69',borderRadius:5,fontSize:14,lineHeight:1.45,flexShrink:0}}><strong>PLAYBACK CHECK</strong><div>{result}</div><small>Use Refresh player to restart. Results stay on this device.</small></div>}<div className="vinyl-panel-buttons"><button className="vinyl-panel-shuffle" onClick={shuffle} title="Play a random song" aria-label="Play a random song"><Shuffle/></button><button className="vinyl-panel-skip" onClick={()=>skip(-1)} title="Previous playlist song" aria-label="Previous playlist song"><SkipBack/></button><button className="vinyl-main-play" onClick={playing||demoPlaying?pause:play} aria-label={playing||demoPlaying?"Pause":"Play"}>{playing||demoPlaying?<Pause/>:<Play/>}</button><button className="vinyl-panel-skip" onClick={()=>skip(1)} title="Next playlist song" aria-label="Next playlist song"><SkipForward/></button></div>{mode==='curated'&&!source&&<><div className="vinyl-spotify-connect" aria-label="Spotify playback"><strong>SPOTIFY CONNECTION</strong>{spotifyConnect.configured?(spotifyConnect.connected?<><small>{spotifyConnect.name?`Connected as ${spotifyConnect.name}`:"Checking account…"}{spotifyConnect.ready?" · Full player ready":spotifyConnect.premium===false?" · Premium required":" · Waiting for player"}</small><button className="vinyl-spotify-auth-btn" onClick={spotifyConnect.disconnect}>DISCONNECT SPOTIFY</button></>:<><small>Connect once through Spotify. Your session will restore automatically in this browser tab after authorisation.</small><button className="vinyl-spotify-auth-btn" onClick={spotifyConnect.connect}>CONNECT SPOTIFY</button></>):<><small>Already signed in? Try Play. Otherwise, sign in and return to this tab.</small><a href="https://accounts.spotify.com/en/login" target="_blank" rel="noopener noreferrer" className="vinyl-spotify-auth-btn" onClick={()=>{signInAway.current=true;pendingPlay.current=false;pendingTrack.current='';setStatus('Waiting for your return from Spotify…');setSignInPending(true)}}>SIGN IN TO SPOTIFY ↗</a><button className="vinyl-spotify-refresh" onClick={refreshEmbed}>Refresh player</button>{signInPending&&<small role="status">Return here when finished. Tap the panel to reconnect if needed.</small>}</>}{spotifyConnect.error&&<small role="status">{spotifyConnect.error}</small>}<small>{spotifyConnect.configured?"Full playback requires Spotify Premium and access approved by Spotify.":"Spotify may limit playback to previews. This player cannot verify sign-in. Private browsing, blocked cookies or disabled protected content can affect playback. Refresh after changing settings."}</small></div><div style={{flex:spotifyConnect.ready?"0 0 0px":"0 0 352px",minHeight:spotifyConnect.ready?0:352,width:"100%",display:spotifyConnect.ready?"none":undefined}}><div ref={embedHost}/></div></>}{mode==='free'?<><div style={{display:'grid',gap:4}}>{FREE_TRACKS.map((title,i)=>available.includes(i)&&<button key={title} aria-current={i===freeIndex?'true':undefined} onClick={()=>chooseFree(i)} style={{textAlign:'left',padding:8,opacity:i===freeIndex?1:.75}}>{i+1}. {title}</button>)}</div><small>All recordings by Kevin MacLeod (incompetech.com), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>. <a href="https://incompetech.com/music/royalty-free/" target="_blank" rel="noreferrer">Original music catalogue</a>. Unmodified recordings.</small></>:<><small>Spotify may use cookies and process listening data. <a href="https://www.spotify.com/legal/privacy-policy/" target="_blank" rel="noreferrer">Spotify privacy policy</a>.</small>{source&&<label>VOLUME <input type="range" min="0" max="1" step=".01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label>}<label className="vinyl-file">SELECT LOCAL RECORD<input type="file" accept="audio/*" onChange={load}/></label><small>Local files stay on your device.</small>{PLAYLIST_URL?<a href={PLAYLIST_URL} target="_blank" rel="noreferrer">Browse all songs on Spotify ↗</a>:<small>Spotify playlist not connected yet.</small>}</>}{mode==='free'&&<label>VOLUME <input type="range" min="0" max="1" step=".01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label>}</aside></>,document.body)}</Music.Provider>
}
