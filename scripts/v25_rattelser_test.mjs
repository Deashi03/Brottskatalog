import assert from 'node:assert/strict';
import path from 'node:path';
import { loadCatalog } from './lagar25_catalog.mjs';
// 2.5: rättelserna från faktagranskningen av 2.4 (åtalsregler, förstadier, saknade grader med angiven källa).
const root=path.resolve(import.meta.dirname,'..');
const {W,crimes}=loadCatalog(root),by=Object.fromEntries(crimes.map(c=>[c.id,c])),R=W.BK_REKVISIT19,P=W.BK_PROSECUTION171;
// Åtalsvillkor som saknades.
for(const id of ['v21-forgripelse-mot-konungen','v21-krankning-av-frammande-makt','v21-oriktigt-ursprungsintyg','v21-oriktigt-ursprungsintyg-grovt','v21-oriktigt-ursprungsintyg-grov-oaktsamhet','v20-url-kopieringsskydd-datorprogram','v19-aggressionsbrott','v19-utll-anmalningsskyldighet']){
 assert.equal(by[id].prosecution,'conditional',id);assert.equal(P.view(by[id],i=>by[i]).tone,'yellow',id);}
assert.match(by['v21-forgripelse-mot-konungen'].law,/regeringens förordnande/);assert.match(by['v21-krankning-av-frammande-makt'].law,/förordnande av regeringen/);
assert.match(P.rules.body.short,/både angivelse/);assert.match(P.rules.relative8.more[0].text,/tillfälligt bodde ihop/);
// Två nivåer i straffskärpningsreglerna.
for(const id of ['v21-forgripelse-mot-konungen','v21-krankning-av-frammande-makt'])assert.equal(by[id].penaltyAlternatives15.length,2,id);
// Fiskelagen 40 § fjärde stycket och folkbokföringslagen i lydelsen från den 1 december 2026.
assert.equal(by['v20-brott-mot-fiskeforeskrifter'].stagePermissions,'FP');
assert.equal(by['stadium-20-forsok-v20-brott-mot-fiskeforeskrifter'].stageStatus,'punishable');
assert.match(by['v19-folkbokforingsbrott'].law,/försening vid anmälan om flyttning/);assert.ok(by['v21-framjande-av-oriktig-folkbokforing']);
// Förberedelse och stämpling: högst två år när fullbordat brott kan ge mer än två men mindre än sex år, och en visning vid livstid.
for(const c of crimes){
 if(c.stageStatus!=='punishable'||!['forberedelse','stampling'].includes(c.stageType)||/villkor/i.test(c.penaltyShort))continue;
 const M=c.stageParentMax;if(!(M>0))continue;
 if(c.stageParentLife)assert.match(c.penaltyShort,/^B–F \d+ år$/,c.id);
 else if(M>2&&M<6)assert.equal(c.penaltyShort,'B–F 2 år',c.id);
 else assert.match(c.penaltyShort,/^B–F < /,c.id);
 assert.equal(c.stagePenaltyLower,'Böter',c.id);
}
// Grader som saknade kort. Där lagen inte anger några omständigheter ska varje grund ha en källa.
const NEW={'v21-valdtakt-mindre-grovt':'F 6 mån–4 år','v21-sexuellt-overgrepp-mindre-grovt':'F 1 år','v21-sexuellt-overgrepp-mot-barn-mindre-grovt':'F 1 år','v21-utnyttjande-av-barn-kop-mindre-grovt':'F 1 år',
 'v21-manniskohandel-mindre-grovt':'F 6 mån–4 år','v21-manniskorov-mindre-grovt':'F 6 år','v21-vallande-till-annans-dod-ringa':'Böter','v21-mordbrand-mindre-allvarligt':'F 1–3 år',
 'v21-allmanfarlig-odelaggelse-mindre-allvarligt':'F 1–3 år','v21-mened-mindre-allvarligt':'F 1 år','v21-uppvigling-grovt':'F 6 år','v21-barnpornografibrott-ringa':'B–F 6 mån',
 'v21-foregivande-av-allman-stallning-grovt':'F 2 år','v21-uppror-ringa-fara':'F 4–10 år','v21-olovlig-korning-foreskrift':'Böter','v21-framjande-av-oriktig-folkbokforing':'F 2 år'};
const SOURCE=/\((?:[^()]*)(?:prop\. \d{4}(?:\/\d{2})?:\d+|NJA \d{4} s\. \d+|RH \d{4}:\d+|RäV \d{4}:\d+|ÅM \d{4}\/\d+|metodstöd)[^()]*\)|Slutsats av rättsfallet/;
let sourced=0;
for(const [id,short] of Object.entries(NEW)){
 assert.ok(by[id],id);assert.equal(by[id].penaltyShort,short,id);
 const r=R[id].r;
 if(r&&/\*$/.test(r.t))for(const f of r.f){assert.match(f,SOURCE,id+': källa saknas för '+f);sourced++;}
}
assert.equal(by['stadium-20-forberedelse-v21-mened-mindre-allvarligt'].stageStatus,'not-criminalized');
assert.equal(by['stadium-20-forsok-v21-barnpornografibrott-ringa'].stageStatus,'not-criminalized');
assert.equal(by['stadium-20-stampling-v21-valdtakt-mindre-grovt'].stageStatus,'punishable');
// Barnfridsbrott: ringa skadegörelse är inget grundbrott enligt BrB 4:3.
assert.ok(!/till exempel ringa skadegörelse\.$/.test(R['v05-ringa-barnfridsbrott'].r.f[0]));assert.ok(!/tallrik/.test(W.BK_TYPEX19['v05-ringa-barnfridsbrott'][0][1]));
// Lagtext utan trasig avstavning.
const broken=crimes.filter(c=>!c.stageType&&/(gärnings- mannens|bostadsför- medling|per- sonuppgifter|skyl- dighet|själv- ständigt)/.test(c.law||''));
assert.equal(broken.length,0,broken.map(c=>c.id).join());
console.log('PASS 2.5 rättelser: '+Object.keys(NEW).length+' nya kort, '+sourced+' kvalifikationsgrunder med angiven källa, åtalsregler och förstadieskalor');
