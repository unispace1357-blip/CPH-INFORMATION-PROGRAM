import type { GuideLanguage } from '../../types/guide'
import type { HotelDataset } from '../../types/hotel'
import { HOTEL_OPERATIONAL_NOTICES } from '../../data/hotelOperationalNotices'
import { hotelParagraphs } from '../../services/guestHotelPresentation'
import './toilet-paper-notice.css'

const notice = HOTEL_OPERATIONAL_NOTICES.find(item => item.id === 'toilet-paper-disposal')!
const captions: Record<GuideLanguage, {wrong:string;right:string;thanks:string}> = {
  ko: {wrong:'변기에 버리지 않기',right:'휴지통에 버리기',thanks:'쾌적한 객실 환경을 위한 고객님의 협조에 감사드립니다.'},
  en: {wrong:'Do not flush paper',right:'Use the waste bin',thanks:'Thank you for your cooperation.'},
  'zh-CN': {wrong:'请勿丢入马桶',right:'请丢入垃圾桶',thanks:'感谢您的配合。'},
  ja: {wrong:'便器に流さない',right:'ゴミ箱に捨てる',thanks:'ご協力ありがとうございます。'},
  ru: {wrong:'Не смывайте бумагу',right:'В мусорное ведро',thanks:'Благодарим за понимание и сотрудничество.'},
}

/** Language-neutral pictograms with localized HTML captions. The same policy is
 * indexed in guest room usage and staff English scripts via operational notices. */
function DisposalIllustration({correct}:{correct:boolean}) {
  return <svg viewBox="0 0 112 80" width="112" height="80" fill="none" aria-hidden="true" focusable="false">
    <g stroke="#4b4542" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {correct ? <><path d="M35 37h53l-6 35H41z" fill="#efe7df"/><path d="M31 34h61M44 34l5-7h25l5 7M53 45l2 19M70 45l-2 19"/><path d="M56 5l18 4-5 17-18-4z" fill="#fff"/><path d="M62 30v-3"/></> : <><rect x="27" y="27" width="25" height="36" rx="4" fill="#fff"/><path d="M52 46h43c0 15-10 20-21 23l2 6H50l4-10c-5-3-7-8-7-13" fill="#fff"/><ellipse cx="72" cy="46" rx="23" ry="7" fill="#ece4dd"/><path d="M64 9l18 5-5 18-18-5z" fill="#fff"/><path d="M70 35v-3"/></>}
    </g>
    <circle cx="14" cy="14" r="12" fill={correct?'#475b4e':'#8a2939'}/>
    {correct?<path d="m8 14 4 4 8-9" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>:<path d="m9 9 10 10m0-10L9 19" stroke="white" strokeWidth="2.8" strokeLinecap="round"/>}
  </svg>
}

export function ToiletPaperNotice({hotel,language}:{hotel:HotelDataset;language:GuideLanguage}) {
  // Match the existing operational-notice guard for incomplete datasets.
  if(hotelParagraphs(hotel.translations[language].roomUsage).length<12) return null
  const copy=notice.copy[language], labels=captions[language]
  return <section className="toilet-paper-notice" aria-labelledby="toilet-paper-notice-title">
    <div className="toilet-paper-notice-copy">
      <h3 id="toilet-paper-notice-title">{copy.title}</h3>
      <p className="toilet-paper-notice-rule">{copy.text}</p>
      <p className="toilet-paper-notice-thanks">{labels.thanks}</p>
    </div>
    <div className="toilet-paper-notice-figures">
      <div className="toilet-paper-notice-figure"><DisposalIllustration correct={false}/><strong>{labels.wrong}</strong></div>
      <div className="toilet-paper-notice-figure toilet-paper-notice-figure--correct"><DisposalIllustration correct/><strong>{labels.right}</strong></div>
    </div>
  </section>
}
