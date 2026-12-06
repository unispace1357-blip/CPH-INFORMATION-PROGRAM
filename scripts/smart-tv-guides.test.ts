import test from 'node:test'
import assert from 'node:assert/strict'
import { hotelDataset } from '../src/data/hotelDataset.ts'
import { withRussianHotel } from '../src/data/russianGuestData.ts'
import { GUEST_LANGUAGES } from '../src/types/guide.ts'
import { hotelDisplayParagraphs } from '../src/services/guestHotelPresentation.ts'
import { searchHotelInformation,roomUsageDisplayLabels } from '../src/services/guestHotelSearch.ts'
import { SMART_TV_REMOTE_ID,smartTvRemoteText } from '../src/data/smartTvRemoteCopy.ts'
import { SMART_TV_LIVE_ID,SMART_TV_LIVE_STEPS } from '../src/data/staffSmartTvCopy.ts'
import { OPERATION_ARTICLES,searchOperations } from '../src/data/staffOperations.ts'
import { frontdeskScriptDataset } from '../src/data/frontdeskScriptDataset.ts'
import { searchFrontdeskScripts } from '../src/services/frontdeskScriptSearch.ts'
test('remote basics are public in five languages; live navigation never enters guest search or copy',()=>{
  const h=withRussianHotel(hotelDataset)
  for(const lang of GUEST_LANGUAGES){
    const room=hotelDisplayParagraphs(h,'roomUsage',lang)
    assert.equal(room.length,31)
    assert.equal(roomUsageDisplayLabels(lang).length,31)
    assert.equal(room[30],smartTvRemoteText(lang))
    assert.doesNotMatch(room.join(' '),/LIVE TV|HOME → 오른쪽 2번/)
    for(const q of ['리모컨','음소거','volume','mute','遥控器','リモコン','пульт']) assert.ok(searchHotelInformation(h,lang,q).some(x=>x.category==='roomUsage'&&x.index===30),lang+q)
    assert.ok(!searchHotelInformation(h,lang,'LIVE TV').some(x=>x.index===30&&x.category==='roomUsage'))
  }
})
test('staff has separate remote and live-channel articles and bilingual searchable replies',()=>{
  assert.equal(OPERATION_ARTICLES.length,44)
  for(const id of [SMART_TV_REMOTE_ID,SMART_TV_LIVE_ID]){
    assert.equal(OPERATION_ARTICLES.filter(a=>a.id===id).length,1)
    assert.equal(frontdeskScriptDataset.scripts.filter(a=>a.id===id).length,1)
  }
  assert.match(SMART_TV_LIVE_STEPS.join(' '),/HOME.*오른쪽 방향키 2번.*LIVE TV.*확인\(OK\) 버튼을 누르지 말고 위 방향키 1번.*오른쪽 방향키 2번/)
  assert.ok(searchOperations(OPERATION_ARTICLES,'음소거','facilities').some(a=>a.id===SMART_TV_REMOTE_ID))
  assert.ok(searchOperations(OPERATION_ARTICLES,'LIVE TV','facilities').some(a=>a.id===SMART_TV_LIVE_ID))
  assert.ok(searchFrontdeskScripts(frontdeskScriptDataset.scripts,'LIVE TV').some(a=>a.id===SMART_TV_LIVE_ID))
})
