import React, { memo, useState } from 'react'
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
      <pattern id="ph-city" width="14" height="21" patternUnits="userSpaceOnUse">
        {r(2, 3, 9, 12, 'var(--pane)')}
        {r(2, 3, 9, 2, '#21374c50')}
      </pattern>
      <pattern id="ph-band" width="16" height="22" patternUnits="userSpaceOnUse">
        {r(0, 2, 16, 13, 'var(--pane)')}
        {r(0, 2, 16, 3, '#1b33455c')}
        {r(7, 2, 1, 13, '#ffecd677')}
      </pattern>
    </defs>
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
          <circle className="ph-beacon" cx={w / 2} cy="-85" r="2" fill="#ff6443" />
        </>
      )}
      {i % 3 === 0 && r(7, -10, w * 0.48, 11, 'var(--side)')}
      {r(0, 0, w, h, 'var(--stone)', i % 5 === 2 ? 12 : 0)}
      {p('M' + w + ' 0l18 9v' + h + 'h-18Z', 'var(--side)')}
      {r(4, 9, w - 8, h - 13, i % 2 ? '@city' : '@band')}
      {series(Math.floor(h / 22) - 1, (j) => (
        <g key={j}>
          {r(w + 4, 13 + j * 22, 11, 10, '#122d483d')}
          {(j * 7 + i) % 5 < 3 && (
            <rect
              x={5 + ((i * 5 + j * 3) % Math.floor((w - 13) / 14)) * 14}
              y={i % 2 ? j * 21 + 24 : j * 22 + 24}
              width="9"
              height="12"
              fill="#ffe6a0"
              className={(i + j) % 3 ? 'ph-window' : 'ph-steady'}
              style={{ animationDuration: 13 + ((i * j) % 23) + 's', animationDelay: -j * 3 - i + 's' }}
            />
          )}
        </g>
      ))}
      {i % 4 === 2 &&
        series(6, (j) => <g key={j}>{r(4 + (j * (w - 9)) / 5, 8, 3, h - 9, 'var(--stone)')}</g>)}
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
        {p('M-37 2H37L26 9H-26Z', 'var(--pane)')}
      </g>
      {p('M0 502Q814 462 1672 502V650H0Z', 'var(--side)')}
      {l('M0 503Q814 463 1672 503M0 540Q814 500 1672 540', 'var(--stone)', 5)}
      {series(16, (i) => (
        <g key={i}>{r(103 * i + 30, 491 + Math.pow((i - 8) / 2, 2), 6, 142, 'var(--stone)')}</g>
      ))}
      <Transit />
      {p('M0 447H1672V641Q835 574 0 641Z', '#699ab077')}
      {l('M0 457H1672M0 527H1672', '#ffffff88', 4)}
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
function Stereo({ playing, toggle }) {
  return (
    <>
      {p('M0 257L316 317V330L0 278Z', '@wood')}
      {series(11, (i) => (
        <g key={i} transform={u(74 + 21 * i, 272 + i * 4)}>
          {r(0, -104 + i * 4, 20, 104 - i * 4, [ink, ivory, orange, '#c4470f'][i % 4], 2)}
          {r(3, -93 + i * 4, 2, 41, '#ffffff77')}
          {e(10, -15, 3, 4, ink)}
        </g>
      ))}
      {series(3, (i) => (
        <g key={i} transform={u(15 + i * 19, 252, 1 - i * 0.11)}>
          {l('M0 0Q6 35 -4 70T1 131', '#576518', 2)}
          {series(6, (j) => (
            <g key={j} transform={u(Math.cos(j) * 5, 19 + j * 18, j % 2 ? 1 : -1, 1)}>
              {p('M0 0Q22 -10 17 23Q0 17 0 0', j % 3 ? '#65771c' : '#9d9b26')}
            </g>
          ))}
        </g>
      ))}
      <Plant x={49} y={261} s={0.66} />
      <g transform="translate(151 331) skewY(5)">
        {r(-7, 1, 120, 155, ink)}
        {r(0, 0, 117, 155, ivory)}
        {r(9, 10, 99, 134, '#ad360f')}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {l(
              'M' +
                (21 + i * 27) +
                ' 144V98Q' +
                (21 + i * 27) +
                ' ' +
                (24 + i * 27) +
                ' 108 ' +
                (24 + i * 27),
              i % 2 ? '#d7500d' : orange,
              24,
            )}
          </g>
        ))}
      </g>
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
      <Control label={playing ? 'Stop turntable' : 'Spin vinyl'} action={toggle} pressed={playing}>
        {p('M59 516L97 492H234L267 517L267 551L109 558L59 550Z', ink)}
        {p('M59 516L97 492H234L267 517L110 524Z', '@white')}
        {p('M57 512L59 483L103 424L237 429L248 443L199 504L190 517Z', '#e4f9ff32', ivory, 2)}
        {l('M59 483L190 489L237 429M190 489L199 504M102 425L116 437H245', ivory, 1.5)}
        {e(151, 509, 68, 11, '@chrome')}
        {e(151, 506, 69, 11, '#171619')}
        <g transform={u(151, 506, 1, 0.15)}>
          <g className={playing ? 'ph-spin' : ''}>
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
        {l(playing ? 'M241 492L224 497L191 507L181 504' : 'M241 492L226 497L218 511H207', '@chrome', 5)}
        {r(playing ? 176 : 203, playing ? 502 : 509, 12, 5, ink)}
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
      </Control>
    </>
  )
}
function Arco() {
  const arc = 'M47 653C40 478 79 146 288 146Q391 146 426 247'
  return (
    <>
      {r(9, 625, 77, 83, '@white', 5)}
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
function CoffeeTable({ next }) {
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
      {e(1117, 784, 74, 14, shade)}
      {r(1049, 759, 125, 21, '@gold', 5)}
      {e(1111, 780, 62, 14, '@gold', '#7c3407', 2)}
      {e(1111, 760, 62, 14, '#ffa50099', '#793303', 2)}
      {e(1111, 764, 46, 9, '#a8360566', '#fff4ad', 3)}
      {series(6, (i) => (
        <g key={i}>
          {r(
            1107 + 56 * Math.cos((i * Math.PI) / 3),
            757 + 13 * Math.sin((i * Math.PI) / 3),
            9,
            10,
            '@gold',
            2,
          )}
        </g>
      ))}
      <Control label="Remote · next UX channel" action={next}>
        {p('M910 799L978 762L1022 777L960 813Z', shade)}
        {p('M915 786L1010 765V779L952 809L915 803Z', ink)}
        <g transform="matrix(1 .16 -.79 .41 974 757)">
          {r(0, 0, 37, 74, '@white', 3)}
          {series(8, (i) => (
            <g key={i}>{r(6 + (i % 2) * 14, 6 + Math.floor(i / 2) * 13, 11, 9, ink, 4)}</g>
          ))}
          {e(17, 61, 10, 7, orange)}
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
          <Soup />
        )}
        {project && r(893, 544, 267, 65, '#122126')}
        <g textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="bold" fill="#fff1bb">
          <text x="1023" y={project ? 568 : 554} fontSize={project ? 22 : 26}>
            {project?.name || 'UX PROJECTS'}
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
function TV({ project, next, open }) {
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
      <Control label={project ? 'Open ' + project.name : 'Tune in to UX projects'} action={open}>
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
      <Control label="Tuning dial · next UX channel" action={next}>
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
      <g transform="translate(674 199)">
        {e(0, 2, 42, 42, ink)}
        {e(0, 0, 42, 42, '@chrome')}
        {e(0, 0, 37, 37, night ? '#152942' : ivory)}
        {series(12, (i) => (
          <g key={i} transform={'rotate(' + 30 * i + ')'}>
            {r(-1, -34, 2, 6, night ? ivory : ink)}
          </g>
        ))}
        {l(night ? 'M-18 10L0 0V-23' : 'M-18 -11L0 0L19 -16', night ? ivory : ink, 4)}
        {e(0, 0, 4, 4, orange)}
        {e(0, 0, 64, 64, 'transparent')}
        <text y="22" fontSize="11" fontWeight="bold" textAnchor="middle" fill={night ? ivory : ink}>
          {night ? 'PM' : 'AM'}
        </text>
      </g>
    </Control>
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
  const { night, channel, playing } = state
  function update(change) {
    saved = { ...state, ...change }
    set(saved)
  }
  const next = () => update({ channel: (channel + 1) % projects.length })
  const project = projects[channel]
  return (
    <g className={'ph-room' + (night ? ' night' : '')} transform="scale(.598086) translate(0 41)">
      <Materials />
      <Panorama />
      <Furniture />
      <g className="ph-furniture">
        <Stereo playing={playing} toggle={() => update({ playing: !playing })} />
      </g>
      <Arco />
      <g className="ph-furniture">
        <Sofa />
      </g>
      <CoffeeTable next={next} />
      <TV project={project} next={next} open={project ? () => onProject(project.id) : next} />
      <Clock night={night} toggle={() => update({ night: !night })} />
    </g>
  )
}
