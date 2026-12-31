/* Brottskatalog 2.12 – lagändringar som gäller från den 1 januari 2027 i lagtext från de äldre lagren.
 * De äldre modulerna och deras granskningstester avser lydelserna från oktober 2026 och lämnas orörda.
 * Här ersätts lagtexten med de lydelser som gäller från den 1 januari 2027, ordagrant från riksdagen.se 2026-12-31:
 *  - BrB 4:10 (SFS 2026:1976): försök till olaga nyttjande av tjänst.
 *  - BrB 7:4 (SFS 2026:1604): lagen (2026:1600) om omhändertagande för vård av barn och unga i stället för LVU.
 * Bytet görs när appen startar, första gången BK_ENHETLIGHET20.apply() anropas.
 * Nya och ersatta kort finns i data/special19/43-lagandringar-2027.txt.
 */
(()=>{'use strict';
const CHECKED='2026-12-31';
const LAW={
 "BrB:7:4": "4 §\nDen som obehörigen skiljer ett barn under femton år från någon som har vårdnaden om barnet döms för egenmäktighet med barn till böter eller fängelse i högst två år, om gärningen inte utgör brott mot frihet. Detsamma gäller, om den som gemensamt med någon annan har vårdnaden om ett barn under femton år utan beaktansvärt skäl egenmäktigt skiljer barnet från den andra vårdnadshavaren eller om den som ska ha vårdnaden obehörigen bemäktigar sig barnet och därigenom själv tar sig rätt.\nTill ansvar enligt första stycket döms också den som\n1. obehörigen skiljer ett barn under femton år från någon som vårdar barnet med stöd av lagen (2026:1600) om omhändertagande för vård av barn och unga, om gärningen inte utgör brott mot frihet eller främjande av flykt, eller\n2. för bort eller annars undanhåller ett barn under femton år, om gärningen är ägnad att hindra att vård enligt lagen om omhändertagande för vård av barn och unga påbörjas och gärningen inte utgör brott mot frihet.\nOm ett brott som avses i första eller andra stycket är grovt, döms till fängelse i lägst ett och högst sex år. Lag (2026:1604).",
 "BrB:4:10": "10 §\nFör försök, förberedelse eller stämpling till människorov, människohandel, grov människoexploatering, olaga frihetsberövande, äktenskapstvång eller barnäktenskapsbrott och för underlåtenhet att avslöja eller förhindra ett sådant brott döms det till ansvar enligt 23 kap. Detsamma gäller för försök, förberedelse eller stämpling till människoexploatering, grovt olaga tvång, grovt olaga hot, grovt hemfridsbrott eller grovt olaga intrång, för försök till äktenskapsresebrott, äktenskapsresebrott mot barn eller olaga nyttjande av tjänst och för försök eller förberedelse till dataintrång som om det fullbordats inte skulle ha varit att anse som ringa, eller grovt dataintrång. Lag (2026:1976)."
};
const E=window.BK_ENHETLIGHET20;if(!E)return;
const inner=E.apply;let done=false;
function statutes(){
 done=true;const S=window.BK_STATUTES||{};
 for(const k in LAW)if(S[k])S[k]={...S[k],text:LAW[k],checked:CHECKED};
}
function law(c){
 if(!c.stageType&&LAW[c.statute]&&typeof c.law==='string'){c.law=LAW[c.statute];if(c.lawCompletenessChecked)c.lawCompletenessChecked=CHECKED;}
}
E.apply=c=>{if(!done)statutes();law(c);inner(c);};
window.BK_LAGANDRINGAR27={LAW,CHECKED};
})();
