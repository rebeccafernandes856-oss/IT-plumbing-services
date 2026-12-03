
document.addEventListener('DOMContentLoaded',()=>{
 const revealEls=document.querySelectorAll('.reveal');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
 revealEls.forEach(e=>io.observe(e));
 const top=document.querySelector('.back-top');
 window.addEventListener('scroll',()=>{if(top)top.classList.toggle('show',scrollY>500)});
 if(top)top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 const menu=document.querySelector('[data-menu]'), drawer=document.querySelector('[data-drawer]'), close=document.querySelector('[data-close]');
 const toggle=()=>{if(!drawer)return;drawer.classList.toggle('open');document.body.classList.toggle('menu-open',drawer.classList.contains('open'))};
 if(menu)menu.addEventListener('click',toggle); if(close)close.addEventListener('click',toggle); if(drawer)drawer.addEventListener('click',e=>{if(e.target===drawer)toggle()});
 document.querySelectorAll('.mobile-nav a, .mobile-nav button').forEach(a=>{
  a.addEventListener('pointerdown',()=>{
    document.querySelectorAll('.mobile-nav a, .mobile-nav button').forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
    if(!window.matchMedia('(hover: hover)').matches){ setTimeout(()=>a.classList.remove('active'),900); }
  });
  a.addEventListener('pointerenter',()=>{if(window.matchMedia('(hover: hover)').matches){a.classList.add('nav-hover')}});
  a.addEventListener('pointerleave',()=>a.classList.remove('nav-hover'));
});
 document.querySelectorAll('.tilt').forEach(el=>el.addEventListener('pointermove',e=>{if(innerWidth<900)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*4}deg) translateY(-4px)`}));
 document.querySelectorAll('.tilt').forEach(el=>el.addEventListener('pointerleave',()=>el.style.transform=''));
 const light=document.querySelector('[data-lightbox]');
 if(light){document.querySelectorAll('[data-gallery]').forEach(item=>item.addEventListener('click',()=>{light.querySelector('img').src=item.dataset.gallery;light.classList.add('open')}));light.querySelector('[data-light-close]').addEventListener('click',()=>light.classList.remove('open'));light.addEventListener('click',e=>{if(e.target===light)light.classList.remove('open')})}
 const form=document.querySelector('#contactForm'); if(form)form.addEventListener('submit',e=>{e.preventDefault();const name=form.querySelector('[name=name]').value.trim();const phone=form.querySelector('[name=phone]').value.trim();const service=form.querySelector('[name=service]').value;const msg=form.querySelector('[name=message]').value.trim();if(!name||!phone||!service||!msg){alert('Please fill in all required fields.');return}const text=`Hello IT Plumbing Services, I am ${name}. Mobile: ${phone}. Service: ${service}. Message: ${msg}`;window.open('https://wa.me/919849814639?text='+encodeURIComponent(text),'_blank')});
});
