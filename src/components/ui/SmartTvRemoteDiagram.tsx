import type { GuideLanguage } from '../../types/guide'
import { SMART_TV_REMOTE_COPY } from '../../data/smartTvRemoteCopy'
import './smart-tv-guides.css'

/** Original schematic based on supplied remote photo, not a reproduction of a manufacturer image. */
export function SmartTvRemoteDiagram({language}:{language:GuideLanguage}){
  const copy=SMART_TV_REMOTE_COPY[language]
  const markers=[1,2,3,4,5] as const
  return <figure className="smart-tv-remote-figure" data-smart-tv-remote>
    <svg viewBox="0 0 170 275" role="img" aria-label={copy.caption} className="smart-tv-remote-svg">
      <rect x="31" y="3" width="86" height="269" rx="8" fill="#282b2d" stroke="#6b7073" strokeWidth="2"/>
      <circle cx="44" cy="16" r="6" fill="#414449"/><path d="M44 12v5m-3-3a4 4 0 1 0 6 0" stroke="#efb2a8" fill="none"/>
      <circle cx="43" cy="38" r="6" fill="#424649"/><text x="43" y="40" textAnchor="middle" fontSize="5" fill="#fff">123</text>
      <circle cx="105" cy="38" r="6" fill="#424649"/><circle cx="102" cy="38" r="1.2" fill="#fff"/><circle cx="105" cy="38" r="1.2" fill="#b9d4b2"/><circle cx="108" cy="38" r="1.2" fill="#f4bd94"/>
      <circle cx="74" cy="80" r="27" fill="#505456" stroke="#ece3ca" strokeWidth="2"/><circle cx="74" cy="80" r="13" fill="#343739" stroke="#ece3ca" strokeWidth="1.7"/>
      <path d="M74 57l-3 4h6z M74 103l-3-4h6z M51 80l4-3v6z M97 80l-4-3v6z" fill="#fff"/>
      <circle cx="45" cy="120" r="8" fill="#3c4144"/><path d="M49 120h-7l3-3m-3 3l3 3" stroke="white" fill="none"/>
      <circle cx="74" cy="120" r="9" fill="#3c4144" stroke="#ece3ca" strokeWidth="2"/><path d="m68 119 6-5 6 5v6h-4v-4h-4v4h-4z" stroke="#fff" fill="none"/>
      <circle cx="103" cy="120" r="8" fill="#3c4144"/><path d="m100 116 5 4-5 4z" fill="#fff"/>
      <rect x="39" y="136" width="32" height="34" rx="4" fill="#505456" stroke="#ece3ca" strokeWidth="2"/>
      <rect x="77" y="136" width="32" height="34" rx="4" fill="#505456" stroke="#ece3ca" strokeWidth="2"/>
      <g fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle"><text x="55" y="147">+</text><text x="55" y="166">−</text><text x="93" y="147">⌃</text><text x="93" y="166">⌄</text></g>
      <path d="M41 153h28m10 0h28" stroke="#26292b" strokeWidth="3"/>
      <rect x="40" y="180" width="68" height="14" rx="4" fill="#3c4144"/><path d="M61 180v14m24-14v14" stroke="#282b2d" strokeWidth="3"/>
      <rect x="39" y="203" width="70" height="60" rx="5" fill="#303335"/>
      {markers.map(n=>{const start=n===1?74:n===2?74:n===3?74:n===4?55:93;const end=n===4||n===2?12:158;const startY=n===2?53:n===3?80:n===1?120:153;const ey=n===1?120:n===2?54:n===3?80:n===4?153:153;return <g key={n}><path d={`M${start} ${startY}H${end}`} stroke="#b38b51" strokeWidth="1.6" fill="none"/><circle cx={end} cy={ey} r="10" fill="#79414a" stroke="#fff"/><text x={end} y={ey+3.5} textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="10">{n}</text></g>})}
    </svg>
    <ol className="smart-tv-remote-legend">{copy.items.map(([title,body],i)=><li key={title}><span className="smart-tv-index">{i+1}</span><div><strong>{title}</strong><p>{body}</p></div></li>)}</ol>
    <figcaption>{copy.caption}</figcaption>
  </figure>
}
