// Adapted from the user-supplied React Bits EchoText JavaScript + CSS source.
// The supplied entrance, pointer lag and click burst run without a React runtime.
const clamp=(value,min,max)=>Math.min(Math.max(value,min),max);

export function mountEchoText(root,{reducedMotion=false}={}){
  const front=root.querySelector('[data-echo-index="0"]');
  if(reducedMotion)return {burst(){},dispose(){}};
  const count=12,lag=.24,fade=.72,blur=3,duration=900,radius=320;
  const offset=Math.min(36,innerWidth*.055),copies=[front];
  const fragment=document.createDocumentFragment();
  for(let index=count;index>=1;index--){
    const copy=document.createElement('span');
    copy.className='echo-text__echo';copy.dataset.echoIndex=String(index);
    copy.textContent=front.textContent;copy.setAttribute('aria-hidden','true');
    copy.style.color=`color-mix(in srgb, ${index%3===0?'#1944ff':'#7c8492'} ${Math.min(68,16+index*4.5)}%, #171919)`;
    copy.style.opacity='0';copy.style.filter=`blur(${(blur*index/count).toFixed(2)}px)`;
    copies[index]=copy;fragment.append(copy);
  }
  const burstLayer=document.createElement('span');
  burstLayer.className='echo-text__bursts';burstLayer.setAttribute('aria-hidden','true');
  fragment.append(burstLayer);root.insertBefore(fragment,front);
  const state={
    targetX:0,targetY:0,lastTargetX:0,lastTargetY:0,activity:1,
    positions:Array.from({length:count+1},(_,index)=>({x:offset*(index+.35),y:0})),
    start:performance.now(),lastTime:0,bursts:[]
  };
  let frame=0,disposed=false;

  function renderBursts(now){
    state.bursts=state.bursts.filter(burst=>{
      let alive=false;
      burst.nodes.forEach((node,index)=>{
        const local=(now-burst.start-index*80)/1100;
        if(local<1)alive=true;
        const p=clamp(local,0,1),spread=1-Math.pow(1-p,3);
        const scale=1+spread*.34*clamp(offset/36,.35,2.5);
        const opacity=local<=0?0:Math.min(1,p*8)*Math.pow(1-p,1.5)*.75*Math.pow(fade,index*.5);
        node.style.transform=`translate3d(${burst.x.toFixed(2)}px,${burst.y.toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
        node.style.opacity=opacity.toFixed(3);node.style.filter=`blur(${(blur*.3*spread).toFixed(2)}px)`;
      });
      if(!alive)burst.nodes.forEach(node=>node.remove());
      return alive;
    });
  }

  function render(now){
    frame=0;if(disposed||document.hidden)return;
    const step=(state.lastTime?clamp(now-state.lastTime,0,64):16.67)/16.67;
    state.lastTime=now;
    const progress=clamp((now-state.start)/duration,0,1),rest=Math.pow(1-progress,3);
    const velocity=Math.hypot(state.targetX-state.lastTargetX,state.targetY-state.lastTargetY);
    state.lastTargetX=state.targetX;state.lastTargetY=state.targetY;
    let separation=0,gap=0;
    for(let index=0;index<=count;index++){
      const current=state.positions[index];
      const x=state.targetX+rest*offset*(index+.35),y=state.targetY;
      const lerp=1-Math.pow(1-clamp(.34/(1+index*lag*4.2),.018,.36),step);
      current.x+=(x-current.x)*lerp;current.y+=(y-current.y)*lerp;
      gap=Math.max(gap,Math.abs(x-current.x),Math.abs(y-current.y));
      copies[index].style.transform=`translate3d(${current.x.toFixed(3)}px,${current.y.toFixed(3)}px,0)`;
      if(index>0)separation=Math.max(separation,Math.hypot(current.x-state.positions[0].x,current.y-state.positions[0].y));
    }
    const activity=Math.max(rest,clamp(separation/(offset*2.25),0,1),clamp(velocity/(offset*.35),0,1));
    state.activity+=(activity-state.activity)*(1-Math.pow(.82,step));
    renderBursts(now);
    const running=progress<1||state.activity>.002||gap>.05||state.bursts.length>0;
    if(!running)state.activity=0;
    for(let index=1;index<=count;index++)copies[index].style.opacity=String(Math.pow(fade,index)*state.activity);
    if(running)frame=requestAnimationFrame(render);
  }

  function wake(){if(!frame&&!disposed&&!document.hidden){state.lastTime=0;frame=requestAnimationFrame(render);}}
  function move(event){
    if(event.pointerType==='touch')return;
    const rect=root.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const x=event.clientX-rect.left-rect.width/2,y=event.clientY-rect.top-rect.height/2;
    const distance=Math.hypot(x,y),reach=clamp(distance/radius,0,1);
    state.targetX=distance?x/distance*reach*offset:0;
    state.targetY=distance?y/distance*reach*offset*.72:0;wake();
  }
  function leave(event){if(event.relatedTarget)return;state.targetX=state.targetY=0;wake();}
  function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;}else wake();}
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){
    window.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerout',leave);
  }
  document.addEventListener('visibilitychange',visibility);
  render(state.start);
  return {
    burst(event){
      if(disposed)return;
      const rect=root.getBoundingClientRect(),keyboard=!event?.detail;
      const x=keyboard?50:clamp((event.clientX-rect.left)/rect.width,0,1)*100;
      const y=keyboard?50:clamp((event.clientY-rect.top)/rect.height,0,1)*100;
      const nodes=[];
      for(let index=0;index<6;index++){
        const node=copies[1+Math.round(index/5*(count-1))].cloneNode(true);
        node.removeAttribute('data-echo-index');node.style.transformOrigin=`${x.toFixed(1)}% ${y.toFixed(1)}%`;node.style.opacity='0';
        burstLayer.append(node);nodes.push(node);
      }
      state.bursts.push({start:performance.now(),x:state.positions[0].x,y:state.positions[0].y,nodes});
      while(state.bursts.length>4)state.bursts.shift().nodes.forEach(node=>node.remove());
      wake();
    },
    dispose(){
      disposed=true;cancelAnimationFrame(frame);
      window.removeEventListener('pointermove',move);document.removeEventListener('pointerout',leave);
      document.removeEventListener('visibilitychange',visibility);
      copies.slice(1).forEach(copy=>copy.remove());burstLayer.remove();front.style.removeProperty('transform');
    }
  };
}
