const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/kitekit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// defaults: H60 wind15 tissue qty5 spool100
// W=round1(0.82*60)=49.2 area=(60*49.2/2)/10000=0.1476->0.15 bow=round1(0.08*49.2)=3.9
ok($('rWidth').textContent==='49.2 cm','width '+$('rWidth').textContent);
ok($('rArea').textContent==='0.15 m²','area '+$('rArea').textContent);
ok($('rSpine').textContent==='60 cm','spine');
ok($('rCross').textContent==='49.2 cm','cross');
ok($('rBow').textContent==='3.9 cm','bow '+$('rBow').textContent);
ok($('rBridleTop').textContent==='13.2 cm','bridle top '+$('rBridleTop').textContent);
ok($('rBridleBottom').textContent==='33.0 cm','bridle bottom '+$('rBridleBottom').textContent);
ok($('rTail').textContent==='360 cm','tail');
ok($('rBows').textContent==='14','bows '+$('rBows').textContent);
ok($('rSheetsPer').textContent==='1','sheets per');
ok($('rSheetsTotal').textContent==='5','sheets total');
ok($('rBamboo').textContent==='5.46 m','bamboo '+$('rBamboo').textContent);
// pull=0.1476*2.25*0.9=0.2989->0.30 line=ceil(0.2989*3*2)/2=1.0
ok($('rPull').textContent==='0.30 kg','pull '+$('rPull').textContent);
ok($('rLine').textContent==='1.0 kg','line '+$('rLine').textContent);
// cost=5*12+5.46*25+60+30=286.5->287 per=57.4->57
ok($('rCostTotal').textContent==='₹287','cost '+$('rCostTotal').textContent);
ok($('rCostPer').textContent==='₹57','per kite '+$('rCostPer').textContent);
ok($('rVerdict').textContent.includes('Sweet spot'),'verdict sweet');
ok($('rSpoolPer').textContent==='20 m','spool per');
ok($('rSpoolVerdict').textContent.includes('Short lines'),'spool short warning');
ok($('statArea').textContent==='0.15 m²','stat area');
ok($('statTail').textContent==='360 cm','stat tail');
ok($('statPull').textContent==='0.30 kg','stat pull');
ok($('statCost').textContent==='₹287','stat cost');
ok($('capKite').textContent.includes('60 cm terracotta'),'caption');
// structure counts
ok(d.querySelectorAll('#presetChips .chip').length===4,'presets 4');
ok(d.querySelectorAll('.swatch').length===4,'swatches 4');
ok(d.querySelectorAll('#typeRail .typecard').length===6,'kite types 6');
ok(d.querySelectorAll('#beaufortBody tr').length===5,'beaufort 5');
ok(d.querySelectorAll('#stepList .check').length===8,'build steps 8');
ok(d.querySelectorAll('#safetyList .check').length===8,'safety 8');
ok(d.querySelectorAll('#guideGrid .card').length===6,'guides 6');
ok(d.querySelectorAll('#savedList .proj').length===2,'sample kites 2');
ok(d.querySelectorAll('#logGrid .logcard').length===10,'flight log cards 10');
// intro skip + coach
$('intro').click();
ok($('intro').classList.contains('gone'),'intro skipped');
// colour swatch recolours SVG
d.querySelector('[data-colour="amber"]').click();
ok($('kiteSail').getAttribute('fill')==='#d9930d','sail amber');
ok($('capKite').textContent.includes('amber'),'caption amber');
d.querySelector('[data-colour="terracotta"]').click();
// giant preset H110 wind18: W=90.2 area=0.4961->0.50 tail=660 sheetsPer=ceil(4961/2800)=2
d.querySelector('[data-preset="giant"]').click();
ok($('inH').value==='110','giant H');
ok($('rWidth').textContent==='90.2 cm','giant width '+$('rWidth').textContent);
ok($('rArea').textContent==='0.50 m²','giant area '+$('rArea').textContent);
ok($('rTail').textContent==='660 cm','giant tail');
ok($('rSheetsPer').textContent==='2','giant sheets per');
// kids preset H45 wind10 plastic
d.querySelector('[data-preset="kids"]').click();
ok($('inH').value==='45'&&$('inMaterial').value==='plastic','kids preset');
// beach preset H80 wind24 ripstop: W=65.6 area=0.2624->0.26
d.querySelector('[data-preset="beach"]').click();
ok($('rWidth').textContent==='65.6 cm','beach width');
ok($('rArea').textContent==='0.26 m²','beach area '+$('rArea').textContent);
ok($('rVerdict').textContent.includes('Sweet spot'),'beach 24 sweet');
// back to classic, wind bands
d.querySelector('[data-preset="classic"]').click();
$('inWind').value='5';fire($('inWind'));
ok($('rVerdict').textContent.includes('Too light'),'wind 5 too light');
$('inWind').value='30';fire($('inWind'));
ok($('rVerdict').textContent.includes('Strong'),'wind 30 strong');
$('inWind').value='35';fire($('inWind'));
ok($('rVerdict').textContent.includes('Too strong'),'wind 35 too strong');
$('inWind').value='15';fire($('inWind'));
// qty 10: sheets 10, bamboo 10.92, cost 120+273+90=483, per 48, spool 10m
$('inQty').value='10';fire($('inQty'));
ok($('rSheetsTotal').textContent==='10','qty10 sheets');
ok($('rBamboo').textContent==='10.92 m','qty10 bamboo '+$('rBamboo').textContent);
ok($('rCostTotal').textContent==='₹483','qty10 cost '+$('rCostTotal').textContent);
ok($('rCostPer').textContent==='₹48','qty10 per '+$('rCostPer').textContent);
ok($('rSpoolPer').textContent==='10 m','qty10 spool');
// spool 500 qty10 -> 50m ok verdict
$('inSpool').value='500';fire($('inSpool'));
ok($('rSpoolPer').textContent==='50 m','spool 50');
ok($('rSpoolVerdict').textContent.includes('Comfortable'),'spool ok verdict');
$('inQty').value='5';fire($('inQty'));$('inSpool').value='100';fire($('inSpool'));
// material ripstop cost: 5*140+136.5+90=926.5->927
$('inMaterial').value='ripstop';fire($('inMaterial'));
ok($('rCostTotal').textContent==='₹927','ripstop cost '+$('rCostTotal').textContent);
$('inMaterial').value='tissue';fire($('inMaterial'));
ok($('rCostTotal').textContent==='₹287','back to 287');
// save design
$('saveBtn').click();
ok(d.querySelectorAll('#savedList .proj').length===3,'saved design');
ok($('savedList').textContent.includes('Terracotta 60cm Kite'),'saved name');
// load sample giant (index 2 after unshift: saved, sample1, sample2)
d.querySelector('[data-load="2"]').click();
ok($('inH').value==='110','load giant H');
// delete saved (index0)
d.querySelector('[data-del="0"]').click();
ok(d.querySelectorAll('#savedList .proj').length===2,'deleted saved');
// remove samples
$('removeSamples').click();
ok(d.querySelectorAll('#savedList .proj').length===1,'samples removed empty-state card');
ok($('savedList').textContent.includes('shelf is empty'),'empty state text');
// checklists
const step0=d.querySelector('#stepList input');step0.checked=true;step0.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('stepCount').textContent==='1 of 8 done','step count '+$('stepCount').textContent);
const saf0=d.querySelector('#safetyList input');saf0.checked=true;saf0.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('safetyCount').textContent==='1 of 8 checked','safety count');
// quiz Q1 correct index1
ok($('quizPanel').textContent.includes('Question 1'),'quiz q1');
d.querySelector('[data-opt="1"]').click();
ok($('quizWhy').textContent.includes('Correct'),'quiz correct');
ok($('quizWhy').textContent.includes('49.2'),'quiz why value');
$('quizNext').click();
ok($('quizPanel').textContent.includes('Question 2'),'quiz q2');
d.querySelector('[data-opt="0"]').click();
ok($('quizWhy').textContent.includes('Not quite'),'quiz wrong');
// copy shopping list fallback (no clipboard in jsdom)
$('copyBtn').click();
ok($('copyMsg').textContent.includes('shopping list')||$('copyMsg').textContent.includes('copied'),'copy fallback');
// persistence
const saved=JSON.parse(dom.window.localStorage.getItem('kitekit_v1'));
ok(saved.seenIntro===true,'persist seenIntro');
ok(saved.steps['0']===true,'persist step');
ok(saved.safety['0']===true,'persist safety');
// erase two-tap
$('eraseBtn').click();ok($('eraseBtn').textContent.includes('again'),'erase armed');
$('eraseBtn').click();
ok($('stepCount').textContent==='0 of 8 done','erased steps');
ok($('safetyCount').textContent==='0 of 8 checked','erased safety');
ok($('savedList').textContent.includes('shelf is empty'),'erased shelf');
// static checks
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/₹/g,'')),'no pictographic emoji');
ok(html.includes('kitekit-hero.webp')&&html.includes('kitekit-flatlay.webp'),'images referenced');
ok(html.includes('onerror'),'image fallbacks');
ok(html.includes('kitekit_v1'),'localStorage key');
ok(errors.length===0,'uncaught errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
