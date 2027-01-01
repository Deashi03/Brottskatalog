// Kontrollerar lagändringarna från den 1 januari 2027 (2.12): nya och ersatta kort, lagtext, närliggande brott och övningsfrågor.
import assert from 'node:assert/strict';import path from 'node:path';import {fileURLToPath} from 'node:url';import {loadCatalog} from './lagar25_catalog.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const {W,crimes,base,html,read}=loadCatalog(root),by=Object.fromEntries(crimes.map(c=>[c.id,c])),S=W.BK_STATUTES;
assert.ok(html.indexOf('./enhetlighet-20.js')<html.indexOf('./lagandringar-27.js')&&read('service-worker.js').includes('./lagandringar-27.js'));
// BrB 4:1 c – olaga nyttjande av tjänst
const o=by['v27-olaga-nyttjande-av-tjanst'];
assert.ok(o&&o.category==='Frid'&&o.penaltyRange.min===0&&o.penaltyRange.max===4&&!o.penaltyRange.fines);
assert.ok(o.law.includes('nyttjar en tjänst som utförs av en person som en följd av att han eller hon är utsatt för människohandel eller människoexploatering'));
const st=t=>crimes.find(c=>c.stageParentId===o.id&&c.stageType===t);
assert.equal(st('forsok').stageStatus,'punishable');assert.notEqual(st('forberedelse').stageStatus,'punishable');assert.notEqual(st('stampling').stageStatus,'punishable');
assert.ok(S['BrB:4:10'].text.includes('olaga nyttjande av tjänst'));
assert.ok(W.BK_NEAR20.GROUPS.find(g=>g.name==='Frihetsberövande och tvång').items.some(i=>i[0]===o.id));
const q=W.BK_OVNING_DATA26.sets[o.id];
assert.ok(q.filter(x=>x.t==='typ').length>=6&&q.some(x=>x.t==='rekv')&&q.some(x=>x.t==='straff')&&q.some(x=>x.t==='stadie'));
// BrB 7:4 och de upphävda lagarna
for(const id of ['v05-egenmaktighet-med-barn','v05-grov-egenmaktighet-med-barn'])assert.ok(by[id].law.includes('lagen (2026:1600)')&&!/1990:52|Upphör/.test(by[id].law),id);
assert.ok(S['BrB:7:4'].text.includes('2026:1604'));
for(const c of base)assert.ok(!/1990:52|1997:857/.test(c.law+' '+(c.ref||'')+' '+c.title),'hänvisar till upphävd lag: '+c.id);
assert.ok(by['v20-lvu-utreseforbud'].law.includes('utreseförbud')&&by['v20-lvu-utreseforbud'].penaltyRange.max===2);
// Övergångsbestämmelser, straff och åtalsvillkor i SFS 2026:1600.
const flytt=by['v20-lvu-flyttningsforbud'],utresa=by['v20-lvu-utreseforbud'];
for(const c of [flytt,utresa])assert.ok(c.stages.some(t=>t.includes('övergångsbestämmelserna punkt 3')&&t.includes('motsvarande bestämmelse')),c.id);
assert.ok(flytt.penaltyRange.fines&&flytt.penaltyRange.max===0&&flytt.prosecution==='conditional');
assert.ok(!utresa.penaltyRange.fines&&utresa.penaltyRange.max===2&&utresa.prosecution==='general');
// Abortlagen, totalförsvarsplikten och elmarknadslagen
assert.ok(by['v20-illegal-abort'].law.includes('hälso- och sjukvårdspersonal'));
assert.equal(by['v27-abortlagen-vardpersonal'].penaltyRange.max,0.5);
assert.ok(by['v19-brott-mot-totalforsvarsplikten'].law.includes('olovligen avviker'));
assert.ok(by['v27-elmarknadslagen-driftsakerhet']);
console.log('v27_lagandringar_test OK',base.length,'grundkort');
