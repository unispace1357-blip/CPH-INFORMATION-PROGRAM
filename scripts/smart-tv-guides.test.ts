import test from 'node:test'
import assert from 'node:assert/strict'
import { hotelDataset } from '../src/data/hotelDataset.ts'
import { withRussianHotel } from '../src/data/russianGuestData.ts'
import { GUEST_LANGUAGES } from '../src/types/guide.ts'
import { hotelDisplayParagraphs } from '../src/services/guestHotelPresentation.ts'
import { searchHotelInformation,roomUsageDisplayLabels } from '../src/services/guestHotelSearch.ts'
import { SMART_TV_REMOTE_ID,SMART_TV_REMOTE_COPY,smartTvRemoteText } from '../src/data/smartTvRemoteCopy.ts'
import { SMART_TV_LIVE_ID,SMART_TV_LIVE_STEPS,SMART_TV_PHONE_SCENARIOS } from '../src/data/staffSmartTvCopy.ts'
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
    for(const q of ['리모컨','음소거','volume','mute','遥控器','リモコン','пульт','소리가 안 나와요','넷플릭스','Prime Video','WWW','番組表','节目指南','телепрограмма']) assert.ok(searchHotelInformation(h,lang,q).some(x=>x.category==='roomUsage'&&x.index===30),lang+q)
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

import { REMOTE_FULL_MARKERS,REMOTE_BUTTON_CROPS,REMOTE_DETAIL_GROUPS } from '../src/data/smartTvPhotoGeometry.ts'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
test('actual supplied remote photo assets and 13 ordered button labels are preserved',()=>{
  for(const [name,expected] of [['full','da3f430048d2f7f35e65529566c2765e60d9566f'],['buttons','0b85d5d9c6ca4815ce8c9b0755981dabc7fcfbef']]){
    const b=readFileSync(new URL('../src/assets/samsung_remote_'+name+'.webp',import.meta.url));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),expected)
  }
  assert.deepEqual(REMOTE_FULL_MARKERS.map(x=>x[0]),Array.from({length:13},(_,i)=>i+1))
  assert.equal(REMOTE_BUTTON_CROPS.length,13);assert.equal(REMOTE_DETAIL_GROUPS.length,8)
  assert.ok(REMOTE_FULL_MARKERS[8]![1]<REMOTE_FULL_MARKERS[9]![1])
  for(const lang of GUEST_LANGUAGES){const c=SMART_TV_REMOTE_COPY[lang];assert.equal(c.items.length,13);assert.equal(c.actions.length,12);assert.equal(c.groups.length,8);assert.match(c.items[10]![0],/NETFLIX/);assert.match(c.items[12]![0],/WWW/)}
  assert.deepEqual(SMART_TV_PHONE_SCENARIOS.map(s=>s.button),[9,9,10,7,4,6])
})
