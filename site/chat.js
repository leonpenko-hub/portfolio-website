/* the chat of the new site: the live site's guided chat, plus a free-text box that answers by keywords (no AI, nothing leaves the page) */
(function () {

  var CALENDAR_URL = 'https://calendly.com/leon-penko';
  var ROOT = (document.currentScript && document.currentScript.src || '').replace(/site\/chat\.js.*$/, '');
  var HOME = ROOT + 'index.html';

  const FLOW = {
    start: {
      msg: "Hi! What's the reason for your message?",
      options: [
        { label: "Looking to hire a designer", next: "hire"    },
        { label: "Have a project in mind",     next: "project" },
        { label: "Just exploring",             next: "browse"  }
      ]
    },

    hire: {
      msg: "Full-time role or freelance / contract?",
      options: [
        { label: "Full-time role",       next: "hire_ack", store: { inquiry: "Full-time role" }       },
        { label: "Freelance / Contract", next: "hire_ack", store: { inquiry: "Freelance / Contract" } }
      ]
    },

    hire_ack: {
      msg: "Sounds great — Leon is definitely open to hearing more. How would you like to take this forward?",
      options: [
        { label: "Schedule a call",    action: "calendar"                                  },
        { label: "Send a message",     next: "contact",  store: { intent: "Message" }      },
        { label: "Have Leon call me",  next: "leave_phone"                                 }
      ]
    },

    project: {
      msg: "What kind of project are you working on?",
      options: [
        { label: "Product design",  next: "project_ack", store: { inquiry: "Product design" }  },
        { label: "UX research",     next: "project_ack", store: { inquiry: "UX research" }     },
        { label: "Design system",   next: "project_ack", store: { inquiry: "Design system" }   },
        { label: "Something else",  next: "project_ack", store: { inquiry: "Other" }           }
      ]
    },

    project_ack: {
      msg: "Interesting! What would you like to do about it?",
      options: [
        { label: "Get a quote",        next: "contact",   store: { intent: "Quote request" }  },
        { label: "Schedule a call",    action: "calendar"                                     },
        { label: "Have Leon call me",  next: "leave_phone"                                    }
      ]
    },

    browse: {
      msg: "Happy to have you here! Anything you'd like to know about Leon?",
      options: [
        { label: "His background",    next: "bg"       },
        { label: "How he works",      next: "process"  },
        { label: "Just get in touch", next: "what_next" }
      ]
    },

    bg: {
      msg: "15+ years designing complex B2B and SaaS products — digital health, cybersecurity, enterprise. Always at the intersection of strategy, research, and craft.",
      options: [
        { label: "See his work",   action: "work"     },
        { label: "Get in touch",   next: "what_next"  }
      ]
    },

    process: {
      msg: "Research first, always. Leon maps the problem space before touching Figma — user flows, IA, then high-fidelity. AI is embedded into every stage.",
      options: [
        { label: "See his work",   action: "work"     },
        { label: "Get in touch",   next: "what_next"  }
      ]
    },

    what_next: {
      msg: "How would you like to connect?",
      options: [
        { label: "Schedule a call",    action: "calendar"                                  },
        { label: "Send a message",     next: "contact",  store: { intent: "Message" }      },
        { label: "Have Leon call me",  next: "leave_phone"                                 }
      ]
    },

    leave_phone: {
      msg: "Sure! Leave your number and Leon will call you back.",
      type: "input",
      placeholder: "Your phone number",
      storeAs: "phone",
      next: "contact_phone"
    },

    contact_phone: {
      msg: "Got it. Anything else you'd like to add?",
      type: "input",
      placeholder: "Optional message...",
      storeAs: "extra_msg",
      next: "contact_done"
    },

    contact_done: {
      msg: "Perfect. Leon will call you back as soon as possible.",
      type: "done"
    },

    contact: {
      msg: "Leave your details and Leon will get back to you as soon as possible.",
      type: "form"
    }
  };


  // ── Keyword answers ────────────────────────────
  // each topic: words to look for (English and Hebrew), the answer, and the buttons to offer after it
  var CASE = function (n, f) { return { label: 'Open the ' + n + ' case', href: ROOT + 'site/' + f + '/index.html' }; };
  var MEET = { label: 'Schedule a call', action: 'calendar' }, MSG = { label: 'Send a message', next: 'contact', store: { intent: 'Message' } };
  var KB = [
    { k: ['hi','hello','hey','hiya','good morning','shalom','שלום','היי','הי'], a: "Hi! I'm Leon's assistant. Ask me about his work, how he uses AI, or whether he's available.", o: [{ label: 'His background', next: 'bg' }, { label: 'Is he available?', ask: 'available' }] },
    { k: ['thank','thanks','cheers','תודה'], a: "You're welcome! Anything else you'd like to know?", o: [MEET, MSG] },
    { k: ['experience','years','background','career','history','senior','seniority','ניסיון','רקע'], a: "15+ years designing complex B2B and SaaS products, in customer success, digital health, cybersecurity and fintech. Lead Product Designer at Totango, Head of Design at Ideo Digital, Lead Design and PM at Wizecare.", o: [{ label: 'See his work', action: 'work' }, MEET] },
    { k: ['totango','customer success','widget','widgets','csm','churn'], a: "At Totango Leon led the design of a modular widget system and the design system redesign. Onboarding time went down 30%, and AI-driven UX raised workflow efficiency by up to 70%.", o: [CASE('Totango','totango'), MEET] },
    { k: ['wizecare','health','rehab','physio','physical therapy','medical','clinic','patients'], a: "Wizecare is a remote rehabilitation platform. Leon owned product design and product management, from the first flows to an MVP that shipped to market, serving about 6,000 patients.", o: [CASE('Wizecare','wizecare'), MEET] },
    { k: ['economix','fintech','crypto','stock','trading','rating'], a: "Economix is a fintech and crypto platform where a community rates and forecasts assets. Leon led it from zero to one: the data model, 74+ screens, KYC onboarding and a team of 2 designers.", o: [CASE('Economix','economix'), MEET] },
    { k: ['ai','a.i','artificial','claude','gpt','chatgpt','gemini','llm','agent','agents','agentic','mcp','automation','automate','vibe','prompt','בינה','סוכן','סוכנים'], a: "AI is part of every stage of Leon's work. He runs agents for research, design and prototyping, controls Figma directly through Claude over MCP, and builds working prototypes and products, like this site.", o: [{ label: 'See the tools', href: HOME + '#tools' }, MEET] },
    { k: ['tool','tools','figma','adobe','photoshop','illustrator','after effects','software','stack','כלים','פיגמה'], a: "Figma and Adobe Creative Cloud for design. Claude, Claude Code, Gemini, ChatGPT, Figma Make and Cursor for AI-powered building.", o: [{ label: 'See the tools', href: HOME + '#tools' }] },
    { k: ['design system','design systems','components','tokens','library','accessibility'], a: "Leon redesigned and maintained Totango's design system end to end: components, patterns and accessibility, adopted across product and engineering.", o: [CASE('Totango','totango')] },
    { k: ['research','interview','interviews','usability','testing','user test','discovery','מחקר'], a: "Research comes first. Leon maps the problem with interviews, data and usability testing before he opens Figma, and measures the impact after launch.", o: [{ label: 'How he works', next: 'process' }] },
    { k: ['product manager','product management','pm','roadmap','prioritization','prioritize','requirements','prd','ניהול מוצר'], a: "Leon has 5+ years of hands-on product management across his roles: owning product areas at Totango, product and design lead at Source Defense, and PM at Wizecare.", o: [{ label: 'Product management CV', href: ROOT + 'cv/LeonPenkovich_ProductManagement_CV_2026.pdf', dl: 1 }, MEET] },
    { k: ['available','availability','hire','hiring','job','role','position','opening','vacancy','open to','looking','full time','full-time','משרה','זמין','גיוס'], a: "Yes! Leon is open to senior product design, UX architecture and design leadership roles, and to freelance projects. Hybrid works best.", o: [MEET, MSG] },
    { k: ['freelance','contract','consult','consulting','consultant','project','פרילנס','פרויקט'], a: "Leon takes on selected freelance and consulting projects, especially complex products that need UX architecture and AI-powered prototyping.", o: [MEET, { label: 'Get a quote', next: 'contact', store: { intent: 'Quote request' } }] },
    { k: ['remote','hybrid','location','where','based','office','israel','relocate','איפה','מיקום'], a: "Leon is based in Israel and prefers a hybrid setup, with a day or two from home.", o: [MEET] },
    { k: ['team','lead','leader','leadership','manage','manager','mentor','mentoring','head of design','צוות','ניהול'], a: "Leon has led and mentored designers, including a team of 3 as Head of Design at Ideo Digital. Early on he sets clear standards, then gives the team room to own their work.", o: [MEET] },
    { k: ['education','degree','study','studied','bezalel','university','school','השכלה','בצלאל'], a: "B.Des in Visual Communication from the Bezalel Academy of Arts & Design.", o: [] },
    { k: ['language','languages','hebrew','english','russian','שפה','שפות'], a: "Hebrew is his native language, his English is proficient, and his Russian is intermediate.", o: [] },
    { k: ['cv','resume','résumé','קורות חיים','קו"ח'], a: "There are two versions, pick the one that fits the role:", o: [{ label: 'Product design CV', href: ROOT + 'cv/LeonPenkovich_ProductDesign_CV_2026.pdf', dl: 1 }, { label: 'Product management CV', href: ROOT + 'cv/LeonPenkovich_ProductManagement_CV_2026.pdf', dl: 1 }] },
    { k: ['salary','rate','rates','price','pricing','cost','budget','fee','שכר','מחיר'], a: "That's best discussed directly with Leon, it depends on the scope. A short call is the quickest way.", o: [MEET, MSG] },
    { k: ['contact','email','mail','phone','reach','talk','call','meeting','meet','schedule','calendly','book','פגישה','טלפון','מייל'], a: "Happy to connect you. How would you like to reach Leon?", o: [MEET, MSG, { label: 'Have Leon call me', next: 'leave_phone' }] },
    { k: ['work','portfolio','projects','case','cases','case study','examples','עבודות'], a: "Leon's main cases are Totango, Wizecare and Economix. Each one is a full story, from the problem to the result.", o: [CASE('Totango','totango'), CASE('Wizecare','wizecare'), CASE('Economix','economix')] }
  ];
  function norm(t) { return (' ' + String(t).toLowerCase().replace(/[^a-z0-9\u0590-\u05ff.'"\s-]/g, ' ').replace(/\s+/g, ' ') + ' '); }
  function answer(q) {
    var t = norm(q), best = null, top = 0;
    KB.forEach(function (e) {
      var n = 0;
      e.k.forEach(function (w) { var h = /[\u0590-\u05ff]/.test(w) ? t.indexOf(w) > -1 : t.indexOf(' ' + w + ' ') > -1 || (w.length > 4 && t.indexOf(w) > -1); if (h) n += w.indexOf(' ') > -1 ? 2 : 1; });
      if (n > top) { top = n; best = e; }
    });
    return best;
  }
  function ask(q) {
    var e = answer(q);
    typing(function () {
      if (e) { botMsg(e.a); showOptions(e.o || []); }
      else { botMsg("Good question. Leon can answer that best himself. Want to reach him?"); showOptions([MEET, MSG]); }
    });
  }
  function showAsk() {
    var foot = document.getElementById('chat-foot');
    var wrap = document.createElement('div');
    wrap.className = 'chat-input-wrap chat-ask';
    var inp = document.createElement('input');
    inp.className = 'chat-input-field'; inp.type = 'text'; inp.placeholder = 'Ask me anything about Leon...'; inp.setAttribute('aria-label', 'Ask a question');
    var btn = document.createElement('button');
    btn.className = 'chat-send-btn'; btn.setAttribute('aria-label', 'Send');
    btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    function go() { var v = inp.value.trim(); if (!v) return; clearFoot(); userMsg(v); ask(v); }
    btn.addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    wrap.appendChild(inp); wrap.appendChild(btn); foot.appendChild(wrap);
  }

  var ctx  = {};
  var open = false;

  // ── Build DOM ──────────────────────────────────
  function init() {
    var w = document.createElement('div');
    w.id = 'chat-widget';
    w.innerHTML =
      '<button id="chat-btn" class="chat-btn" aria-label="Got questions? Ask">' +
        '<span class="cb-lbl">Got questions? <b>Ask</b></span>' +
        '<span class="cb-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path class="cb-path" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' +
          '<polyline class="cb-line" points=""/>' +
          '<circle class="cb-dot" cx="12" cy="18.6" r="1.1" fill="currentColor" stroke="none" opacity="0"/>' +
        '</svg></span>' +
      '</button>' +
      '<div id="chat-panel" class="chat-panel">' +
        '<div class="chat-header">' +
          '<div class="chat-header-left">' +
            '<div class="chat-avatar"><svg xmlns="http://www.w3.org/2000/svg" viewBox="93.6 43.4 103.7 62" width="20" height="20"><path fill="currentColor" fill-rule="evenodd" d="M169.2,43.4c-18.2-.9-31.6,12-31.6,30v18.1h-14.2c-9.9,0-17.9-8-17.9-17.9v-12.2c0-3.3-2.7-6-6-6h0c-3.3,0-6,2.7-6,6v12.2c0,16.5,13.4,29.9,29.9,29.9h14.2v14.8c0,3.3,2.5,6.2,5.8,6.2s6.2-2.6,6.2-6v-15.1h17.9c16.5,0,29.9-13.4,29.9-29.9h0c0-16-12.3-29.4-28.1-30.2ZM185.3,73.6c0,8.6-4.7,17.9-17.9,17.9h-17.9v-18.1c0-10.8,7.6-18.3,18.4-18,9.5.2,17.3,8.7,17.3,18.2h0Z"/></svg></div>' +
            '<div>' +
              '<p class="chat-hname">Leon Penkovich</p>' +
              '<p class="chat-hsub">Usually replies same day</p>' +
            '</div>' +
          '</div>' +
          '<button id="chat-close" class="chat-close">&#215;</button>' +
        '</div>' +
        '<div id="chat-msgs" class="chat-msgs"></div>' +
        '<div id="chat-foot" class="chat-foot"></div>' +
      '</div>';
    document.body.appendChild(w);
    /* typing in the chat must not reach the page's own keys (space and arrows move the case-study slides) */
    ['keydown','keyup','keypress'].forEach(function (ev) { w.addEventListener(ev, function (e) { if (e.target.matches && e.target.matches('input, textarea')) e.stopPropagation(); }); });

    document.getElementById('chat-btn').addEventListener('click', toggle);
    iconMorph(document.getElementById('chat-btn'));
    document.getElementById('chat-close').addEventListener('click', closeChat);
    step('start');
  }

  // ── Button icon: on hover the bubble's line flows into a question mark, an envelope, then back ──
  function iconMorph(btn) {
    if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var path = btn.querySelector('.cb-path'), line = btn.querySelector('.cb-line'), dot = btn.querySelector('.cb-dot');
    var N = 140, SH = {
      chat: path.getAttribute('d'),
      ques: 'M8.6 8.6a3.4 3.4 0 1 1 4.6 3.2c-.8.35-1.2 1.1-1.2 1.9v1.6',
      mail: 'M3 6.5a1.5 1.5 0 0 1 1.5-1.5h15a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11l9 6.5 9-6.5'
    }, P = {};
    for (var k in SH) {
      path.setAttribute('d', SH[k]);
      var L = path.getTotalLength(), a = [];
      for (var i = 0; i < N; i++) { var q = path.getPointAtLength(L * i / (N - 1)); a.push([q.x, q.y]); }
      P[k] = a;
    }
    path.setAttribute('d', SH.chat); path.style.display = 'none';
    var ORDER = ['chat', 'ques', 'mail', 'chat'], DUR = 650, HOLD = 700, on = false, seg = 0, t0 = 0, raf = 0, cur = P.chat, back = null;
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function mix(A, B, t) { return A.map(function (p, i) { return [p[0] + (B[i][0] - p[0]) * t, p[1] + (B[i][1] - p[1]) * t]; }); }
    function draw(a, d) { cur = a; line.setAttribute('points', a.map(function (p) { return p[0].toFixed(2) + ',' + p[1].toFixed(2); }).join(' ')); dot.setAttribute('opacity', d ? 1 : 0); }
    draw(P.chat, false);
    function tick(now) {
      var e = now - t0;
      if (back) { /* leaving: flow straight back to the bubble from wherever the line is */
        var u = Math.min(1, e / 450); draw(mix(back, P.chat, ease(u)), false);
        if (u >= 1) { back = null; raf = 0; return; }
      } else {
        var B = P[ORDER[seg + 1]];
        if (e < DUR) draw(mix(P[ORDER[seg]], B, ease(Math.max(0, e) / DUR)), false);
        else {
          draw(B, ORDER[seg + 1] === 'ques');
          if (e > DUR + (ORDER[seg + 1] === 'chat' ? HOLD * .6 : HOLD)) { seg = (seg + 1) % (ORDER.length - 1); t0 = now; }
        }
      }
      raf = requestAnimationFrame(tick);
    }
    function stop() { if (!on) return; on = false; back = cur; t0 = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
    btn.addEventListener('mouseenter', function () { if (open) return; on = true; back = null; seg = 0; t0 = performance.now() + 250; if (!raf) raf = requestAnimationFrame(tick); });
    btn.addEventListener('mouseleave', stop);
    btn.addEventListener('click', stop);
  }

  // ── Open / Close ───────────────────────────────
  function toggle() { open ? closeChat() : openChat(); }
  function openChat() {
    open = true;
    document.getElementById('chat-panel').classList.add('open');
    document.getElementById('chat-btn').classList.add('active');
  }
  function closeChat() {
    open = false;
    document.getElementById('chat-panel').classList.remove('open');
    document.getElementById('chat-btn').classList.remove('active');
  }

  // ── Step ───────────────────────────────────────
  function step(key) {
    var s = FLOW[key];
    if (!s) return;
    clearFoot();
    typing(function () {
      botMsg(s.msg);
      if      (s.type === 'form')  showForm();
      else if (s.type === 'done')  sendCallbackRequest();
      else if (s.type === 'input') showInput(s.placeholder, s.storeAs, s.next);
      else if (s.options)          showOptions(s.options);
    });
  }

  // ── Typing indicator ───────────────────────────
  function typing(cb) {
    var msgs = document.getElementById('chat-msgs');
    var el = document.createElement('div');
    el.className = 'chat-typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(el);
    scroll();
    setTimeout(function () { el.remove(); cb(); }, 800);
  }

  // ── Messages ───────────────────────────────────
  function botMsg(txt)  { addMsg(txt, 'bot');  }
  function userMsg(txt) { addMsg(txt, 'user'); }
  function addMsg(txt, who) {
    var msgs = document.getElementById('chat-msgs');
    var el = document.createElement('div');
    el.className = 'chat-bubble ' + who;
    el.textContent = txt;
    msgs.appendChild(el);
    scroll();
  }

  // ── Options ────────────────────────────────────
  function showOptions(opts) {
    var foot = document.getElementById('chat-foot');
    var wrap = document.createElement('div');
    wrap.className = 'chat-opts';
    opts.forEach(function (o) {
      var btn = document.createElement('button');
      btn.className = 'chat-opt';
      btn.textContent = o.label;
      btn.addEventListener('click', function () { pick(o); });
      wrap.appendChild(btn);
    });
    if (opts.length) foot.appendChild(wrap);
    showAsk();
  }

  function pick(opt) {
    clearFoot();
    userMsg(opt.label);
    if (opt.store) Object.assign(ctx, opt.store);

    if (opt.href) {
      if (opt.dl) { var a = document.createElement('a'); a.href = opt.href; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); typing(function () { botMsg('Downloading. Anything else?'); showOptions([MEET, MSG]); }); }
      else { window.location.href = opt.href; if (opt.href.indexOf('#') > -1) closeChat(); }
      return;
    }
    if (opt.ask) { ask(opt.ask); return; }
    if (opt.action === 'cv') {
      var pa = document.createElement('a'); pa.href = ROOT + 'cv/LeonPenkovich_Portfolio.pdf'; pa.download = ''; document.body.appendChild(pa); pa.click(); pa.remove();
      typing(function () {
        botMsg("Portfolio PDF downloading. Anything else?");
        showOptions([{ label: "Get in touch", next: "contact" }]);
      });
    } else if (opt.action === 'calendar') {
      window.open(CALENDAR_URL, '_blank');
      typing(function () {
        botMsg("Calendar opened — pick a time that works for you!");
      });
    } else if (opt.action === 'work') {
      var sec = document.getElementById('work');
      if (sec) { sec.scrollIntoView({ behavior: 'smooth' }); closeChat(); }
      else { window.location.href = HOME + '?page=work'; }
    } else if (opt.next) {
      step(opt.next);
    }
  }

  // ── Free-text input ────────────────────────────
  function showInput(placeholder, storeKey, nextStep) {
    var foot = document.getElementById('chat-foot');
    var wrap = document.createElement('div');
    wrap.className = 'chat-input-wrap';

    var inp = document.createElement('input');
    inp.className = 'chat-input-field';
    inp.type = 'text';
    inp.placeholder = placeholder || 'Type here...';

    var btn = document.createElement('button');
    btn.className = 'chat-send-btn';
    btn.innerHTML =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
        '<line x1="22" y1="2" x2="11" y2="13"/>' +
        '<polygon points="22 2 15 22 11 13 2 9 22 2"/>' +
      '</svg>';

    function submit() {
      var v = inp.value.trim();
      if (!v) return;
      if (storeKey) ctx[storeKey] = v;
      clearFoot();
      userMsg(v);
      step(nextStep);
    }

    btn.addEventListener('click', submit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });

    wrap.appendChild(inp);
    wrap.appendChild(btn);
    foot.appendChild(wrap);
    setTimeout(function () { inp.focus(); }, 50);
  }

  // ── Callback request (call me) ─────────────────
  function sendCallbackRequest() {
    var data = new FormData();
    data.append('_subject', 'Callback request from portfolio chat');
    data.append('type', 'Callback request');
    if (ctx.phone)     data.append('phone',   ctx.phone);
    if (ctx.inquiry)   data.append('inquiry', ctx.inquiry);
    if (ctx.extra_msg) data.append('note',    ctx.extra_msg);

    fetch('https://formspree.io/f/mbdeyzlp', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    });

    var foot = document.getElementById('chat-foot');
    var btn = document.createElement('button');
    btn.className = 'chat-form-cal';
    btn.textContent = 'Schedule a call in the meantime';
    btn.addEventListener('click', function () { window.open(CALENDAR_URL, '_blank'); });
    foot.appendChild(btn);
  }

  // ── Contact form ───────────────────────────────
  function showForm() {
    var foot = document.getElementById('chat-foot');
    var form = document.createElement('div');
    form.className = 'chat-form';
    form.innerHTML =
      '<input id="cf-name"  type="text"  placeholder="Your name" required>' +
      '<input id="cf-email" type="email" placeholder="Email address" required>' +
      '<input id="cf-phone" type="tel"   placeholder="Phone (optional)">' +
      '<textarea id="cf-msg" placeholder="Your message"></textarea>' +
      '<button id="cf-send" class="chat-form-send">Send message</button>' +
      '<button id="cf-cal"  class="chat-form-cal">Schedule a call instead</button>';
    foot.appendChild(form);

    document.getElementById('cf-send').addEventListener('click', function () {
      var name  = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var phone = document.getElementById('cf-phone').value.trim();
      var msg   = document.getElementById('cf-msg').value.trim();
      if (!email) { document.getElementById('cf-email').focus(); return; }

      var data = new FormData();
      data.append('_subject', 'New message from portfolio chat');
      data.append('name',    name || 'Unknown');
      data.append('email',   email);
      if (phone)        data.append('phone',   phone);
      if (ctx.inquiry)  data.append('inquiry', ctx.inquiry);
      if (ctx.intent)   data.append('intent',  ctx.intent);
      if (msg)          data.append('message', msg);

      fetch('https://formspree.io/f/mbdeyzlp', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      });

      clearFoot();
      userMsg(email);
      typing(function () {
        botMsg("Message received. Leon will get back to you as soon as possible.");
        setTimeout(function () {
          var foot = document.getElementById('chat-foot');
          var btn = document.createElement('button');
          btn.className = 'chat-form-cal';
          btn.textContent = 'Schedule a call in the meantime';
          btn.addEventListener('click', function () { window.open(CALENDAR_URL, '_blank'); });
          foot.appendChild(btn);
        }, 900);
      });
    });

    document.getElementById('cf-cal').addEventListener('click', function () {
      window.open(CALENDAR_URL, '_blank');
    });
  }

  // ── Helpers ────────────────────────────────────
  function clearFoot() { document.getElementById('chat-foot').innerHTML = ''; }
  function scroll() {
    var msgs = document.getElementById('chat-msgs');
    msgs.scrollTop = msgs.scrollHeight;
  }

  // ── Boot ───────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
