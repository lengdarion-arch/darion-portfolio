import React,{createContext,useContext,useState,useRef,useEffect,useCallback} from 'react';
import {createPortal} from 'react-dom';
import {Play,Pause,Square,Menu,X,SkipBack,SkipForward} from 'lucide-react';
import './vinyl.css';
const Music=createContext(null);
export const useMusic=()=>useContext(Music);
export const PLAYLIST_URL=''; // Add the authorised Spotify playlist URL here later.
export function VinylTarget({children,label='Vinyl player'}){
 const music=useMusic();
 return <g className="vinyl-target" role="button" tabIndex={0} aria-label={label+' — show playback controls'} onPointerEnter={e=>{if(e.pointerType==='mouse')music?.show(e.currentTarget)}} onPointerLeave={e=>{if(e.pointerType==='mouse')music?.hideSoon()}} onFocus={e=>music?.show(e.currentTarget)} onBlur={()=>music?.hideSoon()} onClick={e=>{e.stopPropagation();music?.show(e.currentTarget)}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();music?.show(e.currentTarget,true)}}}>{children}</g>
}
export function VinylProvider({children}){
 const [playing,setPlaying]=useState(false),[paused,setPaused]=useState(false),[demoPlaying,setDemoPlaying]=useState(false),[demoTrack,setDemoTrack]=useState(1),[panel,setPanel]=useState(false),[anchor,setAnchor]=useState(null),[position,setPosition]=useState(null),[source,setSource]=useState(''),[name,setName]=useState(''),[volume,setVolume]=useState(.65),[status,setStatus]=useState('');
 const audio=useRef(null),timer=useRef(null),toolbar=useRef(null),url=useRef(null);
 const hold=()=>clearTimeout(timer.current);
 const hideSoon=()=>{hold();timer.current=setTimeout(()=>{if(!toolbar.current?.contains(document.activeElement))setAnchor(null)},350)};
 const show=(el,keyboard=false)=>{if(el.getRootNode()!==document)return;hold();setAnchor(el);const r=el.getBoundingClientRect();setPosition({x:r.left+r.width/2,y:r.top});if(keyboard)setTimeout(()=>toolbar.current?.querySelector('button')?.focus(),0)};
 useEffect(()=>{if(!anchor)return;let frame;const tick=()=>{if(!anchor.isConnected){setAnchor(null);return}const r=anchor.getBoundingClientRect();setPosition(p=>p&&Math.abs(p.x-r.left-r.width/2)<.5&&Math.abs(p.y-r.top)<.5?p:{x:r.left+r.width/2,y:r.top});frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[anchor]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape'){setPanel(false);setAnchor(null)}};const outside=e=>{if(!toolbar.current?.contains(e.target)&&!e.target.closest?.('.vinyl-target'))setAnchor(null)};document.addEventListener('keydown',close);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',outside);clearTimeout(timer.current)}},[]);
 useEffect(()=>{document.documentElement.dataset.vinylPlaying=playing||demoPlaying?'yes':'no';return()=>delete document.documentElement.dataset.vinylPlaying},[playing,demoPlaying]);
 useEffect(()=>{if(audio.current)audio.current.volume=volume},[volume]);
 useEffect(()=>()=>{if(url.current)URL.revokeObjectURL(url.current)},[]);
 const play=async()=>{if(!source){setDemoPlaying(true);setPaused(false);setStatus('');return}try{await audio.current.play();setStatus('')}catch{setStatus('Playback could not start. Try another audio file.')}};
 const pause=()=>{setDemoPlaying(false);audio.current?.pause();setPaused(true)};
 const stop=()=>{setDemoPlaying(false);setPaused(false);if(audio.current){audio.current.pause();audio.current.currentTime=0}setStatus('Stopped')};
 const skip=direction=>{if(source){setStatus('Track switching requires a playlist.');return}setDemoTrack(n=>Math.max(1,n+direction));setStatus('Silent demo — track selection only')};
 const cycle=()=>playing||demoPlaying?pause():paused?stop():play();
 const NextIcon=playing||demoPlaying?Pause:paused?Square:Play;
 const nextLabel=playing||demoPlaying?'Pause':paused?'Stop':'Play';
 const load=e=>{const file=e.target.files?.[0];if(!file)return;stop();if(url.current)URL.revokeObjectURL(url.current);url.current=URL.createObjectURL(file);setSource(url.current);setName(file.name);setStatus('Ready to play')};
 const open=()=>{setPanel(true);setAnchor(null)};
 return <Music.Provider value={{playing:playing||demoPlaying,show,hideSoon,open}}>{children}<audio ref={audio} src={source||undefined} onPlay={()=>{setPlaying(true);setPaused(false)}} onPause={()=>setPlaying(false)} onEnded={()=>{setPlaying(false);setPaused(false)}} onError={()=>{setPlaying(false);setStatus('Audio unavailable')}}/>
 {createPortal(<>{anchor&&position&&<div ref={toolbar} className="vinyl-toolbar" style={{left:Math.max(100,Math.min(window.innerWidth-100,position.x)),top:Math.max(48,position.y-5)}} onPointerEnter={hold} onPointerLeave={hideSoon} onFocus={hold} onBlur={hideSoon} role="group" aria-label="Vinyl playback controls"><button title={nextLabel} aria-label={nextLabel} onClick={cycle}><NextIcon/></button><span className="vinyl-skip-group" style={{display:"flex",borderInline:"1px solid #82745e"}}><button title="Previous song" aria-label="Previous song" onClick={()=>skip(-1)}><SkipBack/></button><button title="Next song" aria-label="Next song" onClick={()=>skip(1)}><SkipForward/></button></span><button title="Music settings" aria-label="Music settings" onClick={open}><Menu/></button></div>}
 {panel&&<aside className="vinyl-panel" aria-label="Hi-fi settings"><header><span>HI-FI / OFFICE RADIO</span><button aria-label="Close music settings" onClick={()=>setPanel(false)}><X/></button></header><div className="vinyl-panel-display"><small>{playing?'NOW PLAYING':demoPlaying?'SILENT DEMO':'STANDBY'}</small><strong>{name||('Demo track '+demoTrack)}</strong><span role="status">{status||'Choose a local audio file to test playback.'}</span></div><div className="vinyl-panel-buttons"><button onClick={()=>skip(-1)} aria-label="Previous song"><SkipBack/></button><button className="vinyl-main-play" onClick={playing||demoPlaying?pause:play} aria-label={playing||demoPlaying?"Pause":"Play"}>{playing||demoPlaying?<Pause/>:<Play/>}</button><button onClick={()=>skip(1)} aria-label="Next song"><SkipForward/></button></div><button className="vinyl-panel-stop" onClick={stop} aria-label="Stop playback"><Square/> Stop</button><label>VOLUME <input type="range" min="0" max="1" step=".01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label><label className="vinyl-file">SELECT LOCAL RECORD<input type="file" accept="audio/*" onChange={load}/></label><small>Local files stay on your device.</small>{PLAYLIST_URL?<a href={PLAYLIST_URL} target="_blank" rel="noreferrer">Open Spotify playlist ↗</a>:<small>Spotify playlist not connected yet.</small>}</aside>}</>,document.body)}</Music.Provider>
}
