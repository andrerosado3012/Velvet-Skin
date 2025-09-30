// Basic interactivity and validation
document.addEventListener('DOMContentLoaded', ()=>{
  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  const moreBtn = document.getElementById('moreBtn');
  const moreContent = document.getElementById('moreContent');
  const themeBtn = document.getElementById('themeBtn');

  // Toggle more tips (dynamic button event)
  moreBtn.addEventListener('click', ()=>{
    const hidden = moreContent.hasAttribute('hidden');
    if(hidden){
      moreContent.removeAttribute('hidden');
      moreBtn.textContent = 'Hide extra tips';
      moreBtn.classList.add('active');
      moreContent.scrollIntoView({behavior:'smooth', block:'center'});
    } else {
      moreContent.setAttribute('hidden','');
      moreBtn.textContent = 'Show more care tips';
      moreBtn.classList.remove('active');
    }
  });

  // Toggle theme (change CSS vars)
  themeBtn.addEventListener('click', ()=>{
    const root = document.documentElement;
    const isGlowing = root.style.getPropertyValue('--primary') === 'rgb(255, 214, 224)';
    if(!isGlowing){
      root.style.setProperty('--primary','#fff0f4');
      root.style.setProperty('--secondary','#fff3e6');
      root.style.setProperty('--accent','#e6fbff');
      themeBtn.textContent = 'Normal glow';
      themeBtn.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:300});
    } else {
      root.style.removeProperty('--primary');
      root.style.removeProperty('--secondary');
      root.style.removeProperty('--accent');
      themeBtn.textContent = 'Toggle Glow';
    }
  });

  // FORM VALIDATION
  const form = document.getElementById('contactForm');
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    formMsg.textContent = '';
    const name = nameField.value.trim();
    const email = emailField.value.trim();

    if(name.length <= 3){
      formMsg.textContent = 'Name must be more than 3 characters.';
      nameField.focus();
      return;
    }
    if(email === ''){
      formMsg.textContent = 'Email cannot be empty.';
      emailField.focus();
      return;
    }
    const emailRe = /^\\S+@\\S+\\.\\S+$/;
    if(!emailRe.test(email)){
      formMsg.textContent = 'Please enter a valid email address.';
      emailField.focus();
      return;
    }

    formMsg.textContent = 'Thanks! Check your inbox for tips (this is a demo).';
    form.reset();

    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = '50%';
    confetti.style.top = '20%';
    confetti.style.transform = 'translateX(-50%)';
    confetti.style.pointerEvents = 'none';
    confetti.innerHTML = '';
    confetti.style.fontSize = '28px';
    document.body.appendChild(confetti);
    setTimeout(()=> confetti.remove(),1000);
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^=\"#\"]').forEach(a=>{
    a.addEventListener('click', (ev)=>{
      ev.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth'});
    });
  });

});