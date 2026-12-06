import test from 'node:test'
import assert from 'node:assert/strict'
import { hotelDataset } from '../src/data/hotelDataset.ts'
import { withRussianHotel } from '../src/data/russianGuestData.ts'
import { GUEST_LANGUAGES } from '../src/types/guide.ts'
import { hotelDisplayParagraphs, hotelParagraphs } from '../src/services/guestHotelPresentation.ts'
import { searchHotelInformation } from '../src/services/guestHotelSearch.ts'
import { EXPRESS_CHECKOUT_INDEX, EXPRESS_CHECKOUT_NUMBER, VENTILATION_BUTTONS, ventilationDetail } from '../src/data/checkoutVentilationCopy.ts'
import { coolingNotice } from '../src/data/roomClimateNotices.ts'
import { frontdeskScriptDataset } from '../src/data/frontdeskScriptDataset.ts'
import { searchFrontdeskScripts } from '../src/services/frontdeskScriptSearch.ts'
import reference from '../docs/reference/step07a-approved-copy.json' with {type:'json'}

test('H33 stays in historical reference and express checkout appears once, after key return, in all five guest languages',()=>{
  const hotel=withRussianHotel(hotelDataset)
  const before=structuredClone(hotel)
  assert.ok(reference.excludedIds.includes('H33'))
  assert.ok(reference.records.some(item=>item.id==='H33'))
  for(const lang of GUEST_LANGUAGES){
    const raw=hotelParagraphs(hotel.translations[lang].checkOut)
    const active=hotelDisplayParagraphs(hotel,'checkOut',lang)
    assert.equal(active.length,raw.length+2)
    assert.equal(active[0],raw[0]);assert.equal(active[1],raw[1])
    assert.equal(active[3],raw[2]);assert.equal(active[4],raw[3])
    assert.ok(active[EXPRESS_CHECKOUT_INDEX]!.includes(EXPRESS_CHECKOUT_NUMBER))
    assert.equal(active.filter(x=>x.includes(EXPRESS_CHECKOUT_NUMBER)).length,1)
    assert.ok(!hotelDisplayParagraphs(hotel,'checkIn',lang).some(x=>x.includes(EXPRESS_CHECKOUT_NUMBER)))
    for(const q of ['문자퇴실','간편 체크아웃','01020839073','sms checkout','短信退房','SMSチェックアウト','выезд по смс']){
      assert.ok(searchHotelInformation(hotel,lang,q).some(h=>h.category==='checkOut'&&h.index===EXPRESS_CHECKOUT_INDEX&&h.text.includes(EXPRESS_CHECKOUT_NUMBER)),lang+' '+q)
    }
    assert.ok(searchHotelInformation(hotel,lang,'레이트 체크아웃').some(h=>h.category==='checkOut'&&h.index===4))
    assert.ok(searchHotelInformation(hotel,lang,'짐보관').some(h=>h.category==='checkOut'&&h.index===5))
  }
  assert.deepEqual(hotel,before)
})
test('ventilation updates cooling in place without increasing room item count or changing seasonal switch',()=>{
  const hotel=withRussianHotel(hotelDataset)
  assert.deepEqual(VENTILATION_BUTTONS,['OPEN','STOP','CLOSE'])
  for(const lang of GUEST_LANGUAGES){
    const room=hotelDisplayParagraphs(hotel,'roomUsage',lang)
    assert.equal(room.length,31)
    assert.ok(room[3]!.startsWith(coolingNotice(lang,true).primary))
    assert.ok(room[3]!.includes(ventilationDetail(lang)))
    assert.match(room[3]!,/OPEN.*STOP.*CLOSE/)
    assert.equal(coolingNotice(lang,false).ventilation,undefined)
    for(const q of ['배연창','방연창','더워요','OPEN','STOP','CLOSE','排烟窗','排煙窓','проветривание']){
      assert.ok(searchHotelInformation(hotel,lang,q).some(h=>h.category==='roomUsage'&&h.index===3),lang+' '+q)
    }
  }
})
test('staff has one updated window response and one express checkout response',()=>{
  const scripts=frontdeskScriptDataset.scripts
  assert.equal(scripts.filter(s=>s.id==='smoke-ventilation-window').length,1)
  assert.equal(scripts.filter(s=>s.id==='express-sms-checkout').length,1)
  assert.match(scripts.find(s=>s.id==='smoke-ventilation-window')!.quickAnswer.en,/OPEN.*STOP.*CLOSE/)
  assert.match(scripts.find(s=>s.id==='express-sms-checkout')!.quickAnswer.en,/010-2083-9073/)
  assert.ok(searchFrontdeskScripts(scripts,'배연창').some(s=>s.id==='smoke-ventilation-window'))
  assert.ok(searchFrontdeskScripts(scripts,'문자퇴실').some(s=>s.id==='express-sms-checkout'))
})
