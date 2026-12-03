// Run against an already running CPH app after applying the package. Uses the repo's Playwright setup.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.CPH_QA_BASE_URL||'http://localhost:5173';
const hash=process.env.CPH_QA_HASH==='1';
const url=p=>base.replace(/\/$/,'')+(hash?'/#':'')+p;
(async()=>{
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
const context=await browser.newContext({viewport:{width:1280,height:900}});const page=await context.newPage();const errors=[];
await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
await page.goto(url('/staff'));await page.locator('#staff-hub-input').waitFor();
assert.equal(await page.locator('.staff-request-trigger').count(),1);
assert.equal(await page.locator('.staff-admin-trigger').count(),1);
const scope=page.locator('#staff-hub-scope');await scope.selectOption('email');
await page.locator('#staff-hub-input').fill('zzzz-no-match');await page.getByRole('button',{name:'검색',exact:true}).click();
await page.getByText('작성할 이메일 양식을 선택해 주세요.',{exact:true}).waitFor();assert.equal(await page.locator('.staff-email-checklist').count(),0);
await page.getByRole('button',{name:'통합 검색 필터 해제 · 전체 양식'}).click();await page.getByRole('button',{name:'인보이스 발송',exact:true}).click();
await page.getByRole('button',{name:'본문 복사',exact:true}).waitFor();assert.equal(await page.locator('.staff-email-checklist').count(),0);assert.equal(await page.getByRole('button',{name:'본문 복사',exact:true}).isEnabled(),false);
const fields=page.locator('.staff-email-fields input');await fields.nth(0).fill('QA Guest');await fields.nth(1).fill('QA Staff');
assert.equal(await page.getByRole('button',{name:'본문 복사',exact:true}).isEnabled(),true);
await page.getByRole('button',{name:'본문 복사',exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.staff-email-status')?.textContent?.includes('복사했습니다.'));
assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/QA Guest/);
await page.locator('.staff-email-label textarea').first().fill('QA edited');assert.equal(await page.getByRole('button',{name:'본문 복사',exact:true}).isEnabled(),true);
await page.getByRole('button',{name:'본문 복사',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.staff-email-status')?.textContent?.includes('복사했습니다.'));assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'QA edited');
await page.locator('.staff-email-label textarea').first().fill('');assert.equal(await page.getByRole('button',{name:'본문 복사',exact:true}).isEnabled(),false);
await page.getByRole('button',{name:/즐겨찾기 추가/}).click();
const favorites=await page.evaluate(()=>localStorage.getItem('cph.staff.email.favorites.v1'));assert.deepEqual(JSON.parse(favorites),['invoice']);assert.ok(!favorites.includes('QA Guest'));
await page.getByRole('link',{name:/직원용 홈/}).click();await page.getByRole('navigation',{name:'직원 주요 업무 바로가기'}).getByRole('button',{name:'이메일 응대 양식',exact:true}).click();await page.getByRole('button',{name:/즐겨찾기 해제/}).waitFor();await page.reload();await page.getByRole('button',{name:/즐겨찾기 해제/}).waitFor();assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('cph.staff.email.favorites.v1'))),['invoice']);assert.ok(!(await page.locator('.staff-email-fields input').first().inputValue()));
await page.getByRole('button',{name:'얼리 체크인 안내',exact:true}).click();await page.locator('input[type=time]').fill('13:00');await page.getByRole('button',{name:'시간·예상 요금 입력란에 적용'}).click();assert.match(await page.locator('.staff-email-label textarea').first().inputValue(),/22,000/);
await page.locator('input[type=time]').fill('13:30');assert.ok(!(await page.locator('.staff-email-fields input').nth(1).inputValue()));
for(const width of [390,768,1024,1280]){await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'email overflow: '+width);}
await page.goto(url('/guest'));await page.locator('.app-shell--guest').waitFor();assert.equal(await page.locator('.staff-email-page').count(),0);assert.equal(await page.getByText('이메일 응대 양식',{exact:true}).count(),0);
await page.goto(url('/staff'));await page.locator('#staff-hub-input').waitFor();await page.locator('#staff-hub-scope').selectOption('facilities');await page.locator('#staff-hub-input').fill('타임스페이스');await page.getByRole('button',{name:'검색',exact:true}).click();assert.equal(await page.locator('#staff-facilities-tab').getAttribute('aria-selected'),'true');
assert.deepEqual(errors,[]);console.log('PASS: email search/validation/clipboard/favorites/calculator/guest isolation and responsive smoke checks');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
