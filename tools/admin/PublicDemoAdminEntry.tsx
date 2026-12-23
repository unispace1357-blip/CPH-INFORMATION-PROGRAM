import { AdminApp } from './AdminApp'
import { WebLock } from '../../src/components/WebLock'
import './styles/public-demo-gate.css'

export function PublicDemoAdminEntry(){
  return <WebLock role="admin">
    <div data-public-demo-admin="true">
      <div className="public-admin-topbar"><strong>CPH · 공개 테스트 관리자</strong><a href="../#/staff">직원 화면 복귀</a></div>
      <p className="public-admin-disclaimer">임시 화면 잠금입니다. 기밀 정보나 개인정보를 입력하지 마세요. 편집 내역은 현재 브라우저에만 반영되며 자동 게시되지 않습니다.</p>
      <AdminApp/>
    </div>
  </WebLock>
}
