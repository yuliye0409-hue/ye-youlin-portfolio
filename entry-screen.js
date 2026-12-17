import {mountPatternWaves} from './pattern-waves.js';
import {mountWarpText} from './warp-text.js';
import {themeToggle} from './portfolio.components.js';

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

    function mountEntry(entry,{animateClose=false,reopened=false,onClosed=null}={}){
      if(activeEntry)return;
      activeEntry=entry;
      entry.querySelector('.entry-topbar').insertAdjacentHTML('beforeend',themeToggle);
      const themeButton=entry.querySelector('[data-theme-toggle]');
      themeButton.setAttribute('aria-pressed',String(html.dataset.theme==='dark'));
      themeButton.dataset.tip=html.dataset.theme==='dark'?'切换至浅色模式':'切换至深色模式';
      const button=entry.querySelector('[data-enter-studio]');
      const trigger=entry.querySelector('[data-enter-trigger]');
      const loaderNum=entry.querySelector('[data-loader-num]');
      const loaderBar=entry.querySelector('[data-loader-bar]');
      const loaderArc=entry.querySelector('[data-loader-arc]');
      const loaderLabel=entry.querySelector('[data-loader-label]');
      const statusText=entry.querySelector('[data-entry-status]');
      const hintText=entry.querySelector('#studio-entry-hint');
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
        [94,'WORKS READY'],
      ];

      let entering=false;
      let ready=false;
      let loadRaf=0;
      let waves=null;
      let warpText=null;
      const wavesHost=entry.querySelector('[data-entry-waves]');
      const warpHost=entry.querySelector('[data-entry-warp]');
      const themePalette=()=>html.dataset.theme==='light'
        ?{color:'#141414',backgroundColor:'#fafafa'}
        :{color:'#ffffff',backgroundColor:'#000000'};
      const startWaves=()=>{
        if(wavesHost&&!waves){
          const p=themePalette();
          waves=mountPatternWaves(wavesHost,{
            preset:'silk',
            color:p.color,
            backgroundColor:p.backgroundColor,
            fade:'edges',
            interactive:true,
            cursorSize:50,
            cursorStrength:0.6,
            pattern:'plus'
          });
        }
        if(warpHost&&!warpText){
          const p=themePalette();
          warpText=mountWarpText(warpHost,{
            text:'Yuli Studio',
            warpStrength:0.08,
            warpScale:1.7,
            speed:0.55,
            lens:'bulge',
            pointerInfluence:0.42,
            pointerStrength:0.38,
            refraction:0.018,
            chromatic:0.35,
            idleDrift:0.2,
            ripple:true,
            clickRipple:true,
            intro:true,
            fontSize:'clamp(3rem, 10vw, 9rem)',
            fontWeight:800,
            letterSpacing:'-0.06em',
            color:p.color
          });
        }
      };
      const themeObserver=new MutationObserver(()=>{
        const p=themePalette();
        waves?.setColors(p.color,p.backgroundColor);
        warpText?.setColor(p.color);
      });
      themeObserver.observe(html,{attributes:true,attributeFilter:['data-theme']});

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

      function showHomeEntry(){
        ready=true;
        setProgress(0);
        if(statusText)statusText.textContent='READY · CLICK TO ENTER';
        if(hintText)hintText.innerHTML='点击画面或按 ENTER 开启展览 <span aria-hidden="true">↗</span>';
        entry.dataset.stage='ready';
        window.studioEntryReady=true;
      }

      // Sequence:
      // 1. Immediately present the Yuli Studio Home Entry screen (no preloader beforehand).
      // 2. After clicking Home Entry, play the 3C Gallery Works Loader (00% -> 100%) synced with 3D works loading.
      // 3. Once 100% loaded, split open the aperture shutter straight into the ready works stage.
      if(animateClose&&!motion.matches){
        entry.dataset.state='reopening';
        entry.dataset.stage='closing';
        if(statusText)statusText.textContent='RETURNING TO STUDIO';
        void entry.offsetHeight;
        requestAnimationFrame(()=>{
          delete entry.dataset.state;
          entry.classList.add('is-mounted');
        });
        setTimeout(()=>{
          surrounding.forEach(node=>{node.inert=true;});
          html.dataset.entry='pending';
          onClosed?.();
          startWaves();
          showHomeEntry();
          button.focus({preventScroll:true});
        },560);
      }else{
        surrounding.forEach(node=>{node.inert=true;});
        html.dataset.entry='pending';
        if(onClosed)onClosed();
        startWaves();
        showHomeEntry();
        requestAnimationFrame(()=>{entry.classList.add('is-mounted');});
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

      function runWorksLoader(){
        if(motion.matches){
          setProgress(100);
          return Promise.resolve();
        }
        return new Promise(resolve=>{
          const startTime=performance.now();
          const minDuration=reopened?760:1150;
          const maxDuration=reopened?1200:2200;
          let displayed=0;
          function tickLoader(now){
            const elapsed=now-startTime;
            const isDirectProject=/^#work\/[a-z0-9-]+$/.test(location.hash);
            const realStackPct=typeof window.stackLoadProgress==='number'?window.stackLoadProgress:(window.stackReady||isDirectProject?100:0);
            const assetsReady=Boolean(window.portfolioReady&&(isDirectProject||window.stackReady));
            const timeRatio=Math.min(1,elapsed/minDuration);
            const eased=1-Math.pow(1-timeRatio,2.4);
            let target=assetsReady?eased*100:Math.min(92,Math.max(eased*84,realStackPct*0.92));
            if(elapsed>=maxDuration)target=100;
            displayed+=(target-displayed)*0.22;
            if(target>=99.5&&displayed>=98.8){
              setProgress(100);
              setTimeout(resolve,180);
              return;
            }
            setProgress(displayed);
            loadRaf=requestAnimationFrame(tickLoader);
          }
          loadRaf=requestAnimationFrame(tickLoader);
        });
      }

      function preventScroll(event){event.preventDefault();event.stopPropagation();}
      function keydown(event){
        if(entering){if(event.key!=='Tab')return;event.preventDefault();return;}
        if(event.key==='Tab'){
          const controls=[themeButton,button,trigger].filter(Boolean);
          const next=(controls.indexOf(document.activeElement)+(event.shiftKey?-1:1)+controls.length)%controls.length;
          event.preventDefault();controls[next].focus({preventScroll:true});
        }
        else if(event.target===themeButton)return;
        else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','Escape'].includes(event.key)){preventScroll(event);}
        else if((event.key==='Enter'||event.key===' ')&&event.target!==button&&event.target!==trigger){preventScroll(event);enter(event);}
      }
      function preference(){
        waves?.dispose();
        waves=null;
        warpText?.dispose();
        warpText=null;
        startWaves();
      }

      async function enter(event){
        if(!ready||entering)return;
        entering=true;
        button.disabled=true;
        if(trigger)trigger.disabled=true;
        spawnRipples(event);

        // Phase 2: Play the 3C Gallery Works Loader right after clicking Home Entry
        entry.dataset.stage='loading';
        if(statusText)statusText.textContent='LOADING WORKS';
        if(hintText)hintText.textContent='正在加载三维作品展览 · LOADING WORKS';
        setProgress(0);
        await runWorksLoader();
        cancelAnimationFrame(loadRaf);

        // Phase 3: Split-shutter aperture reveal directly into the loaded works stage
        entry.dataset.state='leaving';
        html.dataset.entry='leaving';
        scrollTo({top:0,behavior:'instant'});

        const waitMs=motion.matches?80:900;
        await new Promise(resolve=>setTimeout(resolve,waitMs));

        themeObserver.disconnect();
        waves?.dispose();
        waves=null;
        warpText?.dispose();
        warpText=null;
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
    }

    window.reopenStudioEntry=({onClosed=null}={})=>{
      if(activeEntry)return;
      const fresh=entryTemplate.cloneNode(true);
      document.body.prepend(fresh);
      mountEntry(fresh,{animateClose:true,reopened:true,onClosed});
    };

    mountEntry(initialEntry,{animateClose:false,reopened:false});
  }
}
