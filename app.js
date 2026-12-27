const en={
skip:'Skip to content',navLabel:'Main',navMg:'MountainGuard',navCrew:'CairnTide Crew',navName:'The name',
h1a:'Before the climb.',h1b:'Before the watch.',
heroP:'CairnTide makes safety tools for the moment before you set out. There are two so far: MountainGuard for hikers, and CairnTide Crew for seafarers and the people who manage ships.',
cta:'See MountainGuard',mgName:'MountainGuard 山守',mgH:'Is this route',mgH2:'right for you today?',
mgP:'The same trail is a different trail in other weather, or on tired legs. MountainGuard looks at the route alongside how you are right now, then gives you a recommendation with its reasons and a confidence level.',
c1:'Conditions',c1p:'Wind, rain, visibility, temperature and the state of the ground.',
c2:'You',c2p:'Health data you choose to share, or your own account of how you feel.',
c3:'Route risk',c3p:'Risk tags, who the route suits, and how old the information is.',
mgAfter:'There are only three answers: go, choose something easier, or don’t go. When data is missing or stale, the answer gets more cautious.',
mgS:'In development, not yet on the App Store',mgS1:'Requires iOS 17 or later. The 10 Hong Kong routes in the current build are demonstration data and should not be used to plan a real hike.',
mgS2:'MountainGuard is not a rescue service. Its SOS feature does not call the police or contact anyone automatically, and the app gives no medical diagnosis. In an emergency, call your local emergency number.',
mgS3:'Health data and SOS records are never uploaded. A GPS track is uploaded only when you upload a trip or attach its route to a post.',
mgAlt:'MountainGuard route library listing Hong Kong routes with a recommendation for each',mgCap:'The MountainGuard route library, from a development build. Shown in Chinese.',
crName:'CairnTide Crew 歸岸',crTag:'Crew fatigue self-check',crH:'Everyone who goes to sea',crH2:'should come home.',
crP:'That hope is where CairnTide Crew began. Before the watch, say how tired you are: seafarers complete a self-check on iPhone. Managers see the result on iPad and decide how to follow up. The score is there to start a conversation, not to rule on who can stand a watch.',
ipadAlt:'iPad manager overview showing loaded crew accounts and assessment counts',iphoneAlt:'iPhone crew home screen with today’s self-check not yet completed',
crCap:'Manager view on iPad (from before the rename) and crew view on iPhone. Prototype screens in Chinese, with test data.',
s1:'Crew check in',s1p:'Answer the fatigue questions on iPhone, then see your score and 7-day trend.',
s2:'A watch is optional',s2p:'With an Apple Watch and your permission, heart rate and similar data can add context. The self-check works without one.',
s3:'People follow up',s3p:'Managers view the latest self-checks from their assigned crew on iPad, and set the watch schedule themselves.',
crS:'A final-year project prototype',crS1:'The scoring method has not been validated or trialled on board. This is not a medical device, a fitness-for-duty test, a disciplinary tool, a rest-hour compliance system or an emergency service.',
nH:'A pile of stones and a tide.',nP1:'A cairn is a stack of stones left on a trail so the next person can find the way. The tide is what anyone going to sea needs to know before leaving.',nP2:'Neither will walk the path or steer the ship for you. Both are worth a look before you go.'
};
const root=document.documentElement,btn=document.querySelector('.lang'),zh={};
const each=f=>{document.querySelectorAll('[data-t]').forEach(e=>f(e,e.dataset.t,'textContent'));document.querySelectorAll('[data-alt]').forEach(e=>f(e,e.dataset.alt,'alt'));document.querySelectorAll('[data-label]').forEach(e=>f(e,e.dataset.label,'ariaLabel'))};
each((e,k,p)=>zh[k]=e[p]);
const titles={zh:document.title,en:'CairnTide | Safety tools for before you set out'};
let lang='zh';
btn.addEventListener('click',()=>{
 lang=lang==='zh'?'en':'zh';const d=lang==='en'?en:zh;
 each((e,k,p)=>e[p]=d[k]);
 document.querySelectorAll('nav a[href^="./"]').forEach(a=>a.setAttribute('href',a.getAttribute('href').split('?')[0]+(lang==='en'?'?lang=en':'')));
 root.lang=lang==='en'?'en':'zh-Hant-HK';document.title=titles[lang];
 btn.textContent=lang==='en'?'中文':'English';btn.lang=lang==='en'?'zh-Hant-HK':'en';
});
