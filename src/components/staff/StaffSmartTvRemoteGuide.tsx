import { useState } from 'react'
import { SmartTvRemoteDiagram, RemoteButtonCloseup, RemoteActionLabels } from '../ui/SmartTvRemoteDiagram'
import { SMART_TV_PHONE_SCENARIOS, SMART_TV_UNVERIFIED_SHORTCUTS } from '../../data/staffSmartTvCopy'
import { copyText } from '../../services/clipboard'

function PhoneScenario({scenario}:{scenario:(typeof SMART_TV_PHONE_SCENARIOS)[number]}){
  const [status,setStatus]=useState<'idle'|'done'|'failed'>('idle')
  return <details className="remote-action-card staff-remote-scenario" data-phone-scenario={scenario.key}><summary>{scenario.title}</summary>
    <div className="remote-phone-layout"><div><RemoteButtonCloseup language="ko" button={scenario.button} mode={scenario.mode}/><RemoteActionLabels language="ko" mode={scenario.mode}/></div><div><p>{scenario.text}</p><button type="button" className="button button--secondary" onClick={async()=>setStatus(await copyText(scenario.text)==='success'?'done':'failed')}>응대 멘트 복사</button>{status!=='idle'&&<p role="status">{status==='done'?'복사했습니다.':'복사할 수 없습니다. 문구를 직접 복사해 주세요.'}</p>}</div></div>
  </details>
}
export function StaffSmartTvRemoteGuide(){
  return <div className="staff-remote-manual">
    <SmartTvRemoteDiagram language="ko"/>
    <h4>상황별 고객 유선 응대</h4>
    {SMART_TV_PHONE_SCENARIOS.map(s=><PhoneScenario key={s.key} scenario={s}/>)}
    <details className="remote-action-card"><summary>추가 단축 기능 · 현장 확인 후 사용</summary><p>아래 기능은 객실 TV에서 작동 여부가 아직 확인되지 않았습니다. 모델이나 호텔 모드에 따라 제한될 수 있으므로 실제 작동을 확인하기 전에는 고객에게 확정적으로 안내하지 않습니다.</p><ul>{SMART_TV_UNVERIFIED_SHORTCUTS.map(s=><li key={s}>{s}</li>)}</ul></details>
    <p>일반 방송 진입 순서, 초기화 및 문제 해결은 업무용의 별도 스마트 TV 안내에서 확인하세요.</p>
  </div>
}
