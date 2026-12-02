let lang='en';
const portfolio='https://drive.google.com/file/d/1dsrZ6NsvZ9PnsnhpLHdgqc7ZABxpBk2c/view';
const projects=[
{id:'beatcase',name:'Feed the Beat',cat:'ux',label:'INTERACTION / AI-ASSISTED GAME',zhlabel:'交互设计 / AI 辅助游戏',desc:'A webcam rhythm game played with your hands. I designed the rules and feel; AI coding agents wrote the code. Tested with 15 players.',zhdesc:'一个对着摄像头、用双手来玩的音游。规则与手感由我设计，代码由 AI 编程助手完成，并经过 15 位玩家测试。',image:'beat-cover.jpg',href:'feed-the-beat.html'},
{id:'inn',href:'inn-trovert.html',showcase:true,name:'Inn-trovert',cat:'ux',label:'UX RESEARCH / SERVICE DESIGN',zhlabel:'用户研究 / 服务设计',desc:'A gentler way into social connection.',zhdesc:'为社交参与，创造更温和的入口。',image:'inn-cover.webp',pages:[3,4,5,6,7,8,9,10],role:'Independent UX & Service Designer',zhrole:'独立 UX 与服务设计',date:'JUN — OCT 2025',lead:'An inclusive social experience concept that connects digital invitations with in-person activities, designed around barriers to participation in bar-based social settings.',zhlead:'一个包容性的社交体验概念，将数字邀请与线下活动相连接，回应酒吧社交场景中的参与障碍。',sections:[['The question','How might a social experience help people participate at a pace that feels comfortable? Field observations and a survey with 68 valid responses informed the concept.','设计问题','如何让人们以舒适的节奏参与社交？通过实地观察及 68 份有效问卷，识别参与障碍。'],['From research to a service','A service blueprint, mobile user flows, a UI kit, and physical task cards connect the experience across screens and spaces.','从研究到服务','以服务蓝图、移动端用户流程、UI 组件和实体任务卡，将屏幕与线下空间中的体验串联。'],['Testing the moments that matter','Paper prototypes were tested with 3 participants to evaluate invitation timing, recommendations, and task-completion clarity. This project is an independent design concept.','验证关键环节','与 3 位参与者进行纸面原型测试，评估邀请时机、推荐内容和任务完成的清晰度。本项目为独立设计概念。']]},
{id:'what',href:'what-are-you-doing.html',showcase:true,name:'What are you doing?',cat:'ux',label:'INTERACTION / PHYSICAL COMPUTING',zhlabel:'交互设计 / 实体计算',desc:'Exploring the relationship between digital prompts and everyday objects.',zhdesc:'探索数字提示与日常物件之间的关系。',image:'what-cover.webp',pages:[11,12,13,14,15,16],role:'Portfolio design project',zhrole:'作品集设计项目',date:'SELECTED PORTFOLIO',lead:'An interaction design exploration documented through observation, research, physical prototyping, interface design, and technical testing.',zhlead:'一个通过观察、研究、实体原型、界面设计和技术测试展开的交互设计探索。',sections:[['Follow the process','Explore the original project boards below, from the initial observations and mood board to the flowchart, high-fidelity interface, technical testing, and storyboard.','探索设计过程','下方原始图版呈现从初期观察、情绪板、流程图，到高保真界面、技术测试及故事板的设计过程。']]},
{id:'subform',name:'SubForm',cat:'physical',label:'TRANSFORMABLE FURNITURE / INDUSTRIAL DESIGN',zhlabel:'可变形家具 / 工业设计',desc:'A discreet chair exploring safety, privacy, and adaptability.',zhdesc:'以可变形座椅探索安全、隐私与适应性。',image:'subform-cover.webp',pages:[17,18,19,20,21,22,23],role:'Independent Designer',zhrole:'独立设计',date:'FEB — JUN 2025',lead:'A transformable furniture concept designed for private adult use. SubForm explores how an everyday single-seater can balance discretion, adaptability, and safety-oriented features for diverse users.',zhlead:'一款面向成人私密使用场景的可变形家具概念。SubForm 探索如何让日常单人座椅兼顾隐私、形态适应性及面向安全的功能设计，回应不同用户的需求。',sections:[['The design question','The project examines furniture for BDSM contexts, focusing on privacy, adaptability, and safety. Its concept combines an everyday chair form with retractable anchor points and a quick-release system.','设计问题','项目围绕 BDSM 场景中的家具需求，关注隐私、适应性与安全。概念将日常座椅形态与可收纳连接点、快速释放系统相结合。'],['From research to form','The original project boards cover background research, interviews, personas, body-position analysis, market research, mood boards, sketches, physical sketch models, three-view drawings, and transformation scenarios.','从研究到形态','原始图版包括背景研究、访谈、用户画像、身体姿态分析、市场研究、情绪板、草图、实体草模、三视图及变形使用场景。']]},
{id:'shavi',name:'SHAVI',cat:'physical',label:'INDUSTRIAL / APP DESIGN',zhlabel:'工业设计 / 应用设计',desc:'Physical products, digital interfaces, and a connected service scenario.',zhdesc:'实体产品、数字界面与服务场景的连接。',image:'shavi-cover.webp',pages:[24,25,26,27,28,29],role:'Portfolio design project',zhrole:'作品集设计项目',date:'SELECTED PORTFOLIO',lead:'A product and service design exploration spanning physical form, functional components, a companion app, and spatial scenarios.',zhlead:'涵盖产品形态、功能组件、配套应用及空间场景的产品与服务设计探索。',sections:[['Across scales','The original project boards show the definition and analysis, product research, form development, app interface, and scenario display.','跨尺度的设计','原始项目图版展示了定义与分析、产品研究、形态发展、应用界面以及场景展示。']]},
{id:'vtt',name:'VTT → LRC',cat:'web',label:'PRODUCT DESIGN / DIGITAL TOOL',zhlabel:'产品设计 / 数字工具',desc:'Making subtitle conversion clear, local, and practical.',zhdesc:'让字幕转换清晰、便捷，并在本地完成。',role:'Product Manager',zhrole:'产品经理',date:'DEC 2025 — PRESENT',lead:'An Android and web subtitle converter. I led product design, branding, and launch promotion; the Android product reached 1,000+ total downloads, while promotion reached 11,000 views and attracted 500+ followers.',zhlead:'一款 Android 与网页端字幕转换工具。我负责产品设计、品牌及上线推广，Android 产品累计下载超过 1,000 次，推广获得 11,000 次浏览，并收获超过 500 位粉丝。',sections:[['Designed for a real task','Local file processing and batch conversion keep a repeated task manageable. Progress feedback and actionable error messages help users understand what is happening and what to do next.','为真实任务而设计','本地文件处理与批量转换简化重复操作，通过进度反馈和可操作的错误提示，帮助用户理解当前状态和下一步操作。']],url:'https://saltfish-len.github.io/vtt2lrc/',github:'https://github.com/saltfish-len/vtt2lrc'},
{id:'cityweave',href:'cityweave.html',showcase:true,name:'Cityweave',cat:'ux',label:'SKILL EXCHANGE / SERVICE SYSTEM DESIGN',zhlabel:'技能交换 / 服务系统设计',desc:'Weaving skills into the city fabric.',zhdesc:'让技能交换融入城市生活。',image:'cityweave-cover.webp',pages:[30,31,32,33,34,35],role:'Independent Designer',zhrole:'独立设计',date:'SEP — DEC 2025',lead:'A service system design concept for an offline skills ecosystem in urban settings. Cityweave connects learning, skill monetization, in-person social interaction, and city co-creation.',zhlead:'一个围绕城市线下技能生态的服务系统设计概念。Cityweave 将学习探索、技能变现、线下社交与城市共创连接起来。',sections:[['Weaving skills into everyday life','The concept encourages young people to enrich their lifestyles through sustainable learning, while helping artisans expand their markets and circulate the value of their skills.','让技能融入日常生活','通过可持续学习丰富年轻人的生活方式，同时帮助手艺人拓展市场，让技能的价值流动起来。'],['From research to a connected service','The original boards document background and user research, a stakeholder map, map illustrations, app flows, a storyboard, high-fidelity interfaces, and the service system map.','从研究到服务系统','原始图版记录背景与用户研究、利益相关者地图、地图设计、应用流程、故事板、高保真界面以及服务系统地图。']]}

];
const smallWorks=[
{id:'simplejoy',name:'Simple Joy',cat:'physical',label:'SHIP INTERIOR DESIGN',zhlabel:'船舶室内设计',desc:'A brighter everyday life aboard a student training vessel.',zhdesc:'为学生实习船打造更明亮的船上日常。',image:'simplejoy-cover.webp',pages:[36],role:'Interior design, with faculty',zhrole:'室内设计（与学院老师合作）',date:'NOV — DEC 2024',lead:'An interior renovation proposal for the school’s student training vessel, turning existing spaces into a modern educational hub that fits practical training needs.',zhlead:'为学校学生实习船提出的整体室内改造方案，将既有空间更新为符合实训需求的现代化教学空间。',sections:[['Functional zones','Study zone, bathroom, reading room, meeting room, recreation area and gym were planned as one connected onboard environment, with renderings of the auditorium, reading room and gym.','功能分区','学习区、卫浴、阅览室、会议室、休闲区与健身房被整体规划为相互连接的船上环境，并呈现礼堂、阅览室与健身房效果图。']]},
{id:'tideblade',name:'Tideblade',cat:'physical',label:'FUTURE CONCEPT YACHT DESIGN',zhlabel:'未来概念游艇设计',desc:'A 17-metre concept yacht shaped by the rhythm of waves.',zhdesc:'以海浪节奏塑形的 17 米概念游艇。',image:'tideblade-cover.webp',pages:[37],role:'Concept design',zhrole:'概念设计',date:'MAY — JUN 2025',lead:'A futuristic concept yacht merging low-carbon technology with biomimetic aesthetics, using renewable materials and energy harvesting for quiet, carbon-neutral navigation.',zhlead:'一艘融合低碳技术与仿生美学的未来概念游艇，采用可再生材料与能量收集系统，实现安静、碳中和的航行。',sections:[['More than a vessel','Intelligent sensory systems connect passengers to the ocean. The board details three views (17.44 m long), the streamlined hull, flybridge, sunshade canopy, teak flooring and light-blocking glass.','不只是一艘船','智能感知系统让乘客与海洋相连。图版呈现三视图（全长 17.44 米）、流线型船体、飞桥、遮阳顶棚、柚木甲板与遮光玻璃等细节。']]}
];
const experiments=[
{id:'cannery',name:'Cannery Line',label:'ONE-BUTTON GAME / INDIVIDUAL',zhlabel:'单键游戏 / 个人作品',url:'https://albedovo.github.io/hello_world_weeek7-8_can/week8/',github:'https://github.com/Albedovo/hello_world_weeek7-8_can',desc:'One button fires every pusher. Knock rotten and stray food down the lines into the bin, without pushing good food off with it.',zhdesc:'一个按键同时推动所有推板。把坏掉或放错的食物一层层推下去、推进垃圾桶，同时别把好食物一起推掉。',art:'<div class="play-cover shot"><img src="assets/cannery-play.jpg" alt="Cannery Line gameplay: three belts of food, staggered pushers and the bin" loading="lazy" style="object-position:50% 55%"></div>'},
{id:'serpentine',name:'Serpentine',label:'RHYTHM SNAKE / COLLABORATIVE',zhlabel:'节奏贪吃蛇 / 合作作业',url:'https://serpentine-4cws.onrender.com/',desc:'A rhythm snake game with levels, different snake types, and difficulty settings. Made as a collaborative assignment.',zhdesc:'结合关卡、不同蛇型与难度设置的节奏贪吃蛇游戏。本项目为合作作业。',art:'<div class="play-cover shot"><img src="assets/serpentine-play.jpg" alt="Serpentine gameplay: the snake heads for a gem between hurdles" loading="lazy" style="object-position:40% 50%"></div>'}
];
const $=s=>document.querySelector(s);const t=(en,zh)=>lang==='en'?en:zh;
const interaction=['beatcase','inn','what','cityweave'],making=['subform','shavi'];
const card=p=>`<button class="project" data-project="${p.id}" aria-label="${t('Explore','查看')} ${p.name}"><div class="visual ${p.id==='vtt'?'tool-visual':''}">${p.image?`<img src="assets/${p.image}" alt="${p.name} — ${t(p.desc,p.zhdesc)}" loading="lazy">`:'<div class="file"><span>SUBTITLES</span><b>.vtt</b></div><span class="file-arrow">→</span><div class="file"><span>LYRICS</span><b>.lrc</b></div>'}${p.showcase?`<span class="proto-tag">${t('↗ Project overview','↗ 项目展示')}</span>`:p.proto?`<span class="proto-tag">${t('▶ Clickable prototype','▶ 可点击原型')}</span>`:''}<span class="arrow" aria-hidden="true">↗</span></div><div class="project-meta"><h3>${p.name}</h3><small>${t(p.label,p.zhlabel)}</small></div><p>${t(p.desc,p.zhdesc)}</p></button>`;
function renderProjects(){
 const pick=ids=>ids.map(id=>projects.find(p=>p.id===id));
 $('#projects').innerHTML=pick(interaction).map(card).join('');
 $('#making-grid').innerHTML=pick(making).map(card).join('');
 const tool=projects.find(p=>p.id==='vtt');
 $('#side-grid').innerHTML=`<article class="side-project"><div class="side-tool-icon" aria-hidden="true"><span>.vtt</span><b>→</b><span>.lrc</span></div><div class="side-project-copy"><small>${t('PRODUCT DESIGN · ANDROID + WEB','产品设计 · ANDROID + 网页')}</small><h3>VTT → LRC</h3><p>${t('A local subtitle-to-lyrics converter with batch processing and clear progress and error feedback. I led product design, branding and launch promotion.','本地字幕转歌词工具，支持批量处理，提供清晰的进度与错误反馈。我负责产品设计、品牌与上线推广。')}</p><div class="side-actions"><button data-project="vtt">${t('Project details ↗','项目详情 ↗')}</button><a href="${tool.url}" target="_blank" rel="noopener">${t('Use the tool ↗','使用工具 ↗')}</a></div></div><div class="side-results"><div><strong>11K</strong><span>${t('promotion views','推广浏览量')}</span></div><div><strong>500+</strong><span>${t('followers gained','收获粉丝')}</span></div><div><strong>1,000+</strong><span>${t('Android downloads','Android 下载')}</span></div></div></article>`;
 document.querySelectorAll('#projects [data-project],#making-grid [data-project],#side-grid [data-project]').forEach(b=>b.addEventListener('click',()=>{const p=projects.find(p=>p.id===b.dataset.project);p?.href?location.href=p.href:openProject(b.dataset.project)}));
}
function renderMini(){
 $('#mini-grid').innerHTML=smallWorks.map(p=>`<button class="mini" data-project="${p.id}" aria-label="${t('Explore','查看')} ${p.name}"><div class="mini-visual"><img src="assets/${p.image}" alt="${p.name} — ${t(p.desc,p.zhdesc)}" loading="lazy"></div><div><small>${t(p.label,p.zhlabel)} · ${p.date}</small><h3>${p.name}</h3><p>${t(p.desc,p.zhdesc)}</p></div></button>`).join('');
 document.querySelectorAll('#mini-grid [data-project]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project)));
}
function renderPlay(){
 $('#play-grid').innerHTML=experiments.map(p=>`<article class="play-card">${p.art}<small>${t(p.label,p.zhlabel)}</small><h3>${p.name}</h3><p>${t(p.desc,p.zhdesc)}</p><div class="play-actions"><button data-play="${p.id}">${t('Try it here ↗','站内体验 ↗')}</button>${p.case?`<a href="${p.case}">${t('Case study →','设计案例 →')}</a>`:''}<a href="${p.url}" target="_blank" rel="noopener">${t('Open project ↗','打开作品 ↗')}</a></div></article>`).join('');
 document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>openExperiment(b.dataset.play)));
}
const dialog=$('#project-dialog');let returnFocus;
function showDialog(html){returnFocus=document.activeElement;$('#dialog-content').innerHTML=html;dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open')}
function openProject(id){const p=[...projects,...smallWorks].find(p=>p.id===id);showDialog(`<div class="dialog-label">${t(p.label,p.zhlabel)}</div><h2 id="dialog-title">${p.name}</h2><p class="lead">${t(p.lead,p.zhlead)}</p><div class="facts"><span><b>${t('ROLE','角色')}</b>${t(p.role,p.zhrole)}</span><span><b>${t('PERIOD','时间')}</b>${p.date}</span>${id==='inn'?`<span><b>${t('RESEARCH','研究')}</b>${t('68 survey responses · 3 prototype participants','68 份问卷 · 3 位原型测试参与者')}</span>`:''}</div><div class="case-copy">${p.sections.map(s=>`<h3>${t(s[0],s[2])}</h3><p>${t(s[1],s[3])}</p>`).join('')}</div>${p.url?`<a class="button dark" href="${p.url}" target="_blank" rel="noopener">${t('Open live app ↗','打开应用 ↗')}</a><a class="text-link" href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>`:''}${p.pages?`<p class="external-note">${t('Click a board to open the full-resolution original and zoom in.','点击图版可打开原始分辨率大图，放大阅读细节。')}</p><div class="case-gallery">${p.pages.map(n=>`<a href="assets/original-${String(n).padStart(2,'0')}.webp" target="_blank" rel="noopener" aria-label="${t('Open project board','打开项目图版')} ${n}"><img src="assets/board-${String(n).padStart(2,'0')}.webp" alt="${p.name} — ${t('original project board','原始项目图版')} ${n}" loading="lazy"></a>`).join('')}</div><a class="text-link" href="${portfolio}" target="_blank" rel="noopener">${t('View full portfolio PDF ↗','查看完整作品集 PDF ↗')}</a>`:''}`)}
function openExperiment(id){const p=experiments.find(p=>p.id===id);showDialog(`<div class="dialog-label">${t(p.label,p.zhlabel)}</div><h2 id="dialog-title">${p.name}</h2><p class="lead">${t(p.desc,p.zhdesc)}</p><a class="button dark" href="${p.url}" target="_blank" rel="noopener">${t('Open in a new tab ↗','在新标签页打开 ↗')}</a>${p.github?`<a class="text-link" href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>`:''}${p.case?`<a class="text-link" href="${p.case}">${t('Read the design case study →','阅读设计案例 →')}</a>`:''}<div class="demo-launch"><p>${t('Load the original interactive website below. For the full experience, open it in a new tab.','在下方加载原始交互网站。完整体验建议在新标签页打开。')}</p><button id="load-demo">${t('Load interactive project →','加载交互作品 →')}</button></div><p class="external-note">${t('If the project does not appear, use “Open in a new tab”. External sites may restrict embedding. Serpentine may take a moment to wake up.','若未显示，请点击「在新标签页打开」。外部网站可能限制嵌入；Serpentine 首次加载可能需要一点时间。')}</p>`);
 $('#load-demo').addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src=p.url;frame.title=p.name;frame.className='demo-frame';frame.allow='camera; microphone; autoplay; fullscreen';frame.referrerPolicy='strict-origin-when-cross-origin';$('.demo-launch').replaceWith(frame)},{once:true});
}
$('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{$('#dialog-content').innerHTML='';document.body.classList.remove('modal-open');returnFocus?.focus()});
$('#language').addEventListener('click',()=>{lang=lang==='en'?'zh':'en';document.documentElement.lang=lang==='en'?'en':'zh-CN';document.querySelectorAll('[data-en]').forEach(el=>el.innerHTML=el.dataset[lang]);$('#language').setAttribute('aria-label',t('Switch to Chinese','切换至英文'));$('#language').textContent=lang==='en'?'中 / EN':'中文 / EN';renderProjects();renderMini();renderPlay();labelSound()});
$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('albeedovo@gmail.com');$('#copy-status').textContent=t('Email copied. Say hello!','邮箱已复制，期待你的来信！');burst($('#copy'))}catch{$('#copy-status').textContent='albeedovo@gmail.com'}});
renderProjects();renderMini();renderPlay();
// Small moments of play: confetti, tilting cards.
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function burst(origin,n=18){if(calm||!origin)return;const r=origin.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,shapes=['●','◎','■','◆','▲','✦'],colors=['#ff4f9a','#31d7f0','#ffe14a','#7a5cff','#1b1530','#b6a4ff'];
 for(let i=0;i<n;i++){const s=document.createElement('span');s.className='confetti';s.textContent=shapes[i%shapes.length];s.style.color=colors[i%colors.length];s.style.left=cx+'px';s.style.top=cy+'px';document.body.appendChild(s);
  const a=Math.random()*Math.PI*2,d=80+Math.random()*160;s.animate([{transform:'translate(-50%,-50%) scale(.4) rotate(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+120}px)) scale(1.1) rotate(${Math.random()*540-270}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>s.remove()}}
if(!calm){
 document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.project,.mini');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-3+'deg');c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*3+'deg')})}

// One beat clock for the whole page: the lane's notes, the soundtrack and every pulsing element share it.
const BPM=112,SPB=60/BPM,STEP=SPB/2,TRAVEL=4*SPB,t0=performance.now(),songTime=()=>(performance.now()-t0)/1000;
document.documentElement.style.setProperty('--spb',SPB+'s');
// CSS animations named beat-* are pinned to the clock's origin so they land on the same beat as the music.
function lockToBeat(){if(calm||!document.getAnimations)return;document.getAnimations().forEach(a=>{if(/^beat-/.test(a.animationName||'')&&a.playState!=='paused')a.startTime=t0})}
requestAnimationFrame(lockToBeat);let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(lockToBeat,200)});

// Soundtrack: a tiny Web Audio loop in A major (A–E–F#m–D). On by default; browsers only let it start
// after the visitor's first tap, click or key press, and turning it off is remembered.
const ROOTS=[45,40,42,38],THIRDS=[4,4,3,4],mtof=m=>440*2**((m-69)/12);
let ctx,master,noise,soundOn=true,audioOffset=0,nextAudioStep=0;
try{soundOn=localStorage.getItem('echo-sound')!=='off'}catch{}
const playing=()=>soundOn&&ctx?.state==='running';
function initAudio(){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.28;master.connect(ctx.destination);
 noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
function env(t,peak,decay){const g=ctx.createGain();g.gain.setValueAtTime(peak,t);g.gain.exponentialRampToValueAtTime(.001,t+decay);g.connect(master);return g}
function tone(t,freq,type,peak,decay,glideTo){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(freq,t);if(glideTo)o.frequency.exponentialRampToValueAtTime(glideTo,t+decay*.5);o.connect(env(t,peak,decay));o.start(t);o.stop(t+decay+.02)}
function hiss(t,type,freq,peak,decay){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=noise;f.type=type;f.frequency.value=freq;s.connect(f).connect(env(t,peak,decay));s.start(t);s.stop(t+decay+.02)}
function scheduleAudio(now){const lat=ctx.outputLatency||ctx.baseLatency||0;
 while(nextAudioStep*STEP<now+.15){const s=nextAudioStep++,t=s*STEP+audioOffset-lat,pos=s%8,bar=Math.floor(s/8)%4,root=ROOTS[bar];if(t<ctx.currentTime)continue;
  if(pos===0||pos===4||(bar===3&&pos===7))tone(t,150,'sine',.9,.28,45);
  if(pos===2||pos===6)hiss(t,'bandpass',1800,.45,.13);
  if(s%2)hiss(t,'highpass',7000,.12,.04);
  if([0,3,4,6].includes(pos))tone(t,mtof(root+(pos===6?12:0)),'triangle',.38,.22);
  if(pos===3||pos===7)[12,12+THIRDS[bar],19].forEach(i=>tone(t,mtof(root+i),'triangle',.05,.2))}}
function hitSound(k){if(!playing())return;const bar=Math.floor(songTime()/(4*SPB))%4;tone(ctx.currentTime,mtof(ROOTS[bar]+24+[0,THIRDS[bar],7,12][k]),'square',.08,.16)}
const soundBtn=$('#sound');
function labelSound(){soundBtn.setAttribute('aria-pressed',soundOn);soundBtn.querySelector('span').textContent=soundOn?t('Sound on','声音 开'):t('Sound off','声音 关')}
async function setSound(on){if(on&&!ctx)initAudio();soundOn=on;
 if(on){await ctx.resume();audioOffset=ctx.currentTime-songTime();nextAudioStep=Math.ceil((songTime()+.05)/STEP)}else ctx?.suspend();
 document.documentElement.classList.toggle('sound-on',on);labelSound();lockToBeat()}
// If the label says "on" but the browser hasn't let audio start yet, a click starts it rather than turning it off.
soundBtn.addEventListener('click',()=>{const on=soundOn&&!playing()?true:!soundOn;try{localStorage.setItem('echo-sound',on?'on':'off')}catch{}setSound(on)});
function unlockAudio(e){if(e.target.closest?.('#sound'))return;['pointerdown','keydown'].forEach(n=>removeEventListener(n,unlockAudio,true));if(soundOn&&!playing())setSound(true)}
['pointerdown','keydown'].forEach(n=>addEventListener(n,unlockAudio,true));
labelSound();if(soundOn)setSound(true);
document.addEventListener('visibilitychange',()=>{if(!soundOn)return;if(document.hidden)ctx.suspend();else setSound(true)});

// Hero rhythm lane: notes arrive on the beat; tap anywhere on the lane, or press Space/F/J, as they reach the ring.
const lane=$('#beat-lane'),ringEl=lane.querySelector('.hit-ring');
// Four bars of eighth notes, looped: x = note. Starts sparse, then picks up.
const CHART=['x...x...','x.x.x.x.','x.x.x.xx','x..xx.x.'].join('');
let combo=0,best=0,notes=[],nextStep=0,laneOn=false,ringX=0,laneW=0;
try{best=+localStorage.getItem('echo-best-combo')||0}catch{}
const comboText=()=>`COMBO ${combo}${best?` · BEST ${best}`:''}`;$('#combo').textContent=comboText();
function measure(){const l=lane.getBoundingClientRect(),r=ringEl.getBoundingClientRect();laneW=l.width;ringX=r.left+r.width/2-l.left}
measure();new ResizeObserver(measure).observe(lane);
function judge(text,cls){const j=$('#judge');j.textContent=text;j.className='judge '+cls;void j.offsetWidth;j.classList.add('pop');$('#combo').textContent=comboText()}
function score(n){const dt=Math.abs(songTime()-n.t);n.done=true;n.el.classList.add('hit');
 if(dt<=.13){combo++;if(combo>best){best=combo;try{localStorage.setItem('echo-best-combo',best)}catch{}}hitSound(n.k);burst(n.el,combo%10===0?24:8);judge(dt<=.06?'PERFECT!':'GREAT',dt<=.06?'perfect':'great')}
 else{combo=0;judge('MISS','miss')}
 setFever(combo>=8)}
function setFever(on){if(document.documentElement.classList.contains('fever')===on)return;document.documentElement.classList.toggle('fever',on);lockToBeat()}
function spawn(i){const k=(Math.floor(i/8)+i)%4,el=document.createElement('span');el.className='note n'+k;el.setAttribute('aria-hidden','true');el.textContent=['♪','★','♥','◆'][k];lane.appendChild(el);notes.push({el,k,t:i*STEP})}
function frame(){const now=songTime();
 if(playing()&&!document.hidden)scheduleAudio(now);
 if(!calm){
  while(nextStep*STEP<=now+TRAVEL){const i=nextStep++;if(laneOn&&!document.hidden&&CHART[i%CHART.length]==='x'&&(laneW>560||i%2===0))spawn(i)}// narrow lanes: quarter notes only, so notes never overlap
  notes=notes.filter(n=>{const x=ringX+(n.t-now)/TRAVEL*(laneW-ringX+40);
   if(!n.done&&now-n.t>.15){n.done=true;n.el.classList.add('missed');if(combo){combo=0;judge('MISS','miss');setFever(false)}}
   if(x<-60||(n.el.classList.contains('hit')&&now-n.t>.3)){n.el.remove();return false}
   n.el.style.transform=`translateX(${x}px)`;return true})}
 requestAnimationFrame(frame)}
function tryHit(){const now=songTime(),n=notes.filter(n=>!n.done).sort((a,b)=>Math.abs(a.t-now)-Math.abs(b.t-now))[0];if(n&&Math.abs(n.t-now)<.3)score(n)}
new IntersectionObserver(e=>laneOn=e[0].isIntersecting).observe(lane);
// After a hidden tab, drop stale notes instead of counting them as a wall of misses.
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;notes.forEach(n=>n.el.remove());notes=[];nextStep=Math.ceil((songTime()+TRAVEL)/STEP);lockToBeat()});
if(calm)lane.classList.add('still');
nextStep=Math.ceil((songTime()+TRAVEL)/STEP);requestAnimationFrame(frame);
lane.addEventListener('pointerdown',e=>{if(e.button)return;tryHit()});
lane.addEventListener('keydown',e=>{if(![' ','f','j','F','J'].includes(e.key))return;e.preventDefault();if(!e.repeat)tryHit()});

// Hero name: each letter is a key. Hovering lifts it and, with sound on, plays a note.
(()=>{const h=$('.hero-name');if(!h)return;h.setAttribute('aria-label','Xiwen Yan');let i=0;
 const wrap=node=>[...node.childNodes].forEach(n=>{if(n.nodeType===3){const f=document.createDocumentFragment();[...n.textContent].forEach(c=>{if(c===' '){f.append(' ');return}const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=c;s.setAttribute('aria-hidden','true');f.append(s)});n.replaceWith(f)}else wrap(n)});
 // Splitting into inline-blocks drops the font's kerning (Y–a especially), so put each letter back where it was.
 const kern=()=>{const chars=[...h.querySelectorAll('.ch')],c=document.createElement('canvas').getContext('2d'),cs=getComputedStyle(h);chars.forEach(s=>s.style.marginLeft='');
  c.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;c.fontKerning='normal';
  for(let k=1;k<chars.length;k++){const a=chars[k-1],b=chars[k];if(a.parentNode!==b.parentNode&&!(a.parentNode.tagName==='EM'&&b.parentNode.tagName==='I'))continue;
   const pair=c.measureText(a.textContent+b.textContent).width,solo=c.measureText(a.textContent).width+c.measureText(b.textContent).width;
   if(Math.abs(pair-solo)>.5)b.style.marginLeft=(pair-solo)+'px'}};
 wrap(h);document.fonts?.ready.then(kern);addEventListener('resize',()=>{clearTimeout(h._k);h._k=setTimeout(kern,150)});
 h.querySelectorAll('.ch').forEach((s,k)=>s.addEventListener('pointerenter',()=>{if(calm)return;s.classList.remove('hop');void s.offsetWidth;s.classList.add('hop');hitSound(k%4)}));
 h.addEventListener('animationend',e=>e.target.classList.remove('hop'));})();
