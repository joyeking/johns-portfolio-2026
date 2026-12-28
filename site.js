(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grid=document.querySelector('.process-grid');
  if(grid){
    const cards=[...grid.querySelectorAll('.step-card')];
    const detail=grid.querySelector('#step-detail');
    let selected=-1;

    function showStep(index){
      const opening=selected===-1;
      selected=(index+cards.length)%cards.length;
      const card=cards[selected];
      const sheet=document.createElement('div');
      sheet.className='step-sheet';
      const copy=document.createElement('div');
      const title=document.createElement('h3');
      title.className='step-title';
      title.textContent=card.querySelector('.step-title').textContent;
      copy.append(card.querySelector('.step-label').cloneNode(true),title,card.nextElementSibling.cloneNode(true));
      sheet.append(copy,card.querySelector('img').cloneNode());
      detail.replaceChildren(sheet);
      detail.scrollTop=0;
      cards.forEach((button,i)=>button.setAttribute('aria-pressed',i===selected));
      grid.classList.remove('returning','folded');
      grid.classList.toggle('opening-note',opening);
      grid.classList.add('expanded');
      if(opening){
        const rect=grid.getBoundingClientRect();
        const bar=document.querySelector('.masthead').offsetHeight;
        if(rect.top<bar||rect.bottom>innerHeight) grid.scrollIntoView({block:'center',behavior:reduce?'instant':'smooth'});
      }
    }

    function closeStep(){
      const card=cards[selected];
      selected=-1;
      detail.replaceChildren();
      grid.classList.remove('expanded','opening-note');
      grid.classList.add('returning');
      card.setAttribute('aria-pressed','false');
      card.focus({preventScroll:true});
    }

    cards.forEach((card,i)=>{
      card.setAttribute('aria-pressed','false');
      card.addEventListener('click',()=>selected===i ? closeStep() : showStep(i));
    });
    grid.querySelector('.step-close').addEventListener('click',closeStep);
    grid.querySelector('.step-prev').addEventListener('click',()=>showStep(selected-1));
    grid.querySelector('.step-next').addEventListener('click',()=>showStep(selected+1));
    grid.addEventListener('keydown',event=>{
      if(selected===-1) return;
      if(event.key==='Escape') closeStep();
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
        event.preventDefault();
        showStep(selected+(event.key==='ArrowLeft'?-1:1));
      }
    });
    grid.classList.add('ready');
    // Unfold the cards once on entry, then let the visitor control the grid.
    if(!reduce && 'IntersectionObserver' in window){
      grid.classList.add('folded');
      const reveal=new IntersectionObserver(entries=>{
        if(!entries.some(entry=>entry.isIntersecting)) return;
        reveal.disconnect();
        grid.classList.replace('folded','returning');
      });
      reveal.observe(grid);
    }
  }

  document.querySelectorAll('form[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const button=form.querySelector('button[type=submit]');
    const status=form.querySelector('[data-form-status]');
    const data=new FormData(form);
    const subject=`New project enquiry from ${data.get('name')||'a visitor'}`;
    const body=[
      `Name: ${data.get('name')||''}`,
      `Email: ${data.get('email')||''}`,
      `Service: ${data.get('service')||''}`,
      '',
      data.get('brief')||''
    ].join('\n');
    if(status){status.textContent='Your email app should open with the enquiry ready to send.';status.classList.add('is-done');}
    if(button){button.disabled=true;button.textContent='Email draft ready';}
    location.href=`mailto:yohannesassefa17@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }));
  const rootEl=document.documentElement;
  const modeSwitch=document.querySelector('[data-mode-switch]');
  const themeKey='portfolio-theme';
  const themeQuery=matchMedia('(prefers-color-scheme: dark)');
  const readTheme=()=>{try{return localStorage.getItem(themeKey)||localStorage.getItem('theme')}catch(e){return null}};
  const applyTheme=(theme,persist=false)=>{
    const next=theme==='dark'?'dark':'light';
    rootEl.dataset.theme=next;
    rootEl.style.colorScheme=next;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=next==='dark'?'#101114':'#f3f1ea';
    if(modeSwitch)modeSwitch.setAttribute('aria-pressed',String(next==='dark'));
    if(persist){try{localStorage.setItem(themeKey,next)}catch(e){}}
  };
  const savedTheme=readTheme();
  applyTheme(savedTheme==='dark'?'dark':savedTheme==='light'?'light':themeQuery.matches?'dark':'light');
  if(modeSwitch)modeSwitch.addEventListener('click',()=>applyTheme(rootEl.dataset.theme==='dark'?'light':'dark',true));
  const updateSystemTheme=event=>{if(!readTheme())applyTheme(event.matches?'dark':'light')};
  if(themeQuery.addEventListener)themeQuery.addEventListener('change',updateSystemTheme);else themeQuery.addListener(updateSystemTheme);
  addEventListener('storage',event=>{if(event.key==='theme'||event.key===themeKey)applyTheme(readTheme()||'light')});
  document.querySelectorAll('.browser-frame').forEach(frame=>{
    frame.querySelectorAll('.device').forEach(btn=>btn.addEventListener('click',()=>{
      frame.querySelectorAll('.device').forEach(b=>{b.classList.remove('is-active');b.setAttribute('aria-pressed','false')});
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed','true');
      const screen=frame.querySelector('.frame-screen');
      if(btn.dataset.img){
        const img=screen.querySelector('.showcase-img');
        img.src=btn.dataset.img;
        img.alt=img.alt.replace(/— .*$/,'— '+btn.textContent.trim().toLowerCase());
      }
      screen.style.width=`min(${btn.dataset.w}, 100%)`;
      screen.style.maxWidth='100%';
    }));
  });
  document.querySelectorAll('.frame-load').forEach(btn=>btn.addEventListener('click',()=>{
    const screen=btn.closest('.frame-screen');
    const iframe=document.createElement('iframe');
    iframe.src=btn.dataset.src;iframe.title=`${btn.dataset.title||'Project'} live site preview`;iframe.loading='lazy';
    iframe.setAttribute('allow','fullscreen');
    screen.replaceChildren(iframe);
  }));
  // The Projects index uses native scrolling for the case-study rail.
  document.querySelectorAll('[data-snap-carousel]').forEach(carousel=>{
    const track=carousel.querySelector('[data-snap-track]');
    const cards=[...carousel.querySelectorAll('.snap-card')];
    if(!track||!cards.length)return;
    const step=()=>cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap||0);
    const prev=carousel.querySelector('[data-snap-prev]'),next=carousel.querySelector('[data-snap-next]');
    const update=()=>{const end=track.scrollWidth-track.clientWidth; if(prev)prev.disabled=track.scrollLeft<=2; if(next)next.disabled=track.scrollLeft>=end-2};
    const scroll=distance=>track.scrollBy({left:distance,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    prev?.addEventListener('click',()=>scroll(-step()));
    next?.addEventListener('click',()=>scroll(step()));
    track.addEventListener('scroll',update,{passive:true});
    addEventListener('resize',update,{passive:true});
    update();
  });
  // Album-rail-inspired Projects gallery: layered artwork with no descriptions.
  document.querySelectorAll('[data-design-carousel]').forEach(carousel=>{
    const stage=carousel.querySelector('[data-design-stage]');
    const slides=[...carousel.querySelectorAll('[data-design-slide]')];
    const title=carousel.querySelector('[data-design-title]');
    const kind=carousel.querySelector('[data-design-kind]');
    if(!stage||!slides.length)return;
    let active=0,dragStart=null,lastWheel=0;
    const render=()=>{
      // Neighbours sit beside the active design instead of hiding behind it: the
      // gap follows the slide's own width, capped by the stage so the deck stays in frame.
      const spread=Math.min((slides[0].offsetWidth||340)+64,stage.clientWidth*.5);
      slides.forEach((slide,index)=>{
        let offset=index-active;
        if(offset>slides.length/2)offset-=slides.length;
        if(offset< -slides.length/2)offset+=slides.length;
        const visible=Math.abs(offset)<=3;
        slide.classList.toggle('is-active',offset===0);
        slide.classList.toggle('is-visible',visible);
        slide.setAttribute('aria-hidden',String(!visible));
        slide.tabIndex=offset===0?0:-1;
        slide.style.transform=`translate(-50%,-50%) translateX(${offset*spread}px) rotate(${offset*-5}deg) scale(${offset===0?1:Math.max(.68,1-Math.abs(offset)*.1)})`;
        slide.style.zIndex=String(20-Math.abs(offset));
        slide.style.opacity=visible?String(Math.max(.32,1-Math.abs(offset)*.16)):'0';
        slide.style.filter=offset===0?'none':`blur(${Math.min(Math.abs(offset)*3,8)}px) saturate(.58)`;
        slide.style.pointerEvents=visible?'auto':'none';
      });
      const current=slides[active];
      if(title)title.textContent=current.querySelector('img')?.alt||'';
      if(kind)kind.textContent=current.dataset.kind||'';
    };
    const move=step=>{active=(active+step+slides.length)%slides.length;render()};
    slides.forEach((slide,index)=>slide.addEventListener('click',event=>{
      if(stage.dataset.dragged==='true'){event.preventDefault();return}
      if(index!==active){event.preventDefault();active=index;render()}
    }));
    carousel.querySelector('.design-prev')?.addEventListener('click',()=>move(-1));
    carousel.querySelector('.design-next')?.addEventListener('click',()=>move(1));
    stage.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'){event.preventDefault();move(-1)}
      if(event.key==='ArrowRight'){event.preventDefault();move(1)}
    });
    const pin=carousel.closest('[data-carousel-pin]');
    // Manual selections stay put until scrolling reaches another slide.
    let lastScrollIndex;
    const syncPinned=()=>{
      if(!pin || reduce || pin.offsetHeight<=innerHeight)return;
      const rect=pin.getBoundingClientRect();
      const travel=Math.max(rect.height-innerHeight,1);
      const progress=Math.max(0,Math.min(1,-rect.top/travel));
      const target=Math.min(slides.length-1,Math.floor(progress*slides.length));
      if(target===lastScrollIndex)return;
      lastScrollIndex=target;
      if(target!==active){active=target;render()}
    };
    if(pin&&!reduce){addEventListener('scroll',syncPinned,{passive:true});addEventListener('resize',syncPinned,{passive:true});}
    stage.addEventListener('wheel',event=>{
      if(pin && !reduce && Math.abs(event.deltaY)>=Math.abs(event.deltaX))return;
      const delta=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
      if(Math.abs(delta)<18||Date.now()-lastWheel<420)return;
      event.preventDefault();lastWheel=Date.now();move(delta>0?1:-1);
    },{passive:false});
    stage.addEventListener('pointerdown',event=>{
      if(event.pointerType==='mouse'&&event.button!==0)return;
      dragStart={x:event.clientX,y:event.clientY,moved:false,id:event.pointerId};
    });
    addEventListener('pointermove',event=>{
      if(!dragStart||event.pointerId!==dragStart.id)return;
      const dx=event.clientX-dragStart.x,dy=event.clientY-dragStart.y;
      if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>10){dragStart.moved=true;stage.classList.add('is-dragging')}
    });
    const endDrag=event=>{
      if(!dragStart||event.pointerId!==dragStart.id)return;
      const dx=event.clientX-dragStart.x,moved=dragStart.moved;
      stage.classList.remove('is-dragging');
      if(moved&&Math.abs(dx)>35){move(dx<0?1:-1);stage.dataset.dragged='true';setTimeout(()=>delete stage.dataset.dragged,350)}
      dragStart=null;
    };
    addEventListener('pointerup',endDrag);
    addEventListener('pointercancel',event=>{if(dragStart&&event.pointerId===dragStart.id){dragStart=null;stage.classList.remove('is-dragging')}});
    addEventListener('resize',render,{passive:true});
    render();syncPinned();requestAnimationFrame(()=>requestAnimationFrame(syncPinned));
  });

})();
