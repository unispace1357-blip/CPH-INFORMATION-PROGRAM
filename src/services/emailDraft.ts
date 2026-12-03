export type EmailLanguage = 'ko' | 'en' | 'zh-CN'
export type EmailField = { key: string; labelKo: string; required: boolean; type: 'text' | 'textarea' }
export type EmailText = { subject: string; body: string }
export type EmailTemplate = {
  id: string; categoryKo: string; titleKo: string; fields: EmailField[];
  translations: Record<EmailLanguage, EmailText>; staffChecklistKo: string; searchKeywords: string[];
}
export type EmailDataset = { schemaVersion: string; status: string; languages: EmailLanguage[]; hotelNames: Record<EmailLanguage,string>; notesKo: string[]; templates: EmailTemplate[] }
export function createEmailDraft(template: EmailTemplate, language: EmailLanguage, values: Record<string,string>): EmailText {
  const replace = (text: string) => text.replace(/\{\{([a-z_]+)\}\}/g, (token, key: string) => values[key]?.trim() || token)
  return { subject: replace(template.translations[language].subject), body: replace(template.translations[language].body) }
}
export function missingEmailFields(template: EmailTemplate, values: Record<string,string>): EmailField[] {
  return template.fields.filter(field => field.required && !values[field.key]?.trim())
}
export function hasUnfilledToken(text: EmailText): boolean { return /\{\{[^{}]+\}\}/.test(text.subject+'\n'+text.body) }

const extraKeywords: Record<string, string[]> = {
  invoice: ['인보이스 발급','인보이스 보내기','숙박 청구서','invoice send','hotel bill','账单发送','账单'],
  receipt: ['영수증 발급','결제 영수증','payment receipt','付款收据'],
  early_check_in: ['얼리 체크인','early check in','early check-in','조기 체크인','提前入住'],
  late_check_out: ['레이트 체크아웃','late check out','late check-out','늦은 체크아웃','延迟退房'],
  lost_found: ['lost and found','분실물 찾음','失物招领','找到遗失物品'],
  lost_not_found: ['lost item not found','분실물 못 찾음','未找到遗失物品'],
  lost_shipping: ['분실물 택배','lost item delivery','lost item shipping','遗失物品寄送'],
  complaint_apology: ['불만','사과 이메일','guest complaint','投诉道歉'],
  follow_up: ['후속 답변','답변 대기','follow up','后续回复'],
  cancellation_refund: ['취소 환불','booking cancellation','预订取消','退款'],
  reservation_change: ['예약 수정','reservation change','booking change','修改预订'],
  reservation_confirmation: ['booking confirmation','reservation confirmed','预订确认'],
  reservation_details: ['예약 정보 요청','reservation information','booking details','预订信息'],
  room_change: ['룸 변경','룸 업그레이드','room upgrade','room change','客房升级'],
  request_received: ['요청사항 확인','request received','已收到请求'],
  request_unavailable: ['요청 거절','request unavailable','unable to accommodate','无法满足请求'],
  payment_charge: ['추가 결제','추가금','additional charge','额外费用'],
  facility_inquiry: ['호텔 시설','hotel facilities','酒店设施'],
  general: ['자유 양식','기본 이메일','general email','通用邮件'],
}
export function normalizeEmailQuery(text: string): string {
  return text.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]+/gu, '')
}
export function searchEmailTemplates(templates: readonly EmailTemplate[], query: string): EmailTemplate[] {
  const q = normalizeEmailQuery(query)
  if (!q) return [...templates]
  const terms = query.trim().split(/\s+/).map(normalizeEmailQuery).filter(Boolean)
  return templates.map((t,index) => {
    const titles = [t.titleKo, ...Object.values(t.translations).map(v => v.subject.replace(/^\[[^\]]+\]\s*/,''))].map(normalizeEmailQuery)
    const keys = [...t.searchKeywords,...(extraKeywords[t.id]??[])].map(normalizeEmailQuery)
    const all = [...titles,...keys,normalizeEmailQuery(t.categoryKo)]
    const score = titles.some(v=>v===q) ? 100 : keys.some(v=>v===q) ? 90 : titles.some(v=>v.includes(q)) ? 70 : all.some(v=>v.includes(q)) ? 60 : terms.length>1 && terms.every(term=>all.some(v=>v.includes(term))) ? 40 : 0
    return {t,index,score}
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.index-b.index).map(x=>x.t)
}

export type EarlyFeeResult = {kind:'hourly'; amount:number} | {kind:'night'; amount:number|null} | {kind:'fractional'|'standard'|'invalid'}
export function calculateEarlyFee(time: string, nightlyRate?: number): EarlyFeeResult {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return {kind:'invalid'}
  const [h,m] = time.split(':').map(Number)
  const minutes = h*60+m
  if (minutes>=900) return {kind:'standard'}
  if (minutes<540) return {kind:'night',amount: typeof nightlyRate==='number' && Number.isSafeInteger(nightlyRate) && nightlyRate>0 ? nightlyRate : null}
  if (m!==0) return {kind:'fractional'}
  return {kind:'hourly',amount:(15-h)*11000}
}
export function formatEarlyTime(time:string, language:EmailLanguage): string {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return time
  const [h,m]=time.split(':').map(Number)
  if(language==='en') return `${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`
  return time
}
export function formatEarlyAmount(amount:number, language:EmailLanguage):string {
  const n=amount.toLocaleString('en-US')
  return language==='ko'?`${n}원`:language==='en'?`KRW ${n}`:`${n}韩元`
}
export const EMAIL_FAVORITES_KEY='cph.staff.email.favorites.v1'
export function parseEmailFavorites(raw:string|null, validIds:readonly string[]):string[] {
  try { const parsed:unknown=JSON.parse(raw??'[]'); return Array.isArray(parsed)?[...new Set(parsed.filter((v):v is string=>typeof v==='string'&&validIds.includes(v)))]:[] } catch { return [] }
}
export interface EmailClipboard {writeText(text:string):Promise<void>}
export async function tryEmailCopy(text:string, writer:EmailClipboard|null, fallback:()=>boolean):Promise<'success'|'manual'|'empty'> {
  if(!text.trim()) return 'empty'
  if(writer) {try {await writer.writeText(text);return 'success'} catch {/* use local fallback */}}
  try {if(fallback()) return 'success'} catch {/* manual copy remains available */}
  return 'manual'
}
