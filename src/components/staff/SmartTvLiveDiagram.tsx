import { SMART_TV_LIVE_WARNING,SMART_TV_LIVE_STEPS,SMART_TV_LIVE_PHONE_KO } from '../../data/staffSmartTvCopy'
import '../ui/smart-tv-guides.css'
export function SmartTvLiveDiagram(){
  return <section className="smart-tv-live-guide" data-smart-tv-live>
    <div className="smart-tv-key-sequence" aria-label="홈, 오른쪽 두 번, 위 한 번, 오른쪽 두 번">
      {['HOME','→','→','↑','→','→'].map((key,i)=><span key={i}>{key}</span>)}
    </div>
    <p className="smart-tv-warning">{SMART_TV_LIVE_WARNING}</p>
    <figure className="smart-tv-screen-figure">
      <svg viewBox="0 0 340 190" role="img" aria-label="하단 LIVE TV에 커서를 올린 후 위 한 번, 오른쪽 두 번 이동하는 화면 개념도">
        <rect x="2" y="4" width="336" height="176" rx="7" fill="#1d2933"/>
        <rect x="10" y="12" width="320" height="159" rx="3" fill="#15202b"/>
        <g fill="#364959"><rect x="20" y="24" width="200" height="45" rx="3"/><rect x="226" y="24" width="93" height="45" rx="3"/></g>
        <text x="120" y="51" textAnchor="middle" fill="#dfeaf2" fontSize="11">TV HOME</text>
        <g fill="#4d5c66"><rect x="20" y="86" width="58" height="32" rx="3"/><rect x="83" y="86" width="58" height="32" rx="3"/><rect x="146" y="86" width="58" height="32" rx="3"/></g>
        <rect x="209" y="86" width="110" height="32" rx="4" fill="#ddeddb" stroke="#9cccac" strokeWidth="2"/>
        <text x="264" y="105" textAnchor="middle" fill="#254e38" fontSize="11" fontWeight="bold">일반 채널 (7번 등)</text>
        <g fill="#334758"><rect x="20" y="135" width="54" height="28" rx="4"/><rect x="79" y="135" width="54" height="28" rx="4"/><rect x="194" y="135" width="58" height="28" rx="4"/><rect x="257" y="135" width="62" height="28" rx="4"/></g>
        <rect x="138" y="135" width="51" height="28" rx="4" fill="#247b91" stroke="#ffe0a3" strokeWidth="2"/>
        <text x="163.5" y="152" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="10">LIVE TV</text>
        <path d="M47 127H163V103H204" stroke="#ffdb95" strokeWidth="2.5" strokeDasharray="5 3" fill="none"/><path d="m198 98 7 5-7 5" fill="none" stroke="#ffdb95" strokeWidth="2.5"/>
        <text x="99" y="125" textAnchor="middle" fill="#ffdb95" fontSize="9">→ 2</text><text x="157" y="97" textAnchor="end" fill="#ffdb95" fontSize="9">↑ 1</text><text x="181" y="96" textAnchor="middle" fill="#ffdb95" fontSize="9">→ 2</text>
        <path d="M150 180v7h40v-7m-57 8h74" stroke="#858b8e" strokeWidth="3" fill="none"/>
      </svg>
      <figcaption>제공 화면을 바탕으로 한 이동 개념도 · LIVE TV를 클릭하지 않음</figcaption>
    </figure>
    <div className="smart-tv-phone"><strong>전화 응대 멘트</strong><p>{SMART_TV_LIVE_PHONE_KO}</p></div>
    <ol className="smart-tv-live-steps">{SMART_TV_LIVE_STEPS.map(step=><li key={step}>{step}</li>)}</ol>
  </section>
}
