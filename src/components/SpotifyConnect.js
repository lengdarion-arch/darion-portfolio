import {useCallback,useEffect,useRef,useState} from 'react';

// Browser-only Spotify Authorization Code + PKCE. No client secret is ever bundled.
const CLIENT_ID=(import.meta.env.VITE_SPOTIFY_CLIENT_ID||'').trim();
const KEY='office.spotify.oauth.v1';
const PENDING='office.spotify.pkce.v1';
const SCOPES='streaming user-read-private user-modify-playback-state user-read-playback-state';
const uri=()=>new URL(import.meta.env.BASE_URL,window.location.origin).href;
const encode=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const random=()=>encode(crypto.getRandomValues(new Uint8Array(48)));
function readSession(){try{return JSON.parse(sessionStorage.getItem(KEY)||'null')}catch{return null}}
function storeSession(value){if(value)sessionStorage.setItem(KEY,JSON.stringify(value));else sessionStorage.removeItem(KEY)}
async function requestToken(parameters){
 const response=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(parameters)});
 const data=await response.json();
 if(!response.ok)throw Error(data.error_description||data.error||'Spotify authorisation failed');
 return data;
}
let sdkLoad;
function loadSdk(){
 if(window.Spotify?.Player)return Promise.resolve(window.Spotify);
 if(sdkLoad)return sdkLoad;
 sdkLoad=new Promise((resolve,reject)=>{
  const previous=window.onSpotifyWebPlaybackSDKReady;
  window.onSpotifyWebPlaybackSDKReady=()=>{previous?.();resolve(window.Spotify)};
  let script=document.getElementById('office-spotify-web-sdk');
  if(!script){script=document.createElement('script');script.id='office-spotify-web-sdk';script.src='https://sdk.scdn.co/spotify-player.js';script.async=true;document.body.appendChild(script)}
  script.addEventListener('error',()=>reject(Error('Spotify playback SDK did not load')),{once:true});
 });
 return sdkLoad;
}
export function useSpotifyConnect(onState,onTrack){
 const [session,setSession]=useState(readSession),[profile,setProfile]=useState(null),[device,setDevice]=useState(''),[error,setError]=useState(''),[checking,setChecking]=useState(Boolean(readSession())),[sdkStatus,setSdkStatus]=useState('');
 const sessionRef=useRef(session),refreshRef=useRef(null),player=useRef(null),deviceRef=useRef('');
 const onStateRef=useRef(onState),onTrackRef=useRef(onTrack);
 onStateRef.current=onState;onTrackRef.current=onTrack;
 const save=useCallback(value=>{sessionRef.current=value;storeSession(value);setSession(value)},[]);
 const getToken=useCallback(async()=>{
  let current=sessionRef.current;
  if(!current)throw Error('Connect Spotify first');
  if(current.expires_at>Date.now()+60000)return current.access_token;
  if(!current.refresh_token)throw Error('Spotify session expired. Connect again.');
  if(!refreshRef.current)refreshRef.current=requestToken({grant_type:'refresh_token',refresh_token:current.refresh_token,client_id:CLIENT_ID}).then(data=>{const updated={...current,access_token:data.access_token,refresh_token:data.refresh_token||current.refresh_token,expires_at:Date.now()+data.expires_in*1000};save(updated);return updated.access_token}).finally(()=>{refreshRef.current=null});
  return refreshRef.current;
 },[save]);
 const disconnect=useCallback(()=>{player.current?.disconnect();player.current=null;deviceRef.current='';setDevice('');setProfile(null);setSdkStatus('');setError('');save(null);onStateRef.current?.(false)},[save]);
 const connect=useCallback(async()=>{
  if(!CLIENT_ID){setError('Spotify app setup is not complete.');return}
  try{
   setError('');
   const verifier=random(),state=random();
   const challenge=encode(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
   sessionStorage.setItem(PENDING,JSON.stringify({state,verifier,created:Date.now()}));
   try{const office=history.state?.office;if(office)sessionStorage.setItem('office.spotify.return',JSON.stringify({office,savedAt:Date.now()}));sessionStorage.setItem('office.spotify.openPanel','1')}catch{}
   const search=new URLSearchParams({client_id:CLIENT_ID,response_type:'code',redirect_uri:uri(),scope:SCOPES,code_challenge_method:'S256',code_challenge:challenge,state,show_dialog:'false'});
   window.location.assign('https://accounts.spotify.com/authorize?'+search);
  }catch(e){setError(e.message||'Unable to start Spotify sign-in')}
 },[]);
 useEffect(()=>{
  let active=true;
  const check=async()=>{
   const params=new URLSearchParams(location.search);
   if(params.has('code')||params.has('error')){
    // Never leave authorisation codes in the address bar.
    const code=params.get('code'),state=params.get('state'),denied=params.get('error');
    params.delete('code');params.delete('state');params.delete('error');
    history.replaceState(history.state,'',location.pathname+(params.size?'?'+params:'')+location.hash);
    const pending=JSON.parse(sessionStorage.getItem(PENDING)||'null');sessionStorage.removeItem(PENDING);
    if(denied){if(active)setError(denied==='access_denied'?'Spotify connection was cancelled.':denied);return}
    if(!CLIENT_ID||!code||!pending||pending.state!==state||Date.now()-pending.created>600000){if(active)setError('Spotify security check failed. Please connect again.');return}
    try{
     const result=await requestToken({grant_type:'authorization_code',code,redirect_uri:uri(),client_id:CLIENT_ID,code_verifier:pending.verifier});
     save({access_token:result.access_token,refresh_token:result.refresh_token,expires_at:Date.now()+result.expires_in*1000});
    }catch(e){if(active)setError('Spotify sign-in failed: '+e.message);return}
   }
   if(!sessionRef.current||!CLIENT_ID)return;
   if(active)setChecking(true);
   try{
    const token=await getToken();
    const response=await fetch('https://api.spotify.com/v1/me',{headers:{Authorization:'Bearer '+token}});
    if(!response.ok)throw Error(response.status===403?'Your Spotify account is not authorised for this developer application.':'Spotify account verification failed ('+response.status+').');
    const data=await response.json();
    if(active){setProfile({name:data.display_name||'Spotify listener',premium:data.product==='premium'});if(data.product!=='premium')setError('Spotify Premium is required for full in-portfolio streaming. The preview and copyright-free radio remain available.')}
   }catch(e){if(active)setError(e.message)}
   finally{if(active)setChecking(false)}
  };
  check();return()=>{active=false};
 },[getToken,save]);
 useEffect(()=>{
  if(!profile?.premium||!CLIENT_ID)return;
  let active=true,localPlayer;
  loadSdk().then(api=>{
   if(!active)return;
   localPlayer=new api.Player({name:'Office Radio · Darion Portfolio',getOAuthToken:callback=>getToken().then(callback).catch(e=>setError(e.message)),volume:0.65});
   player.current=localPlayer;
   localPlayer.addListener('ready',({device_id})=>{if(active){deviceRef.current=device_id;setDevice(device_id);setSdkStatus('Ready to play full tracks.')}});
   localPlayer.addListener('not_ready',()=>{if(active){deviceRef.current='';setDevice('');setSdkStatus('Spotify player disconnected.')}});
   for(const type of ['initialization_error','authentication_error','account_error','playback_error'])localPlayer.addListener(type,({message})=>{if(active){setError(message||'Spotify playback failed');setSdkStatus('')}});
   localPlayer.addListener('player_state_changed',state=>{if(active&&state){onStateRef.current?.(!state.paused);onTrackRef.current?.(state.track_window?.current_track?.id)}});
   return localPlayer.connect();
  }).then(ok=>{if(active&&ok===false)setError('Spotify could not initialise the full player in this browser.')}).catch(e=>{if(active)setError(e.message)});
  return()=>{active=false;localPlayer?.disconnect();if(player.current===localPlayer)player.current=null;deviceRef.current='';setDevice('')};
 },[profile?.premium,getToken]);
 const start=useCallback(async(trackId)=>{
  const p=player.current,id=deviceRef.current;
  if(!p||!id)throw Error('Spotify full player is not ready.');
  // activateElement must run during the click handler on browsers that require it.
  p.activateElement?.();
  const token=await getToken();
  const body={context_uri:'spotify:playlist:5wE7oVON0PUYTLSvwW3AVh'};
  if(trackId)body.offset={uri:'spotify:track:'+trackId};
  const res=await fetch('https://api.spotify.com/v1/me/player/play?device_id='+encodeURIComponent(id),{method:'PUT',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!res.ok)throw Error(res.status===403?'Spotify denied full playback (Premium or app access required).':res.status===404?'Spotify player unavailable. Try clicking Play again.':'Spotify playback failed ('+res.status+').');
 },[getToken]);
 const resume=useCallback(async()=>{if(!player.current)throw Error('Spotify player is not ready.');player.current.activateElement?.();await player.current.resume()},[]);
 const pause=useCallback(async()=>{await player.current?.pause()},[]);
 return {configured:Boolean(CLIENT_ID),connected:Boolean(session),name:profile?.name,premium:profile?.premium,ready:Boolean(device),error,checking,sdkStatus,connect,disconnect,start,resume,pause};
}
