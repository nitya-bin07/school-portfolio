const embeddedImages={"heritage": "media/11.webp", "contemporary": "media/12.webp", "playful": "media/13.webp", "editorial": "media/14.webp"};
const themes={heritage:['01','Rooted in tradition.','A refined navy, gold and ivory palette for schools that emphasise values, legacy and academic excellence.',[['#142d4e','Navy'],['#e2ac42','Gold'],['#f5efdc','Ivory']]],contemporary:['02','Built for tomorrow.','A fresh teal, white and charcoal palette for schools with a focus on innovation and modern learning.',[['#008c93','Teal'],['#fff','White'],['#303534','Charcoal']]],playful:['03','Make learning joyful.','A vibrant coral, mustard and cream palette that captures creativity, curiosity and the joy of growing up.',[['#fa6e51','Coral'],['#f3b82b','Mustard'],['#f6edd8','Cream']]],editorial:['04','Academic by nature.','A considered forest green, cream and black palette that reflects scholarship, inquiry and intellectual confidence.',[['#234c36','Forest green'],['#f3e8cf','Cream'],['#161916','Black']]]};
const tabs=[...document.querySelectorAll('[role=tab]')];function activate(tab,focus=false){const k=tab.dataset.theme,[n,title,desc,palette]=themes[k];tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1});document.querySelector('#direction-panel').setAttribute('aria-labelledby',tab.id);document.querySelector('#direction-index').textContent='Direction '+n;document.querySelector('#direction-title').textContent=title;document.querySelector('#direction-desc').textContent=desc;const image=document.querySelector('#direction-image');image.src=embeddedImages[k];image.alt=tab.textContent+' school branding post concepts';const swatches=document.querySelector('#swatches');swatches.replaceChildren(...palette.map(([color,name])=>{const s=document.createElement('span');s.className='swatch';s.style.background=color;s.title=name;s.setAttribute('aria-label',name);return s}));if(focus)tab.focus()}tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(next!==undefined){e.preventDefault();activate(tabs[next],true)}})});
const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
document.querySelectorAll('.plan-cta').forEach(a=>a.addEventListener('click',()=>{const plan=a.dataset.plan,msg=`Hello Nityanand and Divyanshi, I'd like to discuss the ${plan} package for our school.`;document.querySelector('#whatsapp').href='https://wa.me/919026906452?text='+encodeURIComponent(msg);document.querySelector('#email').href='mailto:nityanandmaurya.edu@gmail.com?subject='+encodeURIComponent('School social media enquiry: '+plan)+'&body='+encodeURIComponent(msg);document.querySelector('#contact-intro').textContent='Interested in '+plan+'? Let’s discuss how this package can support your school.'}));document.querySelector('#year').textContent=new Date().getFullYear();

const find = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = [...document.querySelectorAll('.scenes img')];
const legacy = {work:'work',identity:'work',profiles:'work',strategy:'approach',team:'approach',process:'approach',pricing:'packages'};
function route(){
  const page=legacy[location.hash.slice(1)];
  if(page && scenes.length) location.replace(page+'.html'+location.hash);
}
route();
addEventListener('hashchange',route);
function scrollScene(){
  find('header').classList.toggle('scrolled',scrollY>30);
  if(scenes.length && !reduced.matches && scrollY<innerHeight*1.3)
    find('.scenes').style.transform='translateY('+scrollY*.19+'px)';
}
scrollScene();
addEventListener('scroll',scrollScene,{passive:true});
if(scenes.length){
  let current=0;
  const meter=find('.meter i'),pause=find('#play');
  function show(n){
    scenes[current].classList.remove('active');
    current=(n+scenes.length)%scenes.length;
    scenes[current].classList.add('active');
    find('#count').textContent='0'+(current+1);
    meter.style.animation='none';
    void meter.offsetWidth;
    meter.style.animation='';
  }
  meter.onanimationiteration=()=>show(current+1);
  find('#prev').onclick=()=>show(current-1);
  find('#next').onclick=()=>show(current+1);
  pause.onclick=()=>{
    const stopped=document.body.classList.toggle('paused');
    pause.textContent=stopped?'▶':'Ⅱ';
    pause.setAttribute('aria-label',stopped?'Resume motion':'Pause motion');
  };
  let start;
  find('.hero').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  find('.hero').addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)) show(current-Math.sign(dx));
  });
}
if('IntersectionObserver' in window && !reduced.matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
    if(!isIntersecting)return;
    target.classList.add('arrive');
    observer.unobserve(target);
  }));
  document.querySelectorAll('.feature,.step,.contact,.plan,.profile,.reel,.compare-panel,.team-member,.direction').forEach((el,i)=>{
    el.style.animationDelay=(i%3)*75+'ms';
    observer.observe(el);
  });
  tabs.forEach(t=>t.addEventListener('click',()=>find('.direction').animate([{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:400})));
}
const modal=document.createElement('dialog');
modal.setAttribute('aria-label','Enlarged portfolio sample');
modal.innerHTML='<button aria-label="Close preview">×</button><img alt="">';
document.body.append(modal);
modal.onclick=()=>modal.close();
document.querySelectorAll('.profile img,.compare-panel img,.direction img,.reel img').forEach(img=>{
  img.tabIndex=0;
  img.setAttribute('role','button');
  img.onclick=()=>{
    modal.lastElementChild.src=img.src;
    modal.lastElementChild.alt=img.alt;
    modal.showModal();
  };
  img.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); img.click(); }
  };
});
