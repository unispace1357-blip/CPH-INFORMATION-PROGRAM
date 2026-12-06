import { useState, type CSSProperties } from 'react'
import type { GuideLanguage } from '../../types/guide'
import { SMART_TV_REMOTE_COPY } from '../../data/smartTvRemoteCopy'
import { REMOTE_FULL_MARKERS, REMOTE_BUTTON_CROPS, REMOTE_DETAIL_GROUPS, type RemoteDetailMode } from '../../data/smartTvPhotoGeometry'
import remoteFull from '../../assets/samsung_remote_full.webp'
import remoteButtons from '../../assets/samsung_remote_buttons.webp'
import './smart-tv-guides.css'

const colors={light:'#fff3ba',dark:'#351f22'}
function Arrow({x,y,dx,dy}:{x:number;y:number;dx:number;dy:number}){
  const endX=x+dx,endY=y+dy,angle=Math.atan2(dy,dx),a=angle+2.55,b=angle-2.55
  const path=`M${x} ${y} L${endX} ${endY} M${endX+Math.cos(a)*10} ${endY+Math.sin(a)*10} L${endX} ${endY} L${endX+Math.cos(b)*10} ${endY+Math.sin(b)*10}`
  return <><path d={path} stroke={colors.dark} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d={path} stroke={colors.light} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>
}
function PressMark({x,y}:{x:number;y:number}){
  return <g><circle cx={x} cy={y} r="13" fill="#351f22" stroke="#fff3ba" strokeWidth="2"/><circle cx={x} cy={y} r="4" fill="#fff3ba"/></g>
}
/** SVG viewBox crops the real close-up photo; no simulated remote artwork. */
export function RemoteButtonCloseup({language,button,mode='press'}:{language:GuideLanguage;button:number;mode?:RemoteDetailMode}){
  const c=SMART_TV_REMOTE_COPY[language]
  const [x,y,w,h,cx,cy,rx,ry]=REMOTE_BUTTON_CROPS[button-1]!
  const label=c.items[button-1]![0]
  const view=mode==='direction'?'40 211 280 266':`${x} ${y} ${w} ${h}`
  return <svg className="remote-closeup" data-remote-closeup={button} viewBox={view} role="img" aria-label={label}>
    <image href={remoteButtons} width="360" height="780" preserveAspectRatio="none"/>
    {button===4||button===5?<circle cx={179} cy={342} r={button===4?115:62} fill="none" stroke={colors.light} strokeWidth="4"/>:<rect x={cx-rx} y={cy-ry} width={rx*2} height={ry*2} rx="8" fill="none" stroke={colors.light} strokeWidth="3"/>}
    {mode==='direction'?<><Arrow x={179} y={263} dx={0} dy={-25}/><Arrow x={179} y={421} dx={0} dy={26}/><Arrow x={100} y={342} dx={-27} dy={0}/><Arrow x={258} y={342} dx={26} dy={0}/><circle cx={179} cy={342} r="25" fill="#351f22" stroke={colors.light} strokeWidth="2"/><text x={179} y={349} fontSize="20" fontWeight="bold" textAnchor="middle" fill="#fff3ba">OK</text></>:
     mode==='volume'||mode==='channel'?<><Arrow x={cx-28} y={cy-12} dx={0} dy={-35}/><Arrow x={cx+28} y={cy+12} dx={0} dy={30}/>{mode==='channel'&&<PressMark x={cx} y={cy}/>}</>:
     <PressMark x={cx} y={cy}/>}
  </svg>
}
export function RemoteActionLabels({language,mode}:{language:GuideLanguage;mode:RemoteDetailMode}){
  const a=SMART_TV_REMOTE_COPY[language].actions
  const press={ko:'버튼 누르기',en:'Press button','zh-CN':'按下按键',ja:'ボタンを押す',ru:'Нажать кнопку'}[language]
  const rows=mode==='direction'?[[ '↑',0],['↓',1],['←',2],['→',3],['OK',4]]:mode==='volume'?[['↑',5],['↓',6]]:mode==='mute'?[['●',7]]:mode==='channel'?[['↑',8],['↓',9],['●',10],['↕',11]]:[['●',4]]
  return <ul className="remote-action-labels">{rows.map(([icon,index])=><li key={index}><b aria-hidden="true">{icon}</b><span>{mode==='press'?press:a[Number(index)]}</span></li>)}</ul>
}
function modeFor(button:number):RemoteDetailMode{return button===4||button===5?'direction':button===9?'volume':button===10?'channel':'press'}
export function SmartTvRemoteDiagram({language}:{language:GuideLanguage}){
  const c=SMART_TV_REMOTE_COPY[language]
  const [selected,setSelected]=useState(9)
  const [zoom,setZoom]=useState(false)
  const [n,x,y,rx,ry]=REMOTE_FULL_MARKERS[selected-1]!
  return <section className="smart-tv-photo-guide" data-smart-tv-remote>
    <p className="remote-intro">{c.intro}</p>
    <div className={'remote-overview'+(zoom?' is-zoomed':'')}>
      <figure className="remote-photo-figure">
        <div className="remote-photo-stage">
          <img src={remoteFull} width={260} height={959} loading="lazy" decoding="async" alt={c.caption} data-remote-full-photo/>
          <svg viewBox="0 0 500 1475" aria-hidden="true" className="remote-overlay" preserveAspectRatio="none">
            {n===4||n===5?<circle cx={x+50} cy={y} r={rx} fill="none" stroke="#fff3ba" strokeWidth="7"/>:<rect x={x+50-rx} y={y-ry} width={rx*2} height={ry*2} rx="12" fill="none" stroke="#fff3ba" strokeWidth="6"/>}
            {REMOTE_FULL_MARKERS.map(([num,bx,by,_rx,_ry,mx,my])=><g key={num}><path d={`M${mx} ${my} L${num===4?bx-45:bx+50} ${num===4?by-60:by}`} fill="none" stroke="#302221" strokeWidth={num===selected?8:5}/><path d={`M${mx} ${my} L${num===4?bx-45:bx+50} ${num===4?by-60:by}`} fill="none" stroke="#fff3ba" strokeWidth={num===selected?5:2.5}/></g>)}
          </svg>
          {REMOTE_FULL_MARKERS.map(([num,_x,_y,_rx,_ry,mx,my])=><button key={num} type="button" className="remote-marker" data-remote-marker={num} aria-label={num+' '+c.items[num-1]![0]} aria-pressed={selected===num} style={{left:(mx/500*100)+'%',top:(my/1475*100)+'%'} as CSSProperties} onClick={()=>setSelected(num)}>{num}</button>)}
        </div>
        <button type="button" className="button button--secondary remote-zoom" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'− '+c.shrink:'+ '+c.zoom}</button>
        <figcaption>{c.caption}</figcaption>
      </figure>
      <div className="remote-selected" aria-live="polite">
        <h4><span className="smart-tv-index">{selected}</span> {c.items[selected-1]![0]}</h4>
        <RemoteButtonCloseup language={language} button={selected} mode={modeFor(selected)}/>
        <p>{c.items[selected-1]![1]}</p>
        <RemoteActionLabels language={language} mode={modeFor(selected)}/>
      </div>
    </div>
    <h4>{c.overview}</h4>
    <ol className="smart-tv-remote-legend">{c.items.map(([title,body],i)=><li key={i}><button type="button" data-remote-legend={i+1} aria-pressed={selected===i+1} onClick={()=>setSelected(i+1)}><span className="smart-tv-index">{i+1}</span><span><strong>{title}</strong><span className="remote-legend-body">{body}</span></span></button></li>)}</ol>
    <p className="smart-tv-warning">{c.notice}</p>
    <h4>{c.detail}</h4>
    <div className="remote-detail-cards">{REMOTE_DETAIL_GROUPS.map((group,i)=><details key={i} className="remote-action-card"><summary>{c.groups[i]}</summary><div className="remote-action-card-body">{group.buttons.map(button=><div className="remote-detail-item" key={button}><RemoteButtonCloseup language={language} button={button} mode={group.mode}/><p><strong>{c.items[button-1]![0]}</strong> — {c.items[button-1]![1]}</p></div>)}<RemoteActionLabels language={language} mode={group.mode}/></div></details>)}</div>
    <p className="remote-limit">{c.limit}</p><p>{c.help}</p>
  </section>
}
