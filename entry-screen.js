import {mountEchoText} from './echo-text.js';

const initialEntry=document.querySelector('#studio-entry');
const html=document.documentElement;
if(initialEntry){
  const exportMode=new URLSearchParams(location.search).get('export')==='pdf';
  if(exportMode){
    html.dataset.entry='entered';
    initialEntry.remove();
    window.studioEntered=true;
  }else{
    const entryTemplate=initialEntry.cloneNode(true);
    let activeEntry=null;

    function mountEntry(entry,{skipLoader=false,animateClose=false,onClosed=null}={}){
      if(activeEntry)return;
      activeEntry=entry;
      const button=entry.querySelector('[data-enter-studio]');
      const trigger=entry.querySelector('[data-enter-trigger]');
      const loaderNum=entry.querySelector('[data-loader-num]');
      const loaderBar=entry.querySelector('[data-loader-bar]');
      const loaderArc=entry.querySelector('[data-loader-arc]');
      const loaderLabel=entry.querySelector('[data-loader-label]');
      const statusText=entry.querySelector('[data-entry-status]');
      const rippleLayer=entry.querySelector('[data-entry-ripples]');
      const motion=matchMedia('(prefers-reduced-motion: reduce)');
      const surrounding=[...document.body.children].filter(node=>node!==entry&&node.tagName!=='SCRIPT'&&node.tagName!=='NOSCRIPT');
      const initialInert=surrounding.map(node=>node.inert);

      window.studioEntered=false;
      window.studioEntryReady=false;

      const RING_LEN=339.292;
      const STEPS=[
        [0,'INITIALIZING 3D STAGE'],
        [34,'CALIBRATING LIGHTING'],
        [68,'10 SERIES · 81 VISUALS'],
        [94,'STUDIO READY'],
      ];

      let leaving=false;
      let ready=false;
      let loadRaf=0;
      let fx=null;

      function setProgress(pct){
        const clamped=Math.max(0,Math.min(100,Math.round(pct)));
        if(loaderNum)loaderNum.textContent=String(clamped).padStart(2,'0');
        if(loaderBar)loaderBar.style.width=`${clamped}%`;
        if(loaderArc)loaderArc.style.strokeDashoffset=String((RING_LEN*(1-clamped/100)).toFixed(2));
        if(loaderLabel){
          let lbl=STEPS[0][1];
          for(const [threshold,text] of STEPS){if(clamped>=threshold)lbl=text;}
          loaderLabel.textContent=lbl;
        }
      }

      function markReady(){
        if(ready||leaving)return;
        ready=true;
        setProgress(100);
        if(statusText)statusText.textContent='READY · CLICK TO ENTER';
        entry.dataset.stage='ready';
        window.studioEntryReady=true;
      }

      if(animateClose&&!motion.matches){
        entry.dataset.state='reopening';
        entry.dataset.stage='closing';
        if(statusText)statusText.textContent='RETURNING TO STUDIO';
        // Force initial offscreen shutter pose, then glide curtains shut
        void entry.offsetHeight;
        requestAnimationFrame(()=>{
          delete entry.dataset.state;
          entry.classList.add('is-mounted');
        });
        setTimeout(()=>{
          surrounding.forEach(node=>{node.inert=true;});
          html.dataset.entry='pending';
          onClosed?.();
          fx=mountEchoText(entry.querySelector('[data-echo-text]'),{reducedMotion:motion.matches});
          markReady();
          button.focus({preventScroll:true});
        },560);
      }else{
        surrounding.forEach(node=>{node.inert=true;});
        html.dataset.entry='pending';
        if(onClosed)onClosed();
        fx=mountEchoText(entry.querySelector('[data-echo-text]'),{reducedMotion:motion.matches});
        requestAnimationFrame(()=>{entry.classList.add('is-mounted');});

        if(skipLoader||motion.matches){
          markReady();
        }else{
          const startTime=performance.now();
          const minDuration=1050;
          const maxDuration=1650;
          let displayed=0;
          function tickLoader(now){
            if(ready||leaving)return;
            const elapsed=now-startTime;
            const assetsReady=Boolean(window.portfolioReady&&window.stackReady);
            const timeRatio=Math.min(1,elapsed/minDuration);
            const eased=1-Math.pow(1-timeRatio,2.6);
            let target=eased*(assetsReady?100:92);
            if(elapsed>=maxDuration)target=100;
            displayed+=(target-displayed)*0.22;
            if(target>=99.5&&displayed>=98.8){
              markReady();
              return;
            }
            setProgress(displayed);
            loadRaf=requestAnimationFrame(tickLoader);
          }
          loadRaf=requestAnimationFrame(tickLoader);
        }
      }

      function spawnRipples(event){
        if(!rippleLayer||motion.matches)return;
        const x=event?.clientX&&event.clientX>0?event.clientX:innerWidth/2;
        const y=event?.clientY&&event.clientY>0?event.clientY:innerHeight/2;
        ['entry-ripple','entry-ripple is-outer'].forEach(cls=>{
          const ring=document.createElement('span');
          ring.className=cls;
          ring.style.left=`${x}px`;
          ring.style.top=`${y}px`;
          rippleLayer.appendChild(ring);
        });
      }

      function preventScroll(event){event.preventDefault();event.stopPropagation();}
      function keydown(event){
        if(leaving){if(event.key!=='Tab')return;event.preventDefault();return;}
        if(event.key==='Tab'){event.preventDefault();event.stopPropagation();button.focus({preventScroll:true});}
        else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','Escape'].includes(event.key)){preventScroll(event);}
        else if((event.key==='Enter'||event.key===' ')&&event.target!==button&&event.target!==trigger){preventScroll(event);enter(event);}
      }
      function preference(){
        fx?.dispose();
        fx=mountEchoText(entry.querySelector('[data-echo-text]'),{reducedMotion:motion.matches});
        if(motion.matches)markReady();
      }

      async function enter(event){
        if(leaving)return;
        if(!ready)markReady();
        leaving=true;
        cancelAnimationFrame(loadRaf);
        button.disabled=true;
        if(trigger)trigger.disabled=true;
        entry.dataset.state='leaving';
        html.dataset.entry='leaving';
        spawnRipples(event);
        fx?.burst(event);
        scrollTo({top:0,behavior:'instant'});

        const waitMs=motion.matches?80:920;
        await new Promise(resolve=>setTimeout(resolve,waitMs));

        fx?.dispose();
        motion.removeEventListener('change',preference);
        entry.removeEventListener('wheel',preventScroll);
        entry.removeEventListener('touchmove',preventScroll);
        document.removeEventListener('keydown',keydown,true);
        surrounding.forEach((node,index)=>{node.inert=initialInert[index];});
        html.dataset.entry='entered';
        entry.remove();
        activeEntry=null;
        window.studioEntered=true;
        const heading=document.querySelector('#project-view:not([hidden]) #project-title')||document.querySelector('.ribbon-headline');
        if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
        dispatchEvent(new CustomEvent('studio:entered'));
      }

      entry.addEventListener('wheel',preventScroll,{passive:false});
      entry.addEventListener('touchmove',preventScroll,{passive:false});
      document.addEventListener('keydown',keydown,true);
      motion.addEventListener('change',preference);
      button.addEventListener('click',enter);
      trigger?.addEventListener('click',enter);
      entry.addEventListener('click',event=>{
        if(!ready||leaving)return;
        if(event.target.closest('[data-enter-studio],[data-enter-trigger]'))return;
        enter(event);
      });
    }

    window.reopenStudioEntry=({onClosed=null}={})=>{
      if(activeEntry)return;
      const fresh=entryTemplate.cloneNode(true);
      document.body.prepend(fresh);
      mountEntry(fresh,{skipLoader:true,animateClose:true,onClosed});
    };

    mountEntry(initialEntry,{skipLoader:false,animateClose:false});
  }
}
