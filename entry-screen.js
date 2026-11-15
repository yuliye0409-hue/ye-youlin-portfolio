import {mountEchoText} from './echo-text.js';

const entry=document.querySelector('#studio-entry');
const html=document.documentElement;
if(entry){
  const exportMode=new URLSearchParams(location.search).get('export')==='pdf';
  if(exportMode){html.dataset.entry='entered';entry.remove();window.studioEntered=true;}
  else{
    const button=entry.querySelector('[data-enter-studio]');
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const surrounding=[...document.body.children].filter(node=>node!==entry&&node.tagName!=='SCRIPT'&&node.tagName!=='NOSCRIPT');
    const initialInert=surrounding.map(node=>node.inert);
    surrounding.forEach(node=>{node.inert=true;});
    window.studioEntered=false;
    let leaving=false,fx=mountEchoText(entry.querySelector('[data-echo-text]'),{reducedMotion:motion.matches});
    function preventScroll(event){event.preventDefault();event.stopPropagation();}
    function keydown(event){
      if(leaving){if(event.key!=='Tab')return;event.preventDefault();return;}
      if(event.key==='Tab'){event.preventDefault();event.stopPropagation();button.focus({preventScroll:true});}
      else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','Escape'].includes(event.key)){preventScroll(event);}
      else if((event.key==='Enter'||event.key===' ')&&event.target!==button){preventScroll(event);button.click();}
    }
    function preference(){fx.dispose();fx=mountEchoText(entry.querySelector('[data-echo-text]'),{reducedMotion:motion.matches});}
    async function enter(event){
      if(leaving)return;leaving=true;button.disabled=true;
      entry.dataset.state='leaving';html.dataset.entry='leaving';fx.burst(event);
      // Keep the existing Hero at its opening pose; the site warms up behind the entry.
      scrollTo({top:0,behavior:'instant'});
      try{await entry.animate([{opacity:1},{opacity:0}],{duration:motion.matches?100:600,delay:motion.matches?0:120,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).finished;}catch{}
      fx.dispose();motion.removeEventListener('change',preference);
      entry.removeEventListener('wheel',preventScroll);entry.removeEventListener('touchmove',preventScroll);
      document.removeEventListener('keydown',keydown,true);
      surrounding.forEach((node,index)=>{node.inert=initialInert[index];});
      html.dataset.entry='entered';entry.remove();window.studioEntered=true;
      const heading=document.querySelector('#project-view:not([hidden]) #project-title')||document.querySelector('.ribbon-headline');
      if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
      dispatchEvent(new CustomEvent('studio:entered'));
    }
    entry.addEventListener('wheel',preventScroll,{passive:false});
    entry.addEventListener('touchmove',preventScroll,{passive:false});
    document.addEventListener('keydown',keydown,true);
    motion.addEventListener('change',preference);
    button.addEventListener('click',enter);
  }
}
