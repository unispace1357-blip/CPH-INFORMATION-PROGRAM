import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { lock, resume, unlock } from '../services/demoAdminGate'
import './web-lock.css'

type Props = { role: 'staff' | 'admin'; children: ReactNode }

export function WebLock({ role, children }: Props) {
  const [expires, setExpires] = useState(0)
  const [busy, setBusy] = useState(true)
  const [message, setMessage] = useState('')
  const staff = role === 'staff'
  const title = staff ? '직원용 안내' : '관리자 화면'

  useEffect(() => {
    let active = true
    void resume(role).then(end => {
      if (active) { setExpires(end); setBusy(false) }
    })
    return () => { active = false }
  }, [role])

  useEffect(() => {
    if (!expires) return
    function check() {
      if (Date.now() >= expires) { lock(role); setExpires(0) }
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) {
        setExpires(0)
        void resume(role).then(setExpires)
      } else check()
    }
    const timer = window.setTimeout(check, Math.max(0, expires - Date.now()))
    document.addEventListener('visibilitychange', check)
    window.addEventListener('pageshow', restore)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('pageshow', restore)
    }
  }, [expires, role])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const password = String(new FormData(form).get('password') || '')
    form.reset()
    setBusy(true)
    setMessage('')
    try {
      const end = await unlock(role, password)
      if (end) setExpires(end)
      else setMessage('비밀번호가 일치하지 않습니다.')
    } catch {
      setMessage('인증할 수 없습니다. 기본 브라우저에서 다시 열고 사이트 저장 권한을 확인해 주세요.')
    } finally { setBusy(false) }
  }

  if (expires) return <>
    {children}
    <div className="web-lock-bar">
      <button type="button" onClick={() => { lock(role); setExpires(0) }}>{title} 잠그기</button>
    </div>
  </>

  return <main className="web-lock" lang="ko">
    <form onSubmit={submit} aria-labelledby="lock-title">
      <small>THE CENTRAL PARK HOTEL · SONGDO</small>
      <h1 id="lock-title">{title}</h1>
      <label htmlFor="web-password">{staff ? '직원 공용' : '관리자'} 비밀번호</label>
      <input id="web-password" name="password" type="password" autoComplete="current-password"
        required maxLength={128} disabled={busy} />
      {message && <p role="alert">{message}</p>}
      <button type="submit" disabled={busy}>{busy ? '확인 중…' : '입장하기'}</button>
      <a href={staff ? '#/guest' : '../#/staff'}>{staff ? '고객용 안내 보기' : '직원 화면으로 돌아가기'}</a>
    </form>
  </main>
}
