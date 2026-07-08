// ==========================================================================
// Cliniva — script.js (vanilla JS, no dependencies)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Icons (inline SVG strings reused across cards) ---------- */
  const ico = {
    heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>',
    baby:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="9" r="5"/><path d="M8 20c0-3 2-4 4-4s4 1 4 4"/></svg>',
    skin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg>',
    bone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18l12-12M8 4a2 2 0 1 1 3 2l-1 1 5 5 1-1a2 2 0 1 1 2 3 2 2 0 1 1-3-2l-1 1-5-5 1-1a2 2 0 0 1-1-3z"/></svg>',
    brain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8A3.5 3.5 0 0 0 8 18a3 3 0 0 0 5 0 3.5 3.5 0 0 0 3-5.2A3 3 0 0 0 15 7a3 3 0 0 0-3-3z"/></svg>',
    drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2s7 8 7 13a7 7 0 1 1-14 0c0-5 7-13 7-13z"/></svg>',
    eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    mind:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8 15c1.3 1 2.6 1.5 4 1.5s2.7-.5 4-1.5"/></svg>',
    general:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v6M9 5h6"/><rect x="4" y="8" width="16" height="13" rx="3"/><path d="M9 14h6M12 11v6"/></svg>',
    gyn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    device:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    sofa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v6M20 12v6M4 15h16M6 15V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"/></svg>',
    file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/></svg>',
    users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3"/><path d="M2 20c0-3.3 3-5 7-5s7 1.7 7 5"/><circle cx="18" cy="9" r="2.3"/><path d="M15.5 15.2c2.7.3 4.5 1.7 4.5 4.3"/></svg>'
  };

  /* ---------- Data ---------- */
  const specialties = [
    ['general','Clínico Geral','Avaliação completa e encaminhamento certeiro para cada caso.'],
    ['heart','Cardiologia','Cuidado com o coração, do check-up à reabilitação.'],
    ['baby','Pediatria','Acompanhamento do crescimento com carinho e atenção.'],
    ['gyn','Ginecologia','Saúde da mulher em todas as fases da vida.'],
    ['skin','Dermatologia','Diagnóstico e tratamento de pele, cabelo e unhas.'],
    ['bone','Ortopedia','Cuidado com ossos, músculos e articulações.'],
    ['brain','Neurologia','Diagnóstico especializado do sistema nervoso.'],
    ['drop','Endocrinologia','Equilíbrio hormonal e metabólico sob medida.'],
    ['eye','Oftalmologia','Saúde da visão com equipamentos de última geração.'],
    ['mind','Psicologia','Escuta qualificada para a sua saúde mental.']
  ];

  const doctors = [
    ['https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=500&q=80','Dra. Marina Alves','Cardiologia','CRM 145.302-SP','Especialista em prevenção cardiovascular e check-ups.'],
    ['https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80','Dr. Rafael Souza','Ortopedia','CRM 132.884-SP','Foco em lesões esportivas e reabilitação funcional.'],
    ['https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&q=80','Dra. Beatriz Lima','Pediatria','CRM 156.219-SP','Acompanha o desenvolvimento infantil com atenção próxima.'],
    ['https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&q=80','Dr. Henrique Costa','Dermatologia','CRM 128.470-SP','Tratamentos clínicos e estéticos personalizados.']
  ];

  const differentials = [
    [ico.heart,'Atendimento Humanizado','Cada paciente é ouvido com atenção e respeito, do início ao fim.'],
    [ico.device,'Equipamentos Modernos','Tecnologia de ponta para diagnósticos mais precisos e rápidos.'],
    [ico.calendar,'Agendamento Online','Marque sua consulta em poucos cliques, quando for melhor pra você.'],
    [ico.users,'Particular e Convênios','Flexibilidade para atender do seu jeito, sem burocracia.'],
    [ico.sofa,'Ambiente Confortável','Espaços pensados para o seu bem-estar durante toda a espera.'],
    [ico.file,'Resultados Digitais','Laudos e exames disponíveis online, com total segurança.']
  ];

  const convenios = ['Amil','Bradesco Saúde','SulAmérica','Unimed','NotreDame','Porto Seguro','Hapvida','Golden Cross'];

  const testimonials = [
    ['https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80','Camila Ferreira','Paciente de Cardiologia','A equipe da Cliniva me deixou tranquila desde a recepção. Consulta no horário e retorno rápido dos exames.'],
    ['https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80','João Pedro Mattos','Paciente de Ortopedia','Atendimento ágil, médico atencioso e estrutura impecável. Recomendo de olhos fechados.'],
    ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80','Sandra Oliveira','Mãe de paciente','Levei meu filho para a pediatria e a acolhida foi excelente. Ambiente calmo e equipe muito gentil.']
  ];

  const posts = [
    ['https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80','Cardiologia','5 hábitos simples para proteger seu coração','Pequenas mudanças no dia a dia que fazem grande diferença na saúde cardiovascular.'],
    ['https://images.unsplash.com/photo-1600959907703-125ba1374a12?w=600&q=80','Pediatria','Calendário de vacinação: o que não pode faltar','Entenda as vacinas essenciais em cada fase do crescimento da criança.'],
    ['https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=80','Bem-estar','Check-up anual: por que ele salva vidas','Descubra os exames recomendados para cada faixa etária e previna-se.']
  ];

  const faqs = [
    ['Como faço para agendar uma consulta?','Você pode agendar pelo formulário do site, pelo WhatsApp ou por telefone. Nossa equipe confirma o horário em poucos minutos.'],
    ['A Cliniva atende por convênio?','Sim, atendemos os principais convênios do mercado, além de consultas particulares. Confira a lista completa na seção de convênios.'],
    ['Quanto tempo leva para receber o resultado dos exames?','A maioria dos resultados fica disponível em nosso portal digital em até 48 horas úteis.'],
    ['Posso remarcar ou cancelar minha consulta?','Sim, basta entrar em contato com até 24 horas de antecedência pelo telefone ou WhatsApp.'],
    ['A clínica tem estacionamento?','Sim, oferecemos estacionamento conveniado a pacientes em atendimento.']
  ];

  /* ---------- Renderers ---------- */
  const specGrid = document.getElementById('specGrid');
  specialties.forEach(([icon,name,desc]) => {
    specGrid.insertAdjacentHTML('beforeend', `
      <div class="spec-card reveal">
        <div class="spec-ico">${ico[icon]}</div>
        <h3>${name}</h3>
        <p>${desc}</p>
        <a href="#contato" class="spec-link">Saiba mais <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>`);
  });

  const docGrid = document.getElementById('docGrid');
  doctors.forEach(([img,name,spec,crm,desc]) => {
    docGrid.insertAdjacentHTML('beforeend', `
      <div class="doc-card reveal">
        <div class="doc-photo"><img src="${img}" alt="${name}, ${spec}" loading="lazy"></div>
        <div class="doc-body">
          <h3>${name}</h3>
          <div class="doc-spec">${spec}</div>
          <div class="doc-crm">${crm}</div>
          <p class="doc-desc">${desc}</p>
          <a href="#contato" class="btn btn-ghost btn-sm">Ver Perfil</a>
        </div>
      </div>`);
  });

  const diffGrid = document.getElementById('diffGrid');
  differentials.forEach(([icon,name,desc]) => {
    diffGrid.insertAdjacentHTML('beforeend', `
      <div class="diff-card reveal">
        <div class="diff-ico">${icon}</div>
        <h3>${name}</h3>
        <p>${desc}</p>
      </div>`);
  });

  const marqueeTrack = document.getElementById('marqueeTrack');
  const marqueeItems = [...convenios, ...convenios].map(c => `<span>${c}</span>`).join('');
  marqueeTrack.innerHTML = marqueeItems;

  const blogGrid = document.getElementById('blogGrid');
  posts.forEach(([img,cat,title,desc]) => {
    blogGrid.insertAdjacentHTML('beforeend', `
      <article class="blog-card reveal">
        <div class="blog-media"><img src="${img}" alt="${title}" loading="lazy"></div>
        <div class="blog-body">
          <span class="blog-cat">${cat}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
          <a href="#" class="spec-link">Ler artigo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
      </article>`);
  });

  const faqList = document.getElementById('faqList');
  faqs.forEach(([q,a]) => {
    faqList.insertAdjacentHTML('beforeend', `
      <div class="faq-item">
        <button class="faq-q">${q}<span class="plus">+</span></button>
        <div class="faq-a"><p>${a}</p></div>
      </div>`);
  });

  /* ---------- Testimonial slider ---------- */
  const tslTrack = document.getElementById('tslTrack');
  const tslDots = document.getElementById('tslDots');
  testimonials.forEach(([img,name,role,quote], i) => {
    tslTrack.insertAdjacentHTML('beforeend', `
      <div class="tsl-card">
        <div class="tsl-stars">★★★★★</div>
        <p class="tsl-quote">“${quote}”</p>
        <div class="tsl-person">
          <img src="${img}" alt="${name}">
          <div><strong>${name}</strong><span>${role}</span></div>
        </div>
      </div>`);
    tslDots.insertAdjacentHTML('beforeend', `<button aria-label="Depoimento ${i+1}" class="${i===0?'active':''}"></button>`);
  });
  let tslIndex = 0;
  const dotEls = tslDots.querySelectorAll('button');
  function goToSlide(i){
    tslIndex = i;
    tslTrack.style.transform = `translateX(-${i*100}%)`;
    dotEls.forEach((d,j)=>d.classList.toggle('active', j===i));
  }
  dotEls.forEach((d,i)=> d.addEventListener('click', ()=>goToSlide(i)));
  setInterval(()=> goToSlide((tslIndex+1)%testimonials.length), 5500);

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Topbar solid on scroll + back to top ---------- */
  const topbar = document.getElementById('topbar');
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    topbar.classList.toggle('solid', y > 40);
    backTop.classList.toggle('show', y > 500);
  }, { passive:true });
  backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  /* ---------- Mobile drawer ---------- */
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('drawerOverlay');
  const hamburger = document.getElementById('hamburgerBtn');
  function openDrawer(){
    sidebar.classList.add('open');
    overlay.classList.add('show');
    hamburger.setAttribute('aria-expanded','true');
    document.body.classList.add('no-scroll');
  }
  function closeDrawer(){
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded','false');
    document.body.classList.remove('no-scroll');
  }
  hamburger.addEventListener('click', () => sidebar.classList.contains('open') ? closeDrawer() : openDrawer());
  overlay.addEventListener('click', closeDrawer);
  document.querySelectorAll('#sideNav a').forEach(a => a.addEventListener('click', closeDrawer));

  /* ---------- Active nav link on scroll ---------- */
  const navLinks = document.querySelectorAll('#sideNav a');
  const sectionIds = [...navLinks].map(a => a.getAttribute('href')).filter(h=>h.startsWith('#')).map(h=>h.slice(1));
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin:'-40% 0px -50% 0px', threshold:0 });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- Animated stat counters ---------- */
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      if(isNaN(target)) return;
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();
      function tick(now){
        const p = Math.min((now-start)/duration, 1);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    });
  }, { threshold:0.4 });
  document.querySelectorAll('[data-count]').forEach(el => statObserver.observe(el));

  /* ---------- Contact form (demo submission) ---------- */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Mensagem enviada ✓';
    form.reset();
    setTimeout(() => btn.textContent = original, 2600);
  });

});
