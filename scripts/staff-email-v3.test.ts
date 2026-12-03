import test from 'node:test'
import assert from 'node:assert/strict'
import { emailDataset } from '../src/data/emailTemplates.ts'
import { createEmailDraft, missingEmailFields, hasUnfilledToken, searchEmailTemplates } from '../src/services/emailDraft.ts'
import type { EmailRecipient } from '../src/services/emailDraft.ts'

test('21 templates × 3 languages × 3 recipient modes retain valid fields and hotel signature', () => {
  assert.equal(emailDataset.templates.length,21)
  assert.equal(new Set(emailDataset.templates.map(t=>t.id)).size,21)
  for(const template of emailDataset.templates) for(const lang of emailDataset.languages) for(const recipient of ['guest','named','company'] as EmailRecipient[]) {
    const values=Object.fromEntries(template.fields.filter(f=>f.key!=='guest_name'||recipient==='named').map(f=>[f.key,f.key==='guest_name'?'QA Guest':f.key==='staff_name'?'QA Staff':'QA '+f.key]))
    assert.equal(missingEmailFields(template,values,{recipient}).length,0)
    const draft=createEmailDraft(template,lang,values,{recipient})
    assert.equal(hasUnfilledToken(draft),false,template.id+' '+lang+' '+recipient)
    assert.ok(draft.body.includes('QA Staff'))
    assert.equal(draft.body.includes('QA Guest'),recipient==='named')
    assert.ok(draft.subject.includes(emailDataset.hotelNames[lang]))
    assert.ok(draft.body.includes(emailDataset.hotelNames[lang]))
    assert.equal(missingEmailFields(template,{}, {recipient}).some(f=>f.key==='guest_name'),recipient==='named')
    const tokens=new Set((template.translations[lang].body.match(/\{\{([a-z_]+)\}\}/g)??[]).map(x=>x.slice(2,-2)))
    assert.deepEqual([...tokens].sort(),template.fields.map(f=>f.key).sort())
  }
})
test('invoice and acknowledgment require only staff name for generic recipient',()=>{
  for(const id of ['invoice','inquiry_acknowledgment']){
    const t=emailDataset.templates.find(x=>x.id===id)!
    assert.deepEqual(missingEmailFields(t,{}, {recipient:'guest'}).map(f=>f.key),['staff_name'])
    assert.match(createEmailDraft(t,'en',{staff_name:'QA'},{recipient:'guest'}).body,/Dear Valued Guest,/)
    assert.match(createEmailDraft(t,'en',{staff_name:'QA'},{recipient:'company'}).body,/Dear Reservations Team,/)
  }
})
test('optional cancellation terms only apply to reservation quote and only on selection',()=>{
  const quote=emailDataset.templates.find(t=>t.id==='reservation_quote')!
  for(const lang of emailDataset.languages){
    const pattern=lang==='en'?/5:00 PM/:lang==='ko'?/전날 오후 5시/:/17:00/
    assert.doesNotMatch(createEmailDraft(quote,lang,{}).body,pattern)
    assert.match(createEmailDraft(quote,lang,{}, {includeCancellationPolicy:true}).body,pattern)
    const invoice=emailDataset.templates.find(t=>t.id==='invoice')!
    assert.equal(createEmailDraft(invoice,lang,{}, {includeCancellationPolicy:true}).body,createEmailDraft(invoice,lang,{}).body)
  }
})
test('new templates are discoverable in three languages',()=>{
  for(const [query,id] of [['메일 수신','inquiry_acknowledgment'],['inquiry acknowledgment','inquiry_acknowledgment'],['咨询受理','inquiry_acknowledgment'],['객실 요금','reservation_quote'],['room rates','reservation_quote'],['房价','reservation_quote']]){
    assert.ok(searchEmailTemplates(emailDataset.templates,query!).some(t=>t.id===id),query)
  }
})
