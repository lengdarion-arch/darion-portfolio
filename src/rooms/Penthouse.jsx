import {VinylTarget,useMusic} from '../components/Vinyl';
import React, { memo, useState, useEffect, useRef } from 'react'
import { forDepartment } from '../data/projects'
import './penthouse.css'

const projects = forDepartment('ux')
const series = (n, f) => Array.from({ length: n }, (_, i) => f(i))
// Drawing coordinates follow the 1672-wide reference. @ names refer to local SVG materials.
const paint = (c) => (c.startsWith('@') ? 'url(#ph-' + c.slice(1) + ')' : c)
const p = (d, c, s = 'none', w = 1) => <path d={d} fill={paint(c)} stroke={paint(s)} strokeWidth={w} />
const l = (d, s, w = 1) => p(d, 'none', s, w)
const e = (x, y, a, b, c, s = 'none', w = 1) => (
  <ellipse cx={x} cy={y} rx={a} ry={b} fill={paint(c)} stroke={paint(s)} strokeWidth={w} />
)
const r = (x, y, a, b, c, k = 0) => <rect x={x} y={y} width={a} height={b} rx={k} fill={paint(c)} />
const u = (x, y, s = 1, t = s) => 'translate(' + x + ' ' + y + ') scale(' + s + ' ' + t + ')'
const ivory = '#fff5de',
  ink = '#201a19',
  shade = '#43190f55',
  orange = '#ff8718'
const glass =
  'M900 505Q900 425 953 419Q1025 411 1095 419Q1145 423 1144 505Q1146 594 1093 600Q1024 607 951 600Q900 596 900 505Z'
function Materials() {
  const ramps = {
    sky: ['var(--zenith)', 'var(--haze)'],
    floor: ['var(--rear)', 'var(--near)'],
    white: ['#d4b69e', '#fff6e6', '#fffcf0', '#e6cbb2', '#b7927b'],
    shell: ['#fffdf2', '#ffedd6', '#d5b397', '#99705e'],
    chrome: [
      '#312b2e',
      '#e6d6c6',
      '#fff',
      '#655c55',
      '#221f22',
      '#978779',
      '#fff',
      '#f6f6fe',
      '#505055',
      '#25232a',
    ],
    sun: ['#ffac3a', '#ff8013', '#de5007'],
    seat: ['#ff9627', '#ff7312', '#ee5104'],
    edge: ['#a63109', '#d64b09', '#7c260e'],
    wood: ['#6b3018', '#ad5023', '#ce682c', '#8e391a'],
    wall: ['#361f18', '#773721', '#bd6334'],
    orb: ['#ffc650', '#ff9a1d', '#ff7006', '#dc4904', '#8a2807'],
    cavity: ['#ed6715', '#b23806', '#762107', '#441509'],
    glass: ['#32494b', '#243336', '#101a1e'],
    black: ['#333337', '#141313', '#292623'],
    gold: ['#ffeb91', '#f89d07', '#9c3700', '#ffad0c', '#ffe278'],
    light: ['#fff7c595', '#ffde8200'],
    cloud: ['#fffdf0', '#ffffff99'],
  }
  return (
    <defs>
      {Object.entries(ramps).map(([id, colors]) => {
        const radial = ['orb', 'cavity', 'glass', 'light'].includes(id),
          G = radial ? 'radialGradient' : 'linearGradient'
        const vertical = ['sky', 'floor', 'sun', 'seat', 'edge', 'shell', 'black', 'cloud'].includes(id)
        return (
          <G
            key={id}
            id={'ph-' + id}
            {...(radial
              ? id === 'orb'
                ? { cx: '.32', cy: '.2', r: '.86' }
                : id === 'cavity'
                  ? { cy: '.94', r: '.95' }
                  : {}
              : { x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 })}
          >
            {colors.map((c, i) => (
              <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
            ))}
          </G>
        )
      })}
      <clipPath id="ph-screen">
        <path d={glass} />
      </clipPath>
      <pattern id="ph-lines" width="5" height="4" patternUnits="userSpaceOnUse">
        {r(0, 0, 5, 1.4, '#02050b44')}
      </pattern>
      <pattern id="ph-mesh" width="5" height="5" patternUnits="userSpaceOnUse">
        {e(2, 2, 1.7, 1.7, ink)}
      </pattern>
    </defs>
  )
}
// Stable occupancy per tower, with shared switches for suites and whole floors.
function Windows({ i, w, h }) {
  const random = (n) => {
    const v = Math.sin((i + 1) * 89.31 + n * 43.73) * 13247
    return v - Math.floor(v)
  }
  const cols = Math.floor((w - 6) / 11),
    pitch = (w - 8) / cols,
    dy = i % 2 ? 20 : 22
  const lights = ['#ffdfa0', '#ffce75', '#fff0bf', '#ffe7ae', '#d6edff']
  return (
    <g>
      {series(Math.floor((h - 6) / dy), (j) => {
        const y = 8 + j * dy,
          floor = random(930 + j),
          dark = floor < 0.1,
          bank = floor > 0.945
        const frequency = bank ? 36 : 18
        const timing = {
          animationDuration: frequency + random(j + 500) * 9 + 's',
          animationDelay: -random(j + 1000) * frequency + 's',
        }
        return (
          <g key={j}>
            {r(w + 4, y + 4, 11, 10, '#122d483d')}
            {r(4, y, w - 8, dy - 7, 'var(--pane)')}
            {l('M4 ' + y + 'h' + (w - 8), '#0e233655', 2)}
            <g className={bank ? 'ph-bank' : ''} style={timing}>
              {series(cols, (k) => {
                const n = j * 19 + k + 123,
                  pair = floor > 0.8 && k < 2
                const active = !dark && (bank || pair || random(n) < 0.47 + (i % 4) * 0.035)
                const changing = !bank && (pair || random(n + 400) < 0.21)
                return (
                  <g key={k}>
                    {active && (
                      <rect
                        className={changing ? 'ph-window' : 'ph-steady'}
                        x={5 + k * pitch}
                        y={y + 1}
                        width={pitch - 2}
                        height={dy - 9}
                        fill={lights[Math.floor(random(n + 900) * 4.25)]}
                        style={
                          pair
                            ? timing
                            : {
                                animationDuration: 19 + random(n + 701) * 14 + 's',
                                animationDelay: -random(n + 300) * 25 + 's',
                              }
                        }
                      />
                    )}
                    {r(4 + k * pitch, y, i % 2 ? 2 : 1, dy - 6, 'var(--stone)')}
                  </g>
                )
              })}
            </g>
          </g>
        )
      })}
    </g>
  )
}
function Tower({ x, y, w, i }) {
  const h = 630 - y,
    step = i % 4 === 1
  return (
    <g transform={u(x, y)}>
      {i % 5 === 3 && (
        <>
          {p('M0 6L' + w + ' -32V10H0Z', 'var(--stone)')}
          {l('M' + (w - 8) + ' -22v-36', 'var(--stone)', 2)}
        </>
      )}
      {i === 9 && (
        <>
          {p('M6 -21L' + w / 2 + ' -65L' + (w - 6) + ' -21Z', 'var(--stone)')}
          {r(w / 2 - 7, -61, 14, 43, 'var(--stone)')}
        </>
      )}
      {step && (
        <>
          {r(w * 0.15, -25, w * 0.7, 26, 'var(--stone)')}
          {r(w * 0.32, -42, w * 0.36, 19, 'var(--side)')}
          {l('M' + w / 2 + ' -42v-43', 'var(--stone)', 3)}
          <circle
            className="ph-beacon"
            style={{ animationDelay: -i * 0.7 + 's', animationDuration: 2 + i * 0.12 + 's' }}
            cx={w / 2}
            cy="-85"
            r="2"
            fill="#ff6443"
          />
        </>
      )}
      {i % 3 === 0 && r(7, -10, w * 0.48, 11, 'var(--side)')}
      {r(0, 0, w, h, 'var(--stone)', i % 5 === 2 ? 12 : 0)}
      {p('M' + w + ' 0l18 9v' + h + 'h-18Z', 'var(--side)')}
      <Windows i={i} w={w} h={h} />
      {i % 4 === 2 && series(2, (j) => <g key={j}>{r(2 + j * (w - 7), 8, 3, h - 9, 'var(--stone)')}</g>)}
      {i % 3 === 1 && series(3, (j) => <g key={j}>{r(12 + (j * (w - 22)) / 2, 0, 4, h, 'var(--stone)')}</g>)}
    </g>
  )
}
function Jet() {
  return (
    <>
      {l('M-440 -2L34 0M-440 16L40 6', '#ffffff4a', 2)}
      {p('M81 0L36 -29H52L119 0M30 -1L-1 -28H17L55 -2', '#c2d7dd')}
      {p('M6 0L-5 -31H8L36 -7H151Q172 -7 186 4Q189 12 146 12H49Z', 'var(--train)')}
      {p('M7 0H179L185 4H22Z', '#edb54a')}
      {p('M25 5H185Q182 13 119 13H53Z', '#456884')}
      {p('M153 -5H165L175 -1H153Z', '#254560')}
      {series(17, (i) => (
        <g key={i}>{r(43 + i * 6, -4, 3, 3, 'var(--pane)', 1)}</g>
      ))}
      {p('M21 2L-4 13H9L42 4M91 6L39 38H56L128 7Z', '#94afbe', ivory, 1.6)}
      {[-1, 1].map((k) => (
        <g key={k} transform={u(0, 0, 1, k)}>
          {[0, 1].map((i) => (
            <g key={i} transform={u(64 + i * 23, 24 - i * 10)}>
              {r(0, -4, 22, 8, '#7898a8', 4)}
              {r(2, -4, 18, 3, ivory, 2)}
              {e(20, 0, 3, 4, ink)}
            </g>
          ))}
        </g>
      ))}
      <circle className="ph-beacon" cx="43" cy="37" r="2.4" fill="#ff6034" />
    </>
  )
}
function Transit() {
  return (
    <>
      {series(10, (i) => (
        <g key={i} transform={u(12 + 182 * i, 440)}>
          {p('M-28 0H28L10 21V182H-10V21Z', 'var(--side)')}
          {r(-10, 20, 7, 160, '#fffbec44')}
        </g>
      ))}
      {r(0, 430, 1672, 15, 'var(--side)')}
      {r(0, 429, 1672, 5, 'var(--stone)')}
      <g transform="translate(0 389)">
        <g className="ph-rail">
          {series(4, (i) => (
            <g transform={u(i * 96, 0)} key={i}>
              {r(10, 31, 75, 10, '#243747', 4)}
              {i > 0 && r(-4, 5, 9, 29, '#32485c')}
              {p(
                i === 3 ? 'M2 35V2H57Q89 2 114 29Q120 36 88 36Z' : 'M1 36V9Q1 2 10 2H94V36Z',
                'var(--train)',
              )}
              {r(2, 24, 92, 5, '#e8ab30')}
              {r(3, 32, 90, 4, '#647e91')}
              {r(8, 8, 53, 13, 'var(--coach)', 4)}
              {i === 3 ? p('M65 8Q89 7 101 22H65Z', 'var(--coach)') : r(68, 8, 21, 13, 'var(--coach)', 3)}
              {l('M34 8V21M63 34V6H65V34', '#648295', 1.6)}
              {i === 3 && e(110, 29, 4, 2, '#fff5bd')}
            </g>
          ))}
        </g>
      </g>
    </>
  )
}
const Panorama = memo(function Panorama() {
  return (
    <>
      {r(0, -70, 1672, 720, '@sky')}
      <g className="ph-night">
        <g className="ph-satellite">{e(0, 84, 2, 2, '#fff6df')}</g>
      </g>
      <g className="ph-night">
        {series(105, (i) => (
          <g key={i}>{e((i * 379) % 1672, ((i * i * 23) % 367) - 45, 1 + (i % 2) * 0.5, 1, '#fffde4')}</g>
        ))}
        {e(1175, 61, 38, 38, '#fff6cf')}
        {e(1175, 61, 83, 83, '@light')}
      </g>
      {series(9, (i) => (
        <g key={i} transform={u(0, [105, 280, 61, 329, 142, 255, 29, 200, 365][i], 1, 0.75 + (i % 3) * 0.2)}>
          <g
            className="ph-cloud"
            style={{
              animationDuration: 170 + i * 12 + 's',
              animationDelay:
                -(170 + i * 12) * [0.29, 0.45, 0.65, 0.22, 0.58, 0.81, 0.12, 0.91, 0.33][i] + 's',
            }}
          >
            {p(
              'M0 0Q25 -17 54 -10Q84 -36 110 -22C135 -59 183 -50 192 -20Q223 -25 232 -9Q255 -11 270 0Z',
              '@cloud',
            )}
          </g>
        </g>
      ))}
      {[0, 1].map((i) => (
        <g key={i} transform={u(0, i ? 260 : 68)}>
          <g className={i ? 'ph-far' : 'ph-jet'}>
            <g transform={i ? 'scale(-.34 .22)' : 'rotate(-2)'}>
              <Jet />
            </g>
          </g>
        </g>
      ))}
      {series(45, (i) => (
        <g key={i} opacity=".48">
          {r(i * 39, 298 + ((i * 73) % 117), 37 + (i % 5) * 6, 320, 'var(--far)')}
          {r(i * 39 + 9, 285 + ((i * 73) % 117), 18, 20, 'var(--far)')}
        </g>
      ))}
      {series(21, (i) => (
        <Tower
          key={i}
          i={i}
          x={i * 83 - 7}
          y={
            [
              295, 312, 364, 389, 345, 397, 360, 317, 382, 303, 294, 351, 338, 390, 311, 266, 385, 320, 246,
              352, 328,
            ][i]
          }
          w={47 + ((i * 17) % 29)}
        />
      ))}
      <g transform="translate(1340 301)">
        {p('M-4 0H4L14 300H-14Z', 'var(--stone)')}
        {l('M0 0V-85', 'var(--stone)', 3)}
        {p('M-43 2L0 -9L43 2L21 16H-22Z', 'var(--stone)')}
        {p('M-37 2H37L26 9H-26Z', 'var(--coach)')}
      </g>
      <g opacity=".44">{p('M0 502Q814 462 1672 502V650H0Z', 'var(--side)')}</g>
      {l('M0 503Q814 463 1672 503M0 540Q814 500 1672 540', 'var(--stone)', 5)}
      {series(16, (i) => (
        <g key={i}>{r(103 * i + 30, 491 + Math.pow((i - 8) / 2, 2), 6, 142, 'var(--stone)')}</g>
      ))}
      <Transit />
      {p('M0 447H1672V641Q835 574 0 641Z', 'var(--balcony)')}
      {l('M0 457H1672M0 527H1672', '#ffffff59', 3)}
      {series(8, (i) => (
        <g key={i}>
          {r(
            [81, 311, 582, 824, 1014, 1223, 1525, 1650][i],
            [104, 161, 199, 216, 207, 193, 149, 122][i],
            11,
            643 - [104, 161, 199, 216, 207, 193, 149, 122][i],
            'var(--frame)',
          )}
        </g>
      ))}
      {l('M0 641Q835 574 1672 641', 'var(--frame)', 13)}
      {p('M0 641Q835 574 1672 641V1030H0Z', '@floor')}
      {l('M360 -70L520 180M1500 -70L1322 175', '#ffffff3d', 32)}
      {l('M353 -70L503 173M992 -70L943 193M1400 -70L1210 177', 'var(--rim)', 13)}
      <path
        fillRule="evenodd"
        fill="var(--rim)"
        d="M0 -170H1672V119C1378 276 277 274 0 85ZM190 22a682 158 0 1 0 1364 0a682 158 0 1 0 -1364 0"
      />
      {l('M0 85C277 274 1378 276 1672 119', 'var(--frame)', 7)}
      {e(872, 22, 700, 166, 'none', '#ffcb7766', 37)}
      {e(872, 22, 700, 166, 'none', '#fff9df', 14)}
      {e(847, 899, 846, 199, '#a9360b')}
      {[730, 621, 501, 398, 306, 218].map((a, i) => (
        <g key={a}>
          {e(847, 899, a, a * 0.235, ['#f69a20', '#d54808', '#ff7912', '#ffe0b2', '#b8420d', '#85290a'][i])}
        </g>
      ))}
    </>
  )
})

function Stem({ x, y, s = 1, h = 1 }) {
  return (
    <g transform={u(x, y, s, h)}>
      {e(9, 99, 117, 21, shade)}
      {e(0, 95, 106, 21, '#966b51')}
      {p(
        'M-55 0C-8 12 -3 76 -52 82S-108 87 -106 98C-97 114 98 114 106 98C107 87 77 87 52 82S8 12 55 0Z',
        '@white',
      )}
      {p('M-52 0H52Q26 9 20 24Q-14 14 -26 17Z', '#78412438')}
      {l('M-102 99Q-72 113 50 107', ivory, 2)}
    </g>
  )
}
function Dining() {
  return (
    <g>
      {e(651, 651, 198, 19, shade)}
      <Stem x={646} y={522} s={0.49} h={1.28} />
      {e(646, 521, 109, 11, '#bd947b')}
      {e(646, 517, 109, 10, '@white')}
      {e(654, 514, 24, 3, shade)}
      {series(7, (i) => (
        <g key={i} transform={'translate(646 492) rotate(' + (i - 3) * 21 + ')'}>
          {l('M0 0V-40', '#666327', 2)}
          {e(0, -36 - (i % 2) * 12, 10, 10, '@orb')}
          {e(-3, -40 - (i % 2) * 12, 4, 3, '#ffd165')}
        </g>
      ))}
      {p('M637 481H655C646 491 678 513 646 515S645 491 637 481', '@white')}
      {[1, -1].map((k) => (
        <g key={k} transform={u(646 - k * 104, 585, k, 1)}>
          <Stem x={0} y={0} s={0.39} h={0.71} />
          {p(
            'M-70 -100C-47 -63 -58 -9 -21 3Q12 14 53 -5Q63 -11 54 -21C2 -20 -11 -106 -48 -101Z',
            '@shell',
            ivory,
            3,
          )}
          {p('M-65 -98Q-43 -93 -30 -40Q-21 -17 10 -18C-26 -43 -30 -107 -65 -98', '#ffebd1')}
          {e(10, -15, 48, 14, '#9b3308')}
          {e(9, -20, 47, 12, '@sun')}
        </g>
      ))}
    </g>
  )
}
function Plant({ x, y, s = 1 }) {
  return (
    <g transform={u(x, y, s)}>
      {e(11, 2, 55, 7, shade)}
      {p('M-46 -74Q-46 -2 -24 0H24Q46 -2 46 -74Z', '@white')}
      {e(0, -74, 46, 7, ivory)}
      {e(0, -74, 39, 4, ink)}
      {series(11, (i) => (
        <g
          key={i}
          transform={
            'translate(' +
            ((i % 4) * 9 - 15) +
            ' -74) scale(' +
            (i % 2 ? -1 : 1) +
            ' 1) rotate(' +
            (i * 7 - 14) +
            ') scale(' +
            (1 - i * 0.051) +
            ')'
          }
        >
          {l('M0 0Q-3 -126 37 -145', '#49511b', 3)}
          {p('M9 -98C8 -167 67 -174 103 -130Q55 -141 9 -98', ['#4f5916', '#748224', '#a6a031'][i % 3])}
          {p('M9 -98Q41 -164 103 -130Q51 -143 9 -98', '#2c3d177e')}
        </g>
      ))}
    </g>
  )
}
function BallChair() {
  return (
    <g>
      {e(1460, 787, 177, 29, shade)}
      <Stem x={1465} y={713} h={0.83} />
      {p('M1326 641C1275 490 1433 344 1550 400C1685 467 1679 663 1537 721Q1394 774 1326 641', '@shell')}
      {p('M1500 393C1649 398 1624 726 1395 711Q1554 639 1500 393', '#fff4e2')}
      <g transform="translate(1441 549) rotate(27)">
        {e(0, 0, 113, 168, '#fff9e9')}
        {e(0, 0, 105, 159, '@cavity', '#e5b290', 3)}
        {p('M-104 9Q-59 -49 22 58L-26 151Q-99 112 -104 9', '#b73b09')}
        {p('M42 78Q15 -41 98 -53Q125 48 46 141Z', '@sun')}
        {l('M-98 -41C-61 -203 77 -170 99 -47', '#ffaf46', 3)}
        {p('M-68 116C-83 70 5 57 83 90Q60 151 -8 157Q-43 149 -68 116', '#c94a0b', '#76250b', 2)}
        {p('M-68 116Q-78 67 83 90Q21 152 -68 116', '@sun', '#983308', 2)}
        {e(0, 0, 109, 163, 'none', ivory, 7)}
      </g>
    </g>
  )
}
function Phone() {
  return (
    <g transform="translate(1599 690)">
      {e(4, 219, 114, 25, shade)}
      {e(0, 211, 99, 22, ink)}
      {p('M-99 0H99V204C99 233 -99 233 -99 204Z', '@white')}
      {[0, 98].map((y) => (
        <g key={y} transform={u(0, y)}>
          {l('M-98 7Q-75 31 17 26Q28 26 28 35V101Q28 111 16 111Q-78 112 -99 92', '#6e503e', 2)}
          {l('M-95 12Q-63 32 22 29M-96 15V89', '#fff9e9', 3)}
          {e(-65, 61, 11, 14, ink)}
        </g>
      ))}
      {e(0, 0, 99, 22, ivory)}
      {e(4, 1, 48, 10, shade)}
      {l('M-11 -13Q-90 -34 -78 -3Q-74 3 -22 2', ink, 3)}
      {series(14, (i) => (
        <g key={i}>{e(-77 + i * 4, -5 * Math.sin(i * 0.55) - 3, 4, 6, 'none', '#3f281f', 2)}</g>
      ))}
      {e(0, 1, 36, 8, ink)}
      {p(
        'M-36 0C-35 -11 -15 -13 -17 -30C-29 -78 -21 -139 20 -126Q50 -115 33 -87Q27 -79 9 -78C-6 -23 32 -24 36 0Q2 12 -36 0',
        '@orb',
      )}
      {e(17, -102, 17, 23, '#d95009')}
      {series(10, (i) => (
        <g key={i}>{e(11 + (i % 3) * 6, -112 + Math.floor(i / 3) * 7, 1.6, 2.1, '#6d2809')}</g>
      ))}
      {l('M-9 -31Q-24 -100 8 -122M-27 -6l14 -7', '#ffca7b', 3)}
    </g>
  )
}
function Sofa() {
  return (
    <g>
      {p('M-30 659C149 588 672 614 643 794C622 818 428 824 434 899L782 1050H-30Z', shade)}
      {p('M-20 655C147 595 631 603 631 761Q633 787 618 790C494 808 396 852 423 907L764 1040H-20Z', '@white')}
      {p('M-20 698C138 623 632 608 623 773C498 779 426 806 373 891L-20 936Z', '@sun')}
      {l(
        'M-20 744C131 667 584 667 620 745M-15 783Q28 790 24 902M37 678Q94 708 108 824M178 650Q238 679 214 791M315 645Q399 678 365 755M446 655Q519 677 475 746M550 686Q592 699 572 751',
        '#92330dbb',
        3,
      )}
      {p('M-24 911C-21 803 411 699 622 766L619 782Q402 835 409 896Q411 924 594 1000L79 1035Z', '@edge')}
      {p(
        'M-18 884C8 786 499 711 621 765Q626 773 596 776C443 795 351 838 406 891Q447 928 866 1032V1040H102Z',
        '@seat',
        '#b44310',
        2,
      )}
      {l('M43 903Q207 854 390 875M265 1020Q339 932 462 917M304 778Q348 792 399 835', '#b4420c', 3)}
      {p('M-20 854Q65 950 480 1028H-20Z', '@shell')}
      {l('M-20 854Q65 950 480 1028', '#ffefda', 9)}
      {p('M102 731Q242 707 342 785Q190 818 81 846Z', shade)}
      <g transform="translate(226 719) rotate(-10)">
        {p('M-9 0Q50 8 92 -3L110 94Q69 83 5 99Z', '#a05614')}
        {p('M0 0Q51 8 92 -3L110 87Q73 74 12 91Z', '#e99e29')}
        {series(8, (i) => (
          <g key={i} transform={'translate(58 44) rotate(' + i * 45 + ')'}>
            {l('M0 0V-29', ivory, 2)}
            {e(0, -29, 3, 3, ivory)}
          </g>
        ))}
      </g>
      <g transform="translate(117 714) rotate(-10)">
        {p('M-8 1L105 0L119 112L12 127Q10 70 -8 1', '#973a11')}
        {p('M0 0Q46 7 106 0Q120 70 125 111Q72 106 25 123Q26 57 0 0', '@white')}
        {series(3, (i) => (
          <g key={i} transform={u(i * 31, 0)}>
            {p('M7 2L22 3Q45 66 45 116L30 120Q28 53 7 2', '#e8661b')}
          </g>
        ))}
        {l('M1 1Q46 7 106 0Q120 70 125 111', '#fff1d4', 2)}
      </g>
    </g>
  )
}
function Control({ label, action, children, pressed }) {
  return (
    <g
      className="ph-control"
      role="button"
      aria-label={label}
      aria-pressed={pressed}
      tabIndex={0}
      onClick={action}
      onKeyDown={(ev) => {
        if (['Enter', ' '].includes(ev.key)) {
          ev.preventDefault()
          if (!ev.repeat) action()
        }
      }}
    >
      <title>{label}</title>
      {children}
    </g>
  )
}
function Pothos() {
  const leaf = (x, y, a, k, s) => (
    <g transform={'translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')'}>
      {p('M0 0C-14 -8 -24 13 0 37C5 27 28 -8 0 0', ['#506024', '#889326', '#405120', '#a6a531'][k % 4])}
      {p('M0 0Q-5 9 0 37C9 21 26 -9 0 0', '#233f1675')}
      {l('M0 0Q-3 12 0 32M-1 13L-9 7M-1 19L8 10', '#e9d25f99', 0.9)}
    </g>
  )
  return (
    <g>
      {e(97, 274, 48, 5, shade)}
      {e(91, 274, 26, 2.6, '#4a230f99')}
      {p('M46 217C37 246 55 274 71 274H111Q142 265 134 217Z', '@white')}
      {e(90, 217, 44, 7, '#46331c', ivory, 3)}
      {series(17, (i) => {
        const x = 42 + ((i * 37) % 91),
          y = 151 + ((i * 23) % 53)
        return (
          <g key={i}>
            {l('M88 218Q' + (88 + (x - 88) * 0.55) + ' ' + (y + 18) + ' ' + x + ' ' + y, '#525921', 2)}
            {leaf(x, y, 180 + (x - 88) * 1.65 + Math.sin(i * 5) * 23, i, 0.88 + (i % 3) * 0.15)}
          </g>
        )
      })}

    </g>
  )
}
function Weltron() {
  return (
    <g transform="translate(202 231)">
      {e(4, 58, 43, 5, shade)}
      {e(0, 58, 35, 3, '#50270dc9')}
      {p('M-23 39L-35 57Q0 63 35 57L24 39Z', '@chrome')}
      {e(0, 0, 55, 55, '@orb')}
      {l('M-55 0Q-35 4 -24 3', '#9f3c0d', 1.3)}
      {l('M-41 -29Q-22 -57 11 -51', '#ffd992', 3)}
      {e(-36, 4, 11, 24, '@mesh')}
      <g transform="translate(11 0) scale(.92 1)">
        {e(0, 0, 47, 47, '@chrome')}
        {e(0, 0, 44, 44, '@black', '#fff2d3', 1)}
        {e(0, 0, 40, 40, 'none', '#73695d')}
        {r(-32, -14, 64, 15, '#121010', 2)}
        {[0, 1].map((j) => (
          <g key={j} transform={u(-29, -12 + j * 7)}>
            {series(30, (i) => (
              <g key={i}>{r(i * 2, 0, 0.8, i % 5 ? 2 : 4, '#dfcb9c')}</g>
            ))}
          </g>
        ))}
        {r(9, -13, 1.5, 14, orange)}
        <text y="-20" fill="#efd397" fontSize="6" textAnchor="middle" letterSpacing="1">
          WELTRON
        </text>
        {series(5, (i) => (
          <g key={i} transform={u(-26 + i * 13, 15)}>
            {r(-2, -10, 4, 3, ivory, 1)}
            {e(0, 0, 5, 5, '@chrome')}
            {l('M0 0l-2 -3', ivory)}
          </g>
        ))}
        {r(-16, 26, 32, 4, '#070708', 1)}
      </g>
    </g>
  )
}
function Astro() {
  const vessel = 'M-9 -111H9L21 -56Q23 -47 13 -31H-13Q-23 -47 -21 -56Z'
  return (
    <g transform="translate(295 293) scale(1 .92)" className="ph-astro">
      <defs>
        <clipPath id="ph-vessel">
          <path d={vessel} />
        </clipPath>
        <radialGradient id="ph-aura">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="ph-aura">
        {e(0, -59, 57, 77, '@aura')}
        {e(0, 0, 45, 6, '@aura')}
      </g>
      {e(2, 0, 26, 4, shade)}
      {p('M-20 0L-11 -23L-15 -35H15L11 -23L20 0Q1 4 -20 0M-10 -109L-7 -130H7L10 -109Z', '@chrome')}
      {p(vessel, '#231039')}
      <g clipPath="url(#ph-vessel)">
        {r(-23, -111, 46, 81, 'currentColor')}
        <g fill="#240522" opacity=".52">
          {p(vessel, '#28072a')}
        </g>
        <g fill="currentColor">
          {[-1, 1, 0].map((k, i) => (
            <g key={k} transform={u(k * 8, -42 - i * 3)}>
              <g
                className="ph-wax"
                style={{ animationDuration: [14, 21, 26][i] + 's', animationDelay: [-5, -13, -2][i] + 's' }}
              >
                <path d="M0 -11C12 -10 6 -3 9 4C11 14 -9 15 -9 5S-8 -11 0 -11" />
                {e(-3, -5, 3, 4, '#fff3c850')}
              </g>
            </g>
          ))}
          <path d="M-26 -39Q-12 -49 0 -42T26 -40V-27H-26ZM-17 -120V-104Q0 -95 17 -104V-120Z" />
        </g>
        {e(0, -33, 23, 24, '@light')}
        {l('M-7 -106L-17 -55Q-18 -47 -13 -41M8 -102L15 -68', '#ffffff99', 2)}
      </g>
      {e(0, -31, 12, 2, '#fff0a0')}
      {l('M-13 -32H13M-18 -1H18', ivory, 1.3)}
    </g>
  )
}
function Saturn() {
  return (
    <g transform="translate(351 295) scale(.91 .8)">
      {e(1, 1, 25, 4, '#4a230f8c')}
      {r(-20, -7, 40, 8, ink, 1)}
      {r(-12, -10, 24, 4, '#655b52')}
      {[-8, 0, 8].map((x) => (
        <g key={x}>{p('M' + (x - 2) + ' -18l-2 8h8l-2 -8Z', '@chrome')}</g>
      ))}
      {p('M-11 -16V-99L-7 -113V-135L-4 -140V-145L0 -152L4 -145V-140L7 -135V-113L11 -99V-16Z', '@white')}
      {l('M0 -151V-172M-4 -145L0 -164L4 -145M-4 -146L2 -154L-2 -159', ink, 1)}
      {r(-1.5, -168, 3, 12, '#967352')}
      {[-99, -58, -37, -19].map((y) => (
        <g key={y}>{r(-11, y, 22, 2, ink)}</g>
      ))}
      {[-10, 1].map((x) => (
        <g key={x}>
          {r(x, -77, 6, 19, ink)}
          {r(x, -34, 5, 16, ink)}
          {r(x * 0.65, -131, 4, 10, ink)}
        </g>
      ))}
      {p('M-7 -114H7L9 -108H-9ZM-11 -33L-17 -14H-11ZM11 -33L17 -14H11Z', ink)}
      {r(-5, -90, 10, 6, '#bc3420')}
      {r(-5, -90, 4, 3, '#203153')}
      <text x="0" y="-50" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#a53223">
        USA
      </text>
    </g>
  )
}
const Alcove = memo(function Alcove() {
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id="ph-plaster">
          <stop stopColor="var(--return)" />
          <stop offset=".46" stopColor="var(--plaster)" />
          <stop offset="1" stopColor="var(--trim)" />
        </linearGradient>
        <radialGradient id="ph-spot" cx=".5" cy="0" r="1">
          <stop stopColor="#fffbd6" />
          <stop offset=".43" stopColor="#ffd485" stopOpacity=".46" />
          <stop offset="1" stopColor="#ffcc71" stopOpacity="0" />
        </radialGradient>
      </defs>
      {p('M0 56Q154 111 385 156V635H0Z', '@plaster')}
      {p('M0 55Q163 114 385 156L359 164Q161 149 0 91Z', 'var(--trim)')}
      {p('M0 90L18 99V630H0Z', '#6f432b55')}
      {l('M18 99V630M383 156V614', '#fff1cd99', 2)}
      {[116, 244].map((x, i) => (
        <g key={x} transform={u(x, 111 + i * 26)}>
          <g className="ph-spot">{p('M-8 5Q-68 6 -104 162H104Q68 6 8 5Z', '@spot')}</g>
          {e(0, 0, 19, 5, '#8e6546')}
          {e(0, 1, 15, 3.5, '#fffeed')}
        </g>
      ))}
      <g transform="translate(0 10)">
        {p('M0 293L383 307V337L0 321Z', '#62341955')}
        {p('M0 271L381 285L406 307L0 292Z', '#e5a365')}
        {p('M0 292L406 307V321L0 307Z', '@wood')}
        {l('M0 306L406 320', '#522612', 3)}
        <g transform="translate(161 335) skewY(3)">
          {r(-9, 3, 150, 150, shade)}
          {r(-5, 0, 145, 148, '#542f20')}
          {r(0, 0, 142, 147, '@white')}
          {r(9, 9, 124, 128, '#af350b')}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {l(
                'M' +
                  (21 + i * 25) +
                  ' 137V121A' +
                  (100 - i * 25) +
                  ' ' +
                  (100 - i * 25) +
                  ' 0 0 1 121 ' +
                  (21 + i * 25) +
                  'H133',
                i === 1 ? '#d4480d' : orange,
                24,
              )}
            </g>
          ))}
          {r(43, -9, 61, 5, '@chrome', 2)}
          {r(46, -6, 55, 3, ivory)}
          <g className="ph-night">{p('M45 -3H104L137 65H6Z', '@spot')}</g>
        </g>
        {l('M0 292L405 307', '#ffd598', 1.5)}
        <g transform="translate(0 11)">
          <Pothos />
        </g>
        <Weltron />
        <Astro />
        <Saturn />
      </g>
    </g>
  )
})
function Stereo({ playing, toggle }) {
  const disc = useRef(null)
  const arm = useRef(null)
  const speed = useRef(playing ? 200 : 0)
  const angle = useRef(0)
  const armPosition = useRef(playing ? 1 : 0)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame, last = performance.now()
    const tick = (now) => {
      const root=disc.current?.getRootNode()
      if (root?.host?.classList.contains('sleep') || disc.current?.closest('[data-asleep]')) {
        frame=requestAnimationFrame(tick)
        return
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now
      const target = playing ? 200 : 0
      speed.current += Math.sign(target - speed.current) * Math.min(Math.abs(target - speed.current), dt * 180)
      if (!reduced) angle.current = (angle.current + speed.current * dt) % 360
      disc.current?.setAttribute('transform', `rotate(${angle.current})`)
      const goal = playing ? 1 : 0
      armPosition.current += Math.sign(goal - armPosition.current) * Math.min(Math.abs(goal - armPosition.current), reduced ? 1 : dt / 0.85)
      const t = armPosition.current, lift = Math.sin(t * Math.PI) * 5
      arm.current?.setAttribute('transform', `translate(226 ${497-lift}) scale(1 .35) rotate(${(1-t)*-34}) scale(1 ${1/.35}) translate(-226 -497)`)
      if (!reduced && (playing || speed.current > 0 || t !== goal)) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing])
  return (
    <>
      {p('M12 558L396 536L456 548V703H12Z', '@wood')}
      {p('M12 558L396 536L456 548L84 564Z', '#f6b169')}
      {r(82, 556, 373, 144, '#6e361c', 4)}
      {series(3, (i) => (
        <g key={i}>
          {r(88 + i * 125, 561, 122, 134, i === 2 ? '@shell' : '@wood', 3)}
          {e(191 + i * 125, 611, 7, 8, ink)}
        </g>
      ))}
      {series(39, (i) => (
        <g key={i}>{r(91 + i * 6, 562, 1, 92 + (i % 4) * 6, '#ffae5728')}</g>
      ))}
      {e(320, 546, 72, 6, shade)}
      <g transform="translate(265 475)">
        {l('M97 9L120 -46', '#626267', 2)}
        {r(-4, 0, 121, 72, '@wood', 4)}
        {r(17, 3, 96, 64, '#462419', 3)}
        {r(21, 6, 89, 58, '@shell', 2)}
        {e(50, 35, 25, 25, '@mesh')}
        {r(78, 12, 28, 17, ink, 2)}
        {series(9, (i) => (
          <g key={i}>{r(80 + i * 3, 16, 1, i % 2 ? 4 : 8, ivory)}</g>
        ))}
        {r(94, 13, 2, 14, orange)}
        {[82, 101].map((x) => (
          <g key={x}>
            {e(x, 46, 9, 10, ink)}
            {e(x, 44, 8, 8, '@chrome')}
          </g>
        ))}
      </g>
      <VinylTarget>
        {p('M59 516L97 492H234L267 517L267 551L109 558L59 550Z', ink)}
        {p('M59 516L97 492H234L267 517L110 524Z', '@white')}
        {p('M57 512L59 483L103 424L237 429L248 443L199 504L190 517Z', '#e4f9ff32', ivory, 2)}
        {l('M59 483L190 489L237 429M190 489L199 504M102 425L116 437H245', ivory, 1.5)}
        {e(151, 509, 68, 11, '@chrome')}
        {e(151, 506, 69, 11, '#171619')}
        <g transform={u(151, 506, 1, 0.15)}>
          <g ref={disc}>
            {series(9, (i) => (
              <g key={i}>{e(0, 0, 26 + i * 5, 26 + i * 5, 'none', '#585457', 1.2)}</g>
            ))}
            {p('M0 0L52 -40Q65 -19 67 -4ZM0 0L-63 18L-53 41Z', '#ffffff2b')}
            {e(0, 0, 22, 22, orange)}
            {r(5, -4, 11, 6, ink)}
          </g>
        </g>
        {r(150, 500, 2, 7, ivory)}
        {e(226, 497, 8, 6, ink)}
        <g ref={arm}>
          {l('M241 492L226 497L191 507L181 504', '@chrome', 5)}
          {r(176, 502, 12, 5, ink)}
        </g>
        {r(110, 523, 156, 30, '@chrome')}
        {r(115, 526, 147, 23, '#382720')}
        {[136, 248].map((x) => (
          <g key={x}>
            {e(x, 537, 8, 8, '@white')}
            {l('M' + x + ' 537l4 -6', ink, 2)}
          </g>
        ))}
        {r(164, 535, 46, 3, '#c7a687')}
        {e(224, 536, 3, 3, playing ? orange : '#78422c')}
        {r(78, 500, 8, 10, ink)}
        {e(240, 511, 6, 3, ink)}
      </VinylTarget>
    </>
  )
}
function Arco() {
  const arc = 'M313 653C316 183 395 108 426 247'
  return (
    <>
      {r(276, 625, 77, 83, '@white', 5)}
      {l(arc, '#392e2c', 11)}
      {l(arc, '#bbb2a9', 7)}
      {l(arc, '#fff', 2)}
      <g className="ph-night" pointerEvents="none">
        {p('M345 344L280 625Q422 668 599 627L510 344Z', '#ffeeb213')}
        {e(442, 633, 191, 39, '@light')}
      </g>
      {e(426, 246, 18, 12, '@chrome')}
      {p('M339 342C332 217 521 208 515 342Z', '@chrome', '#4c433e', 2)}
      {p('M343 302Q381 211 505 298Q414 286 343 302', '#f6f8ff66')}
      {l('M342 322Q360 236 449 252', ivory, 3)}
      {e(427, 343, 88, 14, '#ffde9c', ink, 2)}
      {e(427, 340, 24, 9, '#fffced')}
    </>
  )
}
function RemoteSignal({ idle = false }) {
  return (
    <g className={idle ? 'ph-hint' : 'ph-wave'}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={u(991, 754 - i * 5, 1 + i * 0.48)}>
          {l('M-8 0Q0 -7 8 0', '#9e4209', 3.6)}
          {l('M-8 0Q0 -7 8 0', '#fff6b6', 1.5)}
        </g>
      ))}
    </g>
  )
}
function CoffeeTable({ next, signal }) {
  return (
    <>
      <g className="ph-night">{e(965, 870, 403, 125, '@light')}</g>
      {e(980, 895, 231, 47, shade)}
      <Stem x={971} y={822} s={1.08} />
      {e(979, 771, 308, 65, '@white')}
      {e(979, 761, 308, 64, 'var(--table)', '#fffaee', 3)}
      <g transform="matrix(1 .14 -.8 .42 825 722)">
        {r(8, 14, 118, 145, shade)}
        {r(0, 0, 115, 149, ink)}
        {r(3, 3, 109, 139, '@shell')}
        {r(0, -19, 115, 134, ink)}
        {r(6, -13, 103, 122, ivory)}
        {series(5, (i) => (
          <g key={i}>
            {e(57, 47, 49 - i * 9, 58 - i * 11, ['#9e4119', orange, ivory, '#8a310e', '#ffad2c'][i])}
          </g>
        ))}
      </g>
      <Control label="Change channel" action={next}>
        <rect x="894" y="735" width="135" height="110" fill="transparent"/>
        {p('M910 799L978 762L1022 777L960 813Z', shade)}
        {p('M915 786L1010 765V779L952 809L915 803Z', ink)}
        <g transform="matrix(1 .16 -.79 .41 974 757)">
          {r(0, 0, 37, 74, '@white', 3)}
          {series(8, (i) => (
            <g key={i}>{r(6 + (i % 2) * 14, 6 + Math.floor(i / 2) * 13, 11, 9, ink, 4)}</g>
          ))}
          {e(17, 61, 14, 10, '#703516')}
          {e(17, 61, 12, 8, '#ee6006')}
        </g>
        <g pointerEvents="none">
          <g className="ph-pilot">
            {e(943, 785, 33, 18, '@light')}
            {e(943, 785, 14, 6, '#ffae09', '#ff8919', 2)}
            {e(943, 785, 10, 4, '#fffbd1')}
          </g>
          {signal === 0 && <RemoteSignal idle />}
          {signal > 0 && (
            <g key={signal}>
              <g className="ph-flash">
                {e(943, 785, 37, 20, '@light')}
                {e(943, 785, 9, 3, 'white')}
              </g>
              <RemoteSignal />
            </g>
          )}
        </g>
        {r(893, 739, 140, 94, 'transparent')}
      </Control>
    </>
  )
}
function Soup() {
  return (
    <g transform="translate(1022 504)">
      {r(-130, -100, 260, 200, '#748e73')}
      {e(0, 12, 109, 38, '#405649')}
      {e(0, 8, 99, 33, '#ffe8b6')}
      {r(-102, -25, 204, 16, '#33231e', 7)}
      {p('M-82 -24Q-77 38 0 34Q75 38 82 -24', '@wall')}
      {e(0, -25, 82, 36, '#2e1e18', '#b77850', 4)}
      {e(0, -24, 73, 29, '#a85822')}
      {[-40, 0, 39].map((x, i) => (
        <g
          key={x}
          transform={'translate(' + x + ' ' + (-27 + (i % 2) * 9) + ') rotate(' + (i * 23 - 32) + ')'}
        >
          {r(-16, -16, 37, 33, '#692f19', 10)}
          {r(-13, -34, 14, 31, '#ffdfa7', 5)}
          {r(-17, -18, 36, 27, '#d99862', 9)}
          {l('M-11 -13Q0 5 13 -10M-11 -6Q0 10 11 -3', '#ffcd92', 3)}
        </g>
      ))}
      {series(9, (i) => (
        <g key={i}>{e(i * 13 - 53, -10 - 6 * Math.cos(i * 2), 6, 3, i % 3 ? '#96b535' : '#ffe4a4')}</g>
      ))}
      <g className="ph-steam">
        {l('M-32 -55q12 -11 0 -26M5 -47q12 -13 1 -29M36 -57q-9 -9 1 -21', '#fff8d9aa', 3)}
      </g>
    </g>
  )
}
function Broadcast({ project }) {
  return (
    <g clipPath="url(#ph-screen)" pointerEvents="none">
      {p(glass, '@glass')}
      <g className="ph-pulse">
        {!project ? (
          <g transform="translate(1023 482)" stroke="#ffc64a" strokeWidth="2">
            {[0, 60, 120].map((a, i) => (
              <g key={a} transform={'rotate(' + a + ')'}>
                {e(0, 0, 57, 19, 'none', '#ffce59', 2)}
                <g transform="scale(1 .333)">
                  <g className="ph-spin" style={{ animationDelay: -i * 0.86 + 's' }}>
                    {e(57, 0, 4, 11, '#ffeca5')}
                  </g>
                </g>
              </g>
            ))}
            {e(0, 0, 9, 9, '@gold')}
          </g>
        ) : project.id === 'pokepals' ? (
          [1, 9, 21].map((n, i) => (
            <image
              key={n}
              className={i ? 'ph-slide' : ''}
              style={{ animationDelay: i * 4 + 's' }}
              href={import.meta.env.BASE_URL + 'media/pokepals/' + n + '.webp'}
              x="895"
              y="411"
              width="256"
              height="151"
              preserveAspectRatio="xMidYMid slice"
            />
          ))
        ) : (
          <g aria-label="SPotlight prototype illustrative preview">
            {r(895, 411, 256, 151, '#151515')}
            {r(921, 431, 88, 89, '#f7f5ef', 3)}
            {r(930, 442, 70, 44, '#c82432', 2)}
            {r(930, 492, 70, 5, '#222222')}
            {r(1040, 429, 56, 94, '#f7f5ef', 5)}
            {r(1045, 437, 46, 74, '#202020', 2)}
            {l('M1009 475H1037M1027 465L1037 475L1027 485', '#e32636', 3)}
            {r(1053, 451, 30, 26, '#c82432', 2)}
            {r(1053, 484, 30, 7, '#f7f5ef', 2)}
          </g>
        )}
        {project && r(893, 544, 267, 65, project.id === 'spotlight' ? '#151515' : '#122126')}
        <g textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="bold" fill={project?.id === 'spotlight' ? '#ffffff' : '#fff1bb'}>
          <text x="1023" y={project ? 568 : 554} fontSize={project ? 22 : 26}>
            {project?.name || 'PROJECTS'}
          </text>
          <text x="1023" y={project ? 588 : 579} fontSize="14" letterSpacing="1">
            {project ? 'OPEN PROJECT  ›' : 'TUNE IN  ›'}
          </text>
        </g>
      </g>
      {p(glass, '@lines')}
      <g className="ph-sweep">
        {r(890, 398, 270, 19, '#ffffff0d')}
        {r(890, 417, 270, 4, '#fffeee17')}
      </g>
      {project && (
        <g className="ph-noise">
          {series(42, (i) => (
            <g key={i}>
              {r(884 + ((i * 47) % 123), 419 + ((i * 47) % 181), 160, 1 + (i % 6), i % 3 ? '#ffffffaa' : ink)}
            </g>
          ))}
        </g>
      )}
      {p('M918 474Q922 422 990 425Q947 439 918 474', '#ffffff35')}
    </g>
  )
}
function TV({ project, next, open, signal }) {
  return (
    <>
      {e(1048, 724, 153, 18, shade)}
      {p('M897 676L921 658L1173 667L1154 686Z', orange)}
      {p('M1153 683L1173 667V723L1153 737Z', '#ab3906')}
      {p('M897 676L1154 684V737L897 727Z', '@sun')}
      {series(30, (i) => (
        <g key={i}>{r(909 + i * 8, 685 + i * 0.28, 3.8, 34, '#561a08', 1.8)}</g>
      ))}
      {e(1031, 667, 91, 12, ink)}
      {p(
        'M846 510C841 398 929 305 1026 305C1145 299 1228 389 1218 511C1211 601 1151 667 1069 672H992C903 667 849 594 846 510Z',
        '@orb',
      )}
      {l('M1108 326C1254 393 1238 612 1094 667', '#b23c0c', 2)}
      {l('M868 425Q896 349 972 327', '#ffcd65', 4)}
      {series(31, (i) => {
        let a = (i - 15) * 0.061
        return (
          <g
            key={i}
            transform={u(1034 + 171 * Math.sin(a), 467 - 163 * Math.cos(a)) + ' rotate(' + a * 57 + ')'}
          >
            {e(0, 0, 6, 3, 'none', '#503525', 2)}
            {e(0, -1, 4, 1, 'none', '#eed5b3')}
          </g>
        )
      })}
      {[1, -1].map((k) => (
        <g key={k} transform={u(1034, 332, k, 1)}>
          {l('M8 0L163 -162', '#3e3738', 8)}
          {l('M7 -1L162 -163', '#ddd5c9', 5)}
          {l('M5 -2L160 -164', '#fff', 2)}
          {e(163, -163, 9, 9, '@chrome')}
        </g>
      ))}
      {[0, 1].map((j) => (
        <path
          key={j}
          d={'M923 ' + (375 + j * 7) + 'Q1029 ' + (282 + j * 7) + ' 1137 ' + (375 + j * 7)}
          fill="none"
          stroke={ink}
          strokeWidth="3.4"
          strokeDasharray="7 4"
        />
      ))}
      {series(8, (i) => (
        <g key={i}>{r(1184 - i * i * 0.19, 473 + i * 11, 21, 3.5, ink, 2)}</g>
      ))}
      {p(
        'M878 512Q873 410 949 395Q1017 382 1096 394Q1176 402 1168 514C1166 615 1125 641 1025 641C923 641 883 613 878 512',
        '@black',
      )}
      {p(glass, '@glass', '#06090a', 14)}
      {p(glass, 'none', '#464445', 5)}
      <g pointerEvents="none" className="ph-night">
        <g opacity=".24">{e(1023, 509, 168, 128, '@light')}</g>
      </g>
      <Control label={project ? 'Open ' + project.name : 'Tune in to UX & Interactive Design'} action={open}>
        <Broadcast key={project?.id || 'idle'} project={project} />
        {p(glass, 'transparent', '#07121655', 7)}
      </Control>
      <text
        x="1024"
        y="631"
        fontFamily="Arial"
        fontWeight="900"
        textAnchor="middle"
        fontSize="20"
        fill={ivory}
      >
        JVC
      </text>
      <ChannelLight signal={signal} />
      <Control label="Tuning dial · next digital project channel" action={next}>
        {e(1031, 342, 38, 15, shade)}
        {r(998, 321, 66, 29, '@chrome', 9)}
        {e(1031, 323, 34, 19, '@white', ink, 1)}
        <g
          transform={
            'translate(1031 323) rotate(' + (project ? projects.indexOf(project) * 90 + 120 : 35) + ')'
          }
        >
          {l('M0 0V-14', ink, 4)}
        </g>
        {r(970, 260, 122, 108, 'transparent')}
      </Control>
    </>
  )
}
function Clock({ night, toggle }) {
  return (
    <Control label={night ? 'Switch to day' : 'Switch to night'} action={toggle} pressed={night}>
      <g transform="translate(1042 738) skewY(2)">
        {e(79, 62, 86, 10, shade)}
        {r(14, 53, 116, 11, ink, 5)}
        {r(8, -6, 151, 67, '@edge', 18)}
        {p('M7 4Q10 -7 33 -7H140Q159 -7 159 11L143 18Z', '@sun')}
        {r(0, 0, 146, 61, '@sun', 16)}
        {l('M4 33V16Q4 3 18 3H126', '#ffd48b', 2)}
        {r(7, 7, 132, 47, '@chrome', 11)}
        {r(10, 9, 126, 43, '#100f0e', 9)}
        <g key={String(night)} fill="#fff3d9" fontFamily="Arial" textAnchor="middle">
          {['10', '08', night ? 'PM' : 'AM'].map((v, i) => (
            <g key={i} transform={u(37 + i * 41, 31)}>
              <g className="ph-card" style={{ animationDelay: i * 0.055 + 's' }}>
                {r(-19, -18, i === 2 ? 33 : 38, 35, '@black', 4)}
                <text y={i === 2 ? 4 : 9} x={i === 2 ? -3 : 0} fontSize={i === 2 ? 15 : 27}>
                  {v}
                </text>
                {i < 2 && r(-19, -1, 38, 1.4, '#05040388')}
              </g>
            </g>
          ))}
        </g>
        {r(-6, -12, 173, 100, 'transparent')}
      </g>
    </Control>
  )
}
function ChannelLight({ signal }) {
  return (
    <g pointerEvents="none">
      {r(1003, 646, 43, 9, '#8c330a', 5)}
      {e(1024, 650, 37, 12, '@light')}
      {r(1008, 648, 33, 5, '#ffdc6c', 3)}
      {signal > 0 && (
        <g key={signal} className="ph-flash">
          {e(1024, 650, 57, 21, '@light')}
          {r(1008, 648, 33, 5, 'white', 3)}
        </g>
      )}
    </g>
  )
}
const Furniture = memo(() => (
  <g className="ph-furniture">
    <Dining />
    <Plant x={1297} y={644} />
    <BallChair />
    <Phone />
  </g>
))
// App unmounts the room for Spotlight and ProjectPage. Keep the controls for this visit.
let saved = { night: false, channel: -1, playing: false }
export default function UX({ onProject }) {
  const [state, set] = useState(saved)
  const { night, channel } = state
  const playing = useMusic()?.playing ?? false
  function update(change) {
    saved = { ...state, ...change }
    set(saved)
  }
  const [signal, send] = useState(0)
  const next = () => {
    send((n) => n + 1)
    update({ channel: (channel + 1) % projects.length })
  }
  const project = projects[channel]
  return (
    <g className={'ph-room' + (night ? ' night' : '')} transform="scale(.598086) translate(0 41)">
      <Materials />
      <Panorama />
      <g transform="translate(94 0)">
        <Arco />
      </g>
      <Alcove />
      <Furniture />
      <g className="ph-furniture">
        <Stereo playing={playing} toggle={() => update({ playing: !playing })} />
      </g>

      <g className="ph-furniture">
        <Sofa />
      </g>
      <CoffeeTable signal={signal} next={next} />
      <TV signal={signal} project={project} next={next} open={project ? () => onProject(project.id) : next} />
      <Clock night={night} toggle={() => update({ night: !night })} />
    </g>
  )
}
