// rolagem suave
document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
        e.preventDefault();
        document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'})
    })
});
// animação números
window.addEventListener('load',()=>{
    const stats=document.querySelectorAll('.stat h3');
    stats.forEach(stat=>{
        const final=parseInt(stat.textContent.replace(/\D/g,''));
        let n=0,inc=final/50;
        const t=setInterval(()=>{
            n+=inc;
            if(n>=final){stat.textContent=stat.textContent;clearInterval(t)}
            else{stat.textContent='+'+Math.floor(n)+(stat.textContent.includes('M')?'M':'')}
        },30)
    })
});
// entrada suave cards
const io=new IntersectionObserver(e=>e.forEach(el=>{if(el.isIntersecting){el.target.style.opacity=1;el.target.style.transform='translateY(0)'}}),{threshold:.1});
document.querySelectorAll('.tech-card,.solution-card,.benefit-item').forEach(el=>{el.style.opacity=0;el.style.transform='translateY(20px)';el.style.transition='.6s';io.observe(el)});