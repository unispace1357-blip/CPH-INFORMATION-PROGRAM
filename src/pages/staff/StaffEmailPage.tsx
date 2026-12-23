import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { emailDataset } from '../../data/emailTemplates'
import { createEmailDraft, missingEmailFields, hasUnfilledToken, searchEmailTemplates, calculateEarlyFee, formatEarlyAmount, formatEarlyTime, parseEmailFavorites, EMAIL_FAVORITES_KEY, tryEmailCopy } from '../../services/emailDraft'
import type { EmailLanguage, EmailText, EmailTemplate, EmailRecipient } from '../../services/emailDraft'
import '../../styles/staff-email.css'

const categories = ['예약', '객실', '결제 및 서류', '분실물', '컴플레인', '일반']
const languages: { id: EmailLanguage; label: string }[] = [{id:'ko',label:'한국어'},{id:'en',label:'English'},{id:'zh-CN',label:'简体中文'}]
const templates = emailDataset.templates
const initialTemplate = templates.find(t => t.id === 'invoice') ?? templates[0]!

export function StaffEmailPage() {
  const location = useLocation()
  return <StaffEmailWorkspace key={location.key} routeState={location.state} />
}

function StaffEmailWorkspace({ routeState }: { routeState: unknown }) {
  const routeIds = (routeState as {emailIds?:unknown}|null)?.emailIds
  const [initialIds,setInitialIds] = useState<string[]|null>(()=>Array.isArray(routeIds)?routeIds.filter((id):id is string=>typeof id==='string'&&templates.some(t=>t.id===id)):null)
  const [query,setQuery] = useState('')
  const [hasSelected,setHasSelected] = useState(()=>!Array.isArray(routeIds)||routeIds.some(id=>templates.some(t=>t.id===id)))
  const [template,setTemplate] = useState<EmailTemplate>(()=>Array.isArray(routeIds)?templates.find(t=>t.id===routeIds[0])??initialTemplate:initialTemplate)
  const [favorites,setFavorites] = useState<string[]>(()=>{try{return parseEmailFavorites(window.localStorage.getItem(EMAIL_FAVORITES_KEY),templates.map(t=>t.id))}catch{return []}})
  const [onlyFavorites,setOnlyFavorites] = useState(false)
  const [favoriteStatus,setFavoriteStatus] = useState('')
  const [arrivalTime,setArrivalTime] = useState('')
  const [nightlyRate,setNightlyRate] = useState('')
  const [feeApplied,setFeeApplied] = useState(false)
  const [manualCopy,setManualCopy] = useState<string|null>(null)
  const copySequence=useRef(0)
  const mounted=useRef(true)
  const [copying,setCopying]=useState(false)
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;copySequence.current++}},[])
  const searchSource=initialIds===null?templates:initialIds.flatMap(id=>templates.filter(t=>t.id===id))
  const visibleTemplates=searchEmailTemplates(searchSource,query).filter(t=>!onlyFavorites||favorites.includes(t.id))
  const feeResult=calculateEarlyFee(arrivalTime,nightlyRate.trim()?Number(nightlyRate):undefined)
  const [language,setLanguage] = useState<EmailLanguage>('en')
  const [recipient,setRecipient] = useState<EmailRecipient>('guest')
  const [includeCancellationPolicy,setIncludeCancellationPolicy] = useState(false)
  const [values,setValues] = useState<Record<string,string>>({})
  const [edited,setEdited] = useState<EmailText | null>(null)
  const [showKorean,setShowKorean] = useState(false)
  const [status,setStatus] = useState('')
  const draftOptions = {recipient,includeCancellationPolicy}
  const generated = createEmailDraft(template,language,values,draftOptions)
  const draft = edited ?? generated
  const missing = missingEmailFields(template,values,draftOptions)
  const incomplete = missing.length > 0 || hasUnfilledToken(draft) || !draft.subject.trim() || !draft.body.trim()
  const ready = !incomplete && !copying
  function invalidateCopy(){copySequence.current++;setManualCopy(null);setStatus('')}
  function clearCalculator(){setArrivalTime('');setNightlyRate('');setFeeApplied(false)}
  function changeCalculator(key: 'time'|'rate', value: string){
    if(key==='time')setArrivalTime(value);else setNightlyRate(value)
    if(feeApplied){setValues(prev=>({...prev,requested_time:'',estimated_fee:''}));setFeeApplied(false);invalidateCopy()}
  }
  function toggleFavorite(){
    const next=favorites.includes(template.id)?favorites.filter(id=>id!==template.id):[...favorites,template.id]
    setFavorites(next)
    try{window.localStorage.setItem(EMAIL_FAVORITES_KEY,JSON.stringify(next));setFavoriteStatus('즐겨찾기를 변경했습니다.')}catch{setFavoriteStatus('이 브라우저에서 저장할 수 없어 현재 화면에만 적용됩니다.')}
  }
  function applyFee(){
    if(copying||edited||!(feeResult.kind==='hourly'||feeResult.kind==='night'&&feeResult.amount!==null))return
    const amount=feeResult.amount
    if(amount===null)return
    setFeeApplied(true);setValues(prev=>({...prev,requested_time:formatEarlyTime(arrivalTime,language),estimated_fee:formatEarlyAmount(amount,language)}));invalidateCopy()
  }

  function confirmDiscard() { return !edited || window.confirm('직접 수정한 제목과 본문이 초기화됩니다. 계속하시겠습니까?') }
  function selectTemplate(next: EmailTemplate) {
    if (copying || (hasSelected && next.id === template.id) || !confirmDiscard()) return
    if (!edited && Object.values(values).some(v => v.trim()) && !window.confirm('다른 양식으로 이동하면 입력 내용이 초기화됩니다. 계속하시겠습니까?')) return
    setHasSelected(true); setTemplate(next); setValues({}); setRecipient('guest'); setIncludeCancellationPolicy(false); setEdited(null); clearCalculator(); invalidateCopy()
  }
  function selectLanguage(next: EmailLanguage) {
    if (copying || next === language || !confirmDiscard()) return
    if (!edited && Object.values(values).some(v => v.trim()) && !window.confirm('발송 언어를 변경하면 입력 내용이 초기화됩니다. 계속하시겠습니까?')) return
    setLanguage(next); setValues({}); setEdited(null); clearCalculator(); invalidateCopy()
  }
  function selectRecipient(next: EmailRecipient) {
    if (copying || edited || next === recipient) return
    setRecipient(next)
    if(next !== 'named') setValues(previous=>({...previous,guest_name:''}))
    invalidateCopy()
  }
  function updateField(key: string, value: string) {
    if (copying) return
    setValues(previous => ({...previous,[key]:value})); invalidateCopy()
  }
  function reset() {
    if (copying || !window.confirm('입력 내용과 수정된 이메일을 모두 지울까요?')) return
    setValues({}); setRecipient('guest'); setIncludeCancellationPolicy(false); setEdited(null); clearCalculator(); invalidateCopy()
  }
  function edit(part: keyof EmailText, value: string) {
    if (copying) return
    setEdited(previous => ({...(previous ?? generated),[part]:value})); invalidateCopy()
  }
  async function copy(part: keyof EmailText | 'all') {
    if (!ready) return
    const text=part==='all'?`${draft.subject}\n\n${draft.body}`:draft[part]
    const sequence=++copySequence.current
    setCopying(true);setManualCopy(null);setStatus('')
    let writer: {writeText(text:string):Promise<void>}|null=null
    try{writer=navigator.clipboard??null}catch{/* unavailable */}
    const result=await tryEmailCopy(text,writer,()=>{
      if(sequence!==copySequence.current)return false
      const active=document.activeElement instanceof HTMLElement?document.activeElement:null
      const node=document.createElement('textarea');node.value=text;node.readOnly=true;node.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(node)
      try{node.select();return document.execCommand('copy')}finally{node.remove();active?.focus({preventScroll:true})}
    })
    if(!mounted.current)return
    setCopying(false)
    if(sequence!==copySequence.current)return
    if(result==='success')setStatus('복사했습니다.')
    else if(result==='manual'){setManualCopy(text);setStatus('자동 복사에 실패했습니다. 아래 내용을 선택하여 직접 복사해 주세요.')}
  }
  return <div className="staff-email-page">
    <div className="staff-email-top"><Link to="/staff">← 직원용 홈</Link><span>FRONT DESK · EMAIL ASSISTANT</span></div>
    <header className="staff-email-hero">
      <div><p>STAFF WORKSPACE / 고객 응대</p><h1>이메일 응대 양식</h1><p>고객에게 필요한 정보를 공손하고 간결하게 전달하세요.</p></div>
      <div className="staff-email-stat"><strong>{templates.length}종</strong><span>한국어 · English · 简体中文</span></div>
    </header>
    <aside className="staff-email-notice"><strong>발송 전 확인</strong> 호텔명·요금·처리 상태는 최신 내부 기준으로 확인하세요. 고객 정보는 이 화면에 저장하지 않으며, 이메일은 자동 발송되지 않습니다.</aside>
    <div className="staff-email-workspace">
      <nav className="staff-email-panel staff-email-menu" aria-label="이메일 양식 선택">
        <h2>01. 양식 선택</h2>
        <label className="staff-email-label">양식 검색<input type="search" autoComplete="off" value={query} onChange={e=>{setQuery(e.target.value);setInitialIds(null)}} placeholder="인보이스, invoice, 账单"/></label>
        {initialIds!==null&&<button type="button" onClick={()=>setInitialIds(null)}>통합 검색 필터 해제 · 전체 양식</button>}
        <button type="button" aria-pressed={onlyFavorites} onClick={()=>setOnlyFavorites(v=>!v)}>{onlyFavorites?'★ 즐겨찾기만 표시 중':'☆ 즐겨찾기만 보기'}</button>
        <p className="staff-email-hint" role="status">검색 결과 {visibleTemplates.length}개</p>
        {visibleTemplates.length===0&&<p className="staff-email-hint">일치하는 양식이 없습니다. 검색어 또는 즐겨찾기 필터를 변경해 주세요.</p>}
        {categories.filter(c=>visibleTemplates.some(t=>t.categoryKo===c)).map(category => <div className="staff-email-category" key={category}>
          <h3>{category}</h3>
          {visibleTemplates.filter(t => t.categoryKo === category).map(t => <button type="button" key={t.id} aria-pressed={hasSelected&&template.id===t.id} disabled={copying} onClick={()=>selectTemplate(t)}>{favorites.includes(t.id)?'★ ':''}{t.titleKo}</button>)}
        </div>)}
      </nav>
      <div className="staff-email-editor" aria-label="이메일 작성 작업 영역">
        {!hasSelected ? <section className="staff-email-panel"><h2>작성할 이메일 양식을 선택해 주세요.</h2><p>검색 결과가 없으면 필터를 해제하거나 다른 검색어를 입력하세요.</p></section> : <fieldset className="staff-email-edit-lock" disabled={copying} aria-busy={copying}>
        {!visibleTemplates.some(t=>t.id===template.id)&&<aside className="staff-email-notice">현재 작성 중인 양식은 검색 결과에 포함되지 않습니다. 다른 양식을 선택하기 전까지 작성 내용을 유지합니다.</aside>}
        <section className="staff-email-panel">
          <div className="staff-email-section-head"><div><span className="staff-email-kicker">02. 작성 정보</span><h2>{template.titleKo}</h2></div><div className="staff-email-toolbar"><button type="button" aria-pressed={favorites.includes(template.id)} onClick={toggleFavorite}>{favorites.includes(template.id)?'★ 즐겨찾기 해제':'☆ 즐겨찾기 추가'}</button><button type="button" className="staff-email-secondary" onClick={reset}>전체 초기화</button></div></div>
          <p className="staff-email-hint" role="status">{favoriteStatus}</p>
          <div className="staff-email-languages" role="group" aria-label="발송 언어">{languages.map(l=><button type="button" key={l.id} aria-pressed={language===l.id} onClick={()=>selectLanguage(l.id)}>{l.label}</button>)}</div>
          <p className="staff-email-hint">발송 언어에 맞춰 입력해 주세요. 입력 내용은 자동 번역되지 않습니다.</p>
          {edited && <div className="staff-email-notice"><strong>직접 편집 중</strong> 작성 정보는 잠겨 있습니다. 다시 입력하려면 <button type="button" className="staff-email-secondary" onClick={()=>{if(confirmDiscard()){setEdited(null);invalidateCopy()}}}>자동 작성본으로 복원</button>을 선택하세요.</div>}
          {template.id==='early_check_in'&&<div className="staff-email-calculator">
            <h3>얼리 체크인 예상 요금 계산</h3><p className="staff-email-hint">정규 15:00 · 09:00~14:00 정각 기준 시간당 11,000원 · 09:00 이전 1박 요금. 최종 요금과 객실 가능 여부는 별도 확인하세요.</p>
            <div className="staff-email-fields"><label>희망 시간<input type="time" step="60" value={arrivalTime} disabled={!!edited} onChange={e=>changeCalculator('time',e.target.value)}/></label>{feeResult.kind==='night'&&<label>확인된 1박 요금 (원)<input type="number" min="1" step="1" value={nightlyRate} disabled={!!edited} onChange={e=>changeCalculator('rate',e.target.value)}/></label>}</div>
            <p role="status">{feeResult.kind==='hourly'||feeResult.kind==='night'&&feeResult.amount!==null?`예상 추가 요금: ${feeResult.amount?.toLocaleString('ko-KR')}원`:feeResult.kind==='night'?'1박 요금을 확인해 입력하세요.':feeResult.kind==='fractional'?'분 단위 과금 기준 미확정: 실제 요금을 확인하여 작성 정보에 직접 입력하세요.':feeResult.kind==='standard'?'15시 이후에는 일반 체크인 안내를 사용하세요.':'희망 시간을 입력하세요.'}</p>
            <button type="button" disabled={!!edited||!(feeResult.kind==='hourly'||feeResult.kind==='night'&&feeResult.amount!==null)} onClick={applyFee}>시간·예상 요금 입력란에 적용</button>
            <p className="staff-email-hint">계산기 값은 적용 버튼을 누를 때만 반영됩니다. 적용 후 계산기 값을 변경하면 기존 시간·요금 입력값이 초기화됩니다. 직접 입력도 가능합니다.</p>
          </div>}
          <div className="staff-email-languages" role="group" aria-label="수신자 유형">
            {([{id:'guest',label:'일반 고객'},{id:'named',label:'고객 이름 입력'},{id:'company',label:'여행사·기업 담당자'}] as const).map(option=><button type="button" key={option.id} disabled={!!edited} aria-pressed={recipient===option.id} onClick={()=>selectRecipient(option.id)}>{option.label}</button>)}
          </div>
          {template.id==='reservation_quote'&&<div className="staff-email-calculator"><h3>취소·변경 규정 (선택)</h3><p className="staff-email-hint">해당 예약에 적용되는 조건인 경우에만 포함하세요. 기본값은 미포함입니다.</p><div className="staff-email-toolbar"><button type="button" disabled={!!edited} aria-pressed={includeCancellationPolicy} onClick={()=>{setIncludeCancellationPolicy(v=>!v);invalidateCopy()}}>{includeCancellationPolicy?'전날 17시 규정 포함 중':'전날 17시 규정 포함하기'}</button></div></div>}
          <div className="staff-email-fields">{template.fields.filter(field=>field.key!=='guest_name'||recipient==='named').map(field=><label key={field.key} className={field.type==='textarea'?'staff-email-wide':''}><span>{field.labelKo} {field.required && <span aria-label="필수">*</span>}</span>{field.type==='textarea'?<textarea rows={3} autoComplete="off" disabled={!!edited} required={field.required} value={values[field.key]??''} onChange={e=>updateField(field.key,e.target.value)}/>:<input type="text" autoComplete="off" disabled={!!edited} required={field.required} value={values[field.key]??''} onChange={e=>updateField(field.key,e.target.value)}/>}</label>)}</div>
        </section>
        <section className="staff-email-panel">
          <div className="staff-email-section-head"><div><span className="staff-email-kicker">03. 이메일 미리보기</span><h2>제목 및 본문</h2></div><span className="staff-email-count">{missing.length ? `필수 정보 ${missing.length}개 남음` : '필수 정보 입력 완료'}</span></div>
          <p className="staff-email-hint">직접 수정은 필수 정보를 모두 입력한 후 가능합니다. 미입력 변수는 중괄호로 표시됩니다.</p>
          <label className="staff-email-label">제목 / Subject<input lang={language} autoComplete="off" readOnly={missing.length>0} value={draft.subject} onChange={e=>edit('subject',e.target.value)}/></label>
          <label className="staff-email-label">본문 / Body<textarea lang={language} rows={14} autoComplete="off" readOnly={missing.length>0} value={draft.body} onChange={e=>edit('body',e.target.value)}/></label>
          {language !== 'ko' && <><button type="button" className="staff-email-secondary" aria-expanded={showKorean} onClick={()=>setShowKorean(v=>!v)}>{showKorean?'한국어 참고 양식 닫기':'한국어 참고 양식 보기'}</button>{showKorean && <div className="staff-email-reference"><p>표준 양식 참고용 (직접 편집 및 입력값 번역 미반영)</p><pre>{createEmailDraft(template,'ko',{},draftOptions).subject+'\n\n'+createEmailDraft(template,'ko',{},draftOptions).body}</pre></div>}</>}
          <p className="staff-email-hint">{incomplete?'필수 정보 및 미입력 변수를 먼저 확인하세요.':'복사할 준비가 되었습니다.'}</p>
          <div className="staff-email-actions"><button type="button" disabled={!ready} onClick={()=>void copy('subject')}>제목 복사</button><button type="button" disabled={!ready} onClick={()=>void copy('body')}>본문 복사</button><button type="button" className="staff-email-primary" disabled={!ready} onClick={()=>void copy('all')}>이메일 전체 복사</button></div>
          <p role="status" aria-live="polite" className="staff-email-status">{status}</p>
          {manualCopy!==null&&<label className="staff-email-label">수동 복사용 (Ctrl+C / ⌘C)<textarea readOnly rows={8} value={manualCopy} onFocus={e=>e.currentTarget.select()}/></label>}
        </section>
        </fieldset>}
      </div>
    </div>
  </div>
}
