const preloader=document.querySelector('.preloader');
window.addEventListener('load',()=>setTimeout(()=>preloader.classList.add('done'),700));
const menuButton=document.querySelector('.menu-button');
const navigation=document.querySelector('.navigation');
menuButton.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.section-topline,.intro-heading,.intro-side,.big-photo-sticker,.rooms-heading,.room-card,.bathroom-strip,.experience-header,.experience-card,.dining-layout,.roadtrip-content,.concierge-art,.concierge-copy,.concierge-bottom,.booking-side,.booking-form,.last-postcard-overlay').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});
const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!prefersReduced && window.matchMedia('(min-width: 900px)').matches){
  const parallaxImages=document.querySelectorAll('.parallax');
  window.addEventListener('scroll',()=>{const y=window.scrollY;parallaxImages.forEach(img=>{const rect=img.getBoundingClientRect();if(rect.bottom>0&&rect.top<window.innerHeight){img.style.transform=`translateY(${(rect.top-window.innerHeight/2)*-0.025}px) scale(1.04)`;}});},{passive:true});
}
const arrival=document.getElementById('arrival');
const departure=document.getElementById('departure');
const today=new Date();
const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
arrival.min=localToday;departure.min=localToday;
arrival.addEventListener('change',()=>{departure.min=arrival.value;if(departure.value&&departure.value<=arrival.value)departure.value='';});
document.getElementById('bookingForm').addEventListener('submit',event=>{
  event.preventDefault();
  const message=document.querySelector('.form-message');
  if(!arrival.value||!departure.value||departure.value<=arrival.value){message.textContent='Please choose a departure date after your arrival date.';return;}
  const guestName=document.getElementById('name').value.trim();
  const room=document.getElementById('room').value;
  message.textContent=`You're on your way, ${guestName}! Your demo enquiry for ${room.toLowerCase()} has been prepared. No real reservation has been sent.`;
});
