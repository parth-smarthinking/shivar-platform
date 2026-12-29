/* Screens and behaviour of the approved "Village markets" design.
   Markup, copy and interactions are the design's own; records come from the API (see "server data" below). */
import { api, setCsrf, newKey, ERR, FALLBACK } from './api';

export function startPortal(){
const NOW='2026-12-15T10:00',TODAY='2026-12-15',KEY='shivar-portal-v2',TKEY='shivar-theme';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Marathi dictionary (English text is the key) ---------- */
const T={
'Market prices':'बाजारभाव','Balance':'मागणी-पुरवठा','Sign in':'साइन इन','List produce':'शेतमाल नोंदवा','My lots':'माझे लॉट','Buy':'खरेदी','Offers':'ऑफर','GP desk':'ग्रामपंचायत कक्ष','Admin':'प्रशासन','Account':'खाते','Prices':'भाव',
'Demand':'मागणी','Supply':'पुरवठा','Gap':'फरक','Sold':'विकले','q':'क्विंटल','Demand & supply':'मागणी आणि पुरवठा','My listings':'माझ्या नोंदी','APMC prices':'बाजार समिती भाव','Village balance':'गावातील मागणी-पुरवठा','Buyer demand':'खरेदीदारांची मागणी','Listed supply':'नोंदवलेला पुरवठा','My offer':'माझी ऑफर','Compare proceeds':'उत्पन्नाची तुलना करा','Crop and variety':'पीक व वाण','Freshness':'ताजेपणा','Market':'बाजार समिती','kg':'किलो','Visitor':'अभ्यागत','Farmer':'शेतकरी','Verified buyer':'प्रमाणित खरेदीदार','GP operator':'ग्रामपंचायत ऑपरेटर','Project admin':'प्रकल्प प्रशासक',
'Simulated data':'नमुना माहिती','Demo clock':'डेमो घड्याळ','Village':'गाव','Crop':'पीक','Grade':'प्रत','Trading day':'व्यवहार दिवस','Online':'ऑनलाइन','Offline':'ऑफलाइन','Reset demo':'डेमो रीसेट','Light':'प्रकाश','Dark':'गडद',
'Red onion':'लाल कांदा','Tomato':'टोमॅटो','Yellow maize':'पिवळा मका','Pimpali':'पिंपळी','Dorlewadi':'डोर्लेवाडी','Baramati APMC':'बारामती बाजार समिती','Pune APMC':'पुणे बाजार समिती',
'Modal price':'सरासरी भाव','per quintal':'प्रति क्विंटल','Min':'किमान','Max':'कमाल','Source':'स्रोत','Trade date':'व्यवहार दिनांक','Last checked':'शेवटची तपासणी','fresh':'ताजा','delayed':'उशिरा','unavailable':'उपलब्ध नाही','closed':'बंद',
'Not comparable':'तुलना करता येत नाही','Price unavailable':'भाव उपलब्ध नाही','7 days':'७ दिवस','30 days':'३० दिवस','Show table':'तक्ता दाखवा','Show chart':'आलेख दाखवा','Date':'दिनांक','Trend of modal price':'सरासरी भावाचा कल',
'Reference only. A rate carries no guarantee of sale.':'केवळ संदर्भ. भावाने विक्रीची हमी मिळत नाही.',
'Offline, showing saved data':'ऑफलाइन, जतन केलेली माहिती दाखवत आहे','No matching records':'जुळणारी नोंद नाही','Portal activity only. Figures count open, unexpired listings and buyer requests.':'फक्त पोर्टलवरील हालचाल. उघड्या, मुदत न संपलेल्या नोंदी व खरेदी मागण्या मोजल्या आहेत.',
'Save draft':'मसुदा जतन करा','Review':'तपासा','Publish':'प्रकाशित करा','Quantity':'प्रमाण','Unit':'एकक','Available day':'उपलब्ध दिवस','Expiry time':'मुदत वेळ','Asking price (optional)':'अपेक्षित भाव (ऐच्छिक)','Notes (optional)':'टीप (ऐच्छिक)','Photo (optional)':'फोटो (ऐच्छिक)',
'Reference price':'संदर्भ भाव','Preview':'पूर्वावलोकन','Cancel':'रद्द','Close':'बंद करा','Confirm':'खात्री करा','Withdraw':'मागे घ्या','Edit':'बदला','Decline':'नाकारा','Record sale':'विक्री नोंदवा','Send quote':'दर पाठवा','Copy':'कॉपी',
'Today':'आज','Tomorrow':'उद्या','Status':'स्थिती','All':'सर्व','open':'उघडा','draft':'मसुदा','pending':'प्रलंबित','withdrawn':'मागे घेतला','sold':'विकला','expired':'मुदत संपली','declined':'नाकारले','used':'वापरले','superseded':'बदलले','hidden':'लपवले','verified':'प्रमाणित','rejected':'नाकारले',
'Rate':'दर','Gross':'एकूण','Costs':'खर्च','Estimated net':'अंदाजे निव्वळ','Language':'भाषा','Sign out':'साइन आउट','Help':'मदत','Export':'निर्यात','Approve':'मंजूर','Reject':'नाकारा','Hide':'लपवा','Restore':'पुन्हा दाखवा','Reason':'कारण',
'Phone verification':'फोन पडताळणी','Choose a test identity':'चाचणी ओळख निवडा','Verification code':'पडताळणी कोड','I accept the demo terms and privacy notice':'मी डेमो अटी व गोपनीयता सूचना स्वीकारतो/स्वीकारते','Continue':'पुढे',
'Access denied':'प्रवेश नाकारला','Open lots':'उघडे लॉट','My requests':'माझ्या मागण्या','Buyer quotes':'खरेदीदारांचे दर','Compare what you keep':'हातात किती राहील याची तुलना',
'Farm pickup':'शेतावरून उचल','Delivered to market':'बाजारात पोहोच','Pickup':'उचल','Expires':'मुदत','Seller costs':'विक्रेत्याचा खर्च','Fill demo costs':'नमुना खर्च भरा',
'Registration coverage':'नोंदणी व्याप्ती','Registered buyers':'नोंदणीकृत खरेदीदार','Volume sold':'विक्री प्रमाण','Realised price':'मिळालेला भाव','Feed health':'माहिती स्रोत स्थिती',
'Buyer applications':'खरेदीदार अर्ज','Flagged lots':'तक्रार केलेले लॉट','Assist a farmer':'शेतकऱ्याला मदत करा','Audit history':'लेखापरीक्षण इतिहास','Role grants':'भूमिका','Crop and market mapping':'पीक व बाजार जोडणी','Import batches':'आयात बॅच',
'Saved drafts':'जतन मसुदे','Sync status':'सिंक स्थिती','Consent':'संमती','Theme':'थीम','Shared device sign out':'सामायिक उपकरण साइन आउट',
'Soybean':'सोयाबीन','Wheat':'गहू','Jowar':'ज्वारी','Chickpea':'हरभरा','Potato':'बटाटा','Pomegranate':'डाळिंब','Green chilli':'हिरवी मिरची',
'Katewadi':'काटेवाडी','Malegaon Bk':'माळेगाव बु.','Supe':'सुपे','Morgaon':'मोरगाव',
'Lasalgaon APMC':'लासलगाव बाजार समिती','Satara APMC':'सातारा बाजार समिती','Solapur APMC':'सोलापूर बाजार समिती','Ahilyanagar APMC':'अहिल्यानगर बाजार समिती','Vashi APMC (Mumbai)':'वाशी बाजार समिती (मुंबई)',
'Markets':'बाजार','Top markets by modal price':'सरासरी भावानुसार आघाडीचे बाजार','Markets on chart':'आलेखावरील बाजार'
};
let S;
const t=k=>(S&&S.lang==='mr'&&T[k])||k;
const L=(en,mr)=>S.lang==='mr'?mr:en;
const DV='०१२३४५६७८९';
const dig=s=>S.lang==='mr'?String(s).replace(/[0-9]/g,d=>DV[d]):String(s);
const nf=(n,md=2)=>dig(new Intl.NumberFormat('en-IN',{maximumFractionDigits:md}).format(n));
const rs=n=>n==null?'—':'₹'+nf(n);
const qq=kg=>nf(kg/100,4)+' '+t('q');
/* 1.1 q is 110 kg, not 110.00000000000001: compare rounded, or a full lot is refused */
const kgOf=q=>Math.round(+q*1e4)/100;
const norm=s=>String(s??'').replace(/[०-९]/g,d=>DV.indexOf(d)).replace(/,/g,'').trim();
const MON={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],mr:['जाने','फेब्रु','मार्च','एप्रि','मे','जून','जुलै','ऑग','सप्टें','ऑक्टो','नोव्हें','डिसें']};
const WD={en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],mr:['रवि','सोम','मंगळ','बुध','गुरु','शुक्र','शनि']};
const dl=d=>{const[y,m,dd]=d.split('-');return dig(+dd)+' '+MON[S.lang][m-1]};
const wd=d=>new Date(d+'T12:00:00Z').getUTCDay();
const addD=(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.getUTCFullYear()+'-'+String(x.getUTCMonth()+1).padStart(2,'0')+'-'+String(x.getUTCDate()).padStart(2,'0')};
const tm=s=>dig(s.slice(11,16));

const PR={ON:{en:'Red onion',c:'#C8285F',k:'ONION:RED'},TO:{en:'Tomato',c:'#E5533D',k:'TOMATO:LOCAL'},MZ:{en:'Yellow maize',c:'#E3A21A',k:'MAIZE:YELLOW'},
 SB:{en:'Soybean',c:'#9C7A3C',k:'SOYBEAN:YELLOW'},WH:{en:'Wheat',c:'#C9A227',k:'WHEAT:LOKWAN'},JW:{en:'Jowar',c:'#B08D57',k:'JOWAR:WHITE'},CP:{en:'Chickpea',c:'#A0612B',k:'GRAM:DESI'},
 PT:{en:'Potato',c:'#8D6E63',k:'POTATO:JYOTI'},PG:{en:'Pomegranate',c:'#B3123E',k:'POMEGRANATE:BHAGWA'},GC:{en:'Green chilli',c:'#2E9E44',k:'CHILLI:GREEN'}};
const GPS={PIM:'Pimpali',DOR:'Dorlewadi',KAT:'Katewadi',MAL:'Malegaon Bk',SUP:'Supe',MOR:'Morgaon'};
const MK={BAR:'Baramati APMC',PUN:'Pune APMC',LSL:'Lasalgaon APMC',SAT:'Satara APMC',SOL:'Solapur APMC',AHM:'Ahilyanagar APMC',VSH:'Vashi APMC (Mumbai)'};
const CROPS=Object.keys(PR),MKS=Object.keys(MK);
/* the village's own APMC: shown as "Home market" and used as its reference */
const HOME={},MAIN_CROP={};
const home=(gp=S.gp)=>HOME[gp]||'BAR';
const homeFirst=(ms,gp)=>[...ms].sort((a,b)=>(b===home(gp))-(a===home(gp)));
function setCatalogue(k){for(const v of k.villages){GPS[v.code]=v.en;HOME[v.code]=v.home;MAIN_CROP[v.code]=v.main;T[v.en]=v.mr}
 k.markets.forEach((m,i)=>{MK[m.code]=m.en;T[m.en]=m.mr;MCOL[m.code]??=`hsl(${Math.round(i*137.5)%360} 30% 48%)`});
 for(const c of k.crops){PR[c.code]??={en:c.en,c:c.color,k:(c.en+':'+c.variety).toUpperCase().replace(/[^A-Z:]+/g,'_')};T[c.en]=c.mr}
 CROPS.splice(0,CROPS.length,...k.crops.map(c=>c.code));MKS.splice(0,MKS.length,...k.markets.map(m=>m.code))}
const MCOL={BAR:'var(--m1)',PUN:'var(--m2)',LSL:'#8B7BAE',SAT:'#4F8E8C',SOL:'#B08A4E',AHM:'#6C8FB8',VSH:'#7C9A6A'};
const COST={BAR:600,PUN:1680,LSL:2900,SAT:1500,SOL:2100,AHM:1900,VSH:3400};
const mkShort=m=>t(MK[m]).replace(' APMC','').replace(' बाजार समिती','');
const pn=c=>t(PR[c].en);
const USERS={
 F01:{role:'farmer',en:'Sunita Pawar',mr:'सुनीता पवार',ph:'+91 98✱✱✱✱ 0421',gps:['PIM'],c:'#5FE08F'},
 B01:{role:'buyer',en:'Shree Ganesh Traders',mr:'श्री गणेश ट्रेडर्स',ph:'+91 97✱✱✱✱ 1180',gps:['PIM','DOR','KAT','MAL'],c:'#6CB8FF'},
 B02:{role:'buyer',en:'Baramati Fresh Co.',mr:'बारामती फ्रेश कं.',ph:'+91 90✱✱✱✱ 7712',gps:['PIM','DOR','SUP','MOR'],c:'#8FD3FF'},
 O01:{role:'gp',en:'Rahul Kadam',mr:'राहुल कदम',ph:'+91 94✱✱✱✱ 3305',gps:['PIM'],c:'#F6C45D'},
 O02:{role:'gp',en:'Swati Deshmukh',mr:'स्वाती देशमुख',ph:'+91 93✱✱✱✱ 4418',gps:['PIM'],c:'#FFD57A'},
 A01:{role:'admin',en:'Meera Joshi',mr:'मीरा जोशी',ph:'+91 99✱✱✱✱ 6620',gps:['PIM','DOR','KAT','MAL','SUP','MOR'],c:'#FF6E99'}};
const FARM={F02:['Ganesh Jagtap','गणेश जगताप'],F03:['Anita More','अनिता मोरे'],F04:['Vijay Shinde','विजय शिंदे'],F05:['Lata Gaikwad','लता गायकवाड'],F06:['Sachin Bhosale','सचिन भोसले'],F07:['Kavita Jadhav','कविता जाधव'],F08:['Dattatray Kale','दत्तात्रय काळे'],F09:['Pooja Nimbalkar','पूजा निंबाळकर']};
const un=id=>USERS[id]?L(USERS[id].en,USERS[id].mr):FARM[id]?L(...FARM[id]):id;
const ROLE={visitor:'Visitor',farmer:'Farmer',buyer:'Verified buyer',gp:'GP operator',admin:'Project admin'};

/* ---------- APMC prices, loaded from the API. BASE[crop][market] is today's grade A rate; blank = crop not traded there ---------- */
const BASE={};
const PRICES=[],IX=new Map();
const r10=x=>Math.round(x/10)*10;
async function loadPrices(){const {data,catalogue}=await api('/portal/prices');setCatalogue(catalogue);PRICES.length=0;PRICES.push(...data);IX.clear();for(const p of data)IX.set(p.c+p.m+p.g+p.d,p);
 for(const c in PR)BASE[c]={};for(const p of data)if(p.g==='A'&&(p.mod||!BASE[p.c][p.m]))BASE[p.c][p.m]=p.mod||1}
const price=(c,m,g,d)=>IX.get(c+m+g+d);
const ref=(c,m,d=TODAY)=>{const p=price(c,m,'A',d);return p&&p.mod||null};
const mkFor=c=>MKS.filter(m=>BASE[c]&&BASE[c][m]);
const refMk=(c,gp)=>homeFirst(mkFor(c),gp)[0];
/* ---------- what this device remembers; everything else is server data ---------- */
const defaults=()=>({lang:'mr',gp:'PIM',crop:'ON',grade:'A',date:TODAY,range:7,tbl:0,bday:TODAY,bcrop:'ON',offline:false,lotf:'all',drafts:[],nextD:1,costs:{},tm:[],consent:{notice:true,assist:true},ret:null,just:0,prev:{},cmp:null,lastPub:null,lastSale:null,guide:{}});
const LISTS=['lots','reqs','quotes','sales','apps','flags','batches','quar','grants','audit','wanted'];
const blank=()=>Object.assign({user:null,role:'visitor',assist:null,bal:{},act:{},feeds:{},cov:{n:null,d:null},buyers:0},Object.fromEntries(LISTS.map(k=>[k,[]])));
const KEEP=Object.keys(defaults());
const fill=o=>{const u=defaults();for(const k of KEEP)if(o&&o[k]!==undefined&&(u[k]===null||(o[k]!==null&&typeof o[k]===typeof u[k]&&Array.isArray(o[k])===Array.isArray(u[k]))))u[k]=o[k];return Object.assign(u,blank())};
try{S=fill(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=fill()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries([...KEEP,'justKey'].map(k=>[k,S[k]]))))}catch(e){}};

/* ---------- server data: one read after every change, scoped to the signed-in role ---------- */
let lastSync=0;
async function sync(){const {data:d}=await api('/portal/state');setCsrf(d.csrf);
 S.user=d.user;S.role=d.role;S.bal=d.bal;S.act=d.act;S.feeds=d.feeds;S.assist=d.assist||null;S.cov=d.cov||{n:null,d:null};S.buyers=d.buyers||0;
 for(const k of LISTS)S[k]=d[k]||[];
 if(d.consent)S.consent=d.consent;
 for(const b of d.people||[])FARM[b.id]=[b.en,b.mr];
 for(const{id,...u}of d.identities)USERS[id]=u;
 lastSync=Date.now()}
const send=(path,body,o={})=>api(path,{method:'POST',body,...o});
const patch=(path,body,o={})=>api(path,{method:'PATCH',body,...o});
/* Another tab may have changed who is signed in. Signing in, signing out and reset do not depend on who that is, so refresh and send again. */
const sendFresh=async(path,body)=>{try{return await send(path,body)}catch(e){if(e.code!=='CSRF')throw e;await sync();return send(path,body)}};
const errText=e=>L(...(ERR[e.code]||FALLBACK));
const inFlight=new Set();
async function run(id,fn){if(inFlight.has(id))return;inFlight.add(id);
 try{await fn()}catch(e){if(!e.code)console.error(e);toast(errText(e));
  if(e.status===401||e.code==='CSRF'||e.status===409||e.status===412){try{await sync();hide();render(false)}catch(_){}}}
 finally{inFlight.delete(id)}}
let pubKey=newKey(),reqKey=newKey(),quoteKey=newKey(),saleKey=newKey();

/* ---------- long lists: show the first few, open the rest on request. Closes again when the screen changes ---------- */
let opened={};
const few=(list,k,n)=>opened[k]?list:list.slice(0,n);
/* L1132 before L1131: a new record is never hidden behind "Show all" */
const newest=xs=>[...xs].sort((a,b)=>b.id.slice(1)-a.id.slice(1));
const moreBtn=(k,total,n,[en,mr])=>total>n?`<button class="morebtn" data-a="more" data-v="${k}">${opened[k]?L('Show fewer','कमी दाखवा'):L(`Show all ${total} ${en}`,`सर्व ${dig(total)} ${mr} दाखवा`)}</button>`:'';

/* ---------- business rules ---------- */
const live=x=>x.st==='open'&&!x.hid&&x.exp>NOW;
function bal(gp,pr,day){const x=S.bal[gp+'|'+pr+'|'+day]||{s:0,d:0,sold:0};return{s:x.s/100,d:x.d/100,g:(x.d-x.s)/100,sold:x.sold/100}}
const gapSay=b=>b.g>0?L(`Demand exceeds supply by ${nf(b.g,4)} q`,`मागणी ${nf(b.g,4)} क्विंटलने जास्त आहे.`):b.g<0?L(`Supply exceeds demand by ${nf(-b.g,4)} q`,`पुरवठा ${nf(-b.g,4)} क्विंटलने जास्त आहे.`):(b.d===0?L('No open demand or supply for this day yet.','या दिवसासाठी अजून मागणी किंवा पुरवठा नाही.'):L('Demand and supply are equal.','मागणी आणि पुरवठा समान आहेत.'));
const owner=()=>S.assist?S.assist.f:S.user;

/* ---------- icons ---------- */
const P={markets:'M4 7h10l6 6-7 7-9-9V7zM8 9.5a1 1 0 1 0 0 .01',balance:'M12 3v18M5 21h14M4 8h16M4 8l-2 6h6zM20 8l-2 6h6z',"sign-in":'M15 3h4v18h-4M10 17l5-5-5-5M15 12H3',sell:'M12 21V9M12 9C12 5 9 3 5 3c0 4 3 6 7 6zM12 13c0-4 3-6 7-6 0 4-3 6-7 6z',"my-lots":'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',buy:'M3 4h3l2 12h11l2-8H7M10 20a1 1 0 1 0 0 .01M18 20a1 1 0 1 0 0 .01',offers:'M2 12l5-5 4 3 3-3 8 6-5 5-6-4-4 3zM7 7l4 4',gp:'M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6',admin:'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z',account:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const NAMES={markets:'Prices',balance:'Demand & supply','sign-in':'Sign in',sell:'List produce','my-lots':'My listings',buy:'Buy',offers:'Offers',gp:'GP desk',admin:'Admin',account:'Account'};
const ROUTES={markets:'*',balance:'*','sign-in':'*',sell:'farmer gp','my-lots':'farmer',buy:'buyer',offers:'farmer buyer',gp:'gp',admin:'admin',account:'*'};
const NAV={visitor:['markets','balance','sign-in','account'],farmer:['markets','balance','sell','my-lots','offers','account'],buyer:['markets','balance','buy','offers','account'],gp:['markets','balance','gp','account'],admin:['markets','balance','admin','account']};
const BNAV={visitor:['markets','balance','sign-in','account'],farmer:['markets','balance','sell','offers','account'],buyer:['markets','balance','buy','offers','account'],gp:['markets','balance','gp','account'],admin:['markets','balance','admin','account']};
const MAIN={visitor:'sign-in',farmer:'sell',buyer:'buy',gp:'gp',admin:'admin'};
const allowed=r=>ROUTES[r]==='*'||(ROUTES[r].split(' ').includes(S.role)&&(r!=='sell'||S.role==='farmer'||!!S.assist));

/* ---------- shell ---------- */
function top(r){
 return `<a class="brand" href="#markets"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="var(--btn)"/><path d="M9 23c0-8 5-13 14-14 0 9-5 14-14 14z" fill="#E7F0EA"/><path d="M9 23l7-7" stroke="var(--btn)" stroke-width="2" stroke-linecap="round"/></svg><b>${L('Village markets','गावचा बाजार')}</b></a>
 <nav class="top" aria-label="Main">${nav(r)}</nav>
 <div class="hr"><button class="tb" data-a="lang" aria-label="Language" lang="${S.lang==='mr'?'en':'mr'}">${S.lang==='mr'?'English':'मराठी'}</button><span class="demo" title="${t('Simulated data')}">${L('DEMO','नमुना माहिती')}</span></div>`;}
function util(){
 const th=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 return `<label class="sr" for="gpSel">${t('Village')}</label><select id="gpSel" class="ub" data-c="gp">${Object.keys(GPS).map(k=>`<option value="${k}" ${S.gp===k?'selected':''}>${t('Village')}: ${t(GPS[k])}</option>`).join('')}</select>
 <button class="ub" data-a="go" data-v="sign-in" title="${t('Sign in')}">${ic('account')}<span>${S.user?esc(un(S.user))+' · ':''}${t(ROLE[S.role])}</span></button>
 <button class="ub ${S.offline?'off':''}" data-a="net" aria-pressed="${S.offline}">${S.offline?'⚡':'●'} <span class="lbl">${S.offline?t('Offline'):t('Online')}</span></button>
 <button class="ub" data-a="theme" aria-label="${t('Theme')}: ${th==='dark'?t('Dark'):t('Light')}">${th==='dark'?'☾':'☀'}<span class="lbl">${th==='dark'?t('Dark'):t('Light')}</span></button>
 <button class="ub" data-a="reset">↺ <span class="lbl">${t('Reset demo')}</span></button>
 <span class="clock">${t('Demo clock')}: <b>${dig('10:00')} IST</b> · ${L('Tuesday','मंगळवार')}, ${dl(TODAY)} ${dig(2026)}</span>`;}
function tick(){
 const it=[];for(const c of CROPS)for(const m of mkFor(c).sort((a,b)=>(ref(c,b)||0)-(ref(c,a)||0)).slice(0,3)){const a=ref(c,m),b=ref(c,m,addD(TODAY,-1)||0);if(!a)continue;const ch=b?a-b:0;it.push(`<span>${pn(c)} · ${t(MK[m])} <em>${rs(a)}</em>/${t('q')} <b class="${ch>=0?'up':'dn'}">${ch>=0?'▲':'▼'} ${nf(Math.abs(ch))}</b></span>`)}
 const s=it.join('');return `<div aria-hidden="true" style="animation-duration:${it.length*4}s">${s}<span>✱ ${t('Simulated data')}</span>${s}<span>✱ ${t('Simulated data')}</span></div>`;}
function nav(r){
 return NAV[S.role].map(k=>`<a href="#${k}" class="${k===r?'act':''}" ${k===r?'aria-current="page"':''}>${navName(k)}</a>`).join('');}
/* quotes a farmer can still act on; the same count as the Offers screen */
const liveQ=x=>x.st==='open'&&x.exp>NOW;
const waiting=()=>S.role==='farmer'?S.quotes.filter(liveQ).length:0;
const navName=k=>t(NAMES[k])+(k==='offers'&&waiting()?` (${dig(waiting())})`:'');
function bnav(r){return BNAV[S.role].map(x=>`<a href="#${x}" class="${x===r?'act':''}" ${x===r?'aria-current="page"':''}>${ic(x)}<span>${navName(x)}</span></a>`).join('');}

/* ---------- "How it works": one short guide per role, closed with "Got it" and reopened from Account ---------- */
const GUIDE={
 farmer:()=>[[L('List your produce','तुमचा माल नोंदवा'),L('See what buyers are looking for. Fill in crop, quantity and day, then publish.','खरेदीदारांना काय हवे ते पहा. पीक, प्रमाण व दिवस भरा आणि प्रकाशित करा.')],
  [L('Buyers send a rate','खरेदीदार दर पाठवतात'),L('Each rate appears in Offers.','प्रत्येक दर “ऑफर” मध्ये दिसतो.')],
  [L('Agree the deal','व्यवहार ठरवा'),L('Compare the rates and settle directly with the buyer.','दरांची तुलना करा आणि थेट खरेदीदाराशी ठरवा.')],
  [L('Record the sale','विक्री नोंदवा'),L('After the goods are sold, press Record sale.','माल विकल्यानंतर “विक्री नोंदवा” दाबा.')]],
 buyer:()=>[[L('Find a lot','लॉट शोधा'),L('Look in Open lots. Filter by village and crop.','“उघडे लॉट” पहा. गाव व पिकानुसार निवडा.')],
  [L('Send your rate','तुमचा दर पाठवा'),L('Press Send quote and fill in rate and quantity.','“दर पाठवा” दाबा आणि दर व प्रमाण भरा.')],
  [L('Follow it in Offers','“ऑफर” मध्ये पहा'),L('See if your quote is open, declined or used.','तुमचा दर उघडा, नाकारलेला की वापरलेला ते दिसते.')],
  [L('Agree the deal','व्यवहार ठरवा'),L('Pay and collect directly. The farmer records the sale.','पैसे व माल थेट द्या-घ्या. विक्री शेतकरी नोंदवतो.')]],
 gp:()=>[[L('See what is waiting','काय बाकी आहे ते पहा'),L('Start with To do today.','“आजची कामे” पासून सुरू करा.')],
  [L('Check buyers and lots','खरेदीदार व लॉट तपासा'),L('Approve or reject buyers. Hide a lot that has a problem.','खरेदीदार मंजूर करा किंवा नाकारा. अडचण असलेला लॉट लपवा.')],
  [L('Help a farmer','शेतकऱ्याला मदत करा'),L('With their consent, list produce for them.','त्यांच्या संमतीने त्यांचा माल नोंदवा.')],
  [L('Take the report','अहवाल घ्या'),L('Export shows village totals without names.','निर्यातीत नावांशिवाय गावाची बेरीज मिळते.')]],
 admin:()=>[[L('Check market prices','बाजारभाव तपासा'),L('Every market should say fresh.','प्रत्येक बाजारासमोर “ताजा” दिसायला हवे.')],
  [L('Look at rows with errors','चुकीच्या ओळी पहा'),L('Wrong prices are set aside and never shown.','चुकीचे भाव वेगळे ठेवले जातात, दाखवले जात नाहीत.')],
  [L('Give roles','भूमिका द्या'),L('Every role needs a reason.','प्रत्येक भूमिकेसाठी कारण लागते.')],
  [L('See who did what','कोणी काय केले ते पहा'),L('Audit history lists every action.','लेखापरीक्षण इतिहासात प्रत्येक कृती दिसते.')]]};
const guide=()=>`<section class="card guide" aria-labelledby="gdT"><div class="gh"><h2 id="gdT">${L('How it works','हे कसे चालते')}</h2><button class="btn sm alt" data-a="guideOff">${L('Got it','समजले')}</button></div><ol>${GUIDE[S.role]().map(([h,p],i)=>`<li><i aria-hidden="true">${dig(i+1)}</i><div><b>${h}</b><span>${p}</span></div></li>`).join('')}</ol></section>`;

let curR='',lastLang='';
function render(focus){
 let r=location.hash.slice(1)||'markets';if(!ROUTES[r])r='markets';
 document.documentElement.lang=S.lang==='mr'?'mr':'en';
 $('#top').innerHTML=top(r);$('#util').innerHTML=util();
 if(lastLang!==S.lang){$('#tick').innerHTML=tick();lastLang=S.lang}
 $('#bnav').innerHTML=bnav(r);
 const m=$('#main'),moved=r!==curR;
 if(moved)opened={};
 m.className=moved?'anim':'';
 const body=(S.offline?`<div class="banner warn" role="status">⚡ ${t('Offline, showing saved data')} · ${L('Private offers and sales need a connection. New listings wait as pending drafts.','खाजगी ऑफर व विक्रीसाठी इंटरनेट लागते. नवीन नोंदी प्रलंबित मसुदा म्हणून थांबतील.')}</div>`:'')+
  (S.assist&&S.role==='gp'?`<div class="banner info">🤝 ${L('Assisting','मदत करत आहे')} <b>${esc(un(S.assist.f))}</b> · ${L('entered by','नोंद करणारे')}: ${esc(un(S.user))} <button class="btn sm alt" data-a="endAssist">${L('End assistance','मदत संपवा')}</button></div>`:'')+
  (waiting()&&['markets','sell','my-lots'].includes(r)?`<div class="banner ok" role="status">${L(`${waiting()} ${waiting()===1?'quote is':'quotes are'} waiting for you`,`${dig(waiting())} दर तुमची वाट पाहत ${waiting()===1?'आहे':'आहेत'}`)} <a class="btn sm" href="#offers">${L('See quotes','दर पहा')} →</a></div>`:'')+
  (GUIDE[S.role]&&r===MAIN[S.role]&&!S.guide[S.role]?guide():'')+
  (allowed(r)?V[r]():V_denied(r));
 m.innerHTML=`<div class="enter">${body}</div>`;
 if(moved){curR=r;if(focus!==false)window.scrollTo(0,0);reveal(m);countUp(m)}
 after(r);save();}
const RM=matchMedia('(prefers-reduced-motion: reduce)');let revIO;
function reveal(m){if(RM.matches||!('IntersectionObserver' in window))return;document.documentElement.classList.add('rv-on');if(revIO)revIO.disconnect();
 revIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revIO.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 m.querySelectorAll('.enter>.hero3d,.enter>.hero,.enter>.fbar,.enter>.grid>*,.enter>section,.enter>.offer,.enter>.empty').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=Math.min(i,6)*70+'ms';revIO.observe(el)})}
/* totals count up once when a screen opens */
function countUp(m){if(RM.matches)return;m.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count;if(!to)return;const t0=performance.now();
 const step=now=>{const k=Math.max(0,Math.min(1,(now-t0)/900));el.textContent=nf(Math.round(to*(1-(1-k)**3)*100)/100);if(k<1)requestAnimationFrame(step)};el.textContent=nf(0);requestAnimationFrame(step)})}
const show=(h)=>{$('#modc').innerHTML=h;const md=$('#mod');md.hidden=false;md._ret=document.activeElement;setTimeout(()=>{const f=md.querySelector('input,select,textarea,button');f&&f.focus()},30)};
const hide=()=>{const md=$('#mod');md.hidden=true;md._ret&&md._ret.focus&&md._ret.focus()};
/* "Are you sure?" popup. The safe answer comes first, so it holds the focus and Enter never confirms by accident */
const ask=({title,body,note,no,yes,act,v})=>show(`<div class="ask"><span class="askic" aria-hidden="true">!</span><h2 id="mt">${title}</h2><p>${body}</p>${note?`<div class="banner warn">${note}</div>`:''}<div class="row"><button class="btn alt" data-a="close">${no}</button><button class="btn danger" data-a="${act}" data-v="${v}">${yes}</button></div></div>`);
let tt;const toast=msg=>{$('#live').textContent=msg;let x=$('.toast');if(!x){x=document.createElement('div');x.className='toast';document.body.appendChild(x)}x.textContent=msg;clearTimeout(tt);tt=setTimeout(()=>x.remove(),3600)};

/* ---------- S01 markets ---------- */
const fresh=m=>S.feeds[m].st;
/* ---------- bar chart helpers ---------- */
const cube=(h,col,label,cap,dl)=>`<div class="cub" style="--h:${h}px;--c:${col};--dl:${dl||0}s" title="${esc(cap)}"><em class="num">${label}</em><i class="fr"></i><s>${cap}</s></div>`;
const stage=(groups,sm,aria)=>`<div class="stage${sm?' sm':''}" role="img" aria-label="${esc(aria)}"><div class="bars3d">${groups.join('')}</div></div>`;
/* More of the village's day under its balance: today's activity and a price check. */
function villageMore(c){
 const gp=S.gp,a=S.act[gp+'|'+c]||{lots:0,farmers:0,reqs:0,buyers:0,sales:0,ask:null,rate:null},b=bal(gp,c,TODAY),tm_=bal(gp,c,addD(TODAY,1));
 const tile=(k,v,s)=>`<div class="vt"><span>${k}</span><b class="num">${v}</b><small>${s}</small></div>`;
 let h=`<div class="vts">${tile(t('Open lots'),nf(a.lots),L(`from ${a.farmers} farmer${a.farmers===1?'':'s'}`,`${dig(a.farmers)} शेतकऱ्यांकडून`))}${tile(L('Buyer requests','खरेदी मागण्या'),nf(a.reqs),L(`from ${a.buyers} buyer${a.buyers===1?'':'s'}`,`${dig(a.buyers)} खरेदीदारांकडून`))}${tile(L('Sold today','आज विक्री'),nf(b.sold)+' '+t('q'),L('confirmed sales','निश्चित विक्री'))}${tile(L('Tomorrow','उद्या'),nf(tm_.s)+' '+t('q'),L(`listed · ${nf(tm_.d)} q wanted`,`नोंद · मागणी ${nf(tm_.d)} क्विंटल`))}</div>`;
 const ok=mkFor(c).filter(m=>ref(c,m)).sort((x,y)=>ref(c,y)-ref(c,x)),hm=refMk(c,gp),best=ok[0];
 const pr=[[L('Home market','स्थानिक बाजार')+' · '+mkShort(hm),ref(c,hm)],best!==hm&&[L('Best price','सर्वाधिक भाव')+' · '+mkShort(best),ref(c,best)],a.rate&&[L('Average sale price, 7 days','सरासरी विक्री भाव, ७ दिवस'),a.rate]].filter(Boolean);
 h+=`<div class="vh"><h3>${L('Price check','भाव तुलना')}</h3><span class="muted small">₹ ${t('per quintal')}</span></div><dl class="vp">${pr.map(([k,v])=>`<div><dt>${k}</dt><dd class="num">${rs(v)}</dd></div>`).join('')}</dl>`;
 return h}
function V_markets(){
 const c=S.crop,g=S.grade,d=S.date;
 const rows=[];for(const m of homeFirst(MKS))for(const gg of['A','B']){const p=price(c,m,gg,d);if(p||(gg===g&&mkFor(c).includes(m)))rows.push({m,g:gg,p,cmp:gg===g})}
 const cmp=rows.filter(x=>x.cmp&&x.p&&x.p.mod);
 let head;
 if(cmp.length>=2){const so=[...cmp].sort((x,y)=>y.p.mod-x.p.mod),a=so[0],b=so.find(x=>x.m===home()&&x!==a)||so[so.length-1];const df=a.p.mod-b.p.mod;head=df===0?L(`${pn(c)}: both markets pay ${rs(a.p.mod)} today`,`${pn(c)}: दोन्ही बाजारात आज ${rs(a.p.mod)}`):L(`${t(MK[a.m]).replace(' APMC','')} pays ${rs(df)} more per quintal for ${pn(c).toLowerCase().replace('nagpur','Nagpur')} today`,`${t(MK[a.m])} आज ${pn(c)}साठी क्विंटलमागे ${rs(df)} जास्त देते`)}
 else if(cmp.length===1)head=L(`Only ${t(MK[cmp[0].m])} has a Grade ${g} ${pn(c).toLowerCase().replace('nagpur','Nagpur')} rate`,`फक्त ${t(MK[cmp[0].m])} कडे ${pn(c)} प्रत ${g} चा भाव आहे`);
 else head=t('Price unavailable');
 const b=bal(S.gp,c,TODAY),mx=Math.max(b.d,b.s,1);
 const days=[...Array(7)].map((_,i)=>addD(TODAY,i-6)).reverse();
 const pa=S.role==='visitor'||S.role==='farmer'?{h:S.role==='farmer'?'#sell':'#sign-in',l:t('List produce'),i:'+'}:{h:'#'+MAIN[S.role],l:t(NAMES[MAIN[S.role]]),i:'→'};
 const prow=x=>{const p=x.p,m=x.m,st=p?(p.closed?'closed':p.missing||!p.mod?'unavailable':fresh(m)):'unavailable';
  const src=p&&p.mod?`<div class="small muted">${esc(p.src)} · ${dl(p.d)} ${dig(2026)}</div>`:'';
  const lab=`<td class="mk" data-l="${t('Market')}">${t(MK[m]).replace(' APMC','').replace(' बाजार समिती','')}${x.cmp?'':` <span class="stamp">${t('Not comparable')}: ${t('Grade')} ${x.g}</span>`}${src}</td>`;
  if(!p||!p.mod)return `<tr class="${x.cmp?'':'nc'}">${lab}<td colspan="3" data-l="${t('Modal price')}"><b>${t('Price unavailable')}</b><div class="small muted">${p&&p.closed?L('Market closed this day. No price is shown as zero.','या दिवशी बाजार बंद. भाव शून्य दाखवला जात नाही.'):L('No approved observation for this day.','या दिवसाची मंजूर नोंद नाही.')}</div></td><td data-l="${t('Freshness')}"><span class="pill ${st}">${t(st)}</span></td></tr>`;
  return `<tr class="${x.cmp?'':'nc'}">${lab}<td class="r num" data-l="${t('Min')}">${rs(p.min)}</td><td class="r num pm" data-l="${t('Modal price')}">${rs(p.mod)}</td><td class="r num" data-l="${t('Max')}">${rs(p.max)}</td><td data-l="${t('Freshness')}"><span class="pill ${st}">● ${t(st)}</span></td></tr>`};
 const myLots=S.role==='farmer'?S.lots.filter(l=>l.own===S.user).map(l=>l.id):[];
 const oq=S.quotes.find(x=>myLots.includes(x.lot)&&x.st==='open'&&x.exp>NOW);
 let offer='';
 if(oq){const q=oq.kg/100,gross=Math.round(q*oq.rate*100)/100,cs=norm(S.costs[oq.id]??''),net=cs===''||!(+cs>=0)?null:gross-+cs;
  offer=`<section class="offer"><div class="og"><span class="t">${t('My offer')}</span><span class="n">${oq.terms==='farm'?t('Farm pickup'):t('Delivered to market')} ${L('for','साठी')} ${qq(oq.kg)}</span>
  <span class="r num">${rs(oq.rate)} / ${t('q')}</span><span class="n num">${net==null?`${rs(gross)} ${L('gross · enter costs to estimate','एकूण · अंदाजासाठी खर्च भरा')}`:`${rs(net)} ${L('estimated after costs','खर्चानंतर अंदाजे')}`}</span>
  <span class="muted" style="grid-column:1/-1">${L(`Valid until ${tm(oq.exp)} IST.`,`${tm(oq.exp)} IST पर्यंत वैध.`)} ${oq.terms==='farm'?L('Buyer covers collection.','उचल खरेदीदार करेल.'):''} ${L('No sale recorded.','विक्री नोंदलेली नाही.')}</span></div>
  <a class="btn alt" href="#offers" data-a="cmpLot" data-v="${oq.lot}">${t('Compare proceeds')}</a></section>`}
 const chartMk=mkFor(c).filter(m=>ref(c,m)).sort((x,y)=>tmk().includes(y)-tmk().includes(x)||ref(c,y)-ref(c,x));
 return `<section class="hero3d"><div><span class="kicker">${t('Market prices')} · ${t(GPS[S.gp])}</span><h1>${esc(head)}</h1><p>${L('Compare like with like: same crop, grade, unit and trading day. Each rate shows its APMC source and freshness.','तुलना समान गोष्टींची: तेच पीक, प्रत, एकक आणि व्यवहार दिवस. प्रत्येक भावासोबत बाजार समितीचा स्रोत आणि ताजेपणा दिसतो.')}</p>
  <div class="kpis"><a class="kp d" href="#balance"><span>${t('Buyer demand')}</span><b class="num"><span data-count="${b.d}">${nf(b.d)}</span> ${t('q')}</b></a><a class="kp s" href="#balance"><span>${t('Listed supply')}</span><b class="num"><span data-count="${b.s}">${nf(b.s)}</span> ${t('q')}</b></a><a class="kp w" href="#balance"><span>${t('Gap')}</span><b class="num">${b.g>0?'+':''}${nf(b.g)} ${t('q')}</b></a></div></div>
  ${(()=>{const ok=rows.filter(x=>x.cmp&&x.p&&x.p.mod);if(!ok.length)return `<div class="empty"><b>${t('Price unavailable')}</b></div>`;
   const so=[...ok].sort((x,y)=>y.p.mod-x.p.mod);let pick=so.slice(0,4);const hm=so.find(x=>x.m===home());if(hm&&!pick.includes(hm))pick.push(hm);pick=homeFirst(MKS).map(m=>pick.find(x=>x.m===m)).filter(Boolean);
   const mods=pick.map(x=>x.p.mod),lo=Math.min(...mods)*.8,hi=Math.max(...mods),H=v=>Math.round(30+(v-lo)/((hi-lo)||1)*150),best=so[0].m;
   const gs=pick.map((x,gi)=>`<div class="grp">${cube(H(x.p.mod),x.m===home()?'var(--dem)':'var(--sup)',`<small>${mkShort(x.m)}</small>${rs(x.p.mod)}`,t('Modal price'),gi*.1).replace('class="cub"',x.m===best?'class="cub top"':'class="cub"').replace('<em class="num">',x.m===best?`<b class="bdg">▲ ${L('Best price','सर्वाधिक भाव')}</b><em class="num">`:'<em class="num">')}</div>`);
   return `<div>${stage(gs,0,pick.map(x=>`${t(MK[x.m])} ${t('Modal price')} ${rs(x.p.mod)}`).join('. '))}<div class="legend3d"><span><i style="background:var(--sup)"></i>${L('Best price','सर्वाधिक भाव')}</span><span><i style="background:var(--dem)"></i>${L('Home market','स्थानिक बाजार')}</span><span>${t('Top markets by modal price')} · ₹ / ${t('q')} · ${pn(c)} · ${t('Grade')} ${g}</span></div></div>`})()}
 </section>
 <div class="fbar" role="group" aria-label="Filters">
  <label class="f" for="fGp">${t('Village')}<select id="fGp" class="inp" data-c="gp">${Object.keys(GPS).map(k=>`<option value="${k}" ${S.gp===k?'selected':''}>${t(GPS[k])}</option>`).join('')}</select></label>
  <label class="f" for="fCrop">${t('Crop and variety')}<select id="fCrop" class="inp" data-c="crop">${CROPS.map(k=>`<option value="${k}" ${c===k?'selected':''}>${pn(k)}</option>`).join('')}</select></label>
  <label class="f" for="fGr">${t('Grade')}<select id="fGr" class="inp" data-c="grade">${['A','B'].map(k=>`<option value="${k}" ${g===k?'selected':''}>${k}</option>`).join('')}</select></label>
  <label class="f" for="dSel">${t('Trade date')}<select id="dSel" class="inp" data-c="date">${days.map(x=>`<option value="${x}" ${x===d?'selected':''}>${WD[S.lang][wd(x)]}, ${dl(x)} ${dig(2026)}</option>`).join('')}</select></label>
  <div class="fact"><a class="btn" href="${pa.h}">${pa.i} ${pa.l}</a><button class="btn alt sm" data-a="resetF" title="${L('Reset filters','फिल्टर रीसेट')}">↺<span class="sr">${L('Reset filters','फिल्टर रीसेट')}</span></button></div>
 </div>
 <div class="grid g75">
  <section class="card"><div class="ch"><h2>${t('APMC prices')}</h2><span class="muted" style="font-size:18px">₹ ${t('per quintal')}</span></div>
   <div class="scroll"><table class="ptab stack"><caption class="sr">${t('APMC prices')} · ${pn(c)} · ${t('Grade')} ${g} · ${dl(d)}</caption><thead><tr><th>${t('Market')}</th><th class="r">${t('Min')}</th><th class="r">${t('Modal price')}</th><th class="r">${t('Max')}</th><th>${t('Freshness')}</th></tr></thead>
   <tbody>${few(rows.filter(x=>x.cmp).sort((x,y)=>(y.m===home())-(x.m===home())||(y.p&&y.p.mod||0)-(x.p&&x.p.mod||0)),'mk',5).map(prow).join('')}${opened.mk?rows.filter(x=>!x.cmp).map(prow).join(''):''}</tbody></table></div>${moreBtn('mk',rows.length,5,['markets','बाजार'])}
   <p class="muted" style="margin-top:16px">${L('Simulated APMC feed.','नमुना बाजार समिती स्रोत.')} ${L('Updated at','अद्ययावत')} ${dig(S.feeds[home()].chk)} IST${Object.values(S.feeds).some(f=>f.st==='delayed')?' · '+L('Pune update window missed','पुणे अद्यतन वेळ चुकली'):''}. ${t('Reference only. A rate carries no guarantee of sale.')}</p>
   ${opened.mk&&rows.some(x=>!x.cmp)?`<p class="muted small">${L('Rows marked “Not comparable” use a different grade, so they are left out of the comparison.','“तुलना करता येत नाही” अशा ओळी वेगळ्या प्रतीच्या आहेत, म्हणून तुलनेतून वगळल्या.')}</p>`:''}</section>
  <section class="card vcard"><div class="ch"><h2>${t('Village balance')}</h2><span class="muted">${pn(c)} · ${t(GPS[S.gp])} · ${dl(TODAY)}</span></div>
   <div role="img" aria-label="${t('Buyer demand')} ${nf(b.d)} ${t('q')}, ${t('Listed supply')} ${nf(b.s)} ${t('q')}. ${esc(gapSay(b))}">
   ${[['Buyer demand',b.d,'var(--dem)'],['Listed supply',b.s,'var(--sup)']].map(([k,v,col])=>`<div class="vb"><div class="hd"><span>${t(k)}</span><b class="num">${nf(v)} ${t('q')}</b></div><div class="tr"><i style="width:${(v/mx*100).toFixed(1)}%;background:${col}"></i></div></div>`).join('')}</div>
   <div class="gapbox ${b.g===0?'eq':''}">${esc(gapSay(b))}</div>
   <p class="muted small" style="margin-top:12px">${t('Portal activity only. Figures count open, unexpired listings and buyer requests.')} <a href="#balance">${t('Demand & supply')} →</a></p>${villageMore(c)}</section>
 </div>
 ${offer}
 <section class="card" style="margin-top:24px"><div class="row" style="justify-content:space-between"><h2>${t('Trend of modal price')}</h2><div class="row"><span class="seg">${[7,30].map(k=>`<button class="${S.range===k?'on':''}" data-a="range" data-v="${k}">${t(k+' days')}</button>`).join('')}</span><button class="btn sm alt" data-a="tbl">${S.tbl?t('Show chart'):t('Show table')}</button></div></div>
 <div class="mchips" role="group" aria-label="${t('Markets on chart')}">${few(chartMk,'tc',6).map(m=>{const on=tmk().includes(m);return `<button class="chip ${on?'on':''}" data-a="tm" data-v="${m}" aria-pressed="${on}"><i style="background:${MCOL[m]}"></i>${mkShort(m)} <b class="num">${rs(ref(c,m))}</b></button>`}).join('')}${moreBtn('tc',chartMk.length,6,['markets','बाजार'])}</div>
 <p class="muted small">${L('Gaps mean the market was closed or no approved rate exists. They are never filled in.','रिकाम्या जागा म्हणजे बाजार बंद किंवा मंजूर भाव नाही. त्या भरल्या जात नाहीत.')}</p>
 ${S.tbl?trendTable():`<svg class="chart" id="trend" role="img" aria-label="${t('Trend of modal price')}"></svg>`}</section>
 <p class="muted small" style="margin-top:16px">✱ ${t('Simulated data')}: ${L(`${MKS.length} APMC feeds, fixed demo clock. Reference only. A rate carries no guarantee of sale.`,`${dig(MKS.length)} बाजार समिती नमुना स्रोत, स्थिर डेमो घड्याळ. केवळ संदर्भ. भावाने विक्रीची हमी मिळत नाही.`)}</p>`;}
const tDays=()=>[...Array(S.range)].map((_,i)=>addD(S.date,i-S.range+1));
const tmk=()=>{const ok=mkFor(S.crop);let a=(S.tm||[]).filter(m=>ok.includes(m));if(a.length)return a;
 /* nothing picked yet: the home market and the best-paying one */
 const best=ok.filter(m=>ref(S.crop,m)).sort((x,y)=>ref(S.crop,y)-ref(S.crop,x))[0];return [...new Set([refMk(S.crop),best].filter(Boolean))]};
function trendTable(){return `<div class="scroll"><table><thead><tr><th>${t('Date')}</th>${tmk().map(m=>`<th class="r">${t(MK[m])}</th>`).join('')}</tr></thead><tbody>${tDays().reverse().map(d=>`<tr><td>${WD[S.lang][wd(d)]}, ${dl(d)}</td>${tmk().map(m=>{const p=price(S.crop,m,S.grade,d);return `<td class="r">${p&&p.mod?rs(p.mod):p&&p.closed?t('closed'):t('unavailable')}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
function drawTrend(){const svg=$('#trend');if(!svg)return;const W=svg.clientWidth||600,H=270,pl=58,pr=110,pt=16,pb=32;
 const days=tDays(),ser=Object.fromEntries(tmk().map(m=>[m,[]]));for(const m in ser)ser[m]=days.map(d=>{const p=price(S.crop,m,S.grade,d);return p&&p.mod?p.mod:null});
 const all=Object.values(ser).flat().filter(v=>v!=null);
 if(!all.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle">${t('Price unavailable')}</text>`;return}
 let lo=Math.min(...all),hi=Math.max(...all);const pad=(hi-lo)*.15||50;lo-=pad;hi+=pad;
 const x=i=>pl+(W-pl-pr)*(days.length===1?.5:i/(days.length-1)),y=v=>pt+(H-pt-pb)*(1-(v-lo)/(hi-lo));
 let h='';for(let k=0;k<=4;k++){const v=lo+(hi-lo)*k/4;h+=`<line x1="${pl}" x2="${W-pr+10}" y1="${y(v)}" y2="${y(v)}" stroke="var(--rule)"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end">${rs(r10(v))}</text>`}
 const step=Math.ceil(days.length/(W<500?4:7));days.forEach((d,i)=>{if(i%step===0||i===days.length-1)h+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${dl(d)}</text>`;
  const p=price(S.crop,tmk()[0],S.grade,d);if(p&&p.closed)h+=`<rect x="${x(i)-5}" y="${pt}" width="10" height="${H-pt-pb}" fill="var(--ink2)" opacity=".12"/>`});
 const col=MCOL,nser=Object.keys(ser).length;
 for(const m in ser){let dpath='',pen=false;ser[m].forEach((v,i)=>{if(v==null){pen=false;return}dpath+=(pen?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1);pen=true});
  h+=`<path d="${dpath}" fill="none" stroke="${col[m]}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" class="ln"/>`;
  ser[m].forEach((v,i)=>{if(v!=null)h+=`<circle cx="${x(i)}" cy="${y(v)}" r="${days.length>10?3:5}" fill="var(--panel)" stroke="${col[m]}" stroke-width="2.5"><title>${t(MK[m])} ${dl(days[i])}: ${rs(v)}</title></circle>`});
  let li=ser[m].length-1;while(li>0&&ser[m][li]==null)li--;if(ser[m][li]!=null&&nser<=2)h+=`<text class="lab" x="${x(li)+10}" y="${y(ser[m][li])+(m===Object.keys(ser)[0]?14:-6)}" style="fill:${col[m]}">${mkShort(m)} ${rs(ser[m][li])}</text>`}
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h;
 svg.querySelectorAll('.ln').forEach(p=>{const len=p.getTotalLength();if(RM.matches||!$('#main').classList.contains('anim'))return;p.style.strokeDasharray=len;p.style.strokeDashoffset=len;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.2s ease';p.style.strokeDashoffset=0});}

/* ---------- S02 balance ---------- */
function sacks(q,x0,col,drop){const pos=[[-51,0],[-17,0],[17,0],[51,0],[-34,-30],[0,-30],[34,-30],[-17,-60],[17,-60],[0,-90]];const n=Math.min(pos.length,Math.max(0,Math.ceil(q/5)));let h='';
 for(let i=0;i<n;i++){const[dx,dy]=pos[i];h+=`<g transform="translate(${x0+dx},${146+dy})"><g class="${drop&&i>=n-drop?'drop':''}" style="animation-delay:${drop?(i-(n-drop))*0.12:0}s"><path d="M-17 0Q-20-20-9-27L9-27Q20-20 17 0Z" fill="${col}"/><path d="M-7-27L-5-33L5-33L7-27" fill="${col}"/><path d="M-9-13h18" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></g></g>`}return h}
const actCrops=(gp,day,c)=>CROPS.filter(k=>{if(k===c)return true;const x=bal(gp,k,day);return x.d||x.s});
function V_balance(){
 const day=S.bday,c=S.bcrop,b=bal(S.gp,c,day),key=S.gp+c+day,pv=S.prev[key]||{d:b.d,s:b.s};
 const mx=Math.max(b.d,b.s,1),ang=Math.max(-15,Math.min(15,-(b.g)/mx*15));
 const pang=Math.max(-15,Math.min(15,-(pv.d-pv.s)/Math.max(pv.d,pv.s,1)*15));
 S._ang={from:pang,to:ang};S.prev[key]={d:b.d,s:b.s};
 const drop=S.just&&S.justKey===key?Math.max(1,Math.ceil(b.s/5)-Math.ceil(pv.s/5)):0;
 const empty=b.d===0&&b.s===0;
 return `<div class="hero"><div><span class="kicker">${t('Demand & supply')} · ${t(GPS[S.gp])}</span><h1>${esc(gapSay(b))}</h1><p>${t('Portal activity only. Figures count open, unexpired listings and buyer requests.')} ${L('Drafts, withdrawn, hidden and expired entries are excluded.','मसुदे, मागे घेतलेल्या, लपवलेल्या व मुदत संपलेल्या नोंदी वगळल्या.')}</p></div></div>
 <div class="filters"><span class="chips10">${actCrops(S.gp,day,c).map(k=>`<button class="chip ${c===k?'on':''}" data-a="bcrop" data-v="${k}" aria-pressed="${c===k}"><i style="background:${PR[k].c}"></i>${pn(k)}</button>`).join('')}</span>
 <span class="seg">${[TODAY,addD(TODAY,1)].map((d,i)=>`<button class="${day===d?'on':''}" data-a="bday" data-v="${d}">${i?t('Tomorrow'):t('Today')} · ${dl(d)}</button>`).join('')}</span></div>
 <div class="grid g75">
 <section class="card"><div class="vs"><div class="d"><div class="small">${t('Demand')}</div><div class="big num" data-from="${pv.d}" data-to="${b.d}">${nf(b.d)}</div><div class="small">${t('q')}</div></div><div class="x">VS</div><div class="s"><div class="small">${t('Supply')}</div><div class="big num" data-from="${pv.s}" data-to="${b.s}">${nf(b.s)}</div><div class="small">${t('q')}</div></div></div>
 ${empty?`<div class="empty" style="margin-top:18px"><b>${t('No matching records')}</b>${L('The data source is working. Nobody has listed or requested this crop for this day yet.','माहिती स्रोत चालू आहे. या दिवसासाठी अजून कोणी नोंद किंवा मागणी केलेली नाही.')}</div>`:
 `<svg class="scale" viewBox="0 -20 600 320" role="img" aria-label="${esc(gapSay(b))}"><defs><linearGradient id="wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--ctl)"/><stop offset="1" stop-color="var(--ink2)"/></linearGradient></defs>
  <ellipse cx="300" cy="284" rx="230" ry="10" fill="var(--ink)" opacity=".06"/>
  <path d="M300 156L256 282H344Z" fill="var(--ink2)" opacity=".85"/>
  <g id="beam" style="transform:rotate(${pang}deg)"><rect x="40" y="146" width="520" height="14" rx="7" fill="url(#wood)"/>
  <rect x="48" y="140" width="144" height="8" rx="3" fill="var(--dem)"/><rect x="408" y="140" width="144" height="8" rx="3" fill="var(--sup)"/>
  <g transform="translate(0,-6)">${sacks(b.d,120,'var(--dem)',0)}${sacks(b.s,480,'var(--sup)',drop)}</g></g>
  <circle cx="300" cy="153" r="9" fill="var(--surface)" stroke="var(--ink2)" stroke-width="3"/></svg>`}
 <p class="say">${b.g>0?'↙ ':b.g<0?'↘ ':'⇔ '}${t('Gap')}: <span class="num">${b.g>0?'+':''}${nf(b.g)} ${t('q')}</span></p><p class="muted small">${L('Gap = demand − supply. Positive means buyers want more.','फरक = मागणी − पुरवठा. धन म्हणजे खरेदीदारांना जास्त हवे.')} ${t('Sold')}: <b>${nf(b.sold)} ${t('q')}</b></p></section>
 <section class="card"><h2>${pn(c)} · ${t(GPS[S.gp])}</h2>
  ${(()=>{const xs=actCrops(S.gp,day,c).slice(0,6).map(k=>[k,bal(S.gp,k,day)]),m=Math.max(1,...xs.flatMap(([,x])=>[x.d,x.s])),H=v=>Math.round(6+v/m*130);
   return stage(xs.map(([k,x],gi)=>`<div class="grp" style="${k===c?'':'opacity:.45'}">${cube(H(x.d),'var(--dem)',nf(x.d),t('Demand'),gi*.12)}${cube(H(x.s),'var(--sup)',nf(x.s),t('Supply'),gi*.12+.08)}<a class="gc" href="#balance" data-a="bcrop" data-v="${k}">${pn(k)}</a></div>`),1,xs.map(([k,x])=>`${pn(k)}: ${t('Demand')} ${nf(x.d)}, ${t('Supply')} ${nf(x.s)} ${t('q')}`).join('. '))})()}
  <div class="bars" role="img" aria-label="${t('Demand')} ${nf(b.d)} ${t('q')}, ${t('Supply')} ${nf(b.s)} ${t('q')}">${[['Demand',b.d,'var(--dem)'],['Supply',b.s,'var(--sup)']].map(([k,v,col])=>`<div class="bar"><span>${t(k)}</span><div class="tr"><b style="width:${(v/mx*100).toFixed(1)}%;background:${col}"></b></div><span class="num">${nf(v)} ${t('q')}</span></div>`).join('')}</div>
  <div class="scroll" style="margin-top:18px"><table><caption class="sr">${t('Balance')}</caption><thead><tr><th>${t('Crop')}</th><th class="r">${t('Demand')}</th><th class="r">${t('Supply')}</th><th class="r">${t('Gap')}</th></tr></thead><tbody>
  ${few(actCrops(S.gp,day,c),'bt',6).map(k=>{const x=bal(S.gp,k,day);return `<tr><td><button class="chip mini ${k===c?'on':''}" data-a="bcrop" data-v="${k}" style="min-height:40px"><i style="background:${PR[k].c}"></i>${pn(k)}</button></td><td class="r">${nf(x.d)}</td><td class="r">${nf(x.s)}</td><td class="r"><b>${x.g>0?'+':''}${nf(x.g)}</b></td></tr>`}).join('')}</tbody></table></div>${moreBtn('bt',actCrops(S.gp,day,c).length,6,['crops','पिके'])}
  <p class="muted small" style="margin-top:12px">${L('Other villages are never mixed in. Switch village in the top bar.','इतर गावांची माहिती मिसळली जात नाही. वरच्या पट्टीत गाव बदला.')}</p>
  ${S.role==='farmer'?`<a class="btn" href="#sell" style="margin-top:8px">${ic('sell')} ${t('List produce')}</a>`:S.role==='visitor'?`<a class="btn gold" href="#sign-in" style="margin-top:8px">${L('Sign in to list or buy','नोंद किंवा खरेदीसाठी साइन इन')}</a>`:''}
 </section></div>
 <p class="muted small" style="margin-top:16px">✱ ${t('Simulated data')}. ${L('Fictional identities, fixed clock 10:00 IST.','काल्पनिक ओळखी, स्थिर वेळ १०:०० IST.')}</p>`;}

/* ---------- S03 sign-in ---------- */
let sg={u:null,step:1,err:''};
function V_signin(){
 const ids=Object.keys(USERS);
 if(sg.step===1)return `<div class="hero"><div><span class="kicker">${t('Sign in')}</span><h1>${L('Who is using the portal?','पोर्टल कोण वापरत आहे?')}</h1><p>${L('Visitors can read prices and village totals without signing in. Pick a fictional test identity to publish, quote or review private records.','अभ्यागत साइन इन न करता भाव व गावाची बेरीज पाहू शकतात. नोंद, दर किंवा खाजगी नोंदी पाहण्यासाठी काल्पनिक चाचणी ओळख निवडा.')}</p></div></div>
 <div class="ids">${ids.map(k=>{const u=USERS[k];return `<button class="card id ${S.user===k?'on':''}" data-a="pick" data-v="${k}"><span class="av ${u.role}">${k}</span><b style="font-size:16px">${esc(un(k))}</b><span>${t(ROLE[u.role])}</span><span class="small muted">${u.ph} · ${u.gps.slice(0,3).map(g=>t(GPS[g])).join(', ')}${u.gps.length>3?' +'+dig(u.gps.length-3):''}</span></button>`}).join('')}</div>
 ${S.user?`<div class="row" style="margin-top:24px"><button class="btn bad" data-a="signout">${t('Sign out')}</button></div>`:''}`;
 const u=USERS[sg.u];
 return `<div class="hero"><div><span class="kicker">${t('Phone verification')}</span><h1>${esc(un(sg.u))}</h1><p>${L('We sent a one-time code to','एकदा वापरायचा कोड पाठवला:')} <b>${u.ph}</b>. ${L('Demo code','डेमो कोड')}: <b>${dig('123456')}</b></p></div></div>
 <form class="card" id="otpF" style="max-width:520px" novalidate><label class="f" for="otp">${t('Verification code')}<input class="inp" id="otp" inputmode="numeric" autocomplete="one-time-code" aria-invalid="${!!sg.err}" aria-describedby="otpE"></label><div class="err" id="otpE" role="alert">${esc(sg.err)}</div>
 <label class="row" style="margin:14px 0;font-weight:600"><input type="checkbox" id="terms" style="width:24px;height:24px"> ${t('I accept the demo terms and privacy notice')}</label>
 <div class="row"><button class="btn" type="submit">${t('Continue')}</button><button class="btn alt" type="button" data-a="sgback">${t('Cancel')}</button></div></form>`;}

/* ---------- S04 sell ---------- */
let sf={pr:'ON',qty:'12',unit:'q',day:TODAY,exp:'23:59',ask:'',notes:'',photo:''};
function sellCheck(){const e={};const raw=norm(sf.qty);
 if(raw===''){e.qty=L('Enter a quantity.','प्रमाण भरा.')}else if(!/^\d+(\.\d+)?$/.test(raw))e.qty=L('Use digits only, for example 12 or 12.5.','फक्त अंक वापरा, उदा. १२ किंवा १२.५.');
 else{const v=+raw,dp=(raw.split('.')[1]||'').length;if(v<=0)e.qty=L('Quantity must be more than zero.','प्रमाण शून्यापेक्षा जास्त हवे.');else if(sf.unit==='q'&&dp>4)e.qty=L('Up to 4 decimals in quintals.','क्विंटलमध्ये जास्तीत जास्त ४ दशांश.');else if(sf.unit==='kg'&&dp>2)e.qty=L('Up to 2 decimals in kg.','किलोमध्ये जास्तीत जास्त २ दशांश.');else if((sf.unit==='q'?v*100:v)>50000)e.qty=L('The village limit is 500 q per listing.','गावाची मर्यादा प्रति नोंद ५०० क्विंटल.');}
 if(!sf.exp)e.exp=L('Enter a valid expiry time.','योग्य मुदत वेळ भरा.');else if(sf.day+'T'+sf.exp<=NOW)e.exp=L('Expiry must be later than now.','मुदत आत्तानंतरची हवी.');
 const a=norm(sf.ask);if(a!==''&&!(/^\d+(\.\d{1,2})?$/.test(a)&&+a>0))e.ask=L('Enter a positive rate with at most 2 decimals, or leave it blank.','धन दर (२ दशांश पर्यंत) भरा किंवा रिकामे ठेवा.');
 if(/(\d[\s-]?){8,}|@/.test(norm(sf.notes)))e.notes=L('Remove phone numbers or emails from public notes.','सार्वजनिक टीपेतून फोन नंबर किंवा ईमेल काढा.');
 if(sf.notes.length>250)e.notes=L('Keep notes under 250 characters.','टीप २५० अक्षरांच्या आत ठेवा.');
 const kg=e.qty?0:Math.round((sf.unit==='q'?+raw*100:+raw)*100)/100;return{e,kg}}
function V_sell(){
 const {e,kg}=sellCheck(),b=bal(S.gp,sf.pr,sf.day),rM=mkFor(sf.pr).filter(m=>ref(sf.pr,m)).sort((a,b)=>(b===home())-(a===home())||ref(sf.pr,b)-ref(sf.pr,a)).slice(0,3);
 return `<div class="hero"><div><span class="kicker">${t('List produce')} · ${t(GPS[S.gp])}</span><h1>${L('Put your harvest on the village board','तुमचा माल गावाच्या फलकावर टाका')}</h1><p>${L('Check the crop, unit, source and date before you publish. Your phone number and address are never shown.','प्रकाशित करण्यापूर्वी पीक, एकक, स्रोत व दिनांक तपासा. तुमचा फोन नंबर व पत्ता कधीही दाखवला जात नाही.')}</p></div>${S.role==='farmer'?`<div class="row"><button class="btn" data-a="jump" data-v="wantH">${L('What buyers want','खरेदीदारांना काय हवे')} ↓</button><a class="btn alt" href="#my-lots">${t('My listings')} →</a></div>`:''}</div>
 <div class="grid g75"><form class="card jt" id="sellF" novalidate><div class="fgrid">
  <label class="f" for="s_pr">${t('Crop')} · ${t('Grade')} A<select class="inp" id="s_pr" data-s="pr">${CROPS.map(k=>`<option value="${k}" ${sf.pr===k?'selected':''}>${pn(k)} · ${t('Grade')} A</option>`).join('')}</select></label>
  <div class="f"><label for="s_qty">${t('Quantity')}</label><div class="uq"><input class="inp num" id="s_qty" data-s="qty" inputmode="decimal" value="${esc(sf.qty)}" aria-invalid="${!!e.qty}" aria-describedby="e_qty"><select class="inp" data-s="unit" aria-label="${t('Unit')}"><option value="q" ${sf.unit==='q'?'selected':''}>${t('q')}</option><option value="kg" ${sf.unit==='kg'?'selected':''}>${t('kg')}</option></select></div><div class="err" id="e_qty">${e.qty||''}</div><div class="small muted" id="conv">${kg?`= ${nf(kg)} ${t('kg')} · ${qq(kg)}`:''}</div></div>
  <label class="f" for="s_day">${t('Available day')}<select class="inp" id="s_day" data-s="day"><option value="${TODAY}" ${sf.day===TODAY?'selected':''}>${t('Today')} · ${dl(TODAY)}</option><option value="${addD(TODAY,1)}" ${sf.day!==TODAY?'selected':''}>${t('Tomorrow')} · ${dl(addD(TODAY,1))}</option></select></label>
  <label class="f" for="s_exp">${t('Expiry time')} (IST)<input class="inp" type="time" id="s_exp" data-s="exp" value="${esc(sf.exp)}" aria-invalid="${!!e.exp}" aria-describedby="e_exp"><div class="err" id="e_exp">${e.exp||''}</div></label>
  <div class="f"><label for="s_ask">${t('Asking price (optional)')} · ₹/${t('q')}</label><input class="inp num" id="s_ask" data-s="ask" inputmode="decimal" value="${esc(sf.ask)}" aria-invalid="${!!e.ask}" aria-describedby="e_ask"><div class="err" id="e_ask">${e.ask||''}</div></div>
  <div class="f"><label for="s_photo">${t('Photo (optional)')}</label><div class="inp filebox"><span class="fb">${L('Choose photo','फोटो निवडा')}</span><span class="fn" id="s_fn">${L('No photo','फोटो नाही')}</span><input type="file" accept="image/*" id="s_photo"></div><span class="small muted">${L('Stays private until scanned.','स्कॅन होईपर्यंत खाजगी.')}</span></div>
 </div>
 <div class="f" style="margin-top:16px"><label for="s_notes">${t('Notes (optional)')}</label><textarea class="inp" id="s_notes" data-s="notes" maxlength="300" aria-describedby="e_notes">${esc(sf.notes)}</textarea><div class="row small muted" style="justify-content:space-between"><span class="err" id="e_notes">${e.notes||''}</span><span id="nc">${dig(sf.notes.length)}/${dig(250)}</span></div></div>
 <div id="ph"></div>
 <div class="row" style="margin-top:18px"><button class="btn" type="submit">${L('Review and continue','तपासा आणि पुढे जा')}</button><button class="btn alt" type="button" data-a="draft">${t('Save draft')}</button></div><p class="small muted" style="margin-top:10px">${L('No internet? Save a draft.','इंटरनेट नसल्यास मसुदा जतन करा.')}</p></form>
 <aside class="grid" style="align-content:start">
  <section class="card"><span class="muted small">${t('Reference price')} · ${dl(TODAY)}</span><div class="row" style="gap:22px;margin-top:8px">${rM.map(m=>[m,ref(sf.pr,m)]).map(([m,v])=>`<div><div class="mid num">${rs(v)}</div><div class="small muted">${t(MK[m])} · ${t(fresh(m))}</div></div>`).join('')}</div><p class="small muted">${t('Reference only. A rate carries no guarantee of sale.')}</p></section>
  <section class="card" id="impact">${impact(kg,b)}</section>
 </aside></div>${S.role==='farmer'?wantedList():''}`;}
/* Open buyer requests, own village first. The server sends no buyer name, target price or request number. */
let wf={g:'',c:''};
const canList=r=>USERS[S.user].gps.includes(r.gp)&&(r.day===TODAY||r.day===addD(TODAY,1));
function wantedList(){const mine=r=>USERS[S.user].gps.includes(r.gp),all=S.wanted.filter(r=>r.exp>NOW).sort((a,b)=>mine(b)-mine(a)),n=all.filter(mine).length;
 const gs=Object.keys(GPS).filter(g=>all.some(r=>r.gp===g)),cs=CROPS.filter(c=>all.some(r=>r.pr===c));
 if(!gs.includes(wf.g))wf.g='';if(!cs.includes(wf.c))wf.c='';
 const shown=all.filter(r=>(!wf.g||r.gp===wf.g)&&(!wf.c||r.pr===wf.c));
 return `<h2 id="wantH" class="jt" style="margin:30px 0 6px">${L('Buyers are looking for','खरेदीदारांना हवा असलेला माल')}</h2>
 <p class="muted" style="margin:0 0 14px">${L(`${n} open ${n===1?'request':'requests'} in your village, ${all.length-n} in other villages. You can list produce only in your own village. Buyer names are not shown.`,`तुमच्या गावात ${dig(n)} उघड्या मागण्या, इतर गावांत ${dig(all.length-n)}. तुम्ही फक्त तुमच्या गावात माल नोंदवू शकता. खरेदीदारांची नावे दाखवली जात नाहीत.`)}</p>
 <div class="fgrid lotf"><label class="f" for="wfG">${t('Village')}<select class="inp" id="wfG" data-c="wfg"><option value="">${L('All villages','सर्व गावे')}</option>${gs.map(g=>`<option value="${g}" ${wf.g===g?'selected':''}>${t(GPS[g])}</option>`).join('')}</select></label>
 <label class="f" for="wfC">${t('Crop')}<select class="inp" id="wfC" data-c="wfc"><option value="">${L('All crops','सर्व पिके')}</option>${cs.map(c=>`<option value="${c}" ${wf.c===c?'selected':''}>${pn(c)}</option>`).join('')}</select></label></div>
 ${shown.length?'':`<div class="empty"><b>${t('No matching records')}</b>${L('Choose another village or crop.','दुसरे गाव किंवा पीक निवडा.')}</div>`}
 <div class="grid g3">${few(shown,'want',9).map(r=>`<article class="card lot" style="--c:${PR[r.pr].c}"><div class="top"><h3>${pn(r.pr)} · A</h3>${mine(r)?`<span class="pill open">${L('Your village','तुमचे गाव')}</span>`:''}</div><div class="mid num">${qq(r.open)}</div><div class="small muted">${t(GPS[r.gp])} · ${L('Buyer','खरेदीदार')} ✱✱✱ · ${dl(r.day)} · ${t('Expires')} ${tm(r.exp)}</div>
  ${canList(r)?`<button class="btn sm" data-a="listThis" data-v="${r.gp}|${r.pr}|${r.day}">${L('List this produce','हा माल नोंदवा')}</button>`:''}</article>`).join('')}</div>${moreBtn('want',shown.length,9,['requests','मागण्या'])}`}
function impact(kg,b){return `<span class="muted small">${L('What the village board will show','गावाच्या फलकावर काय दिसेल')}</span><h3 style="margin:6px 0 12px">${pn(sf.pr)} · ${t(GPS[S.gp])}</h3>
 <div class="row" style="gap:18px;align-items:flex-end"><div style="color:var(--sup)"><div class="small">${t('Supply')}</div><span class="mid num">${nf(b.s)}</span> → <span class="big num">${nf(b.s+kg/100)}</span> ${t('q')}</div><div style="color:var(--dem)"><div class="small">${t('Demand')}</div><span class="mid num">${nf(b.d)}</span> ${t('q')}</div></div>
 <p class="small" style="margin-top:10px">${L('Demand does not change when you list. Only a confirmed sale changes the sold volume.','तुम्ही नोंद केल्याने मागणी बदलत नाही. फक्त निश्चित विक्रीने विक्री प्रमाण बदलते.')}</p>`}
function sellUpdate(){const {e,kg}=sellCheck();for(const k of['qty','exp','ask','notes']){const el=$('#e_'+k);if(el)el.textContent=e[k]||'';const inp=$('#s_'+k);inp&&inp.setAttribute('aria-invalid',!!e[k])}
 $('#conv').textContent=kg?`= ${nf(kg)} ${t('kg')} · ${qq(kg)}`:'';$('#nc').textContent=dig(sf.notes.length)+'/'+dig(250);$('#impact').innerHTML=impact(kg,bal(S.gp,sf.pr,sf.day))}
function reviewSell(){pubKey=newKey();const {e,kg}=sellCheck();if(Object.keys(e).length){toast(L('Please fix the highlighted fields.','चिन्हांकित माहिती दुरुस्त करा.'));sellUpdate();const f=$('[aria-invalid=true]');f&&f.focus();return}
 const o=owner(),b=bal(S.gp,sf.pr,sf.day);
 show(`<h2 id="mt">${L('Review your listing','नोंद तपासा')}</h2><dl class="meta" style="font-size:16px;gap:8px 16px">
 <dt>${t('Village')}</dt><dd>${t(GPS[S.gp])}</dd><dt>${t('Farmer')}</dt><dd>${esc(un(o))} · ${USERS[o]?USERS[o].ph:''}</dd>${S.assist?`<dt>${L('Entered by','नोंद करणारे')}</dt><dd>${esc(un(S.user))}</dd>`:''}
 <dt>${t('Crop')}</dt><dd>${pn(sf.pr)} · ${t('Grade')} A</dd><dt>${t('Quantity')}</dt><dd class="num">${qq(kg)} = ${nf(kg)} ${t('kg')}</dd>
 <dt>${t('Available day')}</dt><dd>${dl(sf.day)}</dd><dt>${t('Expires')}</dt><dd>${dl(sf.day)}, ${dig(sf.exp)} IST</dd>
 <dt>${t('Asking price (optional)')}</dt><dd>${norm(sf.ask)?rs(+norm(sf.ask))+' / '+t('q'):'—'}</dd><dt>${t('Reference price')}</dt><dd>${rs(ref(sf.pr,refMk(sf.pr)))} · ${t(MK[refMk(sf.pr)])}</dd></dl>
 <div class="banner ok" style="margin-top:16px">${t('Supply')}: ${nf(b.s)} → ${nf(b.s+kg/100)} ${t('q')} · ${t('Demand')} ${nf(b.d)} ${t('q')}</div>
 ${S.offline?`<div class="banner warn">${L('You are offline. This will be saved as a pending draft and will not count in the village total until it syncs.','तुम्ही ऑफलाइन आहात. हे प्रलंबित मसुदा म्हणून जतन होईल आणि सिंक होईपर्यंत गावाच्या बेरजेत मोजले जाणार नाही.')}</div>`:''}
 <div class="row"><button class="btn" data-a="publish" id="pubB">${S.offline?L('Save pending','प्रलंबित जतन'):t('Publish')}</button><button class="btn alt" data-a="close">${t('Edit')}</button></div>`)}
async function publish(btn,fromDraft){
 const d=fromDraft||(()=>{const {kg}=sellCheck();return{pr:sf.pr,kg,day:sf.day,exp:sf.day+'T'+sf.exp,ask:norm(sf.ask)?+norm(sf.ask):null,notes:sf.notes,own:owner(),act:S.user,gp:S.gp,key:pubKey}})();
 if(S.offline){S.drafts.push({...d,id:'D'+S.nextD++,st:'pending'});hide();toast(L('Saved as pending. It will not change the village total until it syncs.','प्रलंबित म्हणून जतन. सिंक होईपर्यंत गावाची बेरीज बदलणार नाही.'));render();return}
 if(btn)btn.disabled=true;
 const key=d.gp+d.pr+d.day,pv=bal(d.gp,d.pr,d.day);
 const req={key:d.key,body:{village:d.gp,product:d.pr,day:d.day,quantity:String(d.kg),unit:'kg',ask:d.ask,notes:d.notes,expiresAt:d.exp.slice(11),...(S.assist?{consent:S.assist.code}:{})}};
 let id;try{id=(await send('/listings',req.body,{key:req.key})).data.id;await sync()}finally{if(btn)btn.disabled=false}
 S.prev[key]={d:pv.d,s:pv.s};S.just=1;S.justKey=key;S.bcrop=d.pr;S.bday=d.day;S.lastPub={id,...req};
 const nb=bal(d.gp,d.pr,d.day);
 show(`<div class="stamp" style="font-size:16px">${L('PUBLISHED','प्रकाशित')}</div><h2 id="mt" style="margin-top:12px">${L('Listing','नोंद')} ${id}</h2>
 <p class="big num" style="margin:10px 0">${qq(d.kg)}</p><p>${nf(d.kg)} ${t('kg')} · ${pn(d.pr)} · ${t(GPS[d.gp])}</p>
 <div class="banner ok">${t('Supply')}: ${nf(pv.s)} → ${nf(nb.s)} ${t('q')} · ${t('Demand')} ${nf(nb.d)} ${t('q')} · ${t('Gap')} ${nf(nb.g)} ${t('q')}</div>
 <div class="row"><a class="btn" href="#balance" data-a="close">${L('See it on the village board','गावाच्या फलकावर पहा')} →</a><button class="btn alt sm" data-a="replay">${L('Send again','पुन्हा पाठवा')}</button></div>
 <p class="small muted" style="margin-top:10px">${L('Not sure it went through? Sending again shows this same receipt. It never adds a second lot.','नोंद झाली की नाही शंका आहे? पुन्हा पाठवल्यास हीच पावती दिसते. दुसरा लॉट जोडला जात नाही.')}</p>`);
 sf={pr:'ON',qty:'',unit:'q',day:TODAY,exp:'23:59',ask:'',notes:'',photo:''};save();}

/* ---------- S05 my lots ---------- */
/* Listed, quote received, sold: where a lot stands and what to do next */
function track(st,qs,sold){if(st!=='open'&&st!=='sold')return '';const part=sold&&st==='open',done=[1,qs||sold,sold];
 const next=st==='sold'?'':qs?L('Next: open the quotes, agree with a buyer, then record the sale.','पुढे: दर पहा, खरेदीदाराशी ठरवा, मग विक्री नोंदवा.'):L('Next: wait for a buyer to send a rate.','पुढे: खरेदीदाराच्या दराची वाट पहा.');
 return `<ol class="track">${[L('Listed','नोंदवला'),L('Quote received','दर मिळाला'),part?L('Partly sold','काही विकला'):t('Sold')].map((x,i)=>`<li class="${done[i]?'on':''}">${done[i]?`<span class="sr">${L('Done','झाले')}: </span>`:''}${x}</li>`).join('')}</ol>${next?`<div class="small muted">${next}</div>`:''}`}
function lotCard(l,mine){const sold=(l.total-l.open)/100,qs=S.quotes.filter(x=>x.lot===l.id&&liveQ(x)).length,st=l.hid?'hidden':(l.exp<=NOW&&l.st==='open'?'expired':(l.st==='open'&&l.open===0?'sold':l.st));
 return `<article class="card lot" style="--c:${PR[l.pr].c}"><div class="top"><h3>${pn(l.pr)} · A</h3><span class="pill ${st}">${t(st)}</span></div>
 <div class="row" style="gap:22px"><div><div class="mid num">${qq(l.open)}</div><div class="small muted">${L('open of','पैकी उघडे')} ${qq(l.total)}</div></div>${sold?`<div><div class="mid num">${nf(sold)}</div><div class="small muted">${t('Sold')} ${t('q')}</div></div>`:''}</div>
 <div class="small muted">${l.id} · ${t(GPS[l.gp])} · ${dl(l.day)} · ${t('Expires')} ${tm(l.exp)}${l.ask?' · '+L('ask','अपेक्षा')+' '+rs(l.ask):''}</div>${mine?track(st,qs,sold):''}
 ${mine&&l.st==='open'?`<div class="row">${qs?`<a class="btn sm dem" href="#offers" data-a="cmpLot" data-v="${l.id}">${dig(qs)} ${L(qs===1?'quote':'quotes','दर')} →</a>`:''}<button class="btn sm alt" data-a="editLot" data-v="${l.id}">${t('Edit')}</button><button class="btn sm bad" data-a="wdLot" data-v="${l.id}">${t('Withdraw')}</button></div>`:''}
 ${l.why?`<div class="small muted">${t('Reason')}: ${esc(l.why)}</div>`:''}</article>`}
function V_mylots(){const mine=newest(S.lots.filter(l=>l.own===S.user)),f=S.lotf;
 const sts=['all','open','pending','withdrawn','sold'];const list=f==='all'?mine:f==='pending'?[]:mine.filter(l=>f==='sold'?l.total>l.open:l.st===f);
 const pend=S.drafts.filter(d=>d.own===S.user);
 return `<div class="hero"><div><span class="kicker">${t('My listings')}</span><h1>${L(`${mine.filter(l=>l.st==='open').length} lots open, ${nf(mine.reduce((a,l)=>a+(l.st==='open'?l.open:0),0)/100)} q on offer`,`${dig(mine.filter(l=>l.st==='open').length)} लॉट उघडे, ${nf(mine.reduce((a,l)=>a+(l.st==='open'?l.open:0),0)/100)} क्विंटल विक्रीस`)}</h1></div><a class="btn" href="#sell">${ic('sell')} ${t('List produce')}</a></div>
 <div class="filters">${sts.map(k=>`<button class="chip ${f===k?'on':''}" data-a="lotf" data-v="${k}">${t(k==='all'?'All':k)}</button>`).join('')}</div>
 ${f==='pending'||f==='all'?pend.map(d=>`<div class="banner warn">${t('pending')} · ${pn(d.pr)} ${qq(d.kg)} · ${L('not in village totals until synced','सिंक होईपर्यंत बेरजेत नाही')} <a class="btn sm alt" href="#account">${t('Saved drafts')} →</a></div>`).join(''):''}
 ${list.length?`<div class="grid g2">${few(list,'ml',8).map(l=>lotCard(l,true)).join('')}</div>${moreBtn('ml',list.length,8,['lots','लॉट'])}`:`<div class="empty"><b>${t('No matching records')}</b>${L('Try another status.','दुसरी स्थिती निवडा.')}</div>`}`}

/* ---------- S06 buy ---------- */
let bf={g:'',c:''};
function V_buy(){const u=USERS[S.user],myR=S.reqs.filter(r=>r.own===S.user);
 const lots=newest(S.lots.filter(l=>live(l)&&l.open>0&&u.gps.includes(l.gp)));
 const gs=Object.keys(GPS).filter(g=>lots.some(l=>l.gp===g)),cs=CROPS.filter(c=>lots.some(l=>l.pr===c));
 if(!gs.includes(bf.g))bf.g='';if(!cs.includes(bf.c))bf.c='';
 const shown=lots.filter(l=>(!bf.g||l.gp===bf.g)&&(!bf.c||l.pr===bf.c));
 return `<div class="hero"><div><span class="kicker">${t('Buy')} · <span class="pill verified">✓ ${t('verified')}</span></span><h1>${L(`${lots.length} open lots across ${u.gps.length} villages`,`${dig(u.gps.length)} गावांत ${dig(lots.length)} उघडे लॉट`)}</h1><p>${L('Farmers stay anonymous. Send a quote on any open lot. A quote is only an offer and does not reserve the produce.','शेतकऱ्यांची ओळख गुप्त राहते. कोणत्याही उघड्या लॉटवर दर पाठवा. दर म्हणजे फक्त प्रस्ताव, त्याने माल राखून ठेवला जात नाही.')}</p></div><div class="row"><button class="btn dem" data-a="jump" data-v="lotsH">${t('Open lots')} ↓</button><button class="btn alt" data-a="newReq">+ ${L('New request','नवीन मागणी')}</button></div></div>
 <h2 style="margin-bottom:14px">${t('My requests')}</h2>
 <div class="grid g3">${few(newest(myR).sort((x,y)=>live(y)-live(x)),'req',8).map(r=>{const st=r.exp<=NOW&&r.st==='open'?'expired':r.st;return `<article class="card lot" style="--c:var(--dem)"><div class="top"><b>${r.id} · ${pn(r.pr)}</b><span class="pill ${st}">${t(st)}</span></div><div class="mid num">${qq(r.open)}</div><div class="small muted">${t(GPS[r.gp])} · ${dl(r.day)} · ${t('Expires')} ${tm(r.exp)}${r.tgt?' · '+L('target','लक्ष्य')+' '+rs(r.tgt):''}</div>${st==='open'?`<div class="row"><button class="btn sm alt" data-a="closeReq" data-v="${r.id}">${L('Close request','मागणी बंद करा')}</button></div>`:''}</article>`}).join('')}</div><div style="margin-bottom:30px">${moreBtn('req',myR.length,8,['requests','मागण्या'])}</div>
 <h2 id="lotsH" class="jt" style="margin-bottom:14px">${t('Open lots')}</h2>
 <div class="fgrid lotf"><label class="f" for="bfG">${t('Village')}<select class="inp" id="bfG" data-c="bfg"><option value="">${L('All villages','सर्व गावे')}</option>${gs.map(g=>`<option value="${g}" ${bf.g===g?'selected':''}>${t(GPS[g])}</option>`).join('')}</select></label>
 <label class="f" for="bfC">${t('Crop')}<select class="inp" id="bfC" data-c="bfc"><option value="">${L('All crops','सर्व पिके')}</option>${cs.map(c=>`<option value="${c}" ${bf.c===c?'selected':''}>${pn(c)}</option>`).join('')}</select></label></div>
 ${shown.length?'':`<div class="empty"><b>${t('No matching records')}</b>${L('Choose another village or crop.','दुसरे गाव किंवा पीक निवडा.')}</div>`}
 <div class="grid g3">${few(shown,'lots',9).map(l=>{const mineQ=S.quotes.find(x=>x.lot===l.id&&x.by===S.user&&x.st==='open');
  return `<article class="card lot" style="--c:${PR[l.pr].c}"><div class="top"><h3>${pn(l.pr)} · A</h3><span class="small muted">${l.id}</span></div><div class="mid num">${qq(l.open)}</div><div class="small muted">${t(GPS[l.gp])} · ${t('Farmer')} ✱✱✱ · ${dl(l.day)} · ${t('Expires')} ${tm(l.exp)}</div>${l.notes?`<div class="small">“${esc(l.notes)}”</div>`:''}
  ${mineQ?`<span class="pill pending">${L('Your quote','तुमचा दर')} ${rs(mineQ.rate)} · ${qq(mineQ.kg)}</span>`:''}
  <button class="btn sm dem" data-a="quote" data-v="${l.id}" ${S.offline?'disabled':''}>${mineQ?L('Revise quote','दर बदला'):t('Send quote')}</button>${S.offline?`<span class="small muted">${L('Needs a connection.','इंटरनेट लागते.')}</span>`:''}</article>`}).join('')}</div>${moreBtn('lots',shown.length,9,['lots','लॉट'])}`}
/* A quote always belongs to one of the buyer's requests for the same village, crop and day. When there is none, the form adds it. */
let madeReq=null;
function quoteForm(id){quoteKey=newKey();madeReq=null;const l=S.lots.find(x=>x.id===id),rs_=newest(S.reqs.filter(r=>r.own===S.user&&live(r)&&r.open>0&&r.gp===l.gp&&r.pr===l.pr&&r.day===l.day));const r0=rs_[0],rf=ref(l.pr,refMk(l.pr,l.gp));
 show(`<h2 id="mt">${t('Send quote')} · ${l.id}</h2><p class="muted">${pn(l.pr)} · ${t(GPS[l.gp])} · ${qq(l.open)} ${t('open')}</p>
 <form id="qF" novalidate><div class="fgrid">
 ${r0?`<label class="f" for="q_r">${L('For my request','माझ्या या मागणीसाठी')}<select class="inp" id="q_r" data-c="qreq">${rs_.map(r=>`<option value="${r.id}">${r.id} · ${qq(r.open)} · ${t('Expires')} ${tm(r.exp)}</option>`).join('')}<option value="new">+ ${L('New request','नवीन मागणी')}</option></select></label>`:'<input type="hidden" id="q_r" value="new">'}
 <label class="f" for="q_rate">${t('Rate')} ₹/${t('q')}<input class="inp num" id="q_rate" inputmode="decimal" value="${l.ask||rf||''}"><span class="small muted">${l.ask?L('Asking price','अपेक्षित भाव')+' '+rs(l.ask):rf?t('Reference price')+' '+rs(rf):''}</span></label>
 <label class="f" for="q_kg">${t('Quantity')} (${t('q')})<input class="inp num" id="q_kg" inputmode="decimal" value="${nf(Math.min(l.open,r0?r0.open:l.open)/100,4).replace(/[^\d.०-९]/g,'')}"></label>
 <label class="f" for="q_terms">${t('Pickup')}<select class="inp" id="q_terms"><option value="farm">${t('Farm pickup')}</option><option value="market">${t('Delivered to market')}</option></select></label>
 <label class="f" for="q_exp">${t('Expires')} (IST)<input class="inp" type="time" id="q_exp" value="${l.exp<TODAY+'T16:00'?l.exp.slice(11,16):'16:00'}"></label></div>
 <div class="banner info small" id="qNew" style="margin:14px 0 0" ${r0?'hidden':''}>${L(`This also adds a request for ${pn(l.pr)} in ${t(GPS[l.gp])} to My requests, so it counts in the village demand.`,`यासोबत ${t(GPS[l.gp])} येथील ${pn(l.pr)} ची मागणी “माझ्या मागण्या” मध्ये जोडली जाईल व गावाच्या मागणीत मोजली जाईल.`)}</div>
 <div class="err" id="qE" role="alert" style="margin-top:10px"></div>
 <p class="small muted">${L('Only you and the farmer will see this quote.','हा दर फक्त तुम्हाला व शेतकऱ्याला दिसेल.')}</p>
 <div class="row"><button class="btn dem" type="submit" data-v="${l.id}" id="qSub">${t('Send quote')}</button><button class="btn alt" type="button" data-a="close">${t('Cancel')}</button></div></form>`)}
async function sendQuote(lid){const l=S.lots.find(x=>x.id===lid),add=$('#q_r').value==='new',r=add?{open:l.open,exp:l.exp}:S.reqs.find(x=>x.id===$('#q_r').value),rate=norm($('#q_rate').value),kq=norm($('#q_kg').value),ex=$('#q_exp').value;let err='';
 if(!r)err=L('Choose one of your requests.','तुमची एक मागणी निवडा.');
 else if(!/^\d+(\.\d{1,2})?$/.test(rate)||+rate<=0)err=L('Rate must be a positive number with up to 2 decimals.','दर धन संख्या (२ दशांश पर्यंत) हवा.');
 else if(!/^\d+(\.\d{1,4})?$/.test(kq)||+kq<=0)err=L('Quantity must be more than zero.','प्रमाण शून्यापेक्षा जास्त हवे.');
 else if(kgOf(kq)>Math.min(l.open,r.open))err=L(`You can quote for at most ${nf(Math.min(l.open,r.open)/100,4)} q here.`,`इथे जास्तीत जास्त ${nf(Math.min(l.open,r.open)/100,4)} क्विंटलसाठी दर देता येईल.`);
 else if(!ex||TODAY+'T'+ex>[l.exp,r.exp].sort()[0]||TODAY+'T'+ex<=NOW)err=L('Expiry must be after now and no later than the lot or request.','मुदत आत्तानंतर आणि लॉट/मागणीपेक्षा आधी हवी.');
 if(err){$('#qE').textContent=err;return}
 let id;try{
  if(add&&!(madeReq&&madeReq.id&&kgOf(kq)<=madeReq.kg)){if(!madeReq||madeReq.id||madeReq.kq!==kq)madeReq={kq,kg:kgOf(kq),key:newKey()};madeReq.id=(await send('/requests',{village:l.gp,product:l.pr,day:l.day,quantity:kq,unit:'q',target:null},{key:madeReq.key})).data.id}
  id=(await send('/offers',{listingId:lid,requestId:add?madeReq.id:r.id,quantity:kq,unit:'q',rate,pickup:$('#q_terms').value==='farm'?'farm_pickup':'delivered',expiresAt:TODAY+'T'+ex+':00+05:30'},{key:quoteKey})).data.id}
 catch(e){const b=$('#qE');if(!b||e.status===401)throw e;b.textContent=errText(e);quoteKey=newKey();return}
 await sync();hide();toast(L(`Quote ${id} sent. Only you and the farmer can see it.`,`दर ${id} पाठवला. तो फक्त तुम्हाला व शेतकऱ्याला दिसतो.`)+(add?' '+L(`Request ${madeReq.id} added.`,`मागणी ${madeReq.id} जोडली.`):''));render()}

/* ---------- S07 offers & comparison ---------- */
const quoteLine=id=>{const x=S.quotes.find(q=>q.id===id),l=S.lots.find(y=>y.id===x.lot);return `<b>${x.id} · ${pn(l.pr)} · ${l.id}</b><br>${qq(x.kg)} × ${rs(x.rate)}`};
const openFirst=xs=>newest(xs).sort((a,b)=>(b.st==='open')-(a.st==='open'));
function cmpMk(c,gp){const ms=mkFor(c).filter(m=>ref(c,m)).sort((a,b)=>ref(c,b)-ref(c,a));const h=ms.includes(home(gp))?home(gp):ms[ms.length-1];return [h,...ms.filter(m=>m!==h).slice(0,1)]}
function cmpBlock(qt){const l=S.lots.find(x=>x.id===qt.lot),q=qt.kg/100;
 const rows=[...cmpMk(l.pr,l.gp).map(m=>({k:m,lab:L(mkShort(m)+' reference',mkShort(m)+' संदर्भ'),sub:t('Delivered to market'),rate:ref(l.pr,m)})),{k:qt.id,lab:(qt.terms==='farm'?t('Farm pickup'):t('Delivered to market'))+' · '+L('quote','दर'),sub:esc(un(qt.by))+' · '+qt.id,rate:qt.rate,quote:1}];
 if(S.costs[qt.id]===undefined)S.costs[qt.id]='';
 for(const r of rows){r.gross=Math.round(q*r.rate*100)/100;const c=norm(S.costs[r.k]);r.cost=c===''||!(+c>=0)?null:+c;r.net=r.cost==null?null:Math.round((r.gross-r.cost)*100)/100}
 const ok=rows.every(r=>r.net!=null),best=ok?rows.reduce((a,b)=>b.net>a.net?b:a):null,mx=Math.max(...rows.map(r=>r.gross));
 const hiRef=rows.filter(r=>!r.quote).reduce((a,b)=>b.rate>a.rate?b:a);
 let msg=L('Enter every seller cost, including zero, to rank the options.','पर्याय क्रमाने लावण्यासाठी प्रत्येक खर्च (शून्यसह) भरा.');
 if(ok){const sec=rows.filter(r=>r!==best).reduce((a,b)=>b.net>a.net?b:a);msg=L(`${best.lab} leaves ${rs(best.net-sec.net)} more than ${sec.lab} after your costs.`,`खर्च वजा करून ${best.lab} मध्ये ${sec.lab} पेक्षा ${rs(best.net-sec.net)} जास्त राहतात.`)+(best!==hiRef?' '+L('The highest reference price does not give the highest estimate.','सर्वाधिक संदर्भ भावाने सर्वाधिक अंदाज मिळत नाही.'):'')}
 return `<div class="row" style="justify-content:space-between"><h2>${t('Compare what you keep')} · ${qq(qt.kg)}</h2><button class="btn sm gold" data-a="demoCosts" data-v="${qt.id}">${t('Fill demo costs')}</button></div>
 <p class="muted small">${L('Equal quantity for every option. Gross = quantity × rate. Net = gross − transport, handling and other seller costs.','प्रत्येक पर्यायासाठी समान प्रमाण. एकूण = प्रमाण × दर. निव्वळ = एकूण − वाहतूक, हमाली व इतर खर्च.')} ${L('Reference date','संदर्भ दिनांक')} ${dl(TODAY)}.</p>
 <div class="cmp" id="cmpOut"><div class="cr hd small muted" style="border:0;background:none"><span>${L('Option','पर्याय')}</span><span class="r">${t('Rate')}</span><span class="r">${t('Gross')}</span><span>${t('Seller costs')}</span><span>${t('Estimated net')}</span></div>
 ${rows.map(r=>`<div class="cr ${best===r?'best':''}"><span class="lab">${best===r?'★ ':''}${r.lab}<br><span class="small muted" style="font-weight:400">${r.sub}</span></span><span class="num"><span class="k">${t('Rate')}</span>${rs(r.rate)}</span><span class="num"><span class="k">${t('Gross')}</span>${rs(r.gross)}</span>
 <label><span class="k">${t('Seller costs')}</span><span class="sr">${t('Seller costs')} ${r.lab}</span><input class="inp num" data-cost="${r.k}" data-q="${qt.id}" inputmode="decimal" placeholder="₹" value="${esc(S.costs[r.k])}" style="min-height:44px"></label>
 <span><span class="k">${t('Estimated net')}</span><b class="num" style="font-size:18px">${r.net==null?L('Cost missing','खर्च बाकी'):rs(r.net)}</b><div style="height:8px;border-radius:4px;background:var(--panel2);margin-top:4px;overflow:hidden"><div style="height:100%;width:${r.net==null?0:(r.net/mx*100).toFixed(1)}%;background:${best===r?'var(--ok)':'var(--ink2)'}"></div></div></span></div>`).join('')}
 <div class="banner ${ok?'ok':'warn'}" style="margin:4px 0 0">${msg}</div><p class="small muted">${L('Estimates, not guaranteed prices. No payment, auction or delivery booking happens in the portal.','हे अंदाज आहेत, हमी भाव नाही. पोर्टलवर पेमेंट, लिलाव किंवा वाहतूक बुकिंग होत नाही.')}</p></div>`}
function V_offers(){
 if(S.role==='buyer'){const mine=S.quotes.filter(x=>x.by===S.user);
  return `<div class="hero"><div><span class="kicker">${t('Offers')}</span><h1>${L(`${mine.filter(x=>x.st==='open').length} open quotes sent`,`${dig(mine.filter(x=>x.st==='open').length)} उघडे दर पाठवले`)}</h1></div><a class="btn dem" href="#buy">${t('Open lots')} →</a></div>
  ${mine.length?`<div class="q">${few(openFirst(mine),'sq',8).map(x=>{const l=S.lots.find(y=>y.id===x.lot);const st=x.st==='open'&&x.exp<=NOW?'expired':x.st;return `<div class="qi"><span><b>${x.id}</b> · ${pn(l.pr)} · ${l.id} · ${x.req}<br><span class="small muted">${qq(x.kg)} × ${rs(x.rate)} · ${x.terms==='farm'?t('Farm pickup'):t('Delivered to market')} · ${t('Expires')} ${tm(x.exp)}</span></span><span class="row"><span class="pill ${st}">${t(st)}</span>${st==='open'?`<button class="btn sm bad" data-a="wdQuote" data-v="${x.id}">${t('Withdraw')}</button>`:''}</span></div>`}).join('')}</div>${moreBtn('sq',mine.length,8,['quotes','दर'])}`:`<div class="empty"><b>${t('No matching records')}</b>${L('Send a quote from Buy.','खरेदी विभागातून दर पाठवा.')}</div>`}`}
 const myLots=S.lots.filter(l=>l.own===S.user).map(l=>l.id),qs=newest(S.quotes.filter(x=>myLots.includes(x.lot)));
 const open=qs.filter(x=>x.st==='open'&&x.exp>NOW);let cur=open.find(x=>x.id===S.cmp)||open[0];
 return `<div class="hero"><div><span class="kicker">${t('Buyer quotes')}</span><h1>${open.length?L(`${open.length} private quote${open.length>1?'s':''} waiting for you`,`${dig(open.length)} खाजगी दर तुमची वाट पाहत आहेत`):L('No open quotes yet','अजून उघडे दर नाहीत')}</h1><p>${L('Only you and the buyer see these terms. Declining closes the quote only.','या अटी फक्त तुम्हाला व खरेदीदाराला दिसतात. नाकारल्याने फक्त तो दर बंद होतो.')}</p></div><a class="btn alt" href="#my-lots">${t('My listings')} →</a></div>
 ${open.length?`<div class="banner info">${L('Agree the deal with the buyer first. After the goods are sold, press Record sale here.','आधी खरेदीदाराशी व्यवहार ठरवा. माल विकल्यानंतर इथे “विक्री नोंदवा” दाबा.')}</div>`:''}
 ${qs.length?`<div class="q">${few(openFirst(qs),'fq',8).map(x=>{const l=S.lots.find(y=>y.id===x.lot);const st=x.st==='open'&&x.exp<=NOW?'expired':x.st;const live_=st==='open';return `<div class="qi" style="${cur&&cur.id===x.id?'outline:2px solid var(--pri);outline-offset:2px':''}"><span><b>${x.id}</b> · ${pn(l.pr)} · ${l.id}<br><span class="small muted">${esc(un(x.by))} · ${qq(x.kg)} × ${rs(x.rate)} · ${x.terms==='farm'?t('Farm pickup'):t('Delivered to market')} · ${t('Expires')} ${tm(x.exp)} IST</span></span><span class="row"><span class="pill ${st}">${t(st)}</span>${live_?`<button class="btn sm alt" data-a="cmpQ" data-v="${x.id}">${L('Compare','तुलना')}</button><button class="btn sm alt" data-a="decline" data-v="${x.id}">${t('Decline')}</button><button class="btn sm" data-a="sale" data-v="${x.id}" ${S.offline?'disabled':''}>${t('Record sale')}</button>`:''}</span></div>`}).join('')}</div><div style="margin-bottom:26px">${moreBtn('fq',qs.length,8,['quotes','दर'])}</div>`:`<div class="empty" style="margin-bottom:26px"><b>${t('No matching records')}</b>${L('When a buyer quotes on your lot it appears here. Try signing in as buyer B01 and quoting on your lot.','खरेदीदाराने दर दिल्यास तो इथे दिसेल. B01 खरेदीदार म्हणून साइन इन करून तुमच्या लॉटवर दर देऊन पहा.')}</div>`}
 ${cur?`<section class="card" id="cmpCard">${cmpBlock(cur)}</section>`:''}`}
function saleForm(qid){saleKey=newKey();const qt=S.quotes.find(x=>x.id===qid),l=S.lots.find(x=>x.id===qt.lot),r=S.reqs.find(x=>x.id===qt.req);
 show(`<h2 id="mt">${t('Record sale')} · ${qt.id}</h2><p class="muted">${L('Record only after the goods are sold. Confirm once.','माल विकल्यानंतरच नोंदवा. एकदाच खात्री करा.')}</p>
 <form id="saleF" novalidate data-v="${qid}"><div class="fgrid"><label class="f" for="x_q">${L('Actual quantity','प्रत्यक्ष प्रमाण')} (${t('q')})<input class="inp num" id="x_q" inputmode="decimal" value="${dig(Math.min(qt.kg,l.open,r?r.open:qt.kg)/100)}"></label>
 <label class="f" for="x_r">${L('Rate you got','मिळालेला दर')} ₹/${t('q')}<input class="inp num" id="x_r" inputmode="decimal" value="${qt.rate}"></label>
 <label class="f">${t('Date')}<input class="inp" value="${dl(TODAY)} ${dig(2026)}" disabled></label></div>
 <div class="err" id="xE" role="alert"></div><div class="banner info small" id="xPrev" style="margin-top:12px"></div>
 <div class="row"><button class="btn" type="submit" id="xSub">${t('Confirm')}</button><button class="btn alt" type="button" data-a="close">${t('Cancel')}</button></div></form>`);salePrev(qid)}
function salePrev(qid){const qt=S.quotes.find(x=>x.id===qid),l=S.lots.find(x=>x.id===qt.lot),b=bal(l.gp,l.pr,l.day),v=+norm($('#x_q').value)||0;
 $('#xPrev').innerHTML=`${t('Supply')} ${nf(b.s)} → <b>${nf(Math.max(0,b.s-v))}</b> ${t('q')} · ${t('Demand')} ${nf(b.d)} → <b>${nf(Math.max(0,b.d-v))}</b> ${t('q')} · ${L('quote closes after use','वापरल्यावर दर बंद होतो')}`}
async function confirmSale(qid,btn){const qt=S.quotes.find(x=>x.id===qid),l=S.lots.find(x=>x.id===qt.lot),r=S.reqs.find(x=>x.id===qt.req);const v=norm($('#x_q').value),rate=norm($('#x_r').value);let err='';
 if(qt.st!=='open'){const s=S.sales.find(x=>x.q===qid);err=s?L(`Already recorded. Original receipt ${s.id} returned.`,`आधीच नोंदवले. मूळ पावती ${s.id}.`):L('This quote is closed.','हा दर बंद आहे.')}
 else if(!/^\d+(\.\d{1,4})?$/.test(v)||+v<=0)err=L('Quantity must be more than zero.','प्रमाण शून्यापेक्षा जास्त हवे.');
 else if(kgOf(v)>Math.min(qt.kg,l.open,r.open))err=L(`You can record at most ${nf(Math.min(qt.kg,l.open,r.open)/100,4)} q on this quote.`,`या दरावर जास्तीत जास्त ${nf(Math.min(qt.kg,l.open,r.open)/100,4)} क्विंटल नोंदवता येईल.`);
 else if(!/^\d+(\.\d{1,2})?$/.test(rate)||+rate<=0)err=L('Enter the realised rate.','मिळालेला दर भरा.');
 if(err){$('#xE').textContent=err;return}
 btn.disabled=true;const kg=kgOf(v),pv=bal(l.gp,l.pr,l.day);
 const req={key:saleKey,body:{offerId:qid,quantity:v,unit:'q',rate}};
 let id;try{id=(await send('/sales',req.body,{key:req.key})).data.id}catch(e){btn.disabled=false;if(e.status===401)throw e;$('#xE').textContent=errText(e);saleKey=newKey();return}
 await sync();S.prev[l.gp+l.pr+l.day]={d:pv.d,s:pv.s};S.lastSale={id,...req};
 const b=bal(l.gp,l.pr,l.day);
 show(`<div class="stamp" style="color:var(--ok);font-size:16px">${L('RECEIPT','पावती')} ${id}</div><h2 id="mt" style="margin-top:12px">${L('Sale recorded','विक्री नोंदवली')}</h2>
 <p class="big num">${qq(kg)} × ${rs(+rate)}</p><p>${L('Value','रक्कम')} <b>${rs(Math.round(kg/100*rate*100)/100)}</b> · ${L('farmer-reported','शेतकऱ्याने नोंदवलेले')} · ${qid}</p>
 <div class="banner ok">${t('Supply')} ${nf(b.s)} ${t('q')} · ${t('Demand')} ${nf(b.d)} ${t('q')} · ${t('Sold')} ${nf(b.sold)} ${t('q')}</div>
 <div class="row"><button class="btn alt sm" data-a="saleRetry" data-v="${id}">${L('Send again','पुन्हा पाठवा')}</button><button class="btn bad sm" data-a="saleAgain" data-v="${qid}">${L('Use this quote again','हाच दर पुन्हा वापरा')}</button><a class="btn" href="#balance" data-a="close">${t('Balance')} →</a></div>`);save()}

/* ---------- S08 GP desk ---------- */
function gpRows(gp){return CROPS.filter(c=>{const b=bal(gp,c,TODAY);return b.d||b.s||S.sales.some(x=>x.gp===gp&&x.pr===c)}).map(c=>{const b=bal(gp,c,TODAY);const ss=S.sales.filter(x=>x.gp===gp&&x.pr===c&&!x.rev);const val=ss.reduce((a,x)=>a+x.kg/100*x.rate,0),q=ss.reduce((a,x)=>a+x.kg/100,0);return{gp,c,...b,real:q?Math.round(val/q*100)/100:null,modal:ref(c,refMk(c,gp)),mm:refMk(c,gp)}})}
/* an operator never decides an application they submitted; the API refuses it too */
const canDecide=a=>a.st==='pending'&&a.by!==S.user;
function todo(pend){const mine=pend.filter(canDecide).length,other=pend.length-mine,fl=S.flags.filter(f=>{const l=S.lots.find(x=>x.id===f.lot);return l&&live(l)}).length;
 const row=(n,txt,to,b)=>n?`<div class="qi"><span><b class="num">${dig(n)}</b> ${txt}</span><button class="btn sm alt" data-a="jump" data-v="${to}">${b} ↓</button></div>`:'';
 return `<section class="card" style="margin-bottom:26px"><h2>${L('To do today','आजची कामे')}</h2><div class="q" style="margin-top:12px">${row(mine,L(mine===1?'buyer application to decide':'buyer applications to decide','खरेदीदार अर्जांवर निर्णय बाकी'),'apH',L('Review','तपासा'))}${row(fl,L(fl===1?'flagged lot to check':'flagged lots to check','तक्रार असलेले लॉट तपासायचे'),'flH',L('Check','पहा'))}${mine||fl?'':`<div class="muted">${L('Nothing is waiting for you.','तुमच्यासाठी काहीही बाकी नाही.')}</div>`}</div>${other?`<p class="small muted">${L(`${other} more ${other===1?'application is':'applications are'} waiting for another operator.`,`आणखी ${dig(other)} अर्ज दुसऱ्या ऑपरेटरची वाट पाहत आहेत.`)}</p>`:''}</section>`}
function V_gp(){const gp=USERS[S.user].gps[0],rows=gpRows(gp),cov=S.cov;
 const sold=rows.reduce((a,r)=>a+r.sold,0),appsP=S.apps.filter(a=>a.st==='pending');
 const on=rows.find(r=>r.c==='ON')||{s:0,d:0},real=rows.filter(r=>r.real&&r.modal),late=MKS.filter(m=>fresh(m)!=='fresh');
 return `<div class="hero"><div><span class="kicker">${t('GP desk')} · ${t(GPS[gp])}</span><h1>${L(`${t(GPS[gp])} today: ${nf(on.s)} q onion listed against ${nf(on.d)} q wanted`,`${t(GPS[gp])} आज: ${nf(on.d)} क्विंटल कांद्याच्या मागणीसमोर ${nf(on.s)} क्विंटल नोंद`)}</h1><p>${L('Scope','व्याप्ती')}: ${t(GPS[gp])} ${L('only','फक्त')} · ${dl(addD(TODAY,-6))}–${dl(TODAY)} · ${L('last refresh','शेवटचे अद्यतन')} ${dig('10:00')} IST · ${L('portal coverage only','फक्त पोर्टल व्याप्ती')}</p></div><div class="row"><button class="btn gold" data-a="export" data-v="json">${t('Export')} JSON</button><button class="btn alt" data-a="export" data-v="csv">CSV</button></div></div>
 ${todo(appsP)}
 <div class="grid g3 kpi" style="margin-bottom:26px">
  <div class="card"><span class="muted small">${t('Registration coverage')}</span><div class="big num">${cov.d?nf(Math.round(cov.n/cov.d*1000)/10)+'%':nf(cov.n)}</div><span class="small">${cov.d?`${nf(cov.n)} / ${nf(cov.d)} ${L('eligible farmers','पात्र शेतकरी')}`:L('registered · coverage unavailable (no approved eligible count)','नोंदणीकृत · व्याप्ती उपलब्ध नाही')}</span></div>
  <div class="card"><span class="muted small">${t('Registered buyers')}</span><div class="big num">${nf(S.buyers)}</div><span class="small">${L('verified','प्रमाणित')} · ${nf(appsP.length)} ${L('pending reported separately','प्रलंबित वेगळे')}</span></div>
  <div class="card"><span class="muted small">${t('Volume sold')}</span><div class="big num">${nf(sold)} <span class="unit" style="font-size:18px">${t('q')}</span></div><span class="small">${L('farmer-reported, net of reversals','शेतकऱ्याने नोंदवलेले')}</span></div>
  <div class="card"><span class="muted small">${t('Realised price')}</span><div class="big num">${real.length?rs(real[0].real):'—'}</div><span class="small">${real.length?L(`vs same-day modal ${rs(real[0].modal)} (${nf(Math.round((real[0].real-real[0].modal)/real[0].modal*1000)/10)}%)`,`समान दिवसाच्या सरासरी ${rs(real[0].modal)} च्या तुलनेत`):L('No sales yet. Query succeeded, so zero is real.','अजून विक्री नाही. माहिती यशस्वी, म्हणून शून्य खरे.')}</span></div>
 </div>
 <section class="card" style="margin-bottom:26px"><h2>${L('Open quantities by crop','पिकानुसार उघडे प्रमाण')}</h2><div class="scroll"><table class="stack" style="margin-top:12px"><thead><tr><th>${t('Crop')}</th><th class="r">${t('Supply')} ${t('q')}</th><th class="r">${t('Demand')} ${t('q')}</th><th class="r">${t('Gap')}</th><th class="r">${t('Sold')} ${t('q')}</th><th class="r">${t('Modal price')}</th></tr></thead><tbody>${few(rows,'gpr',6).map(r=>`<tr><td>${pn(r.c)}</td><td class="r">${nf(r.s)}</td><td class="r">${nf(r.d)}</td><td class="r">${r.g>0?'+':''}${nf(r.g)}</td><td class="r">${nf(r.sold)}</td><td class="r">${rs(r.modal)} <span class="small muted">${r.mm}</span></td></tr>`).join('')}</tbody></table></div>
 ${moreBtn('gpr',rows.length,6,['crops','पिके'])}<p class="small muted">${t('Feed health')}: <span class="pill fresh">${nf(MKS.length-late.length)} ${t('fresh')}</span>${late.map(m=>` <span class="pill ${fresh(m)}">${mkShort(m)} · ${t(fresh(m))}</span>`).join('')}</p></section>
 <div class="grid g2">
 <section class="card jt" id="apH"><h2>${t('Buyer applications')}</h2><div class="q" style="margin-top:12px">${few([...S.apps].sort((a,b)=>canDecide(b)-canDecide(a)||(b.st==='pending')-(a.st==='pending')),'ap',4).map(a=>`<div class="qi"><span><b>${esc(a.name)}</b> · ${a.id}<br><span class="small muted">${esc(a.proof)} · ${L('submitted by','सादर करणारे')} ${a.by}</span></span><span class="row"><span class="pill ${a.st}">${t(a.st)}</span>${a.st==='pending'&&!canDecide(a)?`<span class="small muted">${L('You submitted this. Waiting for another operator.','हा अर्ज तुम्ही सादर केला. दुसऱ्या ऑपरेटरची प्रतीक्षा.')}</span>`:canDecide(a)?`<button class="btn sm" data-a="app" data-v="${a.id}|verified">${t('Approve')}</button><button class="btn sm bad" data-a="app" data-v="${a.id}|rejected">${t('Reject')}</button>`:''}</span></div>`).join('')}</div>${moreBtn('ap',S.apps.length,4,['applications','अर्ज'])}<p class="small muted">${L('A second operator reviews applications submitted by the first.','पहिल्या ऑपरेटरने सादर केलेले अर्ज दुसरा तपासतो.')}</p></section>
 <section class="card jt" id="flH"><h2>${t('Flagged lots')}</h2><div class="q" style="margin-top:12px">${S.flags.map(f=>{const l=S.lots.find(x=>x.id===f.lot);return `<div class="qi"><span><b>${f.lot}</b> · ${pn(l.pr)} ${qq(l.open)}<br><span class="small muted">${esc(f.why)}</span></span><span class="row"><span class="pill ${l.hid?'hidden':'open'}">${l.hid?t('hidden'):t('open')}</span><button class="btn sm ${l.hid?'alt':'bad'}" data-a="flag" data-v="${f.id}">${l.hid?t('Restore'):t('Hide')}</button></span></div>`}).join('')}</div><p class="small muted">${L('Hiding removes the lot from public totals at once.','लपवल्यावर लॉट लगेच सार्वजनिक बेरजेतून निघतो.')}</p></section>
 <section class="card"><h2>${t('Assist a farmer')}</h2><p class="muted small">${L('Start a farmer-approved session. The produce stays in the farmer’s name, and the record shows that you entered it.','शेतकऱ्याच्या परवानगीने सत्र सुरू करा. माल शेतकऱ्याच्याच नावावर राहतो; नोंद तुम्ही केली हे दिसते.')}</p>
  <label class="f" for="asF">${t('Farmer')}<select class="inp" id="asF"><option value="F01">${esc(un('F01'))} · ${USERS.F01.ph}</option></select></label>
  <label class="row" style="margin:12px 0;font-weight:600"><input type="checkbox" id="asC" style="width:24px;height:24px"> ${L('Farmer verified the phone code and agrees','शेतकऱ्याने फोन कोड पडताळला व संमती दिली')}</label>
  <button class="btn" data-a="assist">${L('Start assisted listing','मदतीने नोंद सुरू करा')}</button></section>
 <section class="card"><h2>${L('Sale corrections','विक्री दुरुस्ती')}</h2>${S.sales.length?`<div class="q" style="margin-top:12px">${few([...S.sales].sort((a,b)=>!!b.rev-!!a.rev),'sc',5).map(s=>`<div class="qi"><span><b>${s.id}</b> · ${pn(s.pr)} ${qq(s.kg)} × ${rs(s.rate)}</span><span class="pill ${s.rev?'withdrawn':'closed'}">${s.rev?L('reversed','उलटवले'):L('recorded','नोंदवले')}</span></div>`).join('')}</div>${moreBtn('sc',S.sales.length,5,['sales','विक्री'])}`:`<div class="empty" style="margin-top:12px"><b>${L('Queue empty','रांग रिकामी')}</b>${L('Farmers request corrections with a reason.','शेतकरी कारणासह दुरुस्ती मागतात.')}</div>`}</section>
 </div>`}
async function exportData(fmt){const gp=USERS[S.user].gps[0];const txt=(await send('/exports',{format:fmt})).data.content;
 show(`<h2 id="mt">${t('Export')} ${fmt.toUpperCase()} · ${t(GPS[gp])}</h2><p class="small muted">${L('Same calculation as the screen. Aggregates only, no names or phone numbers. Downloads are blocked in this preview, so copy the file instead.','स्क्रीनसारखीच गणना. फक्त बेरीज, नावे किंवा फोन नाहीत. या पूर्वावलोकनात डाउनलोड बंद आहे, म्हणून कॉपी करा.')}</p><pre id="exTxt">${esc(txt)}</pre><div class="row"><button class="btn gold" data-a="copy">${t('Copy')}</button><button class="btn alt" data-a="close">${t('Close')}</button></div>`);save()}

/* ---------- S09 admin ---------- */
function V_admin(){
 return `<div class="hero"><div><span class="kicker">${t('Admin')}</span><h1>${S.feeds.PUN.st==='delayed'?L('Pune feed missed its update window','पुणे स्रोताची अद्यतन वेळ चुकली'):L(`All ${MKS.length} market feeds are fresh`,`सर्व ${dig(MKS.length)} बाजार स्रोत ताजे आहेत`)}</h1><p>${L('Simulated imports. Every sensitive action asks for a reason and lands in the audit history.','नमुना आयात. प्रत्येक संवेदनशील कृतीसाठी कारण लागते व ते लेखापरीक्षण इतिहासात जाते.')}</p></div></div>
 <div class="grid g2" style="margin-bottom:12px">${few([...MKS].sort((a,b)=>(S.feeds[b].st!=='fresh')-(S.feeds[a].st!=='fresh')||(b==='PUN')-(a==='PUN')),'fd',6).map(m=>{const f=S.feeds[m],bs=S.batches.filter(b=>b.m===m);return `<section class="card feed"><div class="fh"><h2>${t(MK[m])}</h2><span class="pill ${f.st}">● ${t(f.st)}</span></div>
  <dl class="meta"><dt>${L('Last retrieval','शेवटचे आणले')}</dt><dd>${dl(TODAY)} ${dig(f.chk)} IST</dd><dt>${L('Latest trade date','नवीनतम व्यवहार दिनांक')}</dt><dd>${dl(TODAY)}</dd><dt>${L('Accepted / rejected','स्वीकारले / नाकारले')}</dt><dd>${nf(bs.reduce((a,b)=>a+b.acc,0))} / ${nf(bs.reduce((a,b)=>a+b.rej,0))}</dd><dt>${L('Rows with errors','चुकीच्या ओळी')}</dt><dd>${nf(S.quar.filter(q=>q.m===m).length)}</dd></dl>
  <div class="acts"><button class="btn sm alt" data-a="replayB" data-v="${m}">${L('Send file again','फाइल पुन्हा')}</button><button class="btn sm alt" data-a="badB" data-v="${m}">${L('Try a bad file','चुकीची फाइल')}</button>${m==='PUN'?`<button class="btn sm ico ${f.st==='delayed'?'':'bad'}" data-a="feed" title="${f.st==='delayed'?L('Reconnect feed','स्रोत पुन्हा जोडा'):L('Disconnect feed','स्रोत तोडा')}" aria-label="${f.st==='delayed'?L('Reconnect feed','स्रोत पुन्हा जोडा'):L('Disconnect feed','स्रोत तोडा')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v9M6.3 7.2a8 8 0 1 0 11.4 0"/></svg></button>`:''}</div></section>`}).join('')}</div><div style="margin-bottom:26px">${moreBtn('fd',MKS.length,6,['market feeds','बाजार स्रोत'])}</div>
 <section class="card" style="margin-bottom:26px"><h2>${t('Import batches')}</h2><div class="scroll"><table class="stack" style="margin-top:10px"><thead><tr><th>${L('Batch','बॅच')}</th><th>${L('File code','फाइल कोड')}</th><th class="r">${L('Accepted','स्वीकारले')}</th><th class="r">${L('Rejected','नाकारले')}</th><th>${L('Time','वेळ')}</th><th>${L('Note','टीप')}</th></tr></thead><tbody>${few([...S.batches].sort((a,b)=>(b.rej>0)-(a.rej>0)),'bt8',8).map(b=>`<tr><td><b>${b.id}</b></td><td><code>${b.sum}</code></td><td class="r">${nf(b.acc)}</td><td class="r">${nf(b.rej)}</td><td>${dig(b.t)}</td><td>${b.rej?L(`${b.rej} ${b.rej===1?'row':'rows'} set aside`,`${dig(b.rej)} ओळ वेगळी`):''}</td></tr>`).join('')}</tbody></table></div>${moreBtn('bt8',S.batches.length,8,['batches','बॅच'])}
 ${S.quar.length?`<h3 style="margin-top:18px">${L('Rows set aside','वेगळ्या ठेवलेल्या ओळी')}</h3><div class="q" style="margin-top:8px">${S.quar.map(q=>`<div class="qi"><span><b>${q.b} · ${L('row','ओळ')} ${q.row}</b> · <code>${q.reason}</code><br><span class="small muted">${esc(q.raw)}</span></span><span class="pill rejected">${L('set aside','वेगळी ठेवली')}</span></div>`).join('')}</div><p class="small muted">${L('The last good price keeps its original date. A modal price is never invented from min and max.','शेवटचा योग्य भाव त्याच्या मूळ दिनांकासह राहतो. किमान-कमाल वरून सरासरी भाव तयार केला जात नाही.')}</p>`:''}</section>
 <div class="grid g2">
 <section class="card" style="grid-column:1/-1"><h2>${t('Crop and market mapping')}</h2><div class="scroll mapscroll"><table class="stack" style="margin-top:10px"><thead><tr><th>${L('External key','बाह्य की')}</th><th>${t('Crop')}</th><th>${L('Market','बाजार')}</th><th>${t('Unit')}</th><th>${L('Rev','आवृत्ती')}</th></tr></thead><tbody>${[...MKS.flatMap(m=>CROPS.filter(c=>BASE[c][m]).map(c=>[m+':'+PR[c].k+':A',c,m,m==='PUN'&&c==='TO'?'INR/kg → q':'INR/q'])),['PUN:ONION:RED:B','ON','PUN','INR/q'],['LSL:ONION:RED:B','ON','LSL','INR/q']].map(r=>`<tr><td><code>${r[0]}</code></td><td>${pn(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td><td>${dig(1)}</td></tr>`).join('')}</tbody></table></div></section>
 <section class="card"><h2>${t('Role grants')}</h2><div class="q" style="margin-top:10px">${S.grants.map(g=>`<div class="qi"><span><b>${esc(un(g.u)||g.u)}</b> · ${g.u}</span><span class="small">${t(ROLE[g.role])} · ${esc(g.gp)}</span></div>`).join('')}</div>
  <form id="grF" class="fgrid" style="margin-top:14px" novalidate><label class="f" for="g_u">${L('User','वापरकर्ता')}<select class="inp" id="g_u">${Object.keys(USERS).map(k=>`<option value="${k}">${k} · ${esc(un(k))}</option>`).join('')}</select></label>
  <label class="f" for="g_r">${L('Role','भूमिका')}<select class="inp" id="g_r">${['farmer','buyer','gp'].map(r=>`<option value="${r}">${t(ROLE[r])}</option>`).join('')}</select></label>
  <label class="f" for="g_g">${t('Village')}<select class="inp" id="g_g">${Object.keys(GPS).map(k=>`<option value="${k}">${t(GPS[k])}</option>`).join('')}</select></label>
  <label class="f" for="g_w">${t('Reason')} *<input class="inp" id="g_w" placeholder="${L('Required','आवश्यक')}"></label><div class="err" id="gE" role="alert"></div><button class="btn" type="submit">${L('Grant role','भूमिका द्या')}</button></form></section>
 </div>
 <section class="card" style="margin-top:26px"><h2>${t('Audit history')}</h2><div class="log" style="margin-top:12px">${S.audit.map(a=>`<div><b>${dig(a.t)}</b> · ${esc(a.a)} · ${esc(a.e)}</div>`).join('')}</div></section>`}

/* ---------- S10 account ---------- */
function V_account(){const dr=S.drafts.filter(d=>!S.user||d.own===S.user||d.act===S.user);
 return `<div class="hero"><div><span class="kicker">${t('Account')}</span><h1>${S.user?esc(un(S.user)):t('Visitor')}</h1><p>${t(ROLE[S.role])}${S.user?' · '+USERS[S.user].ph:''}</p></div>${S.user?`<button class="btn bad" data-a="signout">${t('Shared device sign out')}</button>`:`<a class="btn gold" href="#sign-in">${t('Sign in')}</a>`}</div>
 <div class="grid g2">
 <section class="card"><h2>${t('Language')} · ${t('Theme')}</h2><div class="row" style="margin-top:14px"><span class="seg">${[['mr','मराठी'],['en','English']].map(([k,v])=>`<button class="${S.lang===k?'on':''}" data-a="setLang" data-v="${k}">${v}</button>`).join('')}</span>
 <span class="seg">${[['light',t('Light')],['dark',t('Dark')],['auto',L('Device','उपकरण')]].map(([k,v])=>`<button class="${(document.documentElement.dataset.theme||'auto')===k?'on':''}" data-a="setTheme" data-v="${k}">${v}</button>`).join('')}</span></div>
 <p class="small muted">${L('Your choice is remembered on this device. Switching language keeps the page and anything you typed.','तुमची निवड या उपकरणावर लक्षात राहते. भाषा बदलल्याने पान व भरलेली माहिती तशीच राहते.')}</p></section>
 <section class="card"><h2>${t('Sync status')}</h2><p class="mid" style="margin-top:10px">${S.offline?'⚡ '+t('Offline'):'● '+t('Online')}</p><p class="small muted">${L('Public prices are cached with their dates. Private offers and sales always need a connection.','सार्वजनिक भाव दिनांकासह जतन असतात. खाजगी ऑफर व विक्रीसाठी इंटरनेट लागते.')}</p></section>
 <section class="card"><h2>${t('Saved drafts')}</h2>${dr.length?`<div class="q" style="margin-top:12px">${dr.map(d=>`<div class="qi"><span><b>${d.id}</b> · ${pn(d.pr)} ${qq(d.kg)} · ${t(GPS[d.gp])}<br><span class="small muted">${t(d.st)} · ${L('not counted in village totals','गावाच्या बेरजेत मोजले नाही')}</span></span><span class="row"><button class="btn sm" data-a="syncD" data-v="${d.id}" ${S.offline||d.st==='draft'&&false?'disabled':''}>${L('Review & sync','तपासा व सिंक करा')}</button><button class="btn sm bad" data-a="discD" data-v="${d.id}">${L('Discard','काढून टाका')}</button></span></div>`).join('')}</div>`:`<div class="empty" style="margin-top:12px"><b>${L('No drafts','मसुदे नाहीत')}</b>${L('Go offline and list produce to see a pending draft.','ऑफलाइन जाऊन माल नोंदवल्यास प्रलंबित मसुदा दिसेल.')}</div>`}</section>
 <section class="card"><h2>${t('Consent')}</h2>${[['notice',L('Privacy notice v1 accepted','गोपनीयता सूचना v1 स्वीकारली')],['assist',L('Allow GP operator to assist me','ग्रामपंचायत ऑपरेटरला मदत करू द्या')]].map(([k,v])=>`<label class="row" style="margin-top:12px;font-weight:600"><input type="checkbox" data-a="consent" data-v="${k}" ${S.consent[k]?'checked':''} style="width:24px;height:24px"> ${v}</label>`).join('')}
 <h3 style="margin-top:20px">${t('Help')}</h3><p class="small">${L('GP help desk, Mon–Sat 10:00–17:00. Ask the Pimpali GP office for training.','ग्रामपंचायत मदत कक्ष, सोम–शनि १०:००–१७:००. प्रशिक्षणासाठी पिंपळी ग्रामपंचायत कार्यालयात विचारा.')}</p>
 <div class="row">${GUIDE[S.role]?`<button class="btn alt sm" data-a="guideOn">${L('How it works','हे कसे चालते')}</button>`:''}<button class="btn alt sm" data-a="reset">↺ ${t('Reset demo')}</button></div></section>
 </div>`}
function V_denied(r){return `<div class="empty" style="padding:60px 20px"><b style="font-size:34px">🔒 ${t('Access denied')}</b><p>${L(`Your current role cannot open “${t(NAMES[r])}”. Nothing private was loaded.`,`तुमच्या सध्याच्या भूमिकेला “${t(NAMES[r])}” उघडता येत नाही. कोणतीही खाजगी माहिती लोड झाली नाही.`)}</p><div class="row" style="justify-content:center;margin-top:14px"><a class="btn" href="#markets">${t('Market prices')}</a><button class="btn gold" data-a="signFor" data-v="${r}">${t('Sign in')}</button></div></div>`}
const V={markets:V_markets,balance:V_balance,'sign-in':V_signin,sell:V_sell,'my-lots':V_mylots,buy:V_buy,offers:V_offers,gp:V_gp,admin:V_admin,account:V_account};

/* ---------- after render ---------- */
let trendRO;
function after(r){
 if(r==='markets'&&$('#trend')){drawTrend();if(trendRO)trendRO.disconnect();trendRO=new ResizeObserver(()=>drawTrend());trendRO.observe($('#trend'))}
 if(r==='balance'){const bm=$('#beam');if(bm&&S._ang){requestAnimationFrame(()=>requestAnimationFrame(()=>{bm.style.transform=`rotate(${S._ang.to}deg)`}))}
  document.querySelectorAll('[data-from]').forEach(el=>{const a=+el.dataset.from,b=+el.dataset.to;if(a===b||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/1100),e=1-(1-k)**3;el.textContent=nf(Math.round((a+(b-a)*e)*100)/100);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
  S.just=0}
 if(r==='sell'){const ph=$('#s_photo');ph&&ph.addEventListener('change',()=>{const f=ph.files[0],none=L('No photo','फोटो नाही');$('#s_fn').textContent=f?f.name:none;if(!f){$('#ph').innerHTML='';return}const u=URL.createObjectURL(f);$('#ph').innerHTML=`<div class="row" style="margin-top:12px"><img src="${u}" alt="" style="width:90px;height:90px;object-fit:cover;border-radius:12px;border:2px solid var(--line)"><span class="pill pending">${L('Private until scanned','स्कॅन होईपर्यंत खाजगी')}</span><button class="btn sm alt" type="button" id="phX">${L('Remove','काढा')}</button></div>`;$('#phX').onclick=()=>{ph.value='';$('#s_fn').textContent=none;$('#ph').innerHTML=''}})}
}

/* ---------- actions ---------- */
const applyTheme=v=>{if(v==='auto'){delete document.documentElement.dataset.theme;try{localStorage.removeItem(TKEY)}catch(e){}}else{document.documentElement.dataset.theme=v;try{localStorage.setItem(TKEY,v)}catch(e){}}};
const A={
 go:v=>{location.hash=v},
 jump:v=>{const e=document.getElementById(v);e&&e.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'})},
 listThis:v=>{const[gp,pr,day]=v.split('|');S.gp=gp;sf.pr=pr;sf.day=day;render(false);A.jump('sellF');const q=$('#s_qty');q.focus({preventScroll:true});q.select();toast(L(`${pn(pr)}, ${dl(day)} filled in. Enter your quantity.`,`${pn(pr)}, ${dl(day)} भरले. तुमचे प्रमाण लिहा.`))},
 guideOff:()=>{S.guide[S.role]=1;render(false)},guideOn:()=>{delete S.guide[S.role];save();location.hash=MAIN[S.role]},
 lang:()=>{S.lang=S.lang==='mr'?'en':'mr';render(false)},setLang:v=>{S.lang=v;render(false)},
 theme:()=>{const cur=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');applyTheme(cur==='dark'?'light':'dark');render(false)},
 setTheme:v=>{applyTheme(v);render(false)},
 net:()=>{S.offline=!S.offline;if(!S.offline&&S.drafts.some(d=>d.st==='pending'))toast(L('Back online. Pending drafts are waiting for your review in Account.','पुन्हा ऑनलाइन. प्रलंबित मसुदे खाते विभागात तपासणीसाठी आहेत.'));else toast(S.offline?t('Offline, showing saved data'):t('Online'));render(false)},
 reset:async()=>{toast(L('Resetting the demo. This takes a few seconds…','डेमो रीसेट होत आहे. काही सेकंद लागतील…'));await sendFresh('/demo/reset');const l=S.lang;S=fill();S.lang=l;await Promise.all([loadPrices(),sync()]);sg={u:null,step:1,err:''};sf={pr:'ON',qty:'12',unit:'q',day:TODAY,exp:'23:59',ask:'',notes:'',photo:''};lastLang='';toast(L('Demo reset to 10:00 IST starting data.','डेमो १०:०० IST च्या सुरुवातीच्या माहितीवर रीसेट.'));location.hash='markets';render()},
 crop:v=>{S.crop=v;render(false)},grade:v=>{S.grade=v;render(false)},range:v=>{S.range=+v;render(false)},tbl:()=>{S.tbl=!S.tbl;render(false)},
 resetF:()=>{S.crop='ON';S.grade='A';S.date=TODAY;render(false)},
 bcrop:v=>{S.bcrop=v;render(false)},bday:v=>{S.bday=v;render(false)},
 pick:v=>{sg={u:v,step:2,err:'',ch:sendFresh('/auth/challenges',{user:v})};sg.ch.catch(()=>{});render(false)},sgback:()=>{sg={u:null,step:1,err:''};render(false)},
 signout:async()=>{try{await sendFresh('/auth/logout')}catch(e){if(e.status!==401)throw e}S.drafts=S.drafts.filter(d=>d.own!==S.user&&d.act!==S.user);S.cmp=null;S.costs={};S.lastPub=S.lastSale=null;await sync();sg={u:null,step:1,err:''};toast(L('Signed out. Private drafts and screens were cleared from this device.','साइन आउट. खाजगी मसुदे व स्क्रीन या उपकरणावरून काढले.'));location.hash='markets';render()},
 signFor:v=>{S.ret=v;location.hash='sign-in'},
 close:()=>hide(),
 draft:()=>{const {e,kg}=sellCheck();const bad=Object.values(e)[0];if(bad){sellUpdate();toast(bad);return}S.drafts.push({id:'D'+S.nextD++,st:'draft',pr:sf.pr,kg,day:sf.day,exp:sf.day+'T'+sf.exp,ask:norm(sf.ask)?+norm(sf.ask):null,notes:sf.notes,own:owner(),act:S.user,gp:S.gp,key:newKey()});toast(L('Draft saved on this device. It is not public.','मसुदा या उपकरणावर जतन. तो सार्वजनिक नाही.'));save()},
 publish:(v,el)=>publish(el),
 replay:async()=>{if(S.lastPub)S.lastPub.id=(await send('/listings',S.lastPub.body,{key:S.lastPub.key})).data.id;toast(L(`Already published as ${S.lastPub?S.lastPub.id:''}. No second lot was added.`,`${S.lastPub?S.lastPub.id:''} म्हणून आधीच प्रकाशित. दुसरा लॉट जोडला नाही.`))},
 lotf:v=>{S.lotf=v;render(false)},more:v=>{opened[v]=!opened[v];render(false)},
 editLot:v=>{const l=S.lots.find(x=>x.id===v),sold=l.total-l.open;show(`<h2 id="mt">${t('Edit')} ${l.id}</h2><p class="muted">${L('You can raise or lower the total, but not below what is already sold. Changing crop, village or day needs a new listing.','एकूण वाढवू किंवा कमी करू शकता, पण विकलेल्यापेक्षा कमी नाही. पीक, गाव किंवा दिवस बदलायचा असल्यास नवीन नोंद करा.')}</p><label class="f" for="el_q">${L('Total','एकूण')} (${t('q')})<input class="inp num" id="el_q" inputmode="decimal" value="${l.total/100}"></label><div class="err" id="elE"></div><div class="row" style="margin-top:12px"><button class="btn" data-a="saveLot" data-v="${v}">${t('Confirm')}</button><button class="btn alt" data-a="close">${t('Cancel')}</button></div>`)},
 saveLot:async v=>{const l=S.lots.find(x=>x.id===v),n=norm($('#el_q').value),sold=l.total-l.open;if(!/^\d+(\.\d{1,4})?$/.test(n)||kgOf(n)<=sold||+n<=0){$('#elE').textContent=L('Enter a positive total above the sold amount.','विकलेल्यापेक्षा जास्त धन एकूण भरा.');return}await patch('/listings/'+v,{action:'resize',quantity:n,unit:'q'},{ver:l.ver});await sync();hide();render(false)},
 wdLot:v=>{const l=S.lots.find(x=>x.id===v),b=bal(l.gp,l.pr,l.day);show(`<h2 id="mt">${t('Withdraw')} ${l.id}?</h2><p>${qq(l.open)} ${pn(l.pr)} ${L('will leave the village board.','गावाच्या फलकावरून निघेल.')}</p><div class="banner warn">${t('Supply')} ${nf(b.s)} → ${nf(b.s-l.open/100)} ${t('q')}</div><label class="f" for="wd_r">${t('Reason')}<input class="inp" id="wd_r" maxlength="200" value="${L('Keeping for storage','साठवणुकीसाठी ठेवत आहे')}"></label><div class="row" style="margin-top:12px"><button class="btn bad" data-a="wdOk" data-v="${v}">${t('Withdraw')}</button><button class="btn alt" data-a="close">${t('Cancel')}</button></div>`)},
 wdOk:async v=>{const l=S.lots.find(x=>x.id===v);await patch('/listings/'+v,{action:'withdraw',reason:$('#wd_r').value.trim()||'—'},{ver:l.ver});await sync();hide();toast(L('Lot withdrawn. Linked quotes were closed and both parties alerted.','लॉट मागे घेतला. संबंधित दर बंद व दोघांना सूचना.'));render(false)},
 cmpLot:v=>{const q=S.quotes.find(x=>x.lot===v&&x.st==='open');S.cmp=q&&q.id},
 newReq:()=>{reqKey=newKey();const u=USERS[S.user];show(`<h2 id="mt">${L('New request','नवीन मागणी')}</h2><form id="rF" class="fgrid" novalidate><label class="f" for="r_g">${t('Village')}<select class="inp" id="r_g">${u.gps.map(g=>`<option value="${g}">${t(GPS[g])}</option>`).join('')}</select></label><label class="f" for="r_p">${t('Crop')}<select class="inp" id="r_p">${CROPS.map(k=>`<option value="${k}">${pn(k)} · A</option>`).join('')}</select></label><label class="f" for="r_q">${t('Quantity')} (${t('q')})<input class="inp num" id="r_q" inputmode="decimal" value="10"></label><label class="f" for="r_t">${L('Target rate (optional)','लक्ष्य दर (ऐच्छिक)')}<input class="inp num" id="r_t" inputmode="decimal"></label><div class="err" id="rE"></div><div class="row"><button class="btn dem" type="submit">${L('Post demand','मागणी टाका')}</button><button class="btn alt" type="button" data-a="close">${t('Cancel')}</button></div></form>`)},
 closeReq:v=>{const r=S.reqs.find(x=>x.id===v),n=S.quotes.filter(x=>x.req===v&&x.st==='open'&&x.exp>NOW).length;
  ask({title:L('Close this request?','ही मागणी बंद करायची?'),body:`<b>${r.id} · ${pn(r.pr)} · ${qq(r.open)}</b><br>${t(GPS[r.gp])} · ${dl(r.day)}`,
   note:L('You cannot reopen it later.','ती नंतर पुन्हा उघडता येणार नाही.')+(n?' '+L(`${n} open quote${n===1?'':'s'} linked to it will also close.`,`तिच्याशी जोडलेले ${dig(n)} उघडे दरही बंद होतील.`):''),
   no:L('No, keep it open','नाही, उघडी ठेवा'),yes:L('Yes, close it','हो, बंद करा'),act:'closeReqOk',v})},
 closeReqOk:async v=>{await patch('/requests/'+v,{action:'close'},{ver:S.reqs.find(x=>x.id===v).ver});await sync();hide();toast(L(`Request ${v} closed.`,`मागणी ${v} बंद केली.`));render(false)},
 quote:v=>quoteForm(v),
 wdQuote:v=>ask({title:L('Withdraw this quote?','हा दर मागे घ्यायचा?'),body:quoteLine(v),note:L('The farmer can no longer accept it.','शेतकरी तो पुढे स्वीकारू शकणार नाही.'),
  no:L('No, keep it','नाही, राहू द्या'),yes:L('Yes, withdraw','हो, मागे घ्या'),act:'wdQuoteOk',v}),
 wdQuoteOk:async v=>{await patch('/offers/'+v,{action:'withdraw'});await sync();hide();toast(L(`Quote ${v} withdrawn.`,`दर ${v} मागे घेतला.`));render(false)},
 cmpQ:v=>{S.cmp=v;render(false);const c=$('#cmpCard');c&&c.scrollIntoView({behavior:'smooth',block:'start'})},
 decline:v=>ask({title:L('Decline this quote?','हा दर नाकारायचा?'),body:esc(un(S.quotes.find(x=>x.id===v).by))+'<br>'+quoteLine(v),note:L('You cannot accept it later. Your lot stays open for other buyers.','नंतर तो स्वीकारता येणार नाही. तुमचा लॉट इतर खरेदीदारांसाठी उघडा राहील.'),
  no:L('No, keep it','नाही, राहू द्या'),yes:L('Yes, decline','हो, नाकारा'),act:'declineOk',v}),
 declineOk:async v=>{await patch('/offers/'+v,{action:'decline'});await sync();hide();toast(L('Quote declined. The lot stays open.','दर नाकारला. लॉट उघडाच राहतो.'));render(false)},
 demoCosts:v=>{const q=S.quotes.find(x=>x.id===v),l=S.lots.find(x=>x.id===q.lot);for(const m of cmpMk(l.pr,l.gp))S.costs[m]=String(m===home(l.gp)?600:COST[m]||1900);S.costs[v]='0';render(false)},
 tm:v=>{const a=S.tm||[];S.tm=a.includes(v)?(a.length>1?a.filter(x=>x!==v):a):[...a,v];render(false)},
 sale:v=>saleForm(v),
 saleRetry:async v=>{if(S.lastSale)v=(await send('/sales',S.lastSale.body,{key:S.lastSale.key})).data.id;toast(L(`Already recorded as ${v}. Nothing changed.`,`${v} म्हणून आधीच नोंदवले. काहीही बदलले नाही.`))},
 saleAgain:async v=>{try{await send('/sales',S.lastSale?S.lastSale.body:{offerId:v,quantity:'1',unit:'q',rate:'1'},{key:newKey()})}catch(e){if(e.status!==409)throw e}
  toast(L(`Not possible: quote ${v} is already used. A new sale needs a new quote.`,`नाकारले: दर ${v} आधीच वापरला. नवीन विक्रीसाठी नवीन दर हवा.`))},
 export:v=>exportData(v),
 copy:()=>{const x=$('#exTxt').textContent;try{navigator.clipboard.writeText(x).then(()=>toast(L('Copied','कॉपी झाले')),()=>toast(L('Copy blocked. Select the text instead.','कॉपी बंद. मजकूर निवडा.')))}catch(e){toast(L('Copy blocked. Select the text instead.','कॉपी बंद. मजकूर निवडा.'))}},
 app:async v=>{const[id,st]=v.split('|');const a=S.apps.find(x=>x.id===id);if(a.by===S.user){toast(L('A second operator must review this.','दुसऱ्या ऑपरेटरने तपासायला हवे.'));return}if(st==='verified')return A.appOk(v);
  ask({title:L('Reject this buyer?','हा खरेदीदार नाकारायचा?'),body:`<b>${esc(a.name)} · ${a.id}</b><br>${esc(a.proof)}`,note:L('They will not be able to buy here. You cannot undo this.','त्यांना इथे खरेदी करता येणार नाही. हे परत बदलता येणार नाही.'),no:L('No, go back','नाही, मागे जा'),yes:L('Yes, reject','हो, नाकारा'),act:'appOk',v})},
 appOk:async v=>{const[id,st]=v.split('|'),a=S.apps.find(x=>x.id===id);await patch('/reviews/'+a.review,{decision:st==='verified'?'approve':'reject',reason:'documents checked'});await sync();hide();toast(st==='verified'?L(`${a.name} approved.`,`${a.name} मंजूर.`):L(`${a.name} rejected.`,`${a.name} नाकारले.`));render(false)},
 flag:async v=>{const f=S.flags.find(x=>x.id===v),l=S.lots.find(x=>x.id===f.lot);if(l.hid){if(l.st!=='open'||l.exp<=NOW){toast(L('Cannot restore: this lot is closed or has expired.','पुन्हा दाखवता येत नाही: लॉट बंद आहे किंवा मुदत संपली.'));return}return A.flagOk(v)}
  ask({title:L('Hide this lot?','हा लॉट लपवायचा?'),body:`<b>${l.id} · ${pn(l.pr)} · ${qq(l.open)}</b><br>${esc(f.why)}`,note:L('Buyers will no longer see it and it leaves the village totals. You can restore it later.','खरेदीदारांना तो दिसणार नाही व गावाच्या बेरजेतून निघेल. नंतर पुन्हा दाखवता येईल.'),no:L('No, keep it','नाही, राहू द्या'),yes:L('Yes, hide it','हो, लपवा'),act:'flagOk',v})},
 flagOk:async v=>{const f=S.flags.find(x=>x.id===v),l=S.lots.find(x=>x.id===f.lot),h=!l.hid;await patch('/flags/'+v,{hidden:h});await sync();hide();toast(h?L(`${l.id} is hidden.`,`${l.id} लपवला.`):L(`${l.id} is visible again.`,`${l.id} पुन्हा दिसत आहे.`));render(false)},
 assist:async()=>{if(!$('#asC').checked){toast(L('The farmer must verify and agree first.','आधी शेतकऱ्याने पडताळणी व संमती द्यायला हवी.'));return}await send('/consents',{farmer:$('#asF').value,farmerAgreed:true});await sync();location.hash='sell'},
 endAssist:async()=>{await send('/consents/'+S.assist.code+'/end');await sync();location.hash='gp';render()},
 replayB:async v=>{const b=S.batches.find(x=>x.m===v);await send('/imports/'+b.id+'/replay');await sync();toast(L(`File ${b.id} was already added. No prices changed.`,`फाइल ${b.id} आधीच जोडलेली आहे. भाव बदलले नाहीत.`));render(false)},
 badB:async v=>{const id=v+'-1215b';if(S.batches.some(b=>b.id===id)){toast(L('This file was already imported.','ही फाइल आधीच आयात झाली.'));return}const rows=CROPS.filter(c=>ref(c,v)).slice(0,5).map(c=>{const p=price(c,v,'A',TODAY);return{product:c,date:TODAY,min:p.min,modal:p.mod,max:p.max,source:p.src}});
  rows.push({product:'ON',date:TODAY,min:2400,modal:2200,max:2600,line:7,raw:v+',ONION,RED,A,2026-12-15,min=2400,modal=2200,max=2600'});
  await send('/imports',{market:v,rows});await sync();render(false)},
 feed:async()=>{const f=S.feeds.PUN;await patch('/admin/feeds/PUN',{status:f.st==='delayed'?'fresh':'delayed'});await sync();render(false)},
 consent:async v=>{S.consent[v]=!S.consent[v];save();if(S.user)await patch('/me/consents',{purpose:v,granted:S.consent[v]})},
 syncD:async v=>{const d=S.drafts.find(x=>x.id===v);if(S.offline){toast(L('Still offline.','अजून ऑफलाइन.'));return}await publish(null,d);S.drafts=S.drafts.filter(x=>x.id!==v);render(false)},
 discD:v=>{S.drafts=S.drafts.filter(x=>x.id!==v);toast(L('Unsent draft discarded. The village total never included it.','न पाठवलेला मसुदा काढला. गावाच्या बेरजेत तो कधीच नव्हता.'));render(false)}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const act=()=>{const f=A[el.dataset.a];if(f)run(el.dataset.a+'|'+(el.dataset.v||''),()=>f(el.dataset.v,el))};
 if(el.type==='checkbox'){act();return}
 if(el.tagName!=='A')e.preventDefault();act();if(el.tagName==='A'&&el.dataset.a==='close')hide()});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset.c==='gp'){S.gp=el.value;
  /* a village that does not grow the chosen crop opens on its own main crop instead of an empty board */
  const idle=(c,d)=>{const b=bal(S.gp,c,d);return !b.s&&!b.d};if(idle(S.crop,TODAY))S.crop=MAIN_CROP[S.gp];if(idle(S.bcrop,S.bday))S.bcrop=MAIN_CROP[S.gp];
  render(false);toast(L(`Showing ${t(GPS[S.gp])}. Figures refreshed for this village only.`,`${t(GPS[S.gp])} दाखवत आहे. फक्त या गावाची माहिती.`))}
 else if(el.dataset.c==='bfg'||el.dataset.c==='bfc'){bf[el.dataset.c==='bfg'?'g':'c']=el.value;opened.lots=false;render(false);const n=document.getElementById(el.id);n&&n.focus()}
 else if(el.dataset.c==='wfg'||el.dataset.c==='wfc'){wf[el.dataset.c==='wfg'?'g':'c']=el.value;opened.want=false;render(false);const n=document.getElementById(el.id);n&&n.focus()}
 else if(el.dataset.c==='qreq')$('#qNew').hidden=el.value!=='new';
 else if(el.dataset.c==='date'){S.date=el.value;render(false)}
 else if(el.dataset.c==='crop'){S.crop=el.value;render(false)}
 else if(el.dataset.c==='grade'){S.grade=el.value;render(false)}
 else if(el.dataset.s){sf[el.dataset.s]=el.value;if(el.dataset.s==='pr'||el.dataset.s==='day'||el.dataset.s==='unit')sellUpdate()}});
document.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.s){sf[el.dataset.s]=el.value;sellUpdate()}
 if(el.dataset.cost){S.costs[el.dataset.cost]=el.value;const qt=S.quotes.find(x=>x.id===el.dataset.q);const pos=el.selectionStart,k=el.dataset.cost;$('#cmpCard').innerHTML=cmpBlock(qt);const n=document.querySelector(`[data-cost="${k}"]`);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}save()}
 if(el.id==='x_q'){const f=$('#saleF');f&&salePrev(f.dataset.v)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;run('form|'+f.id,()=>submit(f))});
async function submit(f){
 if(f.id==='otpF'){const who=sg.u,c=norm($('#otp').value),acceptTerms=$('#terms').checked;
  try{const ch=await sg.ch;await sendFresh('/auth/verify',{challengeId:ch.data.challengeId,code:/^\d{4,8}$/.test(c)?c:'0000',acceptTerms})}
  catch(e){const wrong=e.code==='WRONG_CODE';sg.err=wrong?L('That code did not match. You are still signed out.','कोड जुळला नाही. तुम्ही अजून साइन आउट आहात.'):e.code==='TERMS_REQUIRED'?L('Please accept the terms to continue.','पुढे जाण्यासाठी अटी स्वीकारा.'):errText(e);
   if(!e.status)sg.ch=sendFresh('/auth/challenges',{user:who}),sg.ch.catch(()=>{});render(false);if(wrong)$('#otp').focus();return}
  await sync();S.cmp=null;bf={g:'',c:''};wf={g:'',c:''};if(USERS[who].gps.length===1)S.gp=USERS[who].gps[0];sg={u:null,step:1,err:''};
  const ret=S.ret&&allowed(S.ret)?S.ret:MAIN[S.role];S.ret=null;toast(L(`Signed in as ${un(S.user)}`,`${un(S.user)} म्हणून साइन इन`));location.hash=ret;render();return}
 if(f.id==='sellF'){reviewSell();return}
 if(f.id==='qF'){await sendQuote($('#qSub').dataset.v);return}
 if(f.id==='saleF'){await confirmSale(f.dataset.v,$('#xSub'));return}
 if(f.id==='rF'){const q=norm($('#r_q').value),tg=norm($('#r_t').value);if(!/^\d+(\.\d{1,4})?$/.test(q)||+q<=0){$('#rE').textContent=L('Quantity must be more than zero.','प्रमाण शून्यापेक्षा जास्त हवे.');return}if(tg&&!(/^\d+(\.\d{1,2})?$/.test(tg)&&+tg>0)){$('#rE').textContent=L('Target rate must be positive.','लक्ष्य दर धन हवा.');return}
  await send('/requests',{village:$('#r_g').value,product:$('#r_p').value,day:TODAY,quantity:q,unit:'q',target:tg||null},{key:reqKey});await sync();hide();render(false);return}
 if(f.id==='grF'){const w=$('#g_w').value.trim();if(!w){$('#gE').textContent=L('A reason is required for every role change.','प्रत्येक भूमिका बदलासाठी कारण आवश्यक.');return}await send('/admin/grants',{user:$('#g_u').value,role:$('#g_r').value,village:$('#g_g').value,reason:w});await sync();render(false)}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#mod').hidden)hide()});
$('#mod').addEventListener('click',e=>{if(e.target.id==='mod')hide()});
addEventListener('hashchange',async()=>{if(!ready)return;hide();if(!S.offline&&Date.now()-lastSync>1000){try{await sync()}catch(e){}}render()});
/* a remembered crop or village that is no longer in the catalogue would stop every screen from drawing */
function checkSaved(){const u=defaults();if(!CROPS.includes(S.crop))S.crop=u.crop;if(!CROPS.includes(S.bcrop))S.bcrop=u.bcrop;if(!GPS[S.gp])S.gp=u.gp;S.drafts=S.drafts.filter(d=>d&&PR[d.pr]&&GPS[d.gp])}
/* The API can take a few seconds longer to start than the page, so keep trying until it answers. */
let ready=false;
(async()=>{for(let n=1;;n++){try{await Promise.all([loadPrices(),sync()]);checkSaved();break}catch(e){if(n>2)$('#main').textContent=L('Could not reach the server. Trying again…','सर्व्हरशी संपर्क झाला नाही. पुन्हा प्रयत्न करत आहे…');await new Promise(r=>setTimeout(r,1200))}}ready=true;render()})();
}
