import {wrap,clamp,loopPosition,fitArtwork} from './stack-math.js';
import {createRibbonBridge} from './ribbon-hero.js';
import {createCardCarousel} from './card-carousel.js';
import {mountDriftWall} from './drift-wall.js';
import {mountPillNav} from './pill-nav.js';
import {coverHeights} from './reader-covers.js';

// The supplied Opaque Stack motion is adapted to real Yuli Studio projects.
// Preview cards use an undistorted crop; project pages always use original ratios.
export async function mountCardStack(root,site,{onOpen,onPrepare,reducedMotion=false}={}){
  const canvas=root.querySelector('.stack-canvas');
  const label=root.querySelector('.stack-cursor'),preview=root.querySelector('.stack-preview img');
  const index=root.querySelector('.stack-index');
  const driftHost=root.querySelector('[data-stack-drift]');
  const pillNav=mountPillNav(root.querySelector('.stack-filters'));
  const directoryProjects=site.filters.slice(1).flatMap(cat=>site.projects.filter(p=>p.category===cat));
  // Build curated DriftWall items for either all categories or a specific selected category.
  function buildDriftItems(selectedCategory){
    const targetProjects=selectedCategory===site.filters[0]
      ?directoryProjects
      :directoryProjects.filter(p=>p.category===selectedCategory);
    const maxRounds=targetProjects.length<=1?12:targetProjects.length<=4?6:3;
    const list=[];
    for(let round=0;round<maxRounds;round++){
      for(const p of targetProjects){
        const art=round===0?p.cover:p.images[round];
        if(!art)continue;
        if(round>0&&art.id===p.cover?.id)continue;
        const coverH=coverHeights[art.id];
        const coverExt=art.group==='product-pages'||art.group==='visual-upgrade'||art.group==='amazon-aplus'?'.jpg':'.webp';
        list.push({
          projectId:p.id,
          image:coverH?`assets/reader-covers/${art.id}${coverExt}`:(art.previewCropped?art.src:(art.thumbnail||art.src)),
          width:art.width,
          height:coverH||art.height,
          title:p.title.split(' · ')[0],
          category:p.category,
          href:`#work/${p.id}`
        });
      }
    }
    return list;
  }
  const driftWall=driftHost?mountDriftWall(driftHost,{
    items:buildDriftItems(site.filters[0]),
    columns:5,
    tileWidth:215,
    tileHeight:142,
    gap:18,
    tilt:16,
    turn:-14,
    perspective:1200,
    depth:120,
    speed:42,
    direction:'up',
    variance:0.45,
    parallax:0.6,
    lift:64,
    fade:0.6,
    dim:0.55,
    overlayColor:'#060010',
    onHover:item=>{if(item&&preview)preview.src=item.image;},
    onSelect:item=>{if(item?.projectId)void onOpen?.(item.projectId);}
  }):null;
  if(root.closest('.ribbon-experience')&&driftWall)driftWall.setDealProgress(0);
  let disposed=false,ready=false,opened=null,hovered=null,frame=0,inView=false,mode='overview',filter=site.filters[0],transition=0,pendingOpenResolve=null;
  const THREE=window.THREE,gsap=window.gsap;
  window.stackLoadProgress=0;
  const fallback=()=>{document.documentElement.classList.remove('exhibition-pinned');root.classList.add('stack-static');const track=root.closest('.ribbon-experience');track?.classList.add('ribbon-static');track?.querySelectorAll('.ribbon-copy,.ribbon-controls').forEach(el=>{el.inert=false;el.setAttribute('aria-hidden','false');});root.querySelector('.stack-fallback').hidden=false;canvas.hidden=true;window.stackLoadProgress=100;window.stackReady=true;};
  if(reducedMotion||!THREE||!gsap){fallback();return {open:async id=>onOpen?.(id),close(){},dispose(){disposed=true;},inspect:()=>({renderer:'static',ready:true})};}
  let renderer;
  const hasRibbon=Boolean(root.closest('.ribbon-experience'));
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:hasRibbon,powerPreference:'high-performance'});}catch{fallback();return {open:async id=>onOpen?.(id),close(){},dispose(){disposed=true;},inspect:()=>({renderer:'static',ready:true})};}
  renderer.setClearColor('#fafafa',hasRibbon?0:1);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new THREE.Scene(),world=new THREE.Group();scene.add(world);
  const camera=new THREE.PerspectiveCamera(5,1,.1,1000);
  const raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2(-10,-10),point=new THREE.Vector3();
  const hitGeometry=new THREE.BoxGeometry(1.25,5/3,.0175);
  const hitMaterial=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
  const cards=[],textures=new Set(),materials=[],listeners=[],details=new Map();let carousel=null;
  const ribbon=createRibbonBridge(root);
  const scroll={current:ribbon?100:0,previous:ribbon?100:0},intro={x:ribbon?0:-20,opacity:ribbon?1:0};
  const pointer={down:false,dragging:false,startX:0,startY:0,lastX:0,lastY:0,velocity:0};
  let aspect=1,drag=0,easedDrag=0,lastTime=0,loadTarget=0,loadCurrent=0,renderNeeded=true;
  const listen=(el,type,fn,opts)=>{el.addEventListener(type,fn,opts);listeners.push(()=>el.removeEventListener(type,fn,opts));};
  function placeCamera(){camera.position.set(0,100/7.5,aspect<1?55:35);camera.lookAt(0,0,0);}
  function resize(){
    if(disposed)return;const rect=root.getBoundingClientRect();if(!rect.width||!rect.height)return;
    aspect=rect.width/rect.height;renderer.setSize(rect.width,rect.height,false);camera.aspect=aspect;camera.updateProjectionMatrix();
    if(!opened)placeCamera();else if(opened.focused)fitOpened(opened);renderNeeded=true;
  }
  resize();
  const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;renderNeeded=true;if(!inView)clearHover();},{rootMargin:'120px'});observer.observe(root);
  const resizer=new ResizeObserver(resize);resizer.observe(root);
  function material(plate,raw){return new THREE.ShaderMaterial({
    uniforms:{
      uImageTexture:{value:plate},uRawTexture:{value:raw},
      uNextImageTexture:{value:plate},uNextRawTexture:{value:raw},
      uNextImageAspect:{value:raw.image.width/raw.image.height},
      uImageMix:{value:0},
      uDetailTexture:{value:raw},uDetailAspect:{value:raw.image.width/raw.image.height},
      uFocus:{value:0},uOpacity:{value:1},uMeshAspect:{value:.75},
      uImageAspect:{value:raw.image.width/raw.image.height},
      uRibbon:{value:0},uHover:{value:0},uDepth:{value:0}
    },
    vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:`precision highp float; varying vec2 vUv;
      uniform sampler2D uImageTexture,uRawTexture,uNextImageTexture,uNextRawTexture,uDetailTexture;
      uniform float uNextImageAspect,uImageMix,uDetailAspect,uFocus,uOpacity,uMeshAspect,uImageAspect,uRibbon,uHover,uDepth;
      vec2 fitUV(vec2 uv,float aspect){vec2 ratio=vec2(min(uMeshAspect/aspect,1.),min(aspect/uMeshAspect,1.));return uv*ratio+(1.-ratio)*.5;}
      float sdRoundRect(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
      void main(){
        vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
        // True anti-aliased rounded corners (crisp acrylic plate in stack, sharp full-bleed on click)
        vec2 p=(vUv-.5)*vec2(uMeshAspect,1.);
        vec2 halfBox=vec2(uMeshAspect*.5,.5);
        float radius=mix(mix(.042,.016,uRibbon),0.,uFocus);
        float d=sdRoundRect(p,halfBox,radius);
        float aa=max(fwidth(d),.0022);
        float mask=1.-smoothstep(-aa,aa,d);
        if(mask<.002)discard;

        // Stack exhibition uses the smartly framed 3C acrylic plate; ribbon rail uses full-bleed hardware strip
        vec4 plateA=texture2D(uImageTexture,uv);
        vec4 rawA=texture2D(uRawTexture,fitUV(uv,uImageAspect));
        vec4 colour=mix(plateA,rawA,uRibbon);
        if(uImageMix>0.){
          float blend=uImageMix*uImageMix*(3.-2.*uImageMix);
          vec4 plateB=texture2D(uNextImageTexture,uv);
          vec4 rawB=texture2D(uNextRawTexture,fitUV(uv,uNextImageAspect));
          colour=mix(colour,mix(plateB,rawB,uRibbon),blend);
        }

        // Depth-of-field gallery atmosphere (subtle cool softening for far cards; 100% vivid on front/hover)
        float stackMode=(1.-uRibbon)*(1.-uFocus);
        float distFade=clamp(uDepth,0.,1.)*(1.-uHover);
        float luma=dot(colour.rgb,vec3(.299,.587,.114));
        colour.rgb=mix(colour.rgb,vec3(luma),distFade*.18*stackMode);
        colour.rgb=mix(colour.rgb,vec3(.965,.969,.976),distFade*.16*stackMode);

        // Acrylic glass diagonal specular sheen (sweeps cleanly across plate on scroll & hover)
        float diag=uv.x*.72+uv.y*.52;
        float sheenPos=mix(.74,.48,uHover)-uDepth*.14;
        float sheen=exp(-pow((diag-sheenPos)*5.6,2.))*(.045+uHover*.085)*stackMode;
        colour.rgb+=vec3(.92,.96,1.)*sheen;

        // 1px precision dual-tone acrylic chamfer bevel (bright top-left light rim + cool graphite bottom-right edge)
        float rimMask=smoothstep(-.0085,-.0022,d)*(1.-smoothstep(-.0012,.0005,d))*stackMode;
        float lightDir=clamp((1.-uv.x)*.55+uv.y*.55,0.,1.);
        vec3 bevelCol=mix(vec3(.09,.11,.15),vec3(1.,1.,1.),lightDir);
        float bevelAlpha=mix(.16,.52,lightDir)+uHover*.22;
        colour.rgb=mix(colour.rgb,bevelCol,rimMask*clamp(bevelAlpha,0.,.85));

        // Subtle outer 1px architectural hairline so even light cards pop cleanly off #fafafa
        float outerLine=smoothstep(-.0032,-.0008,d)*stackMode;
        colour.rgb=mix(colour.rgb,mix(vec3(.76,.79,.84),vec3(.1,.27,1.),uHover*.42),outerLine*.42);

        if(uFocus>0.)colour=mix(colour,texture2D(uDetailTexture,fitUV(uv,uDetailAspect)),uFocus);
        gl_FragColor=vec4(colour.rgb,colour.a*mask)*uOpacity;
      }`,
    transparent:true,side:THREE.DoubleSide,depthWrite:true,extensions:{derivatives:true}
  });}
  function roundPath(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function isDarkArtwork(img){
    const s=document.createElement('canvas');s.width=12;s.height=12;
    const sc=s.getContext('2d',{willReadFrequently:true});sc.drawImage(img,0,0,12,12);
    const d=sc.getImageData(0,0,12,12).data;let sum=0;
    for(let i=0;i<d.length;i+=4)sum+=d[i]*.299+d[i+1]*.587+d[i+2]*.114;
    return (sum/(d.length/4))<128;
  }
  function composeAcrylicPlate(source,art){
    const W=768,H=1024;
    const c=document.createElement('canvas');c.width=W;c.height=H;
    const ctx=c.getContext('2d');
    const project=site.projects.find(p=>p.id===art.group);
    const num=project?.number||'01';
    const ratio=art.width/art.height;
    const isLong=Boolean(art.previewCropped)||art.height/art.width>1.8;
    const isWide=ratio>1.55;
    const isSquare=!isLong&&!isWide&&ratio>=0.82&&ratio<=1.25;
    const dark=isWide?true:isLong?false:isDarkArtwork(source);

    // 1. Acrylic plate material base (anodized slate for dark hardware / frosted cool silver-white for light editorial)
    const bg=ctx.createLinearGradient(0,0,W,H);
    if(dark){bg.addColorStop(0,'#12151c');bg.addColorStop(.52,'#0d1016');bg.addColorStop(1,'#161b24');}
    else{bg.addColorStop(0,'#f4f5f7');bg.addColorStop(.52,'#eceef2');bg.addColorStop(1,'#e4e7ee');}
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);

    // 2. Subtle ambient color-echo aura inside the acrylic glass (gives cohesive hardware light tint)
    ctx.save();
    ctx.globalAlpha=dark?.22:.11;
    ctx.filter='blur(44px)';
    ctx.drawImage(source,-40,-40,W+80,H+80);
    ctx.restore();

    // Soft glass frost veil over the ambient tint
    ctx.fillStyle=dark?'rgba(12,15,21,.64)':'rgba(242,244,248,.74)';
    ctx.fillRect(0,0,W,H);

    // Subtle precision inner registration border
    ctx.strokeStyle=dark?'rgba(255,255,255,.08)':'rgba(20,24,32,.07)';
    ctx.lineWidth=1.5;
    roundPath(ctx,18,18,W-36,H-36,24);ctx.stroke();

    // 3. Intelligent Artwork Framing (ZERO brutal horizontal cropping or messy raw full-bleed promo text!)
    const padX=48,topSafe=82,botSafe=82,availW=W-padX*2,availH=H-topSafe-botSafe;
    if(isLong){
      // Minimalist Floating UI/E-Commerce Showcase Window
      const winX=58,winY=90,winW=W-116,winH=H-180,barH=30,r=18;
      ctx.save();
      ctx.shadowColor='rgba(15,20,32,.16)';ctx.shadowBlur=42;ctx.shadowOffsetY=18;
      ctx.fillStyle='#ffffff';roundPath(ctx,winX,winY,winW,winH,r);ctx.fill();
      ctx.restore();

      ctx.save();
      roundPath(ctx,winX,winY,winW,winH,r);ctx.clip();
      // Ultra-minimal top bar
      ctx.fillStyle='#f7f8fa';ctx.fillRect(winX,winY,winW,barH);
      ['#d5d8df','#d5d8df','#d5d8df'].forEach((col,i)=>{
        ctx.fillStyle=col;ctx.beginPath();ctx.arc(winX+18+i*13,winY+barH/2,3.5,0,Math.PI*2);ctx.fill();
      });
      ctx.fillStyle='rgba(20,24,32,.08)';ctx.fillRect(winX,winY+barH-1,winW,1);
      // Draw crisp top-aligned artwork cleanly inside the viewport window
      const bodyH=winH-barH;
      const drawW=winW;
      const drawH=drawW*(source.naturalHeight/source.naturalWidth);
      ctx.drawImage(source,winX,winY+barH,drawW,Math.max(bodyH,drawH));
      // Subtle bottom fade inside viewport to hint continuous scroll cleanly
      const bfade=ctx.createLinearGradient(0,winY+winH-60,0,winY+winH);
      bfade.addColorStop(0,'rgba(255,255,255,0)');bfade.addColorStop(1,'rgba(244,246,249,.65)');
      ctx.fillStyle=bfade;ctx.fillRect(winX,winY+winH-60,winW,60);
      ctx.restore();

      ctx.strokeStyle='rgba(20,24,32,.11)';ctx.lineWidth=1.5;
      roundPath(ctx,winX,winY,winW,winH,r);ctx.stroke();
    }else if(isWide){
      // 100% Full-Width Uncropped Widescreen Banner Showcase positioned in upper-golden window for oblique stack visibility
      const drawW=availW;
      const drawH=Math.round(drawW*(source.naturalHeight/source.naturalWidth));
      const x=padX,y=Math.round(topSafe+(availH-drawH)*.28);
      // Subtle architectural alignment hairlines above & below banner
      ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(x,y-26);ctx.lineTo(x+drawW,y-26);ctx.moveTo(x,y+drawH+26);ctx.lineTo(x+drawW,y+drawH+26);ctx.stroke();
      ctx.save();
      ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=48;ctx.shadowOffsetY=20;
      ctx.fillStyle='#090b0f';roundPath(ctx,x,y,drawW,drawH,14);ctx.fill();
      ctx.restore();
      ctx.save();
      roundPath(ctx,x,y,drawW,drawH,14);ctx.clip();
      ctx.drawImage(source,x,y,drawW,drawH);
      ctx.restore();
      ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=1.5;
      roundPath(ctx,x,y,drawW,drawH,14);ctx.stroke();
    }else{
      // 100% Full Uncropped Square Hardware Render or Vertical Poster/AI Visual
      const sc=Math.min(availW/source.naturalWidth,availH/source.naturalHeight);
      const drawW=Math.round(source.naturalWidth*sc);
      const drawH=Math.round(source.naturalHeight*sc);
      const x=Math.round((W-drawW)/2),y=Math.round(topSafe+(availH-drawH)*(isSquare?.36:.5));
      ctx.save();
      ctx.shadowColor=dark?'rgba(0,0,0,.5)':'rgba(15,20,32,.16)';
      ctx.shadowBlur=44;ctx.shadowOffsetY=18;
      ctx.fillStyle=dark?'#0c0e13':'#ffffff';
      roundPath(ctx,x,y,drawW,drawH,14);ctx.fill();
      ctx.restore();
      ctx.save();
      roundPath(ctx,x,y,drawW,drawH,14);ctx.clip();
      ctx.drawImage(source,x,y,drawW,drawH);
      ctx.restore();
      ctx.strokeStyle=dark?'rgba(255,255,255,.16)':'rgba(20,24,32,.1)';ctx.lineWidth=1.5;
      roundPath(ctx,x,y,drawW,drawH,14);ctx.stroke();
    }

    // 4. Ultra-Minimal Dieter Rams / Swiss Corner Registration Marks (少文字 · 克制高级)
    const ink=dark?'rgba(244,246,250,.84)':'rgba(20,23,28,.82)';
    const sub=dark?'rgba(244,246,250,.42)':'rgba(20,23,28,.42)';
    ctx.fillStyle='#1944ff';
    ctx.beginPath();ctx.arc(48,46,4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=ink;
    ctx.font='600 17px Poppins, Arial, sans-serif';
    ctx.textAlign='left';ctx.textBaseline='middle';
    ctx.fillText(num,62,47);

    const catTag=art.group==='emotian-keycaps'?'IP DESIGN':art.group==='campaign-banners'?'BANNER':art.group==='amazon-aplus'?'AMAZON A+':art.group==='product-pages'?'DETAIL UI':art.group==='visual-upgrade'?'WEB UI':art.group==='campaign-posters'?'POSTER':art.group==='ai-experiments'?'AI VISUAL':'3D RENDER';
    ctx.fillStyle=sub;
    ctx.font='500 12px Poppins, Arial, sans-serif';
    ctx.textAlign='right';
    ctx.fillText(catTag,W-48,47);

    // Subtle bottom hairline + micro ratio indicator
    ctx.fillStyle=dark?'rgba(255,255,255,.22)':'rgba(20,24,32,.2)';
    ctx.fillRect(48,H-46,26,1.5);
    const ratioTag=isLong?'LONG':isWide?(ratio>1.95?'2.25 : 1':'16 : 9'):isSquare?'1 : 1':'2 : 3';
    ctx.fillStyle=sub;
    ctx.textAlign='right';
    ctx.fillText(ratioTag,W-48,H-45);

    return c;
  }
  async function loadPreview(art,priority='low'){
    const source=new Image();source.decoding='async';source.fetchPriority=priority;source.src=art.stage||`assets/stage/${art.id}.webp`;await source.decode();
    if(disposed)return null;
    const plateCanvas=composeAcrylicPlate(source,art);
    const plateTex=new THREE.CanvasTexture(plateCanvas);
    const rawTex=new THREE.Texture(source);
    rawTex.needsUpdate=true;
    const maxAniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    plateTex.anisotropy=maxAniso;rawTex.anisotropy=maxAniso;
    plateTex.minFilter=THREE.LinearMipmapLinearFilter;plateTex.magFilter=THREE.LinearFilter;
    renderer.initTexture(plateTex);renderer.initTexture(rawTex);
    textures.add(plateTex);textures.add(rawTex);
    return {sharp:plateTex,blur:rawTex};
  }
  async function makeTexture(project){
    const pair=await loadPreview(project.cover,'high');loadTarget+=100/site.projects.length;window.stackLoadProgress=Math.min(100,loadTarget);return pair?{...pair,project}:null;
  }
  function releasePreview(pair){for(const texture of [pair.sharp,pair.blur]){textures.delete(texture);texture.dispose();}}
  function selectedArt(card){return card.openedArt||carousel?.selectedArt(card)||card.project.cover;}
  function prepareDetail(card){
    const art=selectedArt(card),id=art.id;if(details.has(id))return details.get(id);
    const promise=(async()=>{
      const image=new Image();image.decoding='async';image.fetchPriority='high';image.src=art.src;await image.decode();if(disposed)return null;
      const scale=Math.min(1,4096/Math.max(image.naturalWidth,image.naturalHeight)),full=document.createElement('canvas');
      full.width=Math.round(image.naturalWidth*scale);full.height=Math.round(image.naturalHeight*scale);full.getContext('2d').drawImage(image,0,0,full.width,full.height);
      const texture=new THREE.CanvasTexture(full);texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());textures.add(texture);renderer.initTexture(texture);return {texture,aspect:image.naturalWidth/image.naturalHeight};
    })().catch(()=>null);details.set(id,promise);return promise;
  }
  function openedPose(card){
    const art=selectedArt(card),fit=fitArtwork(art.width,art.height,root.clientWidth,root.clientHeight),z=30;
    const viewHeight=2*z*Math.tan(camera.fov*Math.PI/360),unit=viewHeight/root.clientHeight;
    return {x:fit.width*unit/1.25,y:fit.height*unit/(5/3),centreY:(root.clientHeight/2-fit.y)*unit,z};
  }
  function fitOpened(card){const fit=openedPose(card),art=selectedArt(card);camera.position.set(0,0,fit.z);camera.lookAt(0,0,0);card.holder.position.set(0,fit.centreY,0);card.mesh.scale.set(fit.x,fit.y,1);card.mesh.material.uniforms.uMeshAspect.value=art.width/art.height;}
  function openedBounds(){
    if(!opened)return null;world.updateMatrixWorld(true);camera.updateMatrixWorld(true);
    const bounds={left:Infinity,top:Infinity,right:-Infinity,bottom:-Infinity};
    for(const [x,y] of [[-.625,-5/6],[.625,-5/6],[.625,5/6],[-.625,5/6]]){
      point.set(x,y,0).applyMatrix4(opened.mesh.matrixWorld).project(camera);const px=(point.x+1)/2*root.clientWidth,py=(1-point.y)/2*root.clientHeight;
      bounds.left=Math.min(bounds.left,px);bounds.top=Math.min(bounds.top,py);bounds.right=Math.max(bounds.right,px);bounds.bottom=Math.max(bounds.bottom,py);
    }
    return bounds;
  }
  function clearHover(){
    if(hovered){
      gsap.to(hovered.inner.position,{x:0,y:0,duration:.5,ease:'expo.out'});
      gsap.to(hovered.mesh.material.uniforms.uHover,{value:0,duration:.45,ease:'power2.out'});
    }
    hovered=null;root.classList.remove('stack-hover');label.classList.remove('visible');
  }
  function setHover(card){
    if(hovered===card)return;clearHover();if(!card)return;
    hovered=card;
    gsap.to(card.inner.position,{x:2/3,y:-.1,duration:.5,ease:'expo.out'});
    gsap.to(card.mesh.material.uniforms.uHover,{value:1,duration:.4,ease:'power2.out'});
    void prepareDetail(card);
    label.textContent=card.project.title.split(' · ')[0];label.classList.add('visible');root.classList.add('stack-hover');
    if(preview)preview.src=selectedArt(card).thumbnail;
  }
  function pick(){
    if(!ready||opened||pointer.dragging||mode==='index'||mouse.x===-10||ribbon&&!ribbon.canInteract())return;
    raycaster.setFromCamera(mouse,camera);
    const hit=raycaster.intersectObjects(cards.filter(c=>c.holder.visible&&c.on).map(c=>c.hit),false)[0];
    setHover(hit?cards.find(c=>c.hit===hit.object):null);
  }
  function layout(delta){
    const factor=Math.min(3,delta/16.67);
    easedDrag+=(drag-easedDrag)*(1-Math.pow(.9,factor));scroll.previous+=(scroll.current-scroll.previous)*(1-Math.pow(.85,factor));
    if(!pointer.down&&Math.abs(pointer.velocity)>.001){drag+=pointer.velocity*factor;pointer.velocity*=Math.pow(.9,factor);}
    const offset=scroll.previous/25-easedDrag/100+intro.x;
    const active=cards.filter(c=>c.on),count=active.length,length=Math.max(count,24),step=length/Math.max(count,1);
    active.forEach((c,k)=>{c.order=k*step;});
    const poses=[];
    for(const c of cards){
      c.visK+=((c.on?1:0)-c.visK)*(1-Math.pow(.88,factor));
      if(opened)continue;
      c.mesh.material.uniforms.uOpacity.value=c.visK*intro.opacity;
      const position=loopPosition(c.order,offset,count,aspect);
      const pose={x:position.x,y:-(1-c.visK)*1.2,z:position.z};poses.push(pose);
      c.holder.position.set(pose.x,pose.y,pose.z);c.holder.rotation.set(0,-Math.PI/6,0);
      c.mesh.material.uniforms.uDepth.value=clamp(Math.abs(pose.z)/9.5,0,1);
      c.holder.visible=c.visK>.02&&Math.abs(position.z)<12.5;
    }
    if(ribbon&&!opened){if(!ribbon.draw(cards,camera,poses,world))for(const c of cards){c.holder.visible=false;}}
    world.updateMatrixWorld(true);
    if(ribbon)for(const c of cards){
      if(!c.holder.visible)continue;
      const vertices=c.mesh.geometry.attributes.position;
      if(c._stackFlat)point.set(0,0,0);
      else{point.set(0,0,0);for(const index of [0,28,87,115]){point.x+=vertices.getX(index)/4;point.y+=vertices.getY(index)/4;point.z+=vertices.getZ(index)/4;}}
      point.applyMatrix4(c.mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      // Dynamic rail vertices and local stack vertices must share the same
      // transparent draw order at the handoff, including their softened edges.
      c.mesh.renderOrder=point.z;
    }
  }
  function render(time){
    if(disposed)return;frame=requestAnimationFrame(render);
    const delta=Math.min(50,time-(lastTime||time-16.67));lastTime=time;
    if(!ready){loadCurrent+=(loadTarget-loadCurrent)*.15;}
    if(!inView&&!renderNeeded)return;
    ribbon?.update(time);
    if(ribbon&&driftWall){
      const rp=ribbon.inspect().progress;
      const dealP=Math.max(0,Math.min(1,(rp-0.46)/0.48));
      driftWall.setDealProgress(dealP);
    }
    layout(delta);pick();carousel?.update(delta,{active:ready&&inView&&!document.hidden&&mode==='overview'&&(!ribbon||ribbon.canInteract()),paused:Boolean(opened)||pointer.down,hovered:hovered?.project.id});renderer.render(scene,camera);renderNeeded=false;
  }
  frame=requestAnimationFrame(render);
  function coordinates(event){const rect=canvas.getBoundingClientRect();mouse.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);label.style.transform=`translate3d(${event.clientX-rect.left+14}px,${event.clientY-rect.top+12}px,0)`;}
  listen(canvas,'pointermove',event=>{
    coordinates(event);if(!pointer.down)return;
    const distance=Math.hypot(event.clientX-pointer.startX,event.clientY-pointer.startY);
    const dragThreshold=event.pointerType==='touch'?10:3;
    if(distance>dragThreshold&&!pointer.dragging){pointer.dragging=true;clearHover();root.classList.add('stack-dragging');gsap.to(world.scale,{x:.825,y:.825,z:.825,duration:.75,ease:'expo.out'});}
    if(pointer.dragging){const scale=event.pointerType==='touch'?1.45:1;const change=(event.clientX-pointer.lastX-(event.clientY-pointer.lastY))*scale;drag+=change;pointer.velocity=clamp(-44,44,change);}
    pointer.lastX=event.clientX;pointer.lastY=event.clientY;
  });
  listen(canvas,'pointerdown',event=>{if(!ready||opened||event.button!==0||ribbon&&!ribbon.canInteract())return;coordinates(event);pick();pointer.down=true;pointer.dragging=false;pointer.startX=pointer.lastX=event.clientX;pointer.startY=pointer.lastY=event.clientY;pointer.velocity=0;canvas.setPointerCapture(event.pointerId);});
  function release(event,cancel=false){
    if(!pointer.down)return;const wasDragging=pointer.dragging;pointer.down=false;pointer.dragging=false;root.classList.remove('stack-dragging');
    gsap.to(world.scale,{x:1,y:1,z:1,duration:.75,ease:'expo.out'});if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);
    if(!cancel&&!wasDragging&&hovered)void open(hovered.project.id,hovered);
    if(wasDragging){mouse.set(-10,-10);clearHover();}
  }
  listen(canvas,'pointerup',event=>release(event));listen(canvas,'pointercancel',event=>release(event,true));listen(canvas,'lostpointercapture',event=>release(event,true));
  listen(canvas,'pointerleave',()=>{if(!pointer.down){mouse.set(-10,-10);clearHover();}});
  listen(window,'wheel',event=>{
    if(!ready||opened||event.ctrlKey)return;
    if(!root.contains(event.target)&&!ribbon?.inspect().pinned)return;
    if(event.target.closest('.stack-index,input,textarea,select,dialog'))return;
    if(ribbon&&!ribbon.canInteract()){if(ribbon.atEnd())event.preventDefault();return;}event.preventDefault();const unit=event.deltaMode===1?16:event.deltaMode===2?root.clientHeight:1;
    driftWall?.nudge((event.deltaY+event.deltaX)*unit/16);
    scroll.current+=(event.deltaY+event.deltaX)*unit/20;pointer.velocity=0;mouse.set(-10,-10);clearHover();
  },{passive:false});
  listen(document,'keydown',event=>{
    if(!ready||opened||!inView||ribbon&&!ribbon.canInteract()||event.defaultPrevented||event.target.closest('input,textarea,select,dialog'))return;
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();scroll.current+=event.key==='ArrowRight'?12:-12;mouse.set(-10,-10);clearHover();}
  });
  listen(root,'click',event=>{
    const filterButton=event.target.closest('[data-stack-filter]');
    if(filterButton){filter=filterButton.dataset.stackFilter;clearHover();cards.forEach(c=>{c.on=filter===site.filters[0]||c.project.category===filter;});root.querySelectorAll('[data-stack-filter]').forEach(b=>{const active=b===filterButton;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});pillNav?.setActive(filterButton);driftWall?.setItems(buildDriftItems(filter));return;}
    const modeButton=event.target.closest('[data-stack-mode]');
    if(modeButton){mode=modeButton.dataset.stackMode;root.classList.toggle('stack-index-mode',mode==='index');if(index)index.hidden=mode!=='index';driftWall?.setActive(mode==='overview');root.querySelectorAll('[data-stack-mode]').forEach(b=>{const active=b===modeButton;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});clearHover();}
    const link=event.target.closest('[data-stack-project]');if(link){event.preventDefault();void open(link.dataset.stackProject);}
  });
  root.querySelectorAll('[data-stack-project]').forEach(link=>listen(link,'pointerenter',()=>{
    if(!ready||opened)return;const card=cards.find(c=>c.on&&c.project.id===link.dataset.stackProject);if(!card)return;
    const count=cards.filter(c=>c.on).length,length=Math.max(count,24),currentOffset=scroll.current/25-drag/100;
    const target=card.order+Math.round((currentOffset-card.order)/length)*length;
    scroll.current=(target+drag/100)*25;if(preview)preview.src=card.project.cover.thumbnail;void prepareDetail(card);
  }));
  listen(canvas,'webglcontextlost',event=>{event.preventDefault();fallback();});
  async function open(id,preferred){
    if(disposed||opened||!ready)return;
    const ticket=++transition;
    const candidates=cards.filter(c=>c.project.id===id&&c.holder.visible);
    const card=preferred||candidates.sort((a,b)=>Math.abs(a.holder.position.x)-Math.abs(b.holder.position.x))[0]||cards.find(c=>c.project.id===id);
    if(!card)return;
    card.openedArt=carousel?.selectedArt(card)||card.project.cover;
    // Capture current hover offset BEFORE clearing hover so the card NEVER teleports/snaps on click!
    const wasHovered=hovered===card;
    if(hovered&&hovered!==card){
      gsap.to(hovered.inner.position,{x:0,y:0,duration:.35,ease:'power2.out'});
      gsap.to(hovered.mesh.material.uniforms.uHover,{value:0,duration:.3,ease:'power2.out'});
    }
    hovered=null;root.classList.remove('stack-hover');label.classList.remove('visible');
    opened=card;pointer.velocity=0;mouse.set(-10,-10);root.classList.add('stack-opening');

    // Smoothly disperse and fade out neighboring cards instead of abruptly popping them invisible!
    cards.forEach(c=>{
      if(c===card)return;
      if(c.holder.visible){
        const dir=c.holder.position.z>=card.holder.position.z?1:-1;
        gsap.to(c.mesh.material.uniforms.uOpacity,{value:0,duration:.32,ease:'power2.out',onComplete:()=>{if(opened===card)c.holder.visible=false;}});
        gsap.to(c.holder.position,{z:c.holder.position.z+dir*1.4,duration:.38,ease:'power3.out'});
      }
    });

    gsap.killTweensOf(card.inner.position);
    card.holder.visible=true;
    card.mesh.renderOrder=100;
    const uniforms=card.mesh.material.uniforms;
    uniforms.uOpacity.value=1;
    // Immediately arm detail sampler with already-decoded GPU rawTex so uFocus never stalls on cold decodes
    uniforms.uDetailTexture.value=uniforms.uRawTexture.value;
    uniforms.uDetailAspect.value=uniforms.uImageAspect.value;
    onPrepare?.(id);

    // Upgrade to 4K detail texture asynchronously in parallel if ready before arrival
    void prepareDetail(card).then(detail=>{
      if(disposed||ticket!==transition||!detail)return;
      uniforms.uDetailTexture.value=detail.texture;
      uniforms.uDetailAspect.value=detail.aspect;
    });

    const fit=openedPose(card),duration=.68;
    let openPromise=null;
    await new Promise(resolve=>{
      pendingOpenResolve=resolve;
      const tl=gsap.timeline({
        defaults:{duration,ease:'expo.inOut'},
        onComplete:()=>{card.focused=true;fitOpened(card);resolve();}
      });
      // Smoothly bring inner hover offset to 0 with zero jump
      tl.to(card.inner.position,{x:0,y:0,z:0},0);
      tl.to(uniforms.uHover,{value:0,duration:.42,ease:'power2.out'},0);
      tl.to(uniforms.uDepth,{value:0,duration:.35,ease:'power2.out'},0);
      tl.to(uniforms.uFocus,{value:1,duration:.54,ease:'power3.inOut'},.04);
      tl.to(card.holder.position,{x:0,y:fit.centreY,z:0},0);
      tl.to(card.holder.rotation,{y:0},0);
      tl.to(card.mesh.scale,{x:fit.x,y:fit.y,onUpdate:()=>{uniforms.uMeshAspect.value=.75*card.mesh.scale.x/card.mesh.scale.y;}},0);
      tl.to(camera.position,{x:0,y:0,z:fit.z,onUpdate:()=>camera.lookAt(0,0,0)},0);
      if(!wasHovered)tl.fromTo(card.inner.position,{z:0},{z:.25,duration:.2,yoyo:true,repeat:1,ease:'power2.out'},0);
      // Overlap destination page reveal with the tail of the flight for zero dead pause!
      tl.call(()=>{
        if(!disposed&&ticket===transition&&!openPromise){
          openPromise=Promise.resolve(onOpen?.(id));
        }
      },null,.48);
    });
    pendingOpenResolve=null;
    if(!disposed&&ticket===transition){
      await (openPromise||onOpen?.(id));
    }
  }
  function close(){
    if(disposed)return;++transition;root.classList.remove('stack-opening');
    if(opened){
      gsap.killTweensOf(opened.holder.position);gsap.killTweensOf(opened.holder.rotation);gsap.killTweensOf(opened.mesh.scale);
      gsap.killTweensOf(opened.inner.position);gsap.killTweensOf(opened.mesh.material.uniforms.uFocus);gsap.killTweensOf(opened.mesh.material.uniforms.uOpacity);
      opened.focused=false;opened.openedArt=null;opened.inner.position.set(0,0,0);opened.mesh.scale.set(1,1,1);
      opened.mesh.material.uniforms.uMeshAspect.value=.75;opened.mesh.material.uniforms.uFocus.value=0;opened.mesh.renderOrder=0;
    }
    cards.forEach(c=>{gsap.killTweensOf(c.mesh.material.uniforms.uOpacity);gsap.killTweensOf(c.holder.position);});
    gsap.killTweensOf(camera.position);pendingOpenResolve?.();pendingOpenResolve=null;opened=null;resize();placeCamera();intro.x=ribbon?0:-14;intro.opacity=0;
    gsap.to(intro,{x:0,opacity:1,duration:ribbon?.52:1.4,ease:'expo.out'});renderNeeded=true;
  }
  const loading=await Promise.allSettled(site.projects.map(makeTexture));
  if(disposed){renderer.dispose();return null;}
  for(let repeat=0;repeat<3;repeat++)for(let i=0;i<loading.length;i++){
    const entry=loading[i];if(entry.status!=='fulfilled'||!entry.value)continue;
    const value=entry.value,mat=material(value.sharp,value.blur);materials.push(mat);
    const geometry=ribbon?new THREE.PlaneGeometry(1.25,5/3,28,3):new THREE.BoxGeometry(1.25,5/3,.0175);
    const mesh=new THREE.Mesh(geometry,mat),hit=new THREE.Mesh(hitGeometry,hitMaterial);mesh.frustumCulled=false;hit.scale.x=1.5;
    const inner=new THREE.Group(),holder=new THREE.Group();inner.add(mesh);holder.add(inner,hit);world.add(holder);
    const card={project:value.project,mesh,hit,inner,holder,order:cards.length,visK:1,on:true};hit.userData.cardIndex=cards.length;cards.push(card);
  }
  if(!cards.length){fallback();cancelAnimationFrame(frame);return {open:async id=>onOpen?.(id),close(){},dispose(){observer.disconnect();resizer.disconnect();listeners.forEach(fn=>fn());renderer.dispose();},inspect:()=>({renderer:'static',ready:true})};}
  carousel=createCardCarousel({cards,projects:site.projects,load:loadPreview,release:releasePreview});
  renderer.compile(scene,camera);layout(16.67);renderer.render(scene,camera);
  ready=true;root.classList.add('stack-ready');window.stackLoadProgress=100;
  if(!ribbon){gsap.to(intro,{x:0,opacity:1,duration:2,ease:'expo.out'});world.scale.setScalar(.825);gsap.to(world.scale,{x:1,y:1,z:1,duration:1,delay:.4,ease:'expo.out'});}
  window.stackReady=true;
  return {
    open,close,syncScroll:()=>ribbon?.syncScroll(),releasePin:()=>ribbon?.releasePin(),resumePin:()=>ribbon?.resumePin(),
    inspect(){return {renderer:'webgl',ready,filter,mode,offset:scroll.previous/25-easedDrag/100,experience:ribbon?.inspect()||null,carousel:carousel?.inspect()||[],gpuTextures:renderer.info.memory.textures,opened:opened?.project.id||null,openedImage:opened?.openedArt?.id||null,focused:Boolean(opened?.focused),openedBounds:openedBounds(),openedAspect:opened?.mesh.material.uniforms.uMeshAspect.value||null,hovered:hovered?.project.id||null,activeCards:cards.filter(c=>c.on).length,renderedCards:cards.filter(c=>c.holder.visible).length,cards:cards.filter(c=>c.holder.visible).map(c=>{c.inner.getWorldPosition(point);point.project(camera);return {id:c.project.id,image:c.currentArt?.id||c.project.cover.id,x:(point.x+1)/2*root.clientWidth,y:(1-point.y)/2*root.clientHeight};})};},
    dispose(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();resizer.disconnect();pillNav?.dispose();driftWall?.dispose();ribbon?.dispose();carousel?.dispose();listeners.forEach(fn=>fn());cards.forEach(c=>{gsap.killTweensOf(c.inner.position);gsap.killTweensOf(c.holder.position);gsap.killTweensOf(c.holder.rotation);gsap.killTweensOf(c.mesh.scale);gsap.killTweensOf(c.mesh.material.uniforms.uFocus);c.mesh.geometry.dispose();});gsap.killTweensOf(intro);gsap.killTweensOf(world.scale);gsap.killTweensOf(camera.position);textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());hitGeometry.dispose();hitMaterial.dispose();renderer.dispose();}
  };
}
