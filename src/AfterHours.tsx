export const shows = [
  ['Phineas and Ferb', 'A spare motor, a summer afternoon and a plan that keeps getting bigger.'],
  ['Adventure Time', 'A hand-drawn map and the promise of something strange beyond the ridge.'],
  ['Kick Buttowski', 'One more run down the ramp. This time, stick the landing.'],
  ['Ben 10', 'What if a single button let you try a completely different life?'],
  ['Horrid Henry', 'A quiet classroom, a paper plane and a terrible sense of timing.'],
]
export function Remote({ channel, tune }: { channel: number; tune: (i: number) => void }) {
  return (
    <div className="remote" role="group" aria-label="TV remote">
      <div className="station">
        <button aria-label="Previous channel" onClick={() => tune((channel + 4) % 5)}>
          ←
        </button>
        <div>
          <span className="mono">CH 0{channel + 1} / 05</span>
          <strong>{shows[channel][0]}</strong>
        </div>
        <button aria-label="Next channel" onClick={() => tune((channel + 1) % 5)}>
          →
        </button>
      </div>
      <p>{shows[channel][1]}</p>
      <a className="credit" href={'https://www.tvmaze.com/shows/' + source[channel]}>
        Still via TVmaze ↗
      </a>
    </div>
  )
}
const art = [558648, 557657, 568720, 563589, 110411]
const source = [
  '672/phineas-and-ferb',
  '290/adventure-time',
  '18765/kick-buttowski-suburban-daredevil',
  '951/ben-10',
  '12892/horrid-henry',
]
export function Broadcast({ channel }: { channel: number }) {
  return (
    <div className="glass-art" aria-hidden>
      <img src={'/tv-' + art[channel] + '.webp'} alt="" />
    </div>
  )
}
export function Alps() {
  return (
    <>
      <svg className="alps" viewBox="0 0 1200 390" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 252 114 160 209 224 337 128 468 213 661 59 748 149 893 10 1088 179 1152 121 1200 154V390H0"
          fill="var(--far)"
        />
        <path
          d="M480 233 661 59 632 175 667 155 674 270ZM710 196 893 10 854 150 891 128 882 229Z"
          fill="var(--grove)"
        />
        <path
          d="M561 139 661 59 728 128 668 102 632 136 641 102ZM767 131 893 10 1014 115 933 80 952 117 893 71 859 116 860 77ZM281 169 337 128 401 170 339 153Z"
          fill="var(--snow)"
        />
        <path d="M0 245Q180 195 436 257T905 195T1200 224V390H0" fill="var(--grove)" />
        <path d="M0 283Q254 235 523 309T1200 225V390H0" fill="var(--trees)" />
        <g transform="translate(519 214)">
          <path d="M0 74V10h20v33h46v31Z" fill="var(--cloud)" />
          <path d="M-6 13 9-25 26 13ZM14 48l26-22 32 22Z" fill="#ae4931" />
          <path d="M7 28h6v9H7Zm18 27h9v12h-9Zm22 0h9v12h-9Z" fill="#ffbd63" />
        </g>
      </svg>
    </>
  )
}
export function Plane() {
  return (
    <svg className="approach" viewBox="0 0 500 500" aria-hidden>
      <path
        d="M32 254 C-20 148 82 18 259 19 C516 20 573 350 353 456 C206 520 19 401 73 268 Q111 155 250 135"
        fill="none"
        stroke="#fff"
        strokeDasharray="4 7"
        strokeWidth="1.3"
        opacity=".38"
      />
      <g className="flyover">
        <g transform="translate(-39 -33)">
          <path
            d="M4 25 16 29 60 27Q73 28 76 33Q74 38 56 38H10Z"
            fill="#f45b35"
            stroke="#662e21"
            strokeWidth="2"
          />
          <path
            d="M34 34 16 63H29L53 34M35 29 15 3H29L52 28"
            fill="#fffcdf"
            stroke="#354455"
            strokeWidth="2"
          />
          <path d="M8 29 1 13H11L23 29" fill="#f45b35" />
        </g>
      </g>
    </svg>
  )
}
