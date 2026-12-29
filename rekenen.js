// Vereenvoudigde werktekeningen. Elke kaart rekent haar eigen voorbeeld uit.
const les={
 19:['Rekenliniaal',['2 × 3','2 × 4','3 × 3'],liniaal],
 28:['Romeins telraam',['8 + 5','7 + 6','9 + 7'],telraam],
 29:['Staafjes van Napier',['23 × 4','36 × 4','48 × 3'],napier],
 0:['Pascaline',['99 + 1','29 + 1','199 + 1'],pascal]
};
const goud='#ffce79',mint='#84eed6',wit='#fff4da',inkt='#09252b',grijs='#a2c6c2',rood='#a12b21';
const reeks=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
function tekst(x,y,s,c=wit,z=19,b=600){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+z+'" font-weight="'+b+'">'+s+'</text>'}
function vlak(x,y,w,h,c,rad=5,rand='none'){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+c+'" stroke="'+rand+'" stroke-width="2"/>'}
function lijn(x,y,u,v,c=wit,w=2){return '<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
function rond(x,y,r,c,rand='none'){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+rand+'" stroke-width="2"/>'}
function bord(s){return '<svg viewBox="0 0 520 310" role="img" aria-label="'+les[soort][0]+', stap '+(nr+1)+'. '+stappen[nr][0]+'"><defs><linearGradient id="koper" x2="0" y2="1"><stop stop-color="#ffe2a4"/><stop offset=".5" stop-color="#d8a150"/><stop offset="1" stop-color="#926231"/></linearGradient><radialGradient id="knop" cx="30%" cy="24%" r="80%"><stop stop-color="#fff5c3"/><stop offset=".5" stop-color="#edba70"/><stop offset="1" stop-color="#784218"/></radialGradient></defs>'+s+'</svg>'}
function liniaal(a,b){
 const pos=x=>326*Math.log10(x),uit=a*b;
 return [[
 ['Twee schalen','Kijk naar de cijfers op de twee linialen. De afstand van 1 naar 2 is veel groter dan die van 8 naar 9. De bovenste schaal C kan schuiven. De onderste schaal D blijft liggen.','Zoek de '+a+' op de vaste schaal D.'],
 ['Schuif de 1 op zijn plek','Schuif de bovenste lat naar rechts. Stop zodra de 1 van C precies boven de '+a+' van D staat. Je hebt nu het eerste getal ingesteld.','De rode lijn verbindt de 1 en de '+a+'.'],
 ['Zoek het tweede getal','Laat de twee latten liggen. Zoek nu de '+b+' op de bovenste schaal C. Schuif alleen het doorzichtige venster met de rode haarlijn naar dat getal.','De haarlijn staat nu op de '+b+' van C.'],
 ['Lees recht naar beneden','Volg de rode lijn naar schaal D. Onder de '+b+' staat de '+uit+'. Je hebt de afstand van 1 tot '+a+' opgeteld bij de afstand van 1 tot '+b+'.','Dus '+a+' × '+b+' = '+uit+'.'],
 ['Waarom werkt dat?','De streepjes staan op een logaritmische schaal. Daardoor is de afstand van 1 tot '+uit+' precies de som van de twee gekleurde afstanden. Voor de plek van de komma moet je zelf schatten.','Ook '+a*10+' × '+b+' gebruikt deze stand. Dan lees je '+uit*10+'.']
 ],s=>{
 const d=pos(a)*fase(s,1),x=52+pos(a)+pos(b)*fase(s,2);
 function schaal(start,y,om){
 return vlak(start-12,y,350,65,'#f3e5c4',4,'#a78d65')+reeks(91,j=>{
 let p=start+pos(1+j/10),l=j%10===0?19:j%5===0?12:6;
 return lijn(p,om?y+63:y+2,p,om?y+63-l:y+2+l,inkt,j%10?1:2)+(j%10?'':tekst(p,om?y+34:y+44,1+j/10,inkt,j>=80?14:17))
 })}
 let v=tekst(260,34,a+' × '+b+(s>=3?' = '+uit:' = ?'),goud,25)+schaal(52,143,false)+schaal(52+d,74,true)+tekst(19,113,'C',mint,21)+tekst(19,185,'D',goud,21);
 if(s<1)v+=rond(52+pos(a),181,14,'none',rood);
 else v+=vlak(x-13,63,26,157,'#f0fcff22',3,'#abd4d2')+lijn(x,65,x,218,rood,2.4);
 if(s>=4){let m=52+pos(a);v+=lijn(52,235,m,235,goud,6)+lijn(m,235,x,235,mint,6)+tekst((52+m)/2,263,'× '+a,goud)+tekst((m+x)/2,263,'× '+b,mint)+tekst(260,295,'1 tot '+uit+' op schaal D',wit,17)}
 else v+=tekst(260,261,['C schuift   ·   D blijft liggen','1 boven '+a,'Zoek '+b+' op C','Lees '+uit+' af op D'][Math.round(s)],mint,20);
 return v
 }]
}
function telraam(a,b){
 const tot=a+b,rest=tot-10,aan=10-a;
 const waarden=[0,a,9,10,tot];
 return [[
 ['Welke knopjes tellen?','We gebruiken twee kolommen van het Romeinse telraam. Alleen knopjes bij de middenstreep tellen. Rechts is het bovenste knopje 5 waard en elk onderste knopje 1. Links is alles tien keer zoveel waard.','Alle knopjes staan weg van het midden. De stand is 0.'],
 ['Zet '+a+' klaar','Schuif rechts het bovenste knopje omlaag naar de streep. Dat is 5. Schuif daarna '+(a-5)+' onderste knopjes omhoog. De knopjes die meetellen krijgen een groene rand.','5 + '+(a-5)+' = '+a+'. Nu moet er nog '+b+' bij.'],
 ['Vul de eenheden','Rechts past maximaal 9. '+(a===9?'Alle vier de onderste knopjes staan al bij de streep.':'Schuif de laatste '+(9-a===1?'knop':'twee knoppen')+' naar het midden. Je hebt nu '+(9-a)+' van de '+b+' toegevoegd.')+' Voor de volgende eenheid is er geen knopje meer vrij.','De volgende stap brengt je van 9 naar 10.'],
 ['Wissel tien eenheden','Tel er één bij door rechts alle knopjes terug te schuiven en links één onderste knop naar de streep te brengen. Die linkse knop telt voor 10.','Je hebt nu '+aan+' van de '+b+' toegevoegd. Er blijven er '+rest+' over.'],
 ['Tel de rest erbij','Maak rechts '+rest+(rest>=5?' met het bovenste knopje van 5'+(rest>5?' en één onderste knop':''):' met de onderste knopjes')+'. Links staat nog één tiental. Lees de kolommen van links naar rechts.','10 + '+rest+' = '+tot+'. Dus '+a+' + '+b+' = '+tot+'.']
 ],s=>{
 let k=Math.floor(s),v=vlak(44,40,274,236,'url(#koper)',17)+lijn(52,133,310,133,'#60391b',5);
 for(let c=0;c<2;c++){
 const x=120+122*c,een=c?1:10;
 v+=tekst(x,27,c?'Eenheden':'Tientallen',wit,18)+lijn(x,58,x,110,inkt,12)+lijn(x,154,x,257,inkt,12)+tekst(x-37,88,een*5,inkt,18)+tekst(x-37,215,een,inkt,18);
 for(let j=0;j<5;j++){
 const actief=t=>{let n=Math.floor(waarden[t]/een)%10;return +(j===0?n>=5:n%5>=j)};
 let f=actief(k)+(actief(Math.min(4,k+1))-actief(k))*(s-k);
 const y=j?257-(4-j)*26-25*f:59+50*f;
 v+=rond(x,y,12,'url(#knop)',f>.7?mint:'#684119')
 }
 }
 const n=waarden[k];
 return v+tekst(414,76,'Stand',grijs,18)+vlak(345,94,138,76,'#113a3b',10,'#44605d')+tekst(414,147,n,mint,43)+tekst(414,212,a+' + '+b,goud,23)+tekst(414,244,k===4?'= '+tot:'nog '+(k?tot-n:b)+' erbij',wit,18)+tekst(179,300,'Groene rand = telt mee',mint,16)
 }]
}
function fase(s,k){return Math.max(0,Math.min(1,s-k+1))}
function napier(a,b){
 const l=Math.floor(a/10),r=a%10,p=l*b,q=r*b,t=Math.floor(p/10),u=p%10,v=Math.floor(q/10),w=q%10,m=u+v,h=t+Math.floor(m/10);
 return [[
 ['Maak het getal '+a,'Elk staafje bevat één tafel. Leg het staafje van '+l+' links en dat van '+r+' rechts. Bovenaan lees je nu '+a+'. Het smalle strookje links geeft de rijnummers aan.','We rekenen '+a+' × '+b+' uit. Zoek rij '+b+'.'],
 ['Lees de gekozen rij','Op rij '+b+' staat links '+l+' × '+b+' = '+p+' en rechts '+r+' × '+b+' = '+q+'. De schuine lijn scheidt de tientallen linksboven van de eenheden rechtsonder.','Een uitkomst van één cijfer krijgt vooraan een 0.'],
 ['Begin rechts onderaan','Lees van rechts naar links. Het vakje helemaal rechtsonder staat in zijn eentje. Dit cijfer geeft de eenheden van je antwoord.','Schrijf rechts een '+w+'.'],
 ['Volg de schuine strook','De '+u+' van het linker staafje en de '+v+' van het rechter staafje liggen in dezelfde schuine strook. Ze stellen allebei tientallen voor. Tel ze bij elkaar op.'+(m>=10?' Schrijf '+m%10+' en onthoud 1 voor de volgende strook.':''),u+' + '+v+' = '+m+'. '+(m>=10?'Neem 1 mee.':'Het cijfer voor de tientallen is '+m+'.')],
 ['Lees het antwoord','Linksboven staat '+t+'. '+(m>=10?'Tel daar de 1 bij op die je onthield. Dat geeft '+h+' honderdtal.':'Er komt niets meer bij. ')+(h===0?'De nul vooraan laat je weg.':'Zet dit cijfer helemaal links.')+' Lees nu de cijfers van links naar rechts.',a+' × '+b+' = '+a*b+'.']
 ],s=>{
 const k=Math.round(s);
 function vak(x,y,z,n,focus){
 let top=inkt,bot=inkt,extra='';
 if(focus){
 if(n===q&&k>=2){bot=mint;extra+='<path d="M'+(x+z)+' '+y+'v'+z+'h-'+z+'Z" fill="#125146"/>'}
 if(k>=3){if(n===p){bot=goud;extra+='<path d="M'+(x+z)+' '+y+'v'+z+'h-'+z+'Z" fill="#724723"/>'}else{top=goud;extra+='<path d="M'+x+' '+y+'h'+z+'l-'+z+' '+z+'Z" fill="#724723"/>'}}
 }
 return vlak(x,y,z,z,'#eed7a9',0,'#846542')+extra+lijn(x,y+z,x+z,y,'#836546',1.3)+tekst(x+.27*z,y+.41*z,Math.floor(n/10),top,z*.47)+tekst(x+.73*z,y+.88*z,n%10,bot,z*.47)
 }
 let out=tekst(47,30,'×',grijs)+tekst(88,30,l,goud,24)+tekst(118,30,r,goud,24);
 for(let j=1;j<=9;j++){
 const y=38+29*(j-1);
 out+=tekst(47,y+21,j,j===b&&k?mint:grijs,17)+vak(74,y,29,j*l,false)+vak(104,y,29,j*r,false)
 }
 if(k)out+=vlak(26,37+(b-1)*29,113,31,'none',3,mint);
 if(!k)return out+tekst(327,97,'Staafjes',grijs)+tekst(327,162,l+'   '+r,goud,52)+tekst(327,221,a+' × '+b+' = ?',wit,26);
 out+=tekst(331,43,'Rij '+b+' uitvergroot',mint,20)+vak(221,66,110,p,true)+vak(331,66,110,q,true);
 out+=tekst(331,212,[null,p+' en '+q,'Eenheden',u+' + '+v+' = '+m,'Uitkomst'][k],wit);
 return out+tekst(331,266,k===1?'?':k===2?'_  _  '+w:k===3?'_  '+(m%10)+'  '+w:a*b,goud,36)
 }]
}
function pascal(a){
 const h=Math.floor(a/100),t=Math.floor(a/10)%10,over=t===9;
 return [[
 ['Lees de vensters','We bekijken drie decimale telwielen. Van links naar rechts zie je honderdtallen, tientallen en eenheden. In de tekening kijk je door de kast heen. De cijfers bovenaan geven de stand aan.','Begin bij '+a+'. We tellen er 1 bij.'],
 ['Kies de eenheden','Bij de echte Pascaline steek je een pennetje in het instelwiel. Voor één erbij draai je het wiel van de eenheden één stap verder. Kijk naar het rechter telwiel.','Na 9 komt weer 0. Waar blijft de 10?'],
 ['Van 9 naar 0','Het rechterwiel gaat van 9 naar 0. Tijdens het tellen naar 9 is een hefboompje opgetild. Bij de overgang naar 0 valt dit omlaag en duwt het volgende wiel één stap verder.','We vertragen de beweging om te zien wat er gebeurt.'],
 [over?'Nog een overdracht':'Het volgende wiel draait',over?'Het middelste wiel stond ook op 9. Door de duw van rechts komt dit wiel op 0. Nu laat het op zijn beurt het mechanisme voor de honderdtallen los.':'Het middelste wiel gaat van '+t+' naar '+(t+1)+'. Het passeert de 9 niet. Daardoor blijft het linkerwiel stilstaan.',over?'De beweging gaat nog één plaats naar links.':'Het doorgeven stopt bij de tientallen.'],
 ['Lees de nieuwe stand',over?'Het linkerwiel schuift van '+h+' naar '+(h+1)+'. Eén draai aan de rechterkant heeft alle drie de cijfers veranderd.':'Alleen de eenheden en tientallen zijn veranderd. De nul helemaal links hoef je niet op te schrijven.',a+' + 1 = '+(a+1)+'.']
 ],s=>{
 let out=tekst(260,30,a+' + 1'+(s===4?' = '+(a+1):' = ?'),goud,25);
 [h,t,9].forEach((n,j)=>{
 const x=98+j*162,y=165,f=(!j&&!over)?0:fase(s,4-j),act=Math.round(s)===3-j&&(j!==0||over);
 out+=vlak(x-35,46,70,43,'#071416',6,act?mint:'#a58655')+tekst(x,77,(n+Math.round(f))%10,mint,28);
 out+=rond(x,y,66,'#3f2a18',act?mint:goud)+'<g transform="rotate('+((n+f)*36)+' '+x+' '+y+')">';
 out+=reeks(10,z=>'<g transform="rotate('+(-z*36)+' '+x+' '+y+')">'+rond(x,y-48,13,'#edc688')+tekst(x,y-42,z,inkt,16)+lijn(x,y-20,x,y-33,'#c99753',5)+'</g>')+'</g>'+rond(x,y,21,'url(#knop)')+rond(x,y,6,inkt);
 out+='<path d="M'+(x-8)+' 92h16l-8 12Z" fill="'+mint+'"/>'+tekst(x,260,['Honderdtallen','Tientallen','Eenheden'][j],wit,17)
 });
 if(s>=2)out+=tekst(341,171,'←',mint,29);
 if(s>=3&&over)out+=tekst(179,171,'←',mint,29);
 return out+tekst(260,295,'Telwielen · schematische weergave',grijs,16)
 }]
}
let soort,nr,stappen,teken,timer,frame,voorbeeld;
const el=id=>document.getElementById(id);
function stopLes(){
 clearInterval(timer);timer=null;
 if(el('spel'))el('spel').textContent=nr===4?'Opnieuw':'Afspelen';
}
function kiesLes(id){
 soort=id;stopLes();cancelAnimationFrame(frame);
 pop('<div id="les"><div class="leskop"><small>Zo werkt het</small><h2>'+les[id][0]+'</h2></div><div class="opstelling"><div id="prent"></div><div id="verhaal"><div id="sommen">'+les[id][1].map((s,k)=>'<button onclick="som('+k+')">'+s+'</button>').join('')+'</div><div id="vervolg" aria-live="polite"></div></div></div><div class="balk"><button class="line" id="terug" onclick="hand(-1)">Vorige</button><button id="spel" class="btn" onclick="speel()">Afspelen</button><div id="stippen">'+reeks(5,k=>'<button aria-label="Stap '+(k+1)+'" onclick="hand(' +k+'-nr)"></button>')+'</div><button id="verder" class="line" onclick="hand(1)">Volgende</button></div></div>');
 som(0)
}
function som(k){
 stopLes();voorbeeld=k;const cijfers=les[soort][1][k].split(' ').map(Number);
 [stappen,teken]=les[soort][2](cijfers[0],cijfers[2]);
 Array.from(el('sommen').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===k));toon(0,false)
}
function toon(n,anim=true){
 cancelAnimationFrame(frame);let oud=nr;nr=n;
 const [kop,inhoud,tip]=stappen[n];
 el('vervolg').innerHTML='<h3>'+kop+'</h3><p>'+inhoud+'</p><strong>'+tip+'</strong>';
 el('terug').disabled=n===0;el('verder').disabled=n===4;
 Array.from(el('stippen').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
 if(n===4||!timer)stopLes();
 function paint(x){el('prent').innerHTML=bord(teken(x))}
 if(anim&&n===oud+1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const begin=performance.now();function loop(t){let p=Math.max(0,Math.min(1,(t-begin)/950));paint(oud+p*p*(3-2*p));if(p<1)frame=requestAnimationFrame(loop)}
 frame=requestAnimationFrame(loop)
 }else paint(n)
}
function hand(d){stopLes();toon(Math.min(4,Math.max(0,nr+d)))}
function speel(){
 if(timer)return stopLes();
 if(nr===4)toon(0,false);
 timer=setInterval(()=>toon(nr+1),10500);el('spel').textContent='Pauzeren'
}
function overzicht(){
 pop('<small>Rekenmachines</small><h2>Zo werkt het</h2><p>Kies een hulpmiddel. Volg de tekeningen stap voor stap of druk op Afspelen.</p><div class="paths rekengids">'+[19,28,29,0].map(id=>'<button onclick="box.close();show(routes[0][1].indexOf('+id+'));kiesLes('+id+')"><img alt="" src="assets/'+id+'.webp"><b>'+les[id][0]+'</b></button>').join('')+'</div>')
}
box.addEventListener('close',()=>{if(!box.open){stopLes();cancelAnimationFrame(frame);el('body').replaceChildren()}});
document.addEventListener('keydown',e=>{if(box.open&&el('les')&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();hand(e.key==='ArrowRight'?1:-1)}})
function eindeLes(){stopLes();cancelAnimationFrame(frame)}
box.addEventListener('beforetoggle',e=>{if(e.newState==='closed')eindeLes()});
box.addEventListener('cancel',eindeLes);
box.querySelector('button.line').addEventListener('click',eindeLes);
