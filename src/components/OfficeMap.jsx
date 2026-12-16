import React, { memo, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Atom,
  Camera,
  Megaphone,
  ChartColumn,
  PenTool,
  Film,
  ArrowLeft,
  ArrowUpRight,
  Search,
} from 'lucide-react'
import '../rooms/Departments'
import OfficeWorld from '../rooms/OfficeWorld'
import penthouse from '../rooms/penthouse.css?inline'
import { getDepartment } from '../data/projects'
import './office-map.css'

const rooms = ['ux', 'photo', 'ad', 'research', 'graphic', 'video'].map((id, i) => ({
  id,
  name: getDepartment(id).name,
  Icon: [Atom, Camera, Megaphone, ChartColumn, PenTool, Film][i],
}))
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i))
const gold = 'url(#od-gold)',
  wood = 'url(#od-wood)',
  glow = 'url(#od-glow)'
function Materials() {
  const colors = {
    gold: ['#8b4e1f', '#f2bf67', '#ffebac', '#aa612a', '#76401f'],
    wood: ['#56260f', '#9c4d20', '#713313', '#aa5827', '#56240e'],
    wall: ['#48200f', '#5d2e16', '#532912', '#61331a', '#472210'],
    fold: ['#350b07', '#802110', '#a43816', '#681607', '#300805'],
    edge: ['#ffc276', '#b8662b', '#753510', '#4b210e'],
    shade: ['#ffbc45', '#f67110', '#b73505'],
    sign: ['#492b17', '#281b14', '#170f0b'],
  }
  return (
    <defs>
      {Object.entries(colors).map(([id, cs]) => (
        <linearGradient
          id={'od-' + id}
          key={id}
          x2={['edge', 'sign', 'shade'].includes(id) ? 0 : 1}
          y2={['edge', 'sign', 'shade'].includes(id) ? 1 : 0}
        >
          {cs.map((c, i) => (
            <stop key={i} offset={i / (cs.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
      ))}
      <radialGradient id="od-glow">
        <stop stopColor="#fff6bc" stopOpacity=".96" />
        <stop offset=".36" stopColor="#ffb640" stopOpacity=".42" />
        <stop offset="1" stopColor="#ffad43" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="od-globe" cx=".42" cy=".42" r=".63">
        <stop stopColor="#fffbd3" />
        <stop offset=".78" stopColor="#ffe293" />
        <stop offset="1" stopColor="#e99730" />
      </radialGradient>
      <pattern id="od-grain" width="118" height="925" patternUnits="userSpaceOnUse">
        <rect width="118" height="925" fill="url(#od-wall)" />
        <path d="M0 0V925" stroke="#1f0b05" strokeWidth="4" />
        <path d="M3 0V925" stroke="#ffc57640" />
        {repeat(12, (i) => (
          <path
            key={i}
            d={'M' + (8 + i * 9) + ' -12q' + ((i % 4) - 2) * 3 + ' 241 0 395t0 560'}
            fill="none"
            stroke={i % 2 ? '#ffcb7411' : '#290c052b'}
            strokeWidth={1 + (i % 3)}
          />
        ))}
      </pattern>
      <pattern id="od-pile" width="19" height="13" patternUnits="userSpaceOnUse">
        {repeat(17, (i) => (
          <path
            key={i}
            d={'M' + ((i * 7) % 19) + ' ' + ((i * i * 5) % 13) + 'l2 -2'}
            stroke={i % 3 ? '#fff0c02e' : '#46160736'}
            strokeWidth="1.5"
          />
        ))}
      </pattern>
      <pattern id="od-waves" width="526" height="238" patternUnits="userSpaceOnUse" y="878">
        <rect width="526" height="238" fill="#f3cd90" />
        {[-526, 0, 526].map((x) => (
          <g key={x} transform={'translate(' + x + ' 0)'}>
            <path
              d="M422 -63C423 73 53 14 53 156S410 154 422 263"
              fill="none"
              stroke="#b84213"
              strokeWidth="190"
            />
            <path
              d="M422 -63C423 73 53 14 53 156S410 154 422 263"
              fill="none"
              stroke="#df681e"
              strokeWidth="111"
            />
            <path
              d="M422 -63C423 73 53 14 53 156S410 154 422 263"
              fill="none"
              stroke="#efa22e"
              strokeWidth="36"
            />
          </g>
        ))}
      </pattern>
    </defs>
  )
}
function Leaves({ x, y, size }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
      {[-79, -52, -27, -10, 18, 42, 66].map((a, i) => (
        <g key={a} transform={'rotate(' + a + ') scale(' + (1 - (i % 3) * 0.12) + ')'}>
          <path d="M0 0Q-12 -97 14 -191" stroke="#464220" strokeWidth="6" fill="none" />
          <path
            d="M-2 -67Q-87 -184 25 -268C14 -198 85 -190 -2 -67"
            fill={['#495121', '#303b19', '#677029'][i % 3]}
          />
          <path d="M-2 -67Q-22 -170 25 -268C12 -201 79 -180 -2 -67" fill="#18250b77" />
        </g>
      ))}
    </g>
  )
}
const Showroom = memo(function Showroom() {
  return (
    <svg className="od-showroom" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
      <Materials />
      <rect width="1600" height="1000" fill="url(#od-grain)" />
      <ellipse cx="770" cy="280" rx="980" ry="580" fill={glow} opacity=".44" />
      <rect y="808" width="1600" height="55" fill={wood} />
      <path d="M0 808H1600" stroke="#c4834b" strokeWidth="5" />
      <rect y="858" width="1600" height="142" fill="#652d14" />
      <rect y="881" width="1600" height="119" fill="url(#od-waves)" />
      <rect y="881" width="1600" height="119" fill="url(#od-pile)" />
      <ellipse cx="804" cy="872" rx="737" ry="53" fill="#240e07" opacity=".65" />
      <ellipse cx="800" cy="860" rx="698" ry="32" fill="#1c0b06" opacity=".55" />
      {[168, 260, 1340, 1432].map((x, i) => (
        <ellipse key={x} cx={x} cy={i === 0 || i === 3 ? 972 : 938} rx="52" ry="6" fill="#3d100766" />
      ))}
      <Leaves x={350} y={267} size={0.94} />
      <ellipse cx="256" cy="40" rx="255" ry="226" fill={glow} opacity=".53" />
      <path d="M149 27V0H378V27" fill="url(#od-edge)" />
      <ellipse cx="264" cy="27" rx="115" ry="19" fill="#ffdc90" />
      {repeat(4, (i) => (
        <path key={i} d={'M' + i * 43 + ' 0h45l-21 851q-17 20 -45 5Z'} fill="url(#od-fold)" />
      ))}
      <g transform="translate(1501 112)">
        <rect x="-9" y="2" width="182" height="301" fill="#2c1007" />
        <rect width="172" height="292" fill="#f4cd91" stroke="url(#od-edge)" strokeWidth="9" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={
              'M' +
              (31 + i * 33) +
              ' 265V168a' +
              (129 - i * 33) +
              ' ' +
              (128 - i * 33) +
              ' 0 0 1 ' +
              (129 - i * 33) +
              ' -' +
              (128 - i * 33)
            }
            stroke={['#d86a13', '#903016', '#d68a1f', '#351d12'][i]}
            strokeWidth="34"
            fill="none"
          />
        ))}
      </g>
      <g transform="translate(56 272) scale(.91 1)">
        <ellipse cy="613" rx="65" ry="12" fill="#34170d" />
        <ellipse cy="608" rx="57" ry="10" fill={gold} />
        <path d="M-39 607Q-6 602 -6 561V40H6V561Q6 601 39 607Z" fill={gold} />
        <circle r="154" fill={glow} opacity=".56" />
        <circle r="62" fill="url(#od-globe)" />
        <path d="M-55 28Q0 19 55 28Q0 106 -55 28" fill={gold} />
        <rect x="-10" y="57" width="20" height="16" fill={wood} />
      </g>
      <g transform="translate(1555 561)">
        <path d="M-37 90L-55 309M28 90L50 311" stroke={wood} strokeWidth="16" />
        <rect x="-70" y="88" width="176" height="18" rx="5" fill="url(#od-edge)" />
        <ellipse cy="87" rx="70" ry="8" fill="#ca7540" />
        <ellipse cy="16" rx="122" ry="168" fill={glow} opacity=".61" />
        <path d="M-37 86Q-5 80 -5 57V-4H5V57Q5 80 37 86Z" fill={gold} />
        <circle cy="-82" r="7" fill={gold} />
        <path d="M-72 0C-72 -111 72 -111 72 0Z" fill="url(#od-shade)" />
        <ellipse rx="72" ry="7" fill="#ffe79d" />
        <path d="M-59 -28Q-44 -74 -3 -74" stroke="#ffcd72" strokeWidth="4" fill="none" />
      </g>
      <Leaves x={-64} y={936} size={0.74} />
      <Leaves x={1586} y={1080} size={0.73} />
    </svg>
  )
})
function Roof() {
  return (
    <svg className="od-roof" viewBox="0 0 1430 206" aria-hidden="true">
      <path d="M22 201V167L966 24L1016 154L1408 178V206Z" fill="#2e1c12" />
      <path d="M25 195L956 45L996 192Z" fill="#302a21" />
      <path d="M346 145L916 55L866 197H288Z" fill="#dcc69d0c" />
      <path d="M20 196L966 41L1007 146L1404 171V195Z" fill="#120c0866" />
      {[250, 382, 525, 673, 815, 960, 1090, 1210, 1335].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={i < 6 ? 181 - x * 0.156 : 147 + (x - 1000) * 0.06}
          width="9"
          height={i < 6 ? 21 + x * 0.156 : 57 - (x - 1000) * 0.06}
          fill={wood}
        />
      ))}
      <path d="M20 197L1 174L965 22L1008 151L990 175L952 53Z" fill="url(#od-edge)" />
      <path d="M0 166L971 12L1016 154L1000 157L960 28L0 181Z" fill="#f6d196" />
      <path d="M969 18L1017 151L1000 160Z" fill="#ae6030" />
      <path d="M964 134L1429 159L1407 183L966 156Z" fill="url(#od-edge)" />
      <path d="M965 130L1429 153V165L965 142Z" fill="#ffe0a6" />
      <ellipse cx="894" cy="130" rx="82" ry="64" fill={glow} opacity=".34" />
      <path d="M865 127Q893 154 922 127Z" fill="#ffe19a" />
      <ellipse cx="894" cy="126" rx="30" ry="6" fill={gold} />
      {[1090, 1352].map((x) => (
        <g key={x}>
          <rect x={x} y="101" width="11" height="44" fill={gold} />
          <rect x={x - 8} y={x === 1090 ? 131 : 144} width="27" height="7" rx="2" fill={gold} />
        </g>
      ))}
      <g transform="translate(1033 25) rotate(-2 175 51)">
        <rect x="3" y="6" width="347" height="104" rx="20" fill="#3c1709" />
        <rect width="346" height="104" rx="19" fill="url(#od-sign)" stroke={gold} strokeWidth="6" />
        <rect x="6" y="6" width="334" height="92" rx="14" fill="none" stroke="#c0844359" />
        {repeat(8, (i) => (
          <g key={i} transform={'translate(53 52) rotate(' + i * 45 + ')'}>
            <path d="M0 0V-32" stroke="#f1bf70" strokeWidth="2" />
            <circle cy="-32" r="4" fill="#f4c26e" />
          </g>
        ))}
        <g fill="#ffe2af" fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="38" textAnchor="middle">
          <text x="213" y="45" textLength="154" lengthAdjust="spacingAndGlyphs" letterSpacing="8">
            OFFICE
          </text>
          <text x="213" y="87" textLength="221" lengthAdjust="spacingAndGlyphs" letterSpacing="6">
            DIRECTORY
          </text>
        </g>
      </g>
      <path d="M18 193H1412V206H18Z" fill="url(#od-edge)" />
    </svg>
  )
}
// Each live room owns its gradients, clips, keyframes and styles. The outer
// button is the only interactive element exposed to visitors.
const miniatureStyles = `
:host{display:block;contain:strict;pointer-events:none}
svg.office-svg{display:block;width:100%;height:100%;overflow:hidden}
.marker,.ph-wave,.ph-hint,.ph-pilot{display:none}
.photo-record-spin{animation:od-spin 3.6s linear infinite}
@keyframes od-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
:host(.economy) [filter="url(#rsWoodFiber)"],:host(.economy) [filter="url(#rNoise)"]{display:none}
:host(.economy) [filter="url(#hotelReflectionBlur)"]{filter:none}
:host(.sleep) *{animation-play-state:paused!important}
`
const Miniature = memo(function Miniature({ id }) {
  const host = useRef(null)
  const [root, mount] = useState(null)
  const [ready, setReady] = useState(false)
  useLayoutEffect(() => {
    const el = host.current
    mount(el.shadowRoot || el.attachShadow({ mode: 'open' }))
    const watcher=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setReady(true);watcher.disconnect()}
    },{rootMargin:'80px'})
    watcher.observe(el)
    return ()=>watcher.disconnect()
  }, [])
  useLayoutEffect(() => {
    if (!root || !ready) return
    const el = host.current,
      svg = root.querySelector('svg'),
      motion = matchMedia('(prefers-reduced-motion: reduce)')
    const limited=navigator.hardwareConcurrency<=4||navigator.deviceMemory<=2
    el.classList.toggle('economy',limited)
    let visible = false
    const sync = () => {
      el.toggleAttribute('data-visible',visible)
      const asleep = document.hidden || !visible || el.hasAttribute('data-rest')
      el.classList.toggle('sleep', asleep || motion.matches)
      if (svg) svg.toggleAttribute('data-asleep',asleep || motion.matches)
      if (!svg) return
      if (asleep || motion.matches) svg.pauseAnimations()
      else svg.unpauseAnimations()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && (!limited || entry.intersectionRatio>.52)
      sync()
    },{threshold:[0,.53]})
    el.addEventListener('motionbudget',sync)
    observer.observe(el)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      el.removeEventListener('motionbudget',sync)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [root,ready])
  return (
    <span className="od-scene" ref={host} inert aria-hidden="true">
      {root && ready &&
        createPortal(
          <>
            <style>
              {id === 'ux' ? penthouse : ''}
              {miniatureStyles}
            </style>
            <OfficeWorld department={id} miniature />
          </>,
          root,
        )}
    </span>
  )
})
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches
function travel(stage, room, reverse) {
  const from = stage.getBoundingClientRect(),
    to = room.querySelector('.od-scene').getBoundingClientRect()
  const scale = from.width / to.width
  const zoom =
    'translate(' +
    (from.left - to.left) * scale +
    'px,' +
    (from.top - to.top) * scale +
    'px) scale(' +
    scale +
    ')'
  return stage.animate([{ transform: 'none' }, { transform: zoom }], {
    duration: reverse ? 420 : 530,
    easing: 'cubic-bezier(.44,.06,.22,1)',
    fill: 'both',
    direction: reverse ? 'reverse' : 'normal',
  })
}
export default function OfficeMap({ onChoose, onClose, onQuick, lastRoom }) {
  const stage = useRef(null),
    animation = useRef(null)
  useLayoutEffect(() => {
    const el = stage.current
    const previous = lastRoom && el.querySelector('[data-room="' + lastRoom + '"]')
    const compact = el.clientWidth < 860
    if (previous) {
      previous.focus({ preventScroll: true })
      if (compact) previous.scrollIntoView({ block: 'nearest' })
      else if (!reduce()) animation.current = travel(el, previous, true)
    } else el.focus({ preventScroll: true })
    return () => {
      animation.current?.cancel()
    }
  }, [])
  // Measure actual frame cadence. On a busy renderer rotate live previews, keeping
  // every miniature mounted so clocks, lights and screen selections retain state.
  useLayoutEffect(()=>{
    const el=stage.current
    if(reduce()||!matchMedia('(pointer:coarse), (max-width:900px)').matches)return
    let frame,timer,start,count=0,first=0
    const budget=()=>{
      if(document.hidden)return
      const rooms=[...el.querySelectorAll('.od-scene[data-visible]')]
      rooms.forEach((host,i)=>{
        const live=(i+rooms.length-first%rooms.length)%rooms.length<2 || host.parentElement.closest('button').matches(':focus-visible,:active')
        host.toggleAttribute('data-rest',!live)
        host.dispatchEvent(new Event('motionbudget'))
      })
      first+=2
    }
    const sample=now=>{
      if(!start)start=now
      if(now-start<480){count++;frame=requestAnimationFrame(sample);return}
      if(!document.hidden&&count*1000/(now-start)<48){
        budget()
        timer=setInterval(budget,4800)
        el.parentElement?.addEventListener('scrollend',budget)
      }
    }
    frame=requestAnimationFrame(sample)
    return ()=>{cancelAnimationFrame(frame);clearInterval(timer);el.parentElement?.removeEventListener('scrollend',budget)}
  },[])
  function enter(ev, id) {
    const el = stage.current,
      button = ev.currentTarget
    if (reduce()) {
      onChoose(id)
      return
    }
    if (el.dataset.entering) return
    el.dataset.entering = id
    button.classList.add('chosen')
    animation.current?.cancel()
    const anim =
      el.clientWidth < 860
        ? button.animate([{ opacity: 1 }, { opacity: 0.6 }], { duration: 170 })
        : travel(el, button, false)
    animation.current = anim
    anim.onfinish = () => {
      if (el.isConnected) onChoose(id)
    }
  }
  return (
    <div className="scene-panel od-panel">
      <div className="od-window">
        <section aria-label="Office directory" className="od-stage" ref={stage} tabIndex={-1}>
          <Showroom />
          <div className="od-house">
            <Roof />
            <div className="od-cases">
              {rooms.map(({ id, name, Icon }) => (
                <button
                  type="button"
                  key={id}
                  data-room={id}
                  className="od-bay"
                  aria-label={'Enter ' + name}
                  onClick={(ev) => enter(ev, id)}
                >
                  <span className="od-opening">
                    <Miniature id={id} />
                    <span className="od-light" />
                  </span>
                  <span className="od-plaque">
                    <Icon aria-hidden size={20} />
                    {name}
                    <ArrowUpRight className="od-enter" aria-hidden size={16} />
                  </span>
                </button>
              ))}
            </div>
            <div className="od-base">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </section>
      </div>
      <nav className="room-navbar" aria-label="Directory navigation">
        <button onClick={onClose}>
          <ArrowLeft size={15} /> Main office
        </button>
        <button onClick={onQuick}>
          <Search size={14} /> Project index
        </button>
      </nav>
    </div>
  )
}
