import { useState } from 'react'
import type { GuideLanguage } from '../../types/guide'
import { VENTILATION_BUTTONS, VENTILATION_COPY, EXPRESS_CHECKOUT_NUMBER, EXPRESS_CHECKOUT_ID } from '../../data/checkoutVentilationCopy'
import { HOTEL_OPERATIONAL_NOTICES } from '../../data/hotelOperationalNotices'
import { copyText } from '../../services/clipboard'
import './checkout-ventilation-guides.css'

const express=HOTEL_OPERATIONAL_NOTICES.find(item=>item.id===EXPRESS_CHECKOUT_ID)!
const copyLabels: Record<GuideLanguage,{copy:string;done:string;failed:string;example:string;message:string}> = {
  ko:{copy:'문자 발송 번호 복사',done:'복사했습니다.',failed:'복사할 수 없습니다. 번호를 직접 복사해 주세요.',example:'문자 예시',message:'1205호 퇴실합니다.'},
  en:{copy:'Copy SMS number',done:'Copied.',failed:'Unable to copy. Please copy the number manually.',example:'Example message',message:'Room 1205 — checking out.'},
  'zh-CN':{copy:'复制短信号码',done:'已复制。',failed:'无法复制，请手动复制号码。',example:'短信示例',message:'1205房退房。'},
  ja:{copy:'SMS送信先をコピー',done:'コピーしました。',failed:'コピーできません。番号を手動でコピーしてください。',example:'SMSの例',message:'1205号室、チェックアウトします。'},
  ru:{copy:'Копировать номер SMS',done:'Скопировано.',failed:'Не удалось скопировать. Скопируйте номер вручную.',example:'Пример сообщения',message:'Номер 1205, выезжаю.'},
}
export function ExpressCheckoutCard({language,paragraph}:{language:GuideLanguage;paragraph:string}){
  const labels=copyLabels[language]
  const [status,setStatus]=useState<'idle'|'done'|'failed'>('idle')
  return <section className="express-checkout-card" aria-label={express.copy[language].title}>
    <h4>{express.copy[language].title}</h4>
    <p>{paragraph}</p>
    <div className="express-checkout-actions">
      <strong className="express-checkout-number">{EXPRESS_CHECKOUT_NUMBER}</strong>
      <button type="button" className="button button--secondary" onClick={async()=>setStatus(await copyText(EXPRESS_CHECKOUT_NUMBER)==='success'?'done':'failed')}>{labels.copy}</button>
    </div>
    <p className="express-checkout-example"><strong>{labels.example}: </strong>{labels.message}</p>
    {status!=='idle'&&<p role="status">{labels[status]}</p>}
  </section>
}
export function VentilationDiagram({language}:{language:GuideLanguage}){
  const copy=VENTILATION_COPY[language]
  return <details className="ventilation-diagram">
    <summary>{copy.title}</summary>
    <div className="ventilation-diagram-body">
      <div className="ventilation-switch" aria-hidden="true">
        {VENTILATION_BUTTONS.map(name=><span key={name} className="ventilation-switch-button">{name}</span>)}
      </div>
      <div className="ventilation-switch-labels">
        {VENTILATION_BUTTONS.map((name,i)=><div key={name}><strong>{name}</strong><span>{copy.labels[i]}</span></div>)}
      </div>
    </div>
    <small>{copy.caption}</small>
  </details>
}
