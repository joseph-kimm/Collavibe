import {escape as e} from './portfolio-content.js';

// Route existing fragment URLs to a single visible view. Keep forms mounted so
// navigating to a brief never destroys an unsaved assignment draft.
export function mountCourseNavigation(course) {
  const main=document.getElementById('course-main');
  const nav=document.getElementById('course-navigation');
  const menu=document.getElementById('course-menu');
  const select=document.getElementById('session-select');
  document.getElementById('course-session-nav').innerHTML=course.sessions.map(s=>`<a href="#session-${s.number}"><span>${String(s.number).padStart(2,'0')}</span>${e(s.title)}</a>`).join('');
  select.insertAdjacentHTML('beforeend',course.sessions.map(s=>`<option value="session-${s.number}">${s.number}. ${e(s.title)}</option>`).join(''));
  select.addEventListener('change',()=>{if(select.value)location.hash=select.value;});
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
  nav.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menu.focus();}});
  nav.addEventListener('click',event=>{const link=event.target.closest('a');if(!link)return;menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');if(link.hash===location.hash)route(event);});
  document.addEventListener('click',event=>{if(!nav.contains(event.target)&&!menu.contains(event.target)){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}});
  const views=[...main.querySelectorAll(':scope > section, :scope > .course-introduction, #course-sessions > article')];
  history.scrollRestoration='manual';
  document.querySelector('.skip-link').addEventListener('click',event=>{event.preventDefault();main.focus();main.scrollIntoView({block:'start'});});
  function route(event) {
    let id;try{id=decodeURIComponent(location.hash.slice(1))||'overview';}catch{id='overview';}
    if(id==='course-main')id='overview';
    let target=document.getElementById(id);
    let view=target?.closest('.lesson-page')||target?.closest('.course-main > section');
    if(!view||!views.includes(view)) {id='overview';view=document.getElementById('overview');target=view;}
    const viewId=view.id;
    views.forEach(item=>item.hidden=viewId==='overview'?!(item.id==='overview'||item.dataset.courseView==='overview'):item!==view);
    // Stop embedded playback when leaving a lesson, without deleting other form state.
    main.querySelectorAll('.lesson-page[hidden] iframe').forEach(frame=>{frame.closest('.lesson-video').querySelector('[data-load-video]').hidden=false;frame.remove();});
    for(let ancestor=target;ancestor&&ancestor!==main;ancestor=ancestor.parentElement)if(ancestor.tagName==='DETAILS')ancestor.open=true;
    const sessionNumber=view.dataset.session;
    const title=sessionNumber?`Session ${sessionNumber}`:view.querySelector('h2')?.textContent||'Course home';
    document.getElementById('course-location-label').textContent=viewId==='overview'?'Overview':title;
    document.getElementById('back-course').hidden=viewId==='overview';
    document.title=(sessionNumber?course.sessions[Number(sessionNumber)-1].title:viewId==='overview'?'Vibecode 101':title)+' · Collavibe';
    select.value=sessionNumber?'session-'+sessionNumber:'';
    nav.querySelectorAll('a').forEach(link=>{if(link.hash==='#'+viewId)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
    menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');
    const heading=view.querySelector('h1,h2');
    if(heading)heading.setAttribute('tabindex','-1');
    // Deep links (including browser Back) open their enclosing accordion.
    // A session selection always starts at the top of that session.
    requestAnimationFrame(()=>{
      if(target!==view){target.scrollIntoView({block:'start'});}
      else {window.scrollTo(0,0);}
      if(event&&heading&&target===view)heading.focus({preventScroll:true});
    });
  }
  window.addEventListener('hashchange',route);
  route();main.classList.add('course-ready');
}
