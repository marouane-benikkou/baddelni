const APP_HTML = "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<title>بدّلني — تبادل المهارات بين الشباب</title>\n<meta name=\"description\" content=\"بدّلني: منصة مغربية لتبادل المهارات بين الشباب. علّم مهارتك وربح نقطة، وتعلّم مهارة جديدة بلا فلوس.\">\n<meta name=\"theme-color\" content=\"#0f766e\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap\" rel=\"stylesheet\">\n<link rel=\"icon\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230f766e'/%3E%3Ctext x='32' y='44' font-size='34' text-anchor='middle' fill='white' font-family='Arial'%3E%E2%87%84%3C/text%3E%3C/svg%3E\">\n<style>/* بدّلني — واجهة عربية RTL، أولوية للهاتف */\n:root{\n  --ink:#132521;\n  --ink-2:#2c3f3a;\n  --muted:#6c7f79;\n  --line:#e3ddd0;\n  --bg:#f7f4ee;\n  --card:#ffffff;\n  --teal:#0f766e;\n  --teal-dark:#0b5a54;\n  --teal-soft:#e3f2ef;\n  --amber:#d99125;\n  --amber-soft:#fdf1dc;\n  --terra:#c2552b;\n  --terra-soft:#fbe9e1;\n  --ok:#177a4c;\n  --radius:18px;\n  --shadow:0 1px 2px rgba(19,37,33,.05), 0 8px 24px rgba(19,37,33,.06);\n  --shadow-sm:0 1px 2px rgba(19,37,33,.06), 0 2px 8px rgba(19,37,33,.05);\n}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0}\nbody{\n  font-family:\"Tajawal\",\"Noto Kufi Arabic\",system-ui,-apple-system,\"Segoe UI\",Roboto,Arial,sans-serif;\n  background:var(--bg); color:var(--ink); line-height:1.65;\n  font-size:16px; -webkit-font-smoothing:antialiased;\n  padding-bottom:78px;\n}\na{color:var(--teal-dark);text-decoration:none}\nbutton{font-family:inherit;cursor:pointer}\nimg{max-width:100%}\n.wrap{width:100%;max-width:980px;margin:0 auto;padding:0 16px}\n\n/* ---------- top bar ---------- */\n.topbar{\n  position:sticky;top:0;z-index:40;\n  background:rgba(247,244,238,.92);backdrop-filter:blur(10px);\n  border-bottom:1px solid var(--line);\n}\n.topbar .wrap{display:flex;align-items:center;gap:12px;height:60px}\n.brand{display:flex;align-items:center;gap:9px;font-weight:800;font-size:20px;color:var(--ink);letter-spacing:-.2px}\n.brand .mark{\n  width:32px;height:32px;border-radius:10px;display:grid;place-items:center;\n  background:linear-gradient(135deg,var(--teal),#159b8f);color:#fff;font-size:17px;font-weight:700;\n  box-shadow:0 4px 10px rgba(15,118,110,.28)\n}\n.brand small{display:block;font-size:11px;font-weight:500;color:var(--muted);line-height:1;margin-top:2px}\n.topnav{margin-inline-start:auto;display:flex;align-items:center;gap:6px}\n.topnav a{padding:8px 11px;border-radius:10px;font-size:14px;font-weight:600;color:var(--ink-2)}\n.topnav a:hover{background:#efeae0}\n.topnav a.cta{background:var(--teal);color:#fff}\n.topnav a.cta:hover{background:var(--teal-dark)}\n@media(max-width:720px){ .topnav a.hide-sm{display:none} }\n\n/* ---------- hero ---------- */\n.hero{padding:34px 0 22px;position:relative;overflow:hidden}\n.hero:before{\n  content:\"\";position:absolute;inset:-60px -20% auto;height:280px;\n  background:radial-gradient(60% 70% at 70% 0%, rgba(15,118,110,.13), transparent 70%),\n             radial-gradient(50% 60% at 20% 10%, rgba(217,145,37,.12), transparent 70%);\n  pointer-events:none\n}\n.hero .kicker{\n  display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;\n  color:var(--teal-dark);background:var(--teal-soft);padding:6px 12px;border-radius:999px;margin-bottom:14px\n}\n.hero h1{font-size:clamp(26px,5.4vw,40px);line-height:1.28;margin:0 0 10px;font-weight:800;letter-spacing:-.5px}\n.hero h1 em{font-style:normal;color:var(--teal);position:relative}\n.hero p.lead{margin:0 0 22px;color:var(--ink-2);font-size:clamp(15px,2.6vw,18px);max-width:56ch}\n\n.search{display:flex;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px;box-shadow:var(--shadow);max-width:640px}\n.search input{\n  flex:1;border:0;outline:0;background:transparent;font-family:inherit;font-size:16px;padding:10px 12px;color:var(--ink);min-width:0\n}\n.search input::placeholder{color:#9aa8a3}\n.btn{\n  border:0;border-radius:12px;padding:11px 18px;font-size:15px;font-weight:700;\n  background:var(--teal);color:#fff;transition:.15s;white-space:nowrap\n}\n.btn:hover{background:var(--teal-dark)}\n.btn:disabled{opacity:.55;cursor:not-allowed}\n.btn.ghost{background:#fff;color:var(--teal-dark);border:1px solid var(--line)}\n.btn.ghost:hover{background:#f3f6f4}\n.btn.amber{background:var(--amber);color:#2b1c00}\n.btn.amber:hover{background:#c9821c}\n.btn.terra{background:var(--terra)}\n.btn.sm{padding:8px 13px;font-size:13.5px;border-radius:10px}\n.btn.block{width:100%;display:block}\n\n.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}\n.chip{\n  display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);\n  border-radius:999px;padding:7px 13px;font-size:14px;font-weight:600;color:var(--ink-2)\n}\n.chip:hover{border-color:#cfd8d3;background:#fbfaf7}\n.chip.on{background:var(--teal);border-color:var(--teal);color:#fff}\n.chip .n{font-size:12px;color:var(--muted);font-weight:500}\n.chip.on .n{color:#cfeee8}\n\n/* ---------- sections ---------- */\nsection.block{padding:26px 0 6px}\n.sec-head{display:flex;align-items:baseline;gap:10px;margin-bottom:14px}\n.sec-head h2{font-size:20px;margin:0;font-weight:800;letter-spacing:-.2px}\n.sec-head .more{margin-inline-start:auto;font-size:14px;font-weight:700}\n.grid{display:grid;gap:14px}\n@media(min-width:640px){ .grid.two{grid-template-columns:1fr 1fr} .grid.three{grid-template-columns:repeat(3,1fr)} }\n\n.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow-sm)}\n.card.pad{padding:16px}\n\n/* steps */\n.steps{display:grid;gap:12px}\n@media(min-width:720px){ .steps{grid-template-columns:repeat(3,1fr)} }\n.step{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:var(--shadow-sm)}\n.step .num{\n  width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-weight:800;font-size:15px;\n  background:var(--teal-soft);color:var(--teal-dark);margin-bottom:10px\n}\n.step h3{margin:0 0 6px;font-size:16.5px;font-weight:800}\n.step p{margin:0;color:var(--muted);font-size:14.5px}\n\n/* person cards */\n.person{display:flex;gap:13px;align-items:flex-start;padding:15px}\n.avatar{\n  width:52px;height:52px;border-radius:16px;flex:none;display:grid;place-items:center;\n  font-weight:800;font-size:18px;color:#fff;letter-spacing:0\n}\n.person .body{min-width:0;flex:1}\n.person .name{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-weight:800;font-size:16px}\n.person .meta{color:var(--muted);font-size:13px;margin-top:1px}\n.person .skills{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}\n.tag{font-size:12.5px;font-weight:700;padding:4px 9px;border-radius:8px;background:#f1f5f3;color:var(--ink-2);border:1px solid #e6ece9}\n.tag.teach{background:var(--teal-soft);color:var(--teal-dark);border-color:#cfe8e3}\n.tag.learn{background:var(--amber-soft);color:#7a4d05;border-color:#f3e2c4}\n.tag.demo{background:#f4f1ea;color:#8a7b5e;border-color:#e8e0d0;font-weight:600}\n.person .stats{display:flex;gap:12px;margin-top:9px;font-size:12.5px;color:var(--muted);flex-wrap:wrap}\n.person .stats b{color:var(--ink);font-weight:800}\n.stars{color:var(--amber);letter-spacing:1px;font-size:13px}\n\n/* profile page */\n.profile-hero{\n  background:linear-gradient(150deg,#0f766e,#128b80 55%,#1aa295);color:#fff;\n  border-radius:0 0 26px 26px;padding:26px 0 22px;margin-bottom:-28px\n}\n.profile-hero .row{display:flex;gap:16px;align-items:center}\n.profile-hero .avatar{width:74px;height:74px;border-radius:22px;font-size:26px;background:rgba(255,255,255,.18);border:2px solid rgba(255,255,255,.4)}\n.profile-hero h1{margin:0;font-size:23px;font-weight:800;letter-spacing:-.3px}\n.profile-hero .sub{opacity:.88;font-size:14px;margin-top:2px}\n.profile-hero .pill{display:inline-flex;gap:6px;align-items:center;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24);padding:5px 11px;border-radius:999px;font-size:13px;font-weight:700;margin-top:8px}\n.profile-body{padding-top:44px}\n.kv{display:grid;gap:12px}\n@media(min-width:640px){ .kv.two{grid-template-columns:1fr 1fr} }\n.kv .box{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px}\n.kv .box h4{margin:0 0 8px;font-size:13px;color:var(--muted);font-weight:700}\n.kv .box .big{font-size:16px;font-weight:800}\n.stat-row{display:flex;gap:10px;flex-wrap:wrap}\n.stat{flex:1;min-width:96px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px;text-align:center}\n.stat b{display:block;font-size:20px;font-weight:800;line-height:1.2}\n.stat span{font-size:12px;color:var(--muted)}\n\n/* match card */\n.match{padding:15px;display:grid;gap:11px}\n.match .top{display:flex;align-items:center;gap:10px}\n.match .badge{font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;background:var(--teal);color:#fff}\n.match .badge.point{background:var(--amber-soft);color:#7a4d05;border:1px solid #f0ddba}\n.match .swap{display:grid;gap:8px;grid-template-columns:1fr auto 1fr;align-items:center;margin-top:2px}\n.match .side{background:#f7faf8;border:1px solid #e8efec;border-radius:12px;padding:10px}\n.match .side .lbl{font-size:11.5px;color:var(--muted);font-weight:700}\n.match .side .val{font-size:14.5px;font-weight:800;margin-top:2px}\n.match .arrows{color:var(--teal);font-size:18px}\n.match .why{font-size:13px;color:var(--muted)}\n\n/* forms */\n.field{margin-bottom:14px}\n.field label{display:block;font-size:13.5px;font-weight:700;margin-bottom:6px;color:var(--ink-2)}\n.field .hint{font-size:12.5px;color:var(--muted);margin-top:5px}\ninput[type=text],input[type=password],input[type=search],select,textarea{\n  width:100%;padding:12px 13px;border:1px solid var(--line);border-radius:12px;background:#fff;\n  font-family:inherit;font-size:15.5px;color:var(--ink);outline:0\n}\ninput:focus,select:focus,textarea:focus{border-color:var(--teal);box-shadow:0 0 0 3px rgba(15,118,110,.12)}\ntextarea{min-height:96px;resize:vertical}\n.choice-row{display:flex;gap:8px;flex-wrap:wrap}\n.choice{\n  border:1px solid var(--line);background:#fff;border-radius:12px;padding:10px 14px;font-size:14px;font-weight:700;color:var(--ink-2)\n}\n.choice.on{border-color:var(--teal);background:var(--teal-soft);color:var(--teal-dark)}\n.avail-grid{display:flex;flex-wrap:wrap;gap:7px}\n.avail-grid .choice{padding:8px 11px;font-size:13px}\n.form-card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:20px;box-shadow:var(--shadow)}\n\n/* auth */\n.auth-wrap{max-width:460px;margin:0 auto;padding:26px 16px 40px}\n.auth-wrap h1{font-size:24px;margin:0 0 6px;font-weight:800}\n.auth-wrap p.sub{margin:0 0 20px;color:var(--muted);font-size:14.5px}\n.tabs{display:flex;background:#efeae0;border-radius:12px;padding:4px;margin-bottom:18px}\n.tabs button{flex:1;border:0;background:transparent;padding:9px;border-radius:9px;font-weight:700;font-size:14.5px;color:var(--ink-2)}\n.tabs button.on{background:#fff;box-shadow:var(--shadow-sm);color:var(--teal-dark)}\n\n/* messages */\n.thread-list .thread{display:flex;gap:12px;padding:14px;border-bottom:1px solid var(--line);align-items:center}\n.thread-list .thread:last-child{border-bottom:0}\n.thread .preview{font-size:13px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dot{width:9px;height:9px;border-radius:50%;background:var(--terra);flex:none}\n.chat{display:flex;flex-direction:column;gap:8px;padding:14px;min-height:300px}\n.bubble{max-width:78%;padding:10px 13px;border-radius:16px;font-size:14.5px;background:#fff;border:1px solid var(--line);align-self:flex-start}\n.bubble.me{background:var(--teal);color:#fff;border-color:var(--teal);align-self:flex-end}\n.bubble .t{display:block;font-size:11px;opacity:.6;margin-top:3px}\n.composer{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line);background:#fff;position:sticky;bottom:0}\n.composer input{flex:1}\n\n/* misc */\n.empty{text-align:center;padding:36px 18px;color:var(--muted)}\n.empty .em{font-size:34px;display:block;margin-bottom:8px}\n.toast{\n  position:fixed;inset-inline:16px;bottom:90px;z-index:80;background:var(--ink);color:#fff;\n  padding:13px 16px;border-radius:14px;font-size:14.5px;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,.25);\n  opacity:0;transform:translateY(10px);transition:.22s;pointer-events:none;max-width:560px;margin:0 auto\n}\n.toast.show{opacity:1;transform:none}\n.toast.err{background:#8f2b16}\n.badge-count{background:var(--terra);color:#fff;font-size:11px;font-weight:800;border-radius:999px;padding:1px 6px;margin-inline-start:4px}\n.footer{padding:34px 0 24px;color:var(--muted);font-size:13px;text-align:center;border-top:1px solid var(--line);margin-top:30px}\n.footer b{color:var(--ink-2)}\n\n/* bottom nav (mobile) */\n.bottomnav{\n  position:fixed;bottom:0;inset-inline:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);\n  border-top:1px solid var(--line);display:flex;justify-content:space-around;padding:7px 4px 9px\n}\n.bottomnav a{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:700;color:var(--muted);padding:4px 8px;border-radius:10px;position:relative}\n.bottomnav a .ic{font-size:18px;line-height:1}\n.bottomnav a.on{color:var(--teal-dark)}\n.bottomnav a.on .ic{transform:translateY(-1px)}\n@media(min-width:860px){ .bottomnav{display:none} body{padding-bottom:20px} }\n\n.skeleton{background:linear-gradient(90deg,#eee9e0 25%,#f6f2ea 37%,#eee9e0 63%);background-size:400% 100%;animation:sk 1.2s ease infinite;border-radius:12px}\n@keyframes sk{0%{background-position:100% 50%}100%{background-position:0 50%}}\n.spin{display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:sp .7s linear infinite;vertical-align:-2px;margin-inline-end:6px}\n@keyframes sp{to{transform:rotate(360deg)}}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n.note{background:var(--amber-soft);border:1px solid #f0ddba;color:#6f4708;border-radius:12px;padding:11px 13px;font-size:13.5px}\n</style>\n</head>\n<body>\n<header class=\"topbar\">\n  <div class=\"wrap\">\n    <a class=\"brand\" href=\"#/\">\n      <span class=\"mark\">⇄</span>\n      <span>بدّلني<small>تبادل المهارات</small></span>\n    </a>\n    <nav class=\"topnav\" id=\"topnav\"></nav>\n  </div>\n</header>\n\n<main id=\"app\"></main>\n\n<nav class=\"bottomnav\" id=\"bottomnav\"></nav>\n<div class=\"toast\" id=\"toast\"></div>\n<script>/* ===== core: state, api, helpers, router ===== */\nconst S = {\n  me: null, skills: [], stats: null, booted: false,\n  unread: 0, pendingRequests: 0, toastTimer: null\n};\n\nconst SKILL_EMOJI = {\n  english: '🗣️', french: '🇫🇷', code: '💻', design: '🎨',\n  video: '🎬', math: '📐', marketing: '📈'\n};\nconst LEVELS = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' };\nconst MODES = { online: 'أونلاين', onsite: 'حضوري', both: 'أونلاين أو حضوري' };\nconst DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];\nconst PERIODS = { morning: 'صباحًا', afternoon: 'بعد الزوال', evening: 'مساءً' };\nconst HOURS = ['10:00', '12:00', '15:00', '17:00', '19:00', '21:00'];\n\nconst COLORS = ['#0f766e', '#b4562a', '#3f5f9e', '#7a5aa8', '#1f7a4d', '#a8483f', '#8a6a1f', '#2b6f86'];\nfunction colorFor(seed) {\n  let h = 0;\n  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;\n  return COLORS[h % COLORS.length];\n}\nfunction initials(name) {\n  const parts = String(name || '').trim().split(/\\s+/).slice(0, 2);\n  return parts.map(p => p[0] || '').join('');\n}\nfunction esc(s) {\n  return String(s == null ? '' : s).replace(/[&<>\"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n}\nfunction skillName(id) {\n  const s = S.skills.find(x => x.id === id);\n  return s ? s.name : (id || '');\n}\nfunction skillEmoji(id) { return SKILL_EMOJI[id] || '✨'; }\n\nfunction toast(msg, isErr) {\n  const el = document.getElementById('toast');\n  el.textContent = msg;\n  el.className = 'toast show' + (isErr ? ' err' : '');\n  clearTimeout(S.toastTimer);\n  S.toastTimer = setTimeout(() => { el.className = 'toast'; }, 3200);\n}\n\nasync function api(path, opts) {\n  const o = Object.assign({ headers: {} }, opts || {});\n  if (o.body && typeof o.body !== 'string') {\n    o.body = JSON.stringify(o.body);\n    o.headers['content-type'] = 'application/json';\n  }\n  const r = await fetch('/api' + path, Object.assign({ credentials: 'same-origin' }, o));\n  let data = null;\n  try { data = await r.json(); } catch (e) { data = null; }\n  if (!r.ok) {\n    const msg = (data && (data.error || data.message)) || 'حدث خطأ، حاول مرة أخرى.';\n    const err = new Error(msg);\n    err.status = r.status;\n    throw err;\n  }\n  return data || {};\n}\n\nfunction stars(n) {\n  const v = Math.round((n || 0) * 2) / 2;\n  let out = '';\n  for (let i = 1; i <= 5; i++) out += v >= i ? '★' : (v >= i - 0.5 ? '⯨' : '☆');\n  return out;\n}\nfunction fmtDate(iso) {\n  const d = new Date(iso);\n  const now = new Date();\n  const sameYear = d.getFullYear() === now.getFullYear();\n  const date = d.toLocaleDateString('ar-MA', { day: 'numeric', month: 'long', ...(sameYear ? {} : { year: 'numeric' }) });\n  const time = d.toLocaleTimeString('ar-MA', { hour: '2-digit', minute: '2-digit', hour12: false });\n  return date + ' — ' + time;\n}\nfunction relTime(iso) {\n  const d = new Date(iso).getTime();\n  const diff = Math.round((Date.now() - d) / 1000);\n  if (diff < 60) return 'دابا';\n  if (diff < 3600) return 'قبل ' + Math.floor(diff / 60) + ' دقيقة';\n  if (diff < 86400) return 'قبل ' + Math.floor(diff / 3600) + ' ساعة';\n  if (diff < 604800) return 'قبل ' + Math.floor(diff / 86400) + ' يوم';\n  return new Date(iso).toLocaleDateString('ar-MA', { day: 'numeric', month: 'short' });\n}\nfunction availLabel(list) {\n  if (!list || !list.length) return 'غير محدد';\n  return list.slice(0, 3).map(s => {\n    const [d, p] = String(s).split('-');\n    return DAYS[Number(d)] + ' ' + (PERIODS[p] || '');\n  }).join('، ') + (list.length > 3 ? ' …' : '');\n}\n\n/* avatar block */\nfunction avatarHTML(p, size) {\n  const st = size ? `width:${size}px;height:${size}px;border-radius:${Math.round(size / 3)}px;font-size:${Math.round(size / 2.9)}px` : '';\n  return `<div class=\"avatar\" style=\"background:${colorFor(p.id || p.name)};${st}\">${esc(initials(p.name))}</div>`;\n}\nfunction demoTag(p) { return p.demo ? '<span class=\"tag demo\">تجريبي</span>' : ''; }\n\n/* router */\nconst routes = [];\nfunction route(re, fn) { routes.push({ re, fn }); }\nfunction go(path) { location.hash = '#' + path; }\nfunction currentPath() {\n  const h = location.hash.replace(/^#/, '');\n  return h || '/';\n}\nasync function render() {\n  const path = currentPath();\n  const el = document.getElementById('app');\n  for (const r of routes) {\n    const m = path.match(r.re);\n    if (m) {\n      try {\n        await r.fn(el, m);\n      } catch (e) {\n        el.innerHTML = `<div class=\"wrap\"><div class=\"empty\"><span class=\"em\">⚠️</span><div>${esc(e.message || 'وقع خطأ')}</div><div style=\"margin-top:12px\"><a class=\"btn ghost sm\" href=\"#/\">ارجع للرئيسية</a></div></div></div>`;\n      }\n      paintNav();\n      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });\n      return;\n    }\n  }\n  el.innerHTML = `<div class=\"wrap\"><div class=\"empty\"><span class=\"em\">🧭</span>هاد الصفحة ما كايناش.<div style=\"margin-top:12px\"><a class=\"btn ghost sm\" href=\"#/\">الرئيسية</a></div></div></div>`;\n  paintNav();\n}\n\nfunction paintNav() {\n  const path = currentPath();\n  const me = S.me;\n  const top = document.getElementById('topnav');\n  const bottom = document.getElementById('bottomnav');\n  const active = (p) => (path === p || (p !== '/' && path.startsWith(p)) ? 'on' : '');\n  if (me) {\n    top.innerHTML = `\n      <a class=\"hide-sm ${active('/matches')}\" href=\"#/matches\">المطابقات</a>\n      <a class=\"hide-sm ${active('/sessions')}\" href=\"#/sessions\">الحصص${S.pendingRequests ? `<span class=\"badge-count\">${S.pendingRequests}</span>` : ''}</a>\n      <a class=\"hide-sm ${active('/messages')}\" href=\"#/messages\">الرسائل${S.unread ? `<span class=\"badge-count\">${S.unread}</span>` : ''}</a>\n      <a class=\"cta\" href=\"#/u/${me.id}\">حسابي</a>`;\n    bottom.innerHTML = `\n      <a class=\"${active('/')}\" href=\"#/\"><span class=\"ic\">🏠</span>الرئيسية</a>\n      <a class=\"${active('/matches')}\" href=\"#/matches\"><span class=\"ic\">🔀</span>المطابقات</a>\n      <a class=\"${active('/sessions')}\" href=\"#/sessions\"><span class=\"ic\">📅</span>الحصص${S.pendingRequests ? `<span class=\"badge-count\">${S.pendingRequests}</span>` : ''}</a>\n      <a class=\"${active('/messages')}\" href=\"#/messages\"><span class=\"ic\">💬</span>الرسائل${S.unread ? `<span class=\"badge-count\">${S.unread}</span>` : ''}</a>\n      <a class=\"${path.startsWith('/u/') && me && path === '/u/' + me.id ? 'on' : ''}\" href=\"#/u/${me.id}\"><span class=\"ic\">👤</span>حسابي</a>`;\n  } else {\n    top.innerHTML = `<a class=\"hide-sm\" href=\"#/search\">المهارات</a><a class=\"hide-sm\" href=\"#/about\">عن المنصة</a><a href=\"#/login\">دخول</a><a class=\"cta\" href=\"#/join\">سجّل</a>`;\n    bottom.innerHTML = `\n      <a class=\"${active('/')}\" href=\"#/\"><span class=\"ic\">🏠</span>الرئيسية</a>\n      <a class=\"${active('/search')}\" href=\"#/search\"><span class=\"ic\">🔍</span>ابحث</a>\n      <a class=\"${active('/about')}\" href=\"#/about\"><span class=\"ic\">ℹ️</span>عن المنصة</a>\n      <a class=\"${active('/join')}\" href=\"#/join\"><span class=\"ic\">✍️</span>سجّل</a>`;\n  }\n}\n\nasync function boot() {\n  try {\n    const d = await api('/bootstrap');\n    S.me = d.me; S.skills = d.skills || []; S.stats = d.stats || null;\n    S.unread = (d.counts && d.counts.unread) || 0;\n    S.pendingRequests = (d.counts && d.counts.requests) || 0;\n    S.booted = true;\n  } catch (e) {\n    S.booted = true;\n  }\n}\n\nwindow.addEventListener('hashchange', render);\ndocument.addEventListener('DOMContentLoaded', async () => {\n  await boot();\n  if (!location.hash) location.hash = '#/';\n  render();\n});\n\n\n/* ===== pages: home, search, matches ===== */\n\nfunction personCard(p, opts) {\n  opts = opts || {};\n  const rating = p.ratingCount ? `${stars(p.rating)} <b>${p.rating.toFixed(1)}</b> (${p.ratingCount})` : 'لا توجد تقييمات بعد';\n  const actions = opts.actions === false ? '' : `\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-top:11px\">\n      <a class=\"btn sm ghost\" href=\"#/u/${p.id}\">الملف الشخصي</a>\n      ${opts.cta || ''}\n    </div>`;\n  return `<article class=\"card person\">\n    ${avatarHTML(p)}\n    <div class=\"body\">\n      <div class=\"name\"><a href=\"#/u/${p.id}\" style=\"color:inherit\">${esc(p.name)}</a>${demoTag(p)}</div>\n      <div class=\"meta\">${esc(p.city || '')}${p.uni ? ' · ' + esc(p.uni) : ''} · ${esc(MODES[p.mode] || '')}</div>\n      <div class=\"skills\">\n        <span class=\"tag teach\">${skillEmoji(p.teach)} كنعلّم ${esc(skillName(p.teach))} · ${esc(LEVELS[p.teachLevel] || '')}</span>\n        <span class=\"tag learn\">${skillEmoji(p.learn)} باغي نتعلّم ${esc(skillName(p.learn))}</span>\n      </div>\n      <div class=\"stats\">\n        <span class=\"stars\">${rating}</span>\n        <span><b>${p.sessions || 0}</b> حصة</span>\n        <span><b>${p.points || 0}</b> نقطة</span>\n        <span><b>${p.evidenceCount || 0}</b> دليل</span>\n      </div>\n      ${actions}\n    </div>\n  </article>`;\n}\n\nfunction statsRow() {\n  const s = S.stats || { members: 0, sessions: 0, evidence: 0 };\n  return `<div class=\"stat-row\" style=\"margin:18px 0 6px\">\n    <div class=\"stat\"><b>${s.members}</b><span>عضو</span></div>\n    <div class=\"stat\"><b>${s.sessions}</b><span>حصة تبادل</span></div>\n    <div class=\"stat\"><b>${s.evidence}</b><span>دليل منشور</span></div>\n  </div>`;\n}\n\nfunction skillChips(counts, activeSkill, hrefBase) {\n  return `<div class=\"chips\">${(S.skills || []).map(s => {\n    const n = counts ? (counts[s.id] || 0) : null;\n    const on = activeSkill === s.id ? ' on' : '';\n    return `<a class=\"chip${on}\" href=\"${hrefBase}${s.id}\">${skillEmoji(s.id)} ${esc(s.name)}${n !== null ? ` <span class=\"n\">${n}</span>` : ''}</a>`;\n  }).join('')}</div>`;\n}\n\n/* ---------- home ---------- */\nroute(/^\\/$/, async (el) => {\n  const d = await api('/bootstrap?home=1');\n  S.stats = d.stats || S.stats;\n  const featured = d.featured || [];\n  const counts = d.skillCounts || {};\n  const matches = d.matchPreview || [];\n  const me = S.me;\n  el.innerHTML = `\n  <div class=\"hero\">\n    <div class=\"wrap\">\n      <span class=\"kicker\">🇲🇦 مكناس · تبادل المهارات بين الشباب</span>\n      <h1>علّم ما تُتقن، وتعلَّم ما <em>تريد</em> بلا فلوس</h1>\n      <p class=\"lead\">«بدّلني» تربطك بشباب مثلك: تُعلّمهم مهارتك، وهم يُعلّمونك المهارة التي تريدها. وإذا لم يوجد تبادل مباشر، تكسب نقطة عن كل ساعة تعليم وتحجز بها عند أي عضو.</p>\n      <form class=\"search\" id=\"searchForm\">\n        <input id=\"q\" type=\"search\" placeholder=\"شنو باغي تتعلم اليوم؟\" aria-label=\"شنو باغي تتعلم اليوم؟\" autocomplete=\"off\">\n        <button class=\"btn\" type=\"submit\">ابحث</button>\n      </form>\n      ${skillChips(counts, null, '#/search/')}\n    </div>\n  </div>\n\n  <div class=\"wrap\">\n    ${statsRow()}\n\n    <section class=\"block\">\n      <div class=\"sec-head\"><h2>كيف تعمل المنصة</h2></div>\n      <div class=\"steps\">\n        <div class=\"step\"><div class=\"num\">1</div><h3>عرّف بنفسك</h3><p>حدّد المهارة التي يمكنك تعليمها، والمهارة التي تريد تعلّمها، ومستواك، والأوقات المتاحة لديك.</p></div>\n        <div class=\"step\"><div class=\"num\">2</div><h3>اعثر على الشريك</h3><p>تبحث المنصة عن تبادل مباشر: عضو يُتقن التصميم ويريد الإنجليزية، وآخر يُتقن الإنجليزية ويريد التصميم.</p></div>\n        <div class=\"step\"><div class=\"num\">3</div><h3>تبادلا الحصص</h3><p>بعد كل حصة يقيّم كل واحد الآخر، وينشر المتعلّم دليلًا صغيرًا على ما تعلّمه، ليصبح الملف الشخصي إثباتًا لا مجرد كلام.</p></div>\n      </div>\n    </section>\n\n    ${me && matches.length ? `\n    <section class=\"block\">\n      <div class=\"sec-head\"><h2>مطابقات مقترحة لك</h2><a class=\"more\" href=\"#/matches\">عرض الكل</a></div>\n      <div class=\"grid two\">${matches.slice(0, 4).map(m => matchCard(m)).join('')}</div>\n    </section>` : ''}\n\n    <section class=\"block\">\n      <div class=\"sec-head\"><h2>${me ? 'أعضاء جدد في مكناس' : 'شباب يشاركون مهاراتهم'}</h2><a class=\"more\" href=\"#/search\">عرض الكل</a></div>\n      <div class=\"grid two\">${featured.slice(0, 4).map(p => personCard(p)).join('')}</div>\n    </section>\n\n    <section class=\"block\">\n      <div class=\"card pad\" style=\"background:linear-gradient(135deg,#0f766e,#127f76);color:#fff;border:0\">\n        <h2 style=\"margin:0 0 6px;font-size:20px;font-weight:800\">مستعد لتبديل مهارتك؟</h2>\n        <p style=\"margin:0 0 14px;opacity:.9;font-size:14.5px\">التسجيل مجاني ولا يستغرق أكثر من دقيقة: تحتاج فقط مهارتك والأوقات المتاحة لديك.</p>\n        <a class=\"btn amber\" href=\"${me ? '#/matches' : '#/join'}\">${me ? 'شاهد مطابقاتك' : 'سجّل الآن'}</a>\n      </div>\n    </section>\n  </div>\n  <div class=\"footer\">«بدّلني» — فكرة وتطوير <b>مروان بن يكو</b> · مكناس، المغرب<br>النقاط داخل المنصة فقط، ولا تُحوَّل إلى أموال.</div>`;\n\n  const form = document.getElementById('searchForm');\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const q = document.getElementById('q').value.trim();\n    go('/search' + (q ? '?q=' + encodeURIComponent(q) : ''));\n  });\n});\n\n/* ---------- search ---------- */\nroute(/^\\/search(?:\\/([a-z]+))?(?:\\?(.*))?$/, async (el, m) => {\n  const skill = m[1] || '';\n  const params = new URLSearchParams(m[2] || '');\n  const q = params.get('q') || '';\n  el.innerHTML = `<div class=\"wrap\" style=\"padding-top:20px\">\n    <h1 style=\"font-size:22px;margin:0 0 12px;font-weight:800\">ابحث عن شريك تبادل</h1>\n    <form class=\"search\" id=\"sf\" style=\"max-width:none\">\n      <input id=\"q2\" type=\"search\" placeholder=\"مهارة، اسم، مدينة…\" value=\"${esc(q)}\" aria-label=\"بحث\">\n      <button class=\"btn\" type=\"submit\">ابحث</button>\n    </form>\n    <div class=\"chips\" style=\"margin-top:14px\">\n      <a class=\"chip${!skill ? ' on' : ''}\" href=\"#/search\">الكل</a>\n      ${(S.skills || []).map(s => `<a class=\"chip${skill === s.id ? ' on' : ''}\" href=\"#/search/${s.id}\">${skillEmoji(s.id)} ${esc(s.name)}</a>`).join('')}\n    </div>\n    <div id=\"results\" style=\"margin-top:18px\" class=\"grid two\">\n      <div class=\"skeleton\" style=\"height:130px\"></div><div class=\"skeleton\" style=\"height:130px\"></div>\n    </div>\n  </div>`;\n  document.getElementById('sf').addEventListener('submit', (e) => {\n    e.preventDefault();\n    const v = document.getElementById('q2').value.trim();\n    go('/search' + (skill ? '/' + skill : '') + (v ? '?q=' + encodeURIComponent(v) : ''));\n  });\n  const d = await api('/people?skill=' + encodeURIComponent(skill) + '&q=' + encodeURIComponent(q));\n  const box = document.getElementById('results');\n  if (!d.people || !d.people.length) {\n    box.innerHTML = `<div class=\"card empty\" style=\"grid-column:1/-1\"><span class=\"em\">🔍</span>لم نجد أحدًا بهذه المواصفات.<br><span style=\"font-size:13px\">جرّب مهارة أخرى، أو سجّل لتكون أول عضو فيها.</span></div>`;\n    return;\n  }\n  box.innerHTML = d.people.map(p => personCard(p, {\n    cta: `<a class=\"btn sm\" href=\"#/u/${p.id}\">طلب تبادل</a>`\n  })).join('');\n});\n\n/* ---------- matches ---------- */\nfunction matchCard(m) {\n  const p = m.person;\n  const badge = m.direct\n    ? '<span class=\"badge\">تبادل مباشر</span>'\n    : '<span class=\"badge point\">بالنقط</span>';\n  return `<article class=\"card match\">\n    <div class=\"top\">\n      ${avatarHTML(p, 42)}\n      <div style=\"min-width:0\">\n        <div class=\"name\" style=\"font-weight:800;display:flex;gap:6px;align-items:center\"><a href=\"#/u/${p.id}\" style=\"color:inherit\">${esc(p.name)}</a>${demoTag(p)}</div>\n        <div class=\"meta\" style=\"font-size:12.5px;color:var(--muted)\">${esc(p.city || '')} · ${esc(MODES[p.mode] || '')} · ${stars(p.rating)} ${p.ratingCount ? p.rating.toFixed(1) : ''}</div>\n      </div>\n      <div style=\"margin-inline-start:auto\">${badge}</div>\n    </div>\n    <div class=\"swap\">\n      <div class=\"side\"><div class=\"lbl\">${skillEmoji(p.teach)} يُعلّمك</div><div class=\"val\">${esc(skillName(p.teach))}</div></div>\n      <div class=\"arrows\">⇄</div>\n      <div class=\"side\"><div class=\"lbl\">${skillEmoji(p.learn)} يتعلّم منك</div><div class=\"val\">${esc(skillName(p.learn))}</div></div>\n    </div>\n    <div class=\"why\">${esc(m.reason)}</div>\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap\">\n      <a class=\"btn sm\" href=\"#/book/${p.id}\">حجز حصة</a>\n      <a class=\"btn sm ghost\" href=\"#/u/${p.id}\">الملف الشخصي</a>\n    </div>\n  </article>`;\n}\n\nroute(/^\\/matches$/, async (el) => {\n  if (!S.me) {\n    el.innerHTML = `<div class=\"wrap\"><div class=\"card empty\"><span class=\"em\">🔀</span>المطابقات كتبان من بعد ما تسجّل.<div style=\"margin-top:14px\"><a class=\"btn\" href=\"#/join\">سجّل دابا</a></div></div></div>`;\n    return;\n  }\n  el.innerHTML = `<div class=\"wrap\" style=\"padding-top:20px\">\n    <h1 style=\"font-size:22px;margin:0 0 4px;font-weight:800\">المطابقات المقترحة</h1>\n    <p style=\"color:var(--muted);margin:0 0 16px;font-size:14.5px\">مرتّبة حسب قوة التبادل: المهارة، المدينة، الطريقة (أونلاين أو حضوري)، والأوقات المشتركة.</p>\n    <div id=\"mres\" class=\"grid two\">\n      <div class=\"skeleton\" style=\"height:170px\"></div><div class=\"skeleton\" style=\"height:170px\"></div>\n    </div>\n  </div>`;\n  const d = await api('/matches');\n  const box = document.getElementById('mres');\n  if (!d.matches || !d.matches.length) {\n    box.innerHTML = `<div class=\"card empty\" style=\"grid-column:1/-1\"><span class=\"em\">🤝</span>لا توجد مطابقة الآن.<br><span style=\"font-size:13px\">وسّع أوقاتك أو غيّر المهارة التي تريد تعلّمها، وستجد شريكًا قريبًا.</span><div style=\"margin-top:14px\"><a class=\"btn ghost sm\" href=\"#/search\">ابحث بنفسك</a></div></div>`;\n    return;\n  }\n  box.innerHTML = d.matches.map(matchCard).join('');\n});\n\n\n/* ===== pages: profile, booking ===== */\n\nfunction modal(html) {\n  const wrap = document.createElement('div');\n  wrap.style.cssText = 'position:fixed;inset:0;z-index:90;background:rgba(19,37,33,.45);display:flex;align-items:flex-end;justify-content:center;padding:0';\n  wrap.innerHTML = `<div style=\"background:#fff;border-radius:22px 22px 0 0;width:100%;max-width:520px;max-height:88vh;overflow:auto;padding:20px 18px 26px\">${html}</div>`;\n  wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.remove(); });\n  document.body.appendChild(wrap);\n  return wrap;\n}\n\nroute(/^\\/u\\/([\\w-]+)$/, async (el, m) => {\n  const id = m[1];\n  const d = await api('/people/' + id);\n  const p = d.person;\n  const isMe = S.me && S.me.id === p.id;\n  const rating = p.ratingCount ? `${stars(p.rating)} <b>${p.rating.toFixed(1)}</b> · ${p.ratingCount} تقييم` : 'لا توجد تقييمات بعد';\n  const evidence = (d.evidence || []).map(e => `\n    <article class=\"card pad\" style=\"display:grid;gap:6px\">\n      <div style=\"display:flex;gap:8px;align-items:center\">\n        <span class=\"tag teach\">${skillEmoji(e.skill)} ${esc(skillName(e.skill))}</span>\n        <span style=\"font-size:12px;color:var(--muted);margin-inline-start:auto\">${relTime(e.createdAt)}</span>\n      </div>\n      <div style=\"font-weight:800\">${esc(e.title)}</div>\n      ${e.body ? `<div style=\"font-size:14px;color:var(--ink-2)\">${esc(e.body)}</div>` : ''}\n      ${e.link ? `<a href=\"${esc(e.link)}\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13.5px\">${esc(e.link.replace(/^https?:\\/\\//, '').slice(0, 48))} ↗</a>` : ''}\n    </article>`).join('');\n  const reviews = (d.reviews || []).map(r => `\n    <div style=\"border-bottom:1px solid var(--line);padding:11px 0\">\n      <div style=\"display:flex;gap:8px;align-items:center;font-size:13.5px\">\n        <b>${esc(r.raterName)}</b><span class=\"stars\">${stars(r.stars)}</span>\n        <span style=\"color:var(--muted);font-size:12px;margin-inline-start:auto\">${relTime(r.createdAt)}</span>\n      </div>\n      ${r.comment ? `<div style=\"font-size:14px;color:var(--ink-2);margin-top:2px\">${esc(r.comment)}</div>` : ''}\n    </div>`).join('');\n\n  el.innerHTML = `\n  <div class=\"profile-hero\">\n    <div class=\"wrap\">\n      <div class=\"row\">\n        ${avatarHTML(p, 74)}\n        <div style=\"min-width:0\">\n          <h1>${esc(p.name)} ${p.demo ? '<span class=\"tag demo\" style=\"vertical-align:middle\">تجريبي</span>' : ''}</h1>\n          <div class=\"sub\">${esc(p.city || 'مكناس')}${p.uni ? ' · ' + esc(p.uni) : ''}</div>\n          <div class=\"pill\">⭐ ${p.points || 0} نقطة · ${p.sessions || 0} حصة</div>\n        </div>\n      </div>\n    </div>\n  </div>\n  <div class=\"wrap profile-body\">\n    <div class=\"stat-row\">\n      <div class=\"stat\"><b>${p.sessions || 0}</b><span>حصة</span></div>\n      <div class=\"stat\"><b>${p.ratingCount ? p.rating.toFixed(1) : '—'}</b><span>تقييم</span></div>\n      <div class=\"stat\"><b>${p.points || 0}</b><span>نقطة</span></div>\n      <div class=\"stat\"><b>${(d.evidence || []).length}</b><span>دليل</span></div>\n    </div>\n\n    ${isMe ? `<div class=\"note\" style=\"margin-top:14px\">هذا ملفك الشخصي. <a href=\"#/me\">عدّله من هنا</a>.</div>` : `\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-top:14px\">\n      <button class=\"btn\" id=\"reqBtn\">طلب تبادل</button>\n      <a class=\"btn ghost\" href=\"#/book/${p.id}\">حجز حصة</a>\n      <a class=\"btn ghost\" href=\"#/messages?to=${p.id}\">رسالة</a>\n    </div>`}\n\n    <div class=\"kv two\" style=\"margin-top:16px\">\n      <div class=\"box\">\n        <h4>كنعلّم</h4>\n        <div class=\"big\">${skillEmoji(p.teach)} ${esc(skillName(p.teach))}</div>\n        <div style=\"font-size:13px;color:var(--muted);margin-top:2px\">المستوى: ${esc(LEVELS[p.teachLevel] || '')}</div>\n      </div>\n      <div class=\"box\">\n        <h4>باغي نتعلّم</h4>\n        <div class=\"big\">${skillEmoji(p.learn)} ${esc(skillName(p.learn))}</div>\n        <div style=\"font-size:13px;color:var(--muted);margin-top:2px\">المستوى: ${esc(LEVELS[p.learnLevel] || '')}</div>\n      </div>\n      <div class=\"box\">\n        <h4>الأوقات المتاحة</h4>\n        <div class=\"big\" style=\"font-size:14.5px\">${esc(availLabel(p.avail))}</div>\n      </div>\n      <div class=\"box\">\n        <h4>طريقة الحصة</h4>\n        <div class=\"big\" style=\"font-size:14.5px\">${esc(MODES[p.mode] || '')}</div>\n      </div>\n    </div>\n\n    ${p.bio ? `<div class=\"card pad\" style=\"margin-top:14px\"><h4 style=\"margin:0 0 6px;font-size:13px;color:var(--muted);font-weight:700\">نبذة</h4><div style=\"font-size:14.5px\">${esc(p.bio)}</div></div>` : ''}\n\n    <section class=\"block\">\n      <div class=\"sec-head\"><h2>أدلة على المهارة</h2><span style=\"font-size:13px;color:var(--muted)\">${(d.evidence || []).length} دليل</span></div>\n      <div class=\"grid two\">${evidence || `<div class=\"card empty\" style=\"grid-column:1/-1\"><span class=\"em\">📁</span>لم ينشر أي دليل بعد.<br><span style=\"font-size:13px\">يُنشر الدليل بعد حصة: تصميم، مشروع، تسجيل صوتي، أو تمرين محلول.</span></div>`}</div>\n    </section>\n\n    <section class=\"block\">\n      <div class=\"sec-head\"><h2>التقييمات</h2><span style=\"font-size:13px;color:var(--muted)\">${rating}</span></div>\n      <div class=\"card pad\">${reviews || '<div style=\"color:var(--muted);font-size:14px\">لا توجد تقييمات بعد.</div>'}</div>\n    </section>\n  </div>\n  <div class=\"footer\">«بدّلني» — فكرة وتطوير <b>مروان بن يكو</b></div>`;\n\n  const reqBtn = document.getElementById('reqBtn');\n  if (reqBtn) reqBtn.addEventListener('click', () => {\n    const w = modal(`\n      <h2 style=\"margin:0 0 4px;font-size:19px;font-weight:800\">طلب تبادل مع ${esc(p.name)}</h2>\n      <p style=\"color:var(--muted);font-size:13.5px;margin:0 0 14px\">${esc(skillName(p.teach))} مقابل ${esc(skillName(S.me.teach))}</p>\n      <div class=\"field\"><label>رسالة قصيرة (اختياري)</label><textarea id=\"reqMsg\" placeholder=\"سلام، أرغب في تعلّم ${esc(skillName(p.teach))} ويمكنني تعليمك ${esc(skillName(S.me.teach))}. هل يناسبك أن نبدأ هذا الأسبوع؟\"></textarea></div>\n      <div style=\"display:flex;gap:8px\"><button class=\"btn\" id=\"reqSend\">أرسل الطلب</button><button class=\"btn ghost\" id=\"reqCancel\">إلغاء</button></div>`);\n    w.querySelector('#reqCancel').addEventListener('click', () => w.remove());\n    w.querySelector('#reqSend').addEventListener('click', async (e) => {\n      const btn = e.currentTarget;\n      btn.disabled = true; btn.innerHTML = '<span class=\"spin\"></span>جارٍ الإرسال…';\n      try {\n        const body = w.querySelector('#reqMsg').value.trim();\n        const r = await api('/requests', { method: 'POST', body: { to: p.id, message: body } });\n        w.remove();\n        toast('تم إرسال الطلب. ستصل الإجابة في الرسائل.');\n        if (r.threadId) go('/messages/' + r.threadId);\n      } catch (err) { toast(err.message, true); btn.disabled = false; btn.textContent = 'أرسل الطلب'; }\n    });\n  });\n});\n\n/* ---------- booking ---------- */\nroute(/^\\/book\\/([\\w-]+)$/, async (el, m) => {\n  if (!S.me) { go('/login'); return; }\n  const d = await api('/people/' + m[1]);\n  const p = d.person;\n  const mutual = S.me.teach === p.learn && S.me.learn === p.teach;\n  const canPoint = (S.me.points || 0) >= 1;\n  const days = [];\n  for (let i = 1; i <= 7; i++) {\n    const dt = new Date(Date.now() + i * 86400000);\n    days.push({ iso: dt.toISOString().slice(0, 10), label: DAYS[dt.getDay()], day: dt.getDate(), month: dt.toLocaleDateString('ar-MA', { month: 'short' }) });\n  }\n  el.innerHTML = `<div class=\"wrap\" style=\"padding-top:20px;max-width:620px\">\n    <a href=\"#/u/${p.id}\" style=\"font-size:13.5px\">→ رجوع إلى الملف الشخصي</a>\n    <h1 style=\"font-size:22px;margin:8px 0 2px;font-weight:800\">حجز حصة مع ${esc(p.name)}</h1>\n    <p style=\"color:var(--muted);margin:0 0 16px;font-size:14px\">${skillEmoji(p.teach)} ${esc(skillName(p.teach))} · ${esc(LEVELS[p.teachLevel] || '')} · ${esc(MODES[p.mode] || '')}</p>\n    <div class=\"form-card\">\n      <div class=\"field\"><label>اليوم</label><div class=\"choice-row\" id=\"days\">\n        ${days.map((d2, i) => `<button class=\"choice${i === 0 ? ' on' : ''}\" data-iso=\"${d2.iso}\">${d2.label} ${d2.day} ${esc(d2.month)}</button>`).join('')}\n      </div></div>\n      <div class=\"field\"><label>الساعة</label><div class=\"choice-row\" id=\"hours\">\n        ${HOURS.map((h, i) => `<button class=\"choice${i === 2 ? ' on' : ''}\" data-h=\"${h}\">${h}</button>`).join('')}\n      </div></div>\n      <div class=\"field\"><label>طريقة الحصة</label><div class=\"choice-row\" id=\"mode\">\n        <button class=\"choice${p.mode !== 'onsite' ? ' on' : ''}\" data-m=\"online\">أونلاين</button>\n        <button class=\"choice${p.mode === 'onsite' ? ' on' : ''}\" data-m=\"onsite\">حضوري في مكناس</button>\n      </div></div>\n      <div class=\"field\"><label>كيف تُغطّي الحصة</label><div class=\"choice-row\" id=\"pay\">\n        ${mutual ? `<button class=\"choice on\" data-p=\"swap\">تبادل مباشر — بلا نقاط</button>` : ''}\n        <button class=\"choice${mutual ? '' : ' on'}\" data-p=\"point\" ${canPoint ? '' : 'disabled title=\"لا تملك نقاطًا كافية\"'}>نقطة وحدة (عندك ${S.me.points || 0})</button>\n      </div>\n      <div class=\"hint\">${mutual ? 'بينكما تبادل مباشر: كل واحد يُعلّم الآخر بلا نقاط.' : 'لا يوجد تبادل مباشر، لذلك تحجز بنقطة. تكسب نقطة عن كل ساعة تُعلّم فيها.'}</div>\n      </div>\n      <button class=\"btn block\" id=\"confirm\">أكّد الحجز</button>\n      <p style=\"font-size:12.5px;color:var(--muted);text-align:center;margin:10px 0 0\">يصل الحجز إلى الطرف الآخر في صفحة الحصص، وتُفتح محادثة تلقائيًا.</p>\n    </div>\n  </div>`;\n  const pick = (sel, attr, multi) => {\n    const box = el.querySelector(sel);\n    box.addEventListener('click', (e) => {\n      const b = e.target.closest('button[data-' + attr + ']');\n      if (!b || b.disabled) return;\n      box.querySelectorAll('button').forEach(x => x.classList.remove('on'));\n      b.classList.add('on');\n    });\n  };\n  pick('#days', 'iso'); pick('#hours', 'h'); pick('#mode', 'm'); pick('#pay', 'p');\n  document.getElementById('confirm').addEventListener('click', async (e) => {\n    const btn = e.currentTarget;\n    const day = el.querySelector('#days .on').dataset.iso;\n    const hour = el.querySelector('#hours .on').dataset.h;\n    const mode = el.querySelector('#mode .on').dataset.m;\n    const payEl = el.querySelector('#pay .on');\n    const pay = payEl ? payEl.dataset.p : 'point';\n    btn.disabled = true; btn.innerHTML = '<span class=\"spin\"></span>كنحجز…';\n    try {\n      await api('/sessions', { method: 'POST', body: { teacher: p.id, when: day + 'T' + hour + ':00', mode, pay, skill: p.teach } });\n      toast('تم الحجز. ستجده في صفحة الحصص.');\n      await boot();\n      go('/sessions');\n    } catch (err) {\n      toast(err.message, true);\n      btn.disabled = false; btn.textContent = 'أكّد الحجز';\n    }\n  });\n});\n\n\n/* ===== pages: sessions & requests ===== */\n\nfunction sessionCard(s, past) {\n  const other = s.other;\n  const payLabel = s.pay === 'swap' ? 'تبادل مباشر' : 'نقطة';\n  const statusChip = s.status === 'completed'\n    ? '<span class=\"tag teach\">تمت</span>'\n    : s.status === 'cancelled' ? '<span class=\"tag demo\">ملغية</span>' : '<span class=\"tag learn\">مبرمجة</span>';\n  return `<article class=\"card pad\" style=\"display:grid;gap:10px\">\n    <div style=\"display:flex;gap:10px;align-items:center\">\n      ${avatarHTML(other, 44)}\n      <div style=\"min-width:0\">\n        <div style=\"font-weight:800\"><a href=\"#/u/${other.id}\" style=\"color:inherit\">${esc(other.name)}</a></div>\n        <div style=\"font-size:12.5px;color:var(--muted)\">${s.role === 'teacher' ? 'نتا كتعلّم' : 'نتا كتتعلم'} · ${skillEmoji(s.skill)} ${esc(skillName(s.skill))}</div>\n      </div>\n      <div style=\"margin-inline-start:auto\">${statusChip}</div>\n    </div>\n    <div style=\"font-size:14px;color:var(--ink-2)\">📅 ${fmtDate(s.whenAt)} · ${esc(MODES[s.mode] || '')} · ${payLabel}</div>\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap\">\n      ${!past && s.status === 'scheduled' ? `<button class=\"btn sm\" data-complete=\"${s.id}\">تمت الحصة</button>\n        <button class=\"btn sm ghost\" data-cancel=\"${s.id}\">إلغاء</button>` : ''}\n      ${past && s.status === 'completed' && !s.myRating ? `<button class=\"btn sm\" data-rate=\"${s.id}\">قيّم ${s.role === 'teacher' ? 'المتعلم' : 'الأستاذ'}</button>` : ''}\n      ${past && s.status === 'completed' && s.myRating ? `<span class=\"tag teach\">تقييمك: ${stars(s.myRating)}</span>` : ''}\n      ${past && s.status === 'completed' && s.role === 'learner' ? `<button class=\"btn sm ghost\" data-evidence=\"${s.id}\">انشر دليل</button>` : ''}\n      <a class=\"btn sm ghost\" href=\"#/messages?to=${other.id}\">رسالة</a>\n    </div>\n  </article>`;\n}\n\nroute(/^\\/sessions$/, async (el) => {\n  if (!S.me) { go('/login'); return; }\n  el.innerHTML = `<div class=\"wrap\" style=\"padding-top:20px\">\n    <h1 style=\"font-size:22px;margin:0 0 14px;font-weight:800\">الحصص</h1>\n    <div class=\"tabs\" id=\"tabs\">\n      <button class=\"on\" data-t=\"up\">القادمة</button>\n      <button data-t=\"req\">الطلبات</button>\n      <button data-t=\"past\">السابقة</button>\n    </div>\n    <div id=\"pane\"><div class=\"skeleton\" style=\"height:120px\"></div></div>\n  </div>`;\n\n  const d = await api('/sessions');\n  const req = await api('/requests');\n  S.pendingRequests = (req.incoming || []).filter(r => r.status === 'pending').length;\n  paintNav();\n\n  const pane = document.getElementById('pane');\n  const draw = (which) => {\n    if (which === 'up') {\n      pane.innerHTML = (d.upcoming || []).length\n        ? `<div class=\"grid two\">${d.upcoming.map(s => sessionCard(s, false)).join('')}</div>`\n        : `<div class=\"card empty\"><span class=\"em\">📅</span>لا توجد حصص مبرمجة.<br><div style=\"margin-top:12px\"><a class=\"btn sm\" href=\"#/matches\">ابحث عن شريك</a></div></div>`;\n    } else if (which === 'past') {\n      pane.innerHTML = (d.past || []).length\n        ? `<div class=\"grid two\">${d.past.map(s => sessionCard(s, true)).join('')}</div>`\n        : `<div class=\"card empty\"><span class=\"em\">🗂️</span>لم تُكمل أي حصة بعد.</div>`;\n    } else {\n      const inc = req.incoming || [], out = req.outgoing || [];\n      pane.innerHTML = `\n        <h3 style=\"font-size:16px;margin:4px 0 10px\">طلبات وصلتك</h3>\n        ${inc.length ? inc.map(r => `\n          <article class=\"card pad\" style=\"display:grid;gap:8px;margin-bottom:10px\">\n            <div style=\"display:flex;gap:10px;align-items:center\">\n              ${avatarHTML(r.person, 40)}\n              <div><b>${esc(r.person.name)}</b><div style=\"font-size:12.5px;color:var(--muted)\">يريد التبادل: ${skillEmoji(r.skill)} ${esc(skillName(r.skill))} مقابل ${skillEmoji(r.mySkill)} ${esc(skillName(r.mySkill))}</div></div>\n              <span style=\"margin-inline-start:auto\">${r.status === 'pending' ? '<span class=\"tag learn\">جديد</span>' : r.status === 'accepted' ? '<span class=\"tag teach\">مقبول</span>' : '<span class=\"tag demo\">مرفوض</span>'}</span>\n            </div>\n            ${r.message ? `<div style=\"font-size:14px;color:var(--ink-2);background:#f7faf8;border-radius:10px;padding:9px 11px\">${esc(r.message)}</div>` : ''}\n            <div style=\"display:flex;gap:8px;flex-wrap:wrap\">\n              ${r.status === 'pending' ? `<button class=\"btn sm\" data-accept=\"${r.id}\">قبول</button><button class=\"btn sm ghost\" data-decline=\"${r.id}\">رفض</button>` : ''}\n              <a class=\"btn sm ghost\" href=\"#/messages/${r.threadId}\">فتح المحادثة</a>\n              <a class=\"btn sm ghost\" href=\"#/u/${r.person.id}\">الملف الشخصي</a>\n            </div>\n          </article>`).join('') : '<div class=\"card empty\" style=\"margin-bottom:14px\"><span class=\"em\">📭</span>لم يصلك أي طلب.</div>'}\n        <h3 style=\"font-size:16px;margin:16px 0 10px\">طلبات أرسلتها</h3>\n        ${out.length ? out.map(r => `\n          <article class=\"card pad\" style=\"display:flex;gap:10px;align-items:center;margin-bottom:10px\">\n            ${avatarHTML(r.person, 38)}\n            <div><b>${esc(r.person.name)}</b><div style=\"font-size:12.5px;color:var(--muted)\">${esc(skillName(r.skill))} · ${relTime(r.createdAt)}</div></div>\n            <span style=\"margin-inline-start:auto\">${r.status === 'pending' ? '<span class=\"tag learn\">فانتظار</span>' : r.status === 'accepted' ? '<span class=\"tag teach\">مقبول</span>' : '<span class=\"tag demo\">مرفوض</span>'}</span>\n          </article>`).join('') : '<div class=\"card empty\"><span class=\"em\">✉️</span>لم ترسل أي طلب.</div>'}`;\n    }\n  };\n  draw('up');\n\n  document.getElementById('tabs').addEventListener('click', (e) => {\n    const b = e.target.closest('button[data-t]');\n    if (!b) return;\n    document.querySelectorAll('#tabs button').forEach(x => x.classList.remove('on'));\n    b.classList.add('on');\n    draw(b.dataset.t);\n  });\n\n  pane.addEventListener('click', async (e) => {\n    const t = e.target.closest('button');\n    if (!t) return;\n    const act = async (path, body, okMsg) => {\n      t.disabled = true;\n      try {\n        await api(path, { method: 'POST', body: body || {} });\n        toast(okMsg);\n        await boot();\n        render();\n      } catch (err) { toast(err.message, true); t.disabled = false; }\n    };\n    if (t.dataset.complete) return act('/sessions/' + t.dataset.complete + '/complete', {}, 'تم تسجيل الحصة. قيّموا بعضكم الآن.');\n    if (t.dataset.cancel) {\n      if (!confirm('هل تريد إلغاء الحصة؟')) return;\n      return act('/sessions/' + t.dataset.cancel + '/cancel', {}, 'تم إلغاء الحصة.');\n    }\n    if (t.dataset.accept) return act('/requests/' + t.dataset.accept + '/respond', { accept: true }, 'تم قبول الطلب. يمكنكما حجز حصة.');\n    if (t.dataset.decline) return act('/requests/' + t.dataset.decline + '/respond', { accept: false }, 'تم رفض الطلب.');\n    if (t.dataset.rate) {\n      const w = modal(`<h2 style=\"margin:0 0 12px;font-size:19px;font-weight:800\">كيف كانت الحصة؟</h2>\n        <div class=\"choice-row\" id=\"stars\" style=\"font-size:26px;color:var(--amber)\">\n          ${[1, 2, 3, 4, 5].map(i => `<button class=\"choice\" data-s=\"${i}\" style=\"font-size:22px\">★</button>`).join('')}\n        </div>\n        <div class=\"field\" style=\"margin-top:14px\"><label>تعليق (اختياري)</label><textarea id=\"rc\" placeholder=\"ما الذي أعجبك في الحصة؟\"></textarea></div>\n        <button class=\"btn block\" id=\"rateSend\">أرسل التقييم</button>`);\n      let chosen = 5;\n      w.querySelector('#stars').addEventListener('click', (e) => {\n        const b = e.target.closest('button[data-s]');\n        if (!b) return;\n        chosen = Number(b.dataset.s);\n        w.querySelectorAll('#stars button').forEach(x => x.classList.toggle('on', Number(x.dataset.s) <= chosen));\n      });\n      w.querySelectorAll('#stars button').forEach(x => x.classList.toggle('on', Number(x.dataset.s) <= chosen));\n      w.querySelector('#rateSend').addEventListener('click', async () => {\n        try {\n          await api('/sessions/' + t.dataset.rate + '/rate', { method: 'POST', body: { stars: chosen, comment: w.querySelector('#rc').value.trim() } });\n          w.remove(); toast('شكرًا على التقييم.'); render();\n        } catch (err) { toast(err.message, true); }\n      });\n      return;\n    }\n    if (t.dataset.evidence) {\n      const w = modal(`<h2 style=\"margin:0 0 4px;font-size:19px;font-weight:800\">انشر دليلًا على ما تعلّمته</h2>\n        <p style=\"color:var(--muted);font-size:13.5px;margin:0 0 14px\">دليل صغير يُظهر المهارة: تصميم، مشروع، تسجيل صوتي، أو تمرين محلول.</p>\n        <div class=\"field\"><label>العنوان</label><input type=\"text\" id=\"evTitle\" placeholder=\"مثال: تصميم ملصق لمشروع تخرج\"></div>\n        <div class=\"field\"><label>الوصف</label><textarea id=\"evBody\" placeholder=\"ماذا أنجزت بالضبط، وماذا تعلّمت؟\"></textarea></div>\n        <div class=\"field\"><label>رابط (اختياري)</label><input type=\"text\" id=\"evLink\" placeholder=\"https://…\"></div>\n        <button class=\"btn block\" id=\"evSend\">انشر الدليل</button>`);\n      w.querySelector('#evSend').addEventListener('click', async () => {\n        const title = w.querySelector('#evTitle').value.trim();\n        if (title.length < 3) { toast('اكتب عنوانًا للدليل.', true); return; }\n        try {\n          await api('/evidence', { method: 'POST', body: { session: t.dataset.evidence, title, body: w.querySelector('#evBody').value.trim(), link: w.querySelector('#evLink').value.trim() } });\n          w.remove(); toast('نُشر الدليل في ملفك الشخصي.'); render();\n        } catch (err) { toast(err.message, true); }\n      });\n    }\n  });\n});\n\n\n/* ===== pages: messages ===== */\n\nroute(/^\\/messages(?:\\/([\\w-]+))?(?:\\?(.*))?$/, async (el, m) => {\n  if (!S.me) { go('/login'); return; }\n  const threadId = m[1];\n  const params = new URLSearchParams(m[2] || '');\n  const to = params.get('to');\n\n  if (to) {\n    try {\n      const r = await api('/threads', { method: 'POST', body: { to } });\n      go('/messages/' + r.threadId);\n    } catch (e) { toast(e.message, true); go('/messages'); }\n    return;\n  }\n\n  if (!threadId) {\n    el.innerHTML = `<div class=\"wrap\" style=\"padding-top:20px;max-width:640px\">\n      <h1 style=\"font-size:22px;margin:0 0 14px;font-weight:800\">الرسائل</h1>\n      <div class=\"card thread-list\" id=\"list\"><div class=\"skeleton\" style=\"height:70px;margin:14px\"></div></div>\n    </div>`;\n    const d = await api('/threads');\n    const box = document.getElementById('list');\n    if (!d.threads || !d.threads.length) {\n      box.innerHTML = `<div class=\"empty\"><span class=\"em\">💬</span>لا توجد محادثات.<br><span style=\"font-size:13px\">من الملف الشخصي، اضغط «رسالة» لبدء محادثة.</span></div>`;\n      return;\n    }\n    box.innerHTML = d.threads.map(t => `\n      <a class=\"thread\" href=\"#/messages/${t.id}\" style=\"color:inherit\">\n        ${avatarHTML(t.other, 46)}\n        <div style=\"min-width:0;flex:1\">\n          <div style=\"display:flex;gap:8px;align-items:center\"><b>${esc(t.other.name)}</b>${t.unread ? '<span class=\"dot\"></span>' : ''}\n            <span style=\"margin-inline-start:auto;font-size:11.5px;color:var(--muted)\">${relTime(t.lastAt)}</span></div>\n          <div class=\"preview\">${esc(t.last || 'بدا المحادثة')}</div>\n        </div>\n      </a>`).join('');\n    return;\n  }\n\n  /* thread view */\n  el.innerHTML = `<div class=\"wrap\" style=\"padding-top:16px;max-width:640px\">\n    <a href=\"#/messages\" style=\"font-size:13.5px\">→ كل الرسائل</a>\n    <div class=\"card\" style=\"margin-top:8px;overflow:hidden\">\n      <div style=\"display:flex;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line)\" id=\"head\"></div>\n      <div class=\"chat\" id=\"chat\"><div class=\"skeleton\" style=\"height:60px;width:60%\"></div></div>\n      <form class=\"composer\" id=\"composer\">\n        <input type=\"text\" id=\"msg\" placeholder=\"اكتب رسالة…\" autocomplete=\"off\" aria-label=\"رسالة\">\n        <button class=\"btn\" type=\"submit\">أرسل</button>\n      </form>\n    </div>\n  </div>`;\n\n  let lastCount = 0;\n  const chat = document.getElementById('chat');\n  const head = document.getElementById('head');\n\n  const load = async (first) => {\n    const d = await api('/threads/' + threadId);\n    const o = d.thread.other;\n    head.innerHTML = `${avatarHTML(o, 40)}<div><b>${esc(o.name)}</b><div style=\"font-size:12px;color:var(--muted)\">${esc(skillName(o.teach))} · ${esc(o.city || '')}</div></div><a class=\"btn sm ghost\" style=\"margin-inline-start:auto\" href=\"#/u/${o.id}\">الملف الشخصي</a>`;\n    if (d.messages.length !== lastCount) {\n      lastCount = d.messages.length;\n      chat.innerHTML = d.messages.map(msg => `\n        <div class=\"bubble${msg.mine ? ' me' : ''}\">${esc(msg.body)}<span class=\"t\">${relTime(msg.createdAt)}</span></div>`).join('')\n        || `<div class=\"empty\" style=\"padding:20px\"><span class=\"em\">👋</span>ابدأ المحادثة بسلام.</div>`;\n      chat.scrollTop = chat.scrollHeight;\n    }\n    if (first) {\n      const inp = document.getElementById('msg');\n      setTimeout(() => inp && inp.focus(), 100);\n    }\n  };\n  await load(true);\n\n  document.getElementById('composer').addEventListener('submit', async (e) => {\n    e.preventDefault();\n    const inp = document.getElementById('msg');\n    const body = inp.value.trim();\n    if (!body) return;\n    inp.value = '';\n    try {\n      await api('/threads/' + threadId, { method: 'POST', body: { body } });\n      await load();\n      S.unread = 0; paintNav();\n    } catch (err) { toast(err.message, true); inp.value = body; }\n  });\n\n  const timer = setInterval(() => {\n    if (!document.body.contains(chat)) { clearInterval(timer); return; }\n    load().catch(() => {});\n  }, 6000);\n});\n\n\n/* ===== pages: auth, my profile, about ===== */\n\nfunction profileFields(p) {\n  p = p || {};\n  const cities = ['مكناس', 'فاس', 'الرباط', 'الدار البيضاء', 'أخرى'];\n  const unis = ['جامعة مولاي إسماعيل', 'كلية العلوم بمكناس', 'ENSA مكناس', 'EST مكناس', 'كلية الآداب والعلوم الإنسانية', 'ENCG مكناس', 'ثانوي / تخرّج', 'أخرى'];\n  const skillOpts = (S.skills || []).map(s => `<option value=\"${s.id}\">${esc(s.name)}</option>`).join('');\n  const levelOpts = Object.keys(LEVELS).map(k => `<option value=\"${k}\">${LEVELS[k]}</option>`).join('');\n  return `\n    <div class=\"field\"><label for=\"fName\">الاسم الكامل</label><input id=\"fName\" type=\"text\" placeholder=\"مثال: سلمى الإدريسي\" value=\"${esc(p.name || '')}\" required></div>\n    <div class=\"field\"><label for=\"fCity\">المدينة</label><select id=\"fCity\">${cities.map(c => `<option${(p.city === c) ? ' selected' : ''}>${c}</option>`).join('')}</select></div>\n    <div class=\"field\"><label for=\"fUni\">الجامعة / المؤسسة</label><select id=\"fUni\">${unis.map(u => `<option${(p.uni === u) ? ' selected' : ''}>${u}</option>`).join('')}</select></div>\n    <div class=\"field\"><label for=\"fTeach\">المهارة التي يمكنك تعليمها</label><select id=\"fTeach\">${skillOpts}</select></div>\n    <div class=\"field\"><label for=\"fTeachLevel\">مستواك فيها</label><select id=\"fTeachLevel\">${levelOpts}</select></div>\n    <div class=\"field\"><label for=\"fLearn\">المهارة التي تريد تعلّمها</label><select id=\"fLearn\">${skillOpts}</select></div>\n    <div class=\"field\"><label for=\"fLearnLevel\">مستواك فيها</label><select id=\"fLearnLevel\">${levelOpts}</select></div>\n    <div class=\"field\"><label>الأيام المتاحة</label><div class=\"avail-grid\" id=\"fDays\">\n      ${DAYS.map((d, i) => `<button type=\"button\" class=\"choice\" data-d=\"${i}\">${d}</button>`).join('')}\n    </div></div>\n    <div class=\"field\"><label>الفترات</label><div class=\"avail-grid\" id=\"fPeriods\">\n      ${Object.keys(PERIODS).map(k => `<button type=\"button\" class=\"choice\" data-p=\"${k}\">${PERIODS[k]}</button>`).join('')}\n    </div></div>\n    <div class=\"field\"><label>طريقة الحصة</label><div class=\"choice-row\" id=\"fMode\">\n      <button type=\"button\" class=\"choice\" data-m=\"online\">أونلاين</button>\n      <button type=\"button\" class=\"choice\" data-m=\"onsite\">حضوري</button>\n      <button type=\"button\" class=\"choice on\" data-m=\"both\">كلتاهما</button>\n    </div></div>`;\n}\n\nfunction wireFields(root, p) {\n  p = p || {};\n  const setSel = (id, v) => { const el = root.querySelector(id); if (el && v) el.value = v; };\n  setSel('#fTeach', p.teach); setSel('#fLearn', p.learn);\n  setSel('#fTeachLevel', p.teachLevel); setSel('#fLearnLevel', p.learnLevel);\n  const avail = p.avail || [];\n  const days = new Set(), periods = new Set();\n  avail.forEach(a => { const [d, q] = String(a).split('-'); days.add(d); periods.add(q); });\n  root.querySelectorAll('#fDays button').forEach(b => b.classList.toggle('on', days.has(b.dataset.d)));\n  root.querySelectorAll('#fPeriods button').forEach(b => b.classList.toggle('on', periods.has(b.dataset.p)));\n  root.querySelectorAll('#fMode button').forEach(b => b.classList.toggle('on', (p.mode || 'both') === b.dataset.m));\n  ['#fDays', '#fPeriods', '#fMode'].forEach(sel => {\n    const box = root.querySelector(sel);\n    if (!box) return;\n    box.addEventListener('click', (e) => {\n      const b = e.target.closest('button');\n      if (!b) return;\n      if (sel === '#fMode') { box.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }\n      else b.classList.toggle('on');\n    });\n  });\n}\n\nfunction readFields(root) {\n  const days = [...root.querySelectorAll('#fDays .on')].map(b => b.dataset.d);\n  const periods = [...root.querySelectorAll('#fPeriods .on')].map(b => b.dataset.p);\n  const avail = [];\n  days.forEach(d => periods.forEach(p => avail.push(d + '-' + p)));\n  const modeEl = root.querySelector('#fMode .on');\n  return {\n    name: root.querySelector('#fName').value.trim(),\n    city: root.querySelector('#fCity').value,\n    uni: root.querySelector('#fUni').value,\n    teach: root.querySelector('#fTeach').value,\n    teachLevel: root.querySelector('#fTeachLevel').value,\n    learn: root.querySelector('#fLearn').value,\n    learnLevel: root.querySelector('#fLearnLevel').value,\n    mode: modeEl ? modeEl.dataset.m : 'both',\n    avail\n  };\n}\n\nroute(/^\\/join$/, async (el) => {\n  if (S.me) { go('/matches'); return; }\n  el.innerHTML = `<div class=\"auth-wrap\">\n    <h1>سجّل في بدّلني</h1>\n    <p class=\"sub\">دقيقة واحدة، وبلا فلوس. بعد التسجيل تظهر لك مطابقاتك مباشرة.</p>\n    <div class=\"form-card\">\n      ${profileFields()}\n      <div class=\"field\"><label for=\"fUser\">اسم المستخدم</label><input id=\"fUser\" type=\"text\" placeholder=\"baddelni_user\" autocomplete=\"username\"></div>\n      <div class=\"field\"><label for=\"fPass\">كلمة السر</label><input id=\"fPass\" type=\"password\" placeholder=\"6 حروف على الأقل\" autocomplete=\"new-password\"></div>\n      <button class=\"btn block\" id=\"joinBtn\">سجّل</button>\n      <p style=\"text-align:center;font-size:13.5px;color:var(--muted);margin:12px 0 0\">لديك حساب؟ <a href=\"#/login\">دخول</a></p>\n    </div>\n  </div>`;\n  wireFields(el);\n  document.getElementById('joinBtn').addEventListener('click', async (e) => {\n    const btn = e.currentTarget;\n    const f = readFields(el);\n    const username = document.getElementById('fUser').value.trim();\n    const password = document.getElementById('fPass').value;\n    if (f.name.length < 3) return toast('اكتب الاسم الكامل.', true);\n    if (username.length < 3) return toast('اسم المستخدم يجب أن يكون 3 أحرف على الأقل.', true);\n    if (password.length < 6) return toast('كلمة المرور يجب أن تكون 6 أحرف على الأقل.', true);\n    if (f.teach === f.learn) return toast('اختر مهارتين مختلفتين: واحدة تُعلّمها وأخرى تريد تعلّمها.', true);\n    if (!f.avail.length) return toast('اختر يومًا وفترة على الأقل.', true);\n    btn.disabled = true; btn.innerHTML = '<span class=\"spin\"></span>كنسجّل…';\n    try {\n      await api('/signup', { method: 'POST', body: Object.assign({ username, password }, f) });\n      await boot();\n      toast('مرحبًا بك في بدّلني!');\n      go('/matches');\n    } catch (err) {\n      toast(err.message, true);\n      btn.disabled = false; btn.textContent = 'سجّل';\n    }\n  });\n});\n\nroute(/^\\/login$/, async (el) => {\n  if (S.me) { go('/matches'); return; }\n  el.innerHTML = `<div class=\"auth-wrap\">\n    <h1>دخول</h1>\n    <p class=\"sub\">سجّل الدخول بحسابك لمتابعة مطابقاتك وحصصك.</p>\n    <div class=\"form-card\">\n      <div class=\"field\"><label for=\"lUser\">اسم المستخدم</label><input id=\"lUser\" type=\"text\" autocomplete=\"username\"></div>\n      <div class=\"field\"><label for=\"lPass\">كلمة السر</label><input id=\"lPass\" type=\"password\" autocomplete=\"current-password\"></div>\n      <button class=\"btn block\" id=\"loginBtn\">دخل</button>\n      <p style=\"text-align:center;font-size:13.5px;color:var(--muted);margin:12px 0 0\">ليس لديك حساب؟ <a href=\"#/join\">سجّل</a></p>\n    </div>\n  </div>`;\n  const submit = async () => {\n    const btn = document.getElementById('loginBtn');\n    const username = document.getElementById('lUser').value.trim();\n    const password = document.getElementById('lPass').value;\n    if (!username || !password) return toast('أدخل اسم المستخدم وكلمة المرور.', true);\n    btn.disabled = true; btn.innerHTML = '<span class=\"spin\"></span>كندخل…';\n    try {\n      await api('/login', { method: 'POST', body: { username, password } });\n      await boot();\n      go('/matches');\n    } catch (err) {\n      toast(err.message, true);\n      btn.disabled = false; btn.textContent = 'دخل';\n    }\n  };\n  document.getElementById('loginBtn').addEventListener('click', submit);\n  el.querySelector('#lPass').addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });\n});\n\nroute(/^\\/me$/, async (el) => {\n  if (!S.me) { go('/login'); return; }\n  const p = S.me;\n  el.innerHTML = `<div class=\"auth-wrap\">\n    <h1>حسابي</h1>\n    <p class=\"sub\">${esc(p.name)} · ${esc(p.city || '')} · ${p.points || 0} نقطة</p>\n    <div class=\"form-card\">\n      ${profileFields(p)}\n      <div class=\"field\"><label for=\"fBio\">نبذة عنك (اختياري)</label><textarea id=\"fBio\" placeholder=\"طالب فـ ENSA، مهتم بالتصميم…\">${esc(p.bio || '')}</textarea></div>\n      <button class=\"btn block\" id=\"saveBtn\">حفظ التغييرات</button>\n      <button class=\"btn block ghost\" id=\"logoutBtn\" style=\"margin-top:8px\">تسجيل الخروج</button>\n    </div>\n  </div>`;\n  wireFields(el, p);\n  document.getElementById('saveBtn').addEventListener('click', async (e) => {\n    const btn = e.currentTarget;\n    const f = readFields(el);\n    if (f.teach === f.learn) return toast('اختر مهارتين مختلفتين.', true);\n    btn.disabled = true; btn.innerHTML = '<span class=\"spin\"></span>كنسجّل…';\n    try {\n      await api('/profile', { method: 'POST', body: Object.assign({ bio: document.getElementById('fBio').value.trim() }, f) });\n      await boot();\n      toast('تم حفظ التغييرات.');\n      go('/u/' + S.me.id);\n    } catch (err) { toast(err.message, true); btn.disabled = false; btn.textContent = 'سجّل التغييرات'; }\n  });\n  document.getElementById('logoutBtn').addEventListener('click', async () => {\n    await api('/logout', { method: 'POST' });\n    S.me = null; S.unread = 0; S.pendingRequests = 0;\n    toast('تم تسجيل الخروج.');\n    go('/');\n  });\n});\n\nroute(/^\\/about$/, async (el) => {\n  el.innerHTML = `<div class=\"wrap\" style=\"padding-top:22px;max-width:680px\">\n    <h1 style=\"font-size:24px;font-weight:800;margin:0 0 10px\">على «بدّلني»</h1>\n    <div class=\"card pad\" style=\"display:grid;gap:14px\">\n      <p style=\"margin:0\">بدّلني منصة مغربية كتخلي الشباب يتعلمو مهارات جديدة بلا ما يخلصو، عن طريق تبادل المهارات بيناتهم. كل واحد كيدخل كيحدد المهارة اللي كيقدر يعلّمها، والمهارة اللي باغي يتعلمها، المستوى ديالو، الأوقات اللي متاح فيها، وواش باغي الحصة أونلاين ولا حضوريًا.</p>\n      <div>\n        <h3 style=\"font-size:16px;margin:0 0 6px\">كيفاش كنختارو المطابقة؟</h3>\n        <p style=\"margin:0;color:var(--ink-2);font-size:14.5px\">نبحث أولًا عن تبادل مباشر: عضو يُتقن التصميم ويريد الإنجليزية، وآخر يُتقن الإنجليزية ويريد التصميم. ونحتسب أيضًا المدينة، والطريقة (أونلاين أو حضوري)، والأوقات المشتركة.</p>\n      </div>\n      <div>\n        <h3 style=\"font-size:16px;margin:0 0 6px\">وإلا ما كانش تبادل مباشر؟</h3>\n        <p style=\"margin:0;color:var(--ink-2);font-size:14.5px\">يعمل نظام النقاط: عندما تُعلّم عضوًا آخر ساعة تكسب نقطة، وبالنقطة تحجز حصة عند أي عضو. النقاط لا تُحوَّل إلى أموال وتُستخدم داخل المنصة فقط.</p>\n      </div>\n      <div>\n        <h3 style=\"font-size:16px;margin:0 0 6px\">الدليل على المهارة</h3>\n        <p style=\"margin:0;color:var(--ink-2);font-size:14.5px\">بعد كل حصة، يقيّم كل واحد الآخر، وينشر المتعلّم دليلًا صغيرًا على ما تعلّمه: تصميم، مشروع، تسجيل صوتي، أو تمرين محلول. هكذا لا يبقى الملف الشخصي مجرد كلام.</p>\n      </div>\n      <div>\n        <h3 style=\"font-size:16px;margin:0 0 6px\">البداية</h3>\n        <p style=\"margin:0;color:var(--ink-2);font-size:14.5px\">بدأت المنصة بمدينة مكناس وجامعة واحدة ومجموعة محدودة من المهارات، حتى تكون المطابقات حقيقية ولا تكون المنصة خاوية.</p>\n      </div>\n      <div class=\"note\">الحسابات المكتوب عليها «تجريبي» هي حسابات انطلاق ليبدو المنصة حيًّا؛ تُزال كلما سجّل أعضاء حقيقيون. حسابك أنت حقيقي 100%.</div>\n      <div style=\"border-top:1px solid var(--line);padding-top:12px;font-size:13.5px;color:var(--muted)\">فكرة وتطوير: <b style=\"color:var(--ink-2)\">مروان بن يكو</b> · مكناس، المغرب</div>\n    </div>\n  </div>`;\n});\n</script>\n</body>\n</html>\n";
/* ===== بدّلني — طبقة البيانات والأدوات ===== */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`,
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
    salt TEXT NOT NULL, hash TEXT NOT NULL,
    city TEXT, uni TEXT, bio TEXT,
    teach TEXT, teach_level TEXT, learn TEXT, learn_level TEXT,
    mode TEXT DEFAULT 'both', avail TEXT DEFAULT '[]',
    points INTEGER DEFAULT 0, rating_sum INTEGER DEFAULT 0, rating_count INTEGER DEFAULT 0,
    sessions_count INTEGER DEFAULT 0, demo INTEGER DEFAULT 0, created_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS requests (
    id TEXT PRIMARY KEY, from_id TEXT, to_id TEXT, skill TEXT, my_skill TEXT,
    message TEXT, status TEXT DEFAULT 'pending', thread_id TEXT, created_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY, teacher_id TEXT, learner_id TEXT, skill TEXT, mode TEXT,
    when_at TEXT, pay TEXT, status TEXT DEFAULT 'scheduled', created_at TEXT, completed_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS ratings (
    id TEXT PRIMARY KEY, session_id TEXT, rater_id TEXT, ratee_id TEXT, stars INTEGER,
    comment TEXT, created_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS evidence (
    id TEXT PRIMARY KEY, user_id TEXT, session_id TEXT, skill TEXT, title TEXT,
    body TEXT, link TEXT, created_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS threads (id TEXT PRIMARY KEY, a_id TEXT, b_id TEXT, created_at TEXT, last_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY, thread_id TEXT, sender_id TEXT, body TEXT, created_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS reads (thread_id TEXT, user_id TEXT, last_at TEXT, PRIMARY KEY (thread_id, user_id))`
];

const SKILLS = [
  { id: 'english', name: 'الإنجليزية', ord: 1 },
  { id: 'french', name: 'الفرنسية', ord: 2 },
  { id: 'code', name: 'البرمجة', ord: 3 },
  { id: 'design', name: 'التصميم', ord: 4 },
  { id: 'video', name: 'المونتاج', ord: 5 },
  { id: 'math', name: 'الرياضيات', ord: 6 },
  { id: 'marketing', name: 'التسويق الرقمي', ord: 7 }
];

/* ---------- helpers ---------- */
const enc = new TextEncoder();
function b64(buf) {
  const bytes = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}
function rid(prefix) {
  const a = crypto.getRandomValues(new Uint8Array(9));
  let s = '';
  for (let i = 0; i < a.length; i++) s += a[i].toString(16).padStart(2, '0');
  return prefix + s;
}
function nowISO() { return new Date().toISOString(); }
function json(data, status, extraHeaders) {
  const h = Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, extraHeaders || {});
  return new Response(JSON.stringify(data), { status: status || 200, headers: h });
}
function bad(msg, status) { return json({ error: msg }, status || 400); }

async function pbkdf2(password, saltHex, iter) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: hexToBytes(saltHex), iterations: iter || 10000, hash: 'SHA-256' }, key, 256);
  return b64(bits);
}
function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
}
function randomHex(n) {
  const a = crypto.getRandomValues(new Uint8Array(n));
  let s = '';
  for (let i = 0; i < a.length; i++) s += a[i].toString(16).padStart(2, '0');
  return s;
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
function cookieGet(req, name) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : null;
}
function parseJSON(s, fallback) {
  try { return JSON.parse(s); } catch (e) { return fallback; }
}

/* ---------- schema + seed ---------- */
let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch(SCHEMA.map(s => env.DB.prepare(s)));
  const meta = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind('secret').first();
  if (!meta) {
    await env.DB.prepare('INSERT OR IGNORE INTO meta (k, v) VALUES (?, ?)').bind('secret', randomHex(32)).run();
    await env.DB.prepare('INSERT OR IGNORE INTO meta (k, v) VALUES (?, ?)').bind('seeded', '0').run();
  }
  const seeded = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind('seeded').first();
  if (seeded && seeded.v === '0') {
    await seed(env);
    await env.DB.prepare('UPDATE meta SET v = ? WHERE k = ?').bind('1', 'seeded').run();
  }
  schemaReady = true;
}

const DEMO_USERS = [
  ['u01', 'salma', 'سلمى الإدريسي', 'ENSA مكناس', 'design', 'advanced', 'english', 'beginner', 'both', ['1-morning', '1-evening', '3-evening', '6-morning'], 4, 47, 10, 11, 'طالبة هندسة معمارية، كنصمم بلايص وأغلفة. باغية نحسّن الإنجليزية ديالي للمشاريع.'],
  ['u02', 'yassine', 'ياسين بلمقدم', 'كلية العلوم بمكناس', 'english', 'advanced', 'code', 'beginner', 'online', ['1-evening', '2-evening', '4-evening', '5-evening'], 6, 33, 7, 9, 'كنقرا بيولوجيا، وكنعطي دروس إنجليزية للثانوي. كنبدا نتعلم بايثون.'],
  ['u03', 'nouzha', 'نزهة العلمي', 'كلية الآداب والعلوم الإنسانية', 'french', 'advanced', 'marketing', 'beginner', 'both', ['2-morning', '2-afternoon', '4-afternoon'], 2, 24, 5, 6, 'أستاذة فرنسية، باغية نتعلم التسويق الرقمي باش نطلق صفحة ديالي.'],
  ['u04', 'anas', 'أنس الحمدي', 'ENSA مكناس', 'code', 'advanced', 'video', 'intermediate', 'online', ['1-evening', '3-evening', '5-evening', '6-afternoon'], 8, 42, 9, 12, 'مطور ويب، كنخدم على مشاريع صغيرة. باغي نتعلم المونتاج باش نوثّق المشاريع ديالي.'],
  ['u05', 'khadija', 'خديجة بناني', 'كلية العلوم بمكناس', 'math', 'advanced', 'english', 'beginner', 'onsite', ['1-afternoon', '2-afternoon', '4-morning'], 5, 38, 8, 10, 'كنقرا رياضيات، كنعطي دعم فـ التحليل والجبر. باغية نتعلم الإنجليزية للأبحاث.'],
  ['u06', 'omar', 'عمر الفاسي', 'EST مكناس', 'video', 'advanced', 'design', 'beginner', 'both', ['0-evening', '2-evening', '6-evening'], 3, 29, 6, 7, 'كنمونت فيديوهات للمشاريع والتخرج. باغي نتعلم أساسيات التصميم.'],
  ['u07', 'hajar', 'هاجر زروال', 'ENCG مكناس', 'marketing', 'advanced', 'french', 'beginner', 'both', ['1-morning', '3-afternoon', '5-morning'], 7, 35, 8, 9, 'كنخدم فالتسويق الرقمي، باغية نحسّن الفرنسية ديالي للمقابلات.'],
  ['u08', 'mehdi', 'مهدي العمراني', 'كلية العلوم بمكناس', 'english', 'intermediate', 'math', 'beginner', 'online', ['2-evening', '4-evening', '6-morning'], 1, 19, 4, 4, 'طالب ماستر، كنعطي محادثة إنجليزية. باغي نرجع للرياضيات.'],
  ['u09', 'imane', 'إيمان الرشيدي', 'كلية الآداب والعلوم الإنسانية', 'design', 'intermediate', 'video', 'beginner', 'both', ['1-afternoon', '3-morning', '6-afternoon'], 2, 22, 5, 5, 'كنصمم بلايص وشعارات صغيرة، باغية نتعلم المونتاج.'],
  ['u10', 'ayoub', 'أيوب الشرقاوي', 'EST مكناس', 'code', 'intermediate', 'english', 'beginner', 'online', ['0-morning', '3-evening', '5-afternoon'], 4, 27, 6, 6, 'كنطور تطبيقات ويب بسيطة، باغي نتعلم الإنجليزية التقنية.'],
  ['u11', 'sara', 'سارة المنصوري', 'كلية العلوم بمكناس', 'french', 'intermediate', 'math', 'beginner', 'onsite', ['1-morning', '2-afternoon', '4-afternoon'], 1, 18, 4, 3, 'كنعطي محادثة فرنسية، باغية دعم فالرياضيات.'],
  ['u12', 'reda', 'رضا بنعيسى', 'كلية العلوم بمكناس', 'math', 'advanced', 'code', 'beginner', 'both', ['1-evening', '2-evening', '6-afternoon'], 3, 31, 7, 8, 'أستاذ رياضيات سابق، كنعطي دعم للباك. كنبدا بايثون.'],
  ['u13', 'loubna', 'لبنى الحسناوي', 'ENSA مكناس', 'english', 'advanced', 'design', 'beginner', 'online', ['1-evening', '4-evening', '5-morning'], 5, 36, 8, 8, 'كنعطي محادثة إنجليزية، باغية نتعلم التصميم للواجهات.'],
  ['u14', 'hamza', 'حمزة الطاهري', 'EST مكناس', 'video', 'intermediate', 'marketing', 'beginner', 'both', ['0-afternoon', '3-morning', '5-evening'], 2, 21, 5, 4, 'كنمونت ريلز للصفحات، باغي نفهم التسويق الرقمي.'],
  ['u15', 'fatima', 'فاطمة الزهراء بلقاسم', 'كلية الآداب والعلوم الإنسانية', 'marketing', 'intermediate', 'english', 'beginner', 'onsite', ['1-afternoon', '2-morning', '4-evening'], 2, 26, 6, 5, 'كنخدم فإدارة صفحات، باغية نتعلم الإنجليزية للمحتوى.'],
  ['u16', 'karim', 'كريم السباعي', 'ENSA مكناس', 'design', 'advanced', 'french', 'beginner', 'online', ['2-evening', '4-morning', '6-evening'], 6, 39, 8, 9, 'مصمم واجهات، باغي نتعلم الفرنسية للمشاريع مع كليان أجانب.']
];

const DEMO_EVIDENCE = [
  ['u01', 'design', 'ملصق لمشروع تخرج', 'صممت ملصق A2 لمشروع تخرج فـ ENSA، من الفكرة حتى الطباعة. تعلمت التنسيق بين الصورة والنص.', '', 9],
  ['u01', 'design', 'هوية بصرية لصالون صغير', 'شعار وألوان وبطاقة زيارة لصالون فـ حمرية.', '', 26],
  ['u02', 'english', 'تسجيل محادثة إنجليزية', 'تسجيل 5 دقايق ديال محادثة مع متعلم، على موضوع الدراسة فالخارج.', '', 4],
  ['u04', 'code', 'صفحة ويب لمحل', 'صفحة HTML/CSS بسيطة لمحل فـ المدينة القديمة، فيها لائحة المنتجات والثمن.', 'https://example.com', 12],
  ['u04', 'code', 'سكريبت بايثون لتلخيص ملفات CSV', 'سكريبت كيقرا ملف CSV وكيعطي إحصائيات سريعة.', '', 21],
  ['u05', 'math', 'تمرين تحليل محلول', 'حل مفصّل لتمرين تكاملات، بخطوات واضحة للمتعلم.', '', 6],
  ['u06', 'video', 'فيديو تعريفي 60 ثانية', 'مونتاج فيديو تعريفي لمشروع طلابي، مع موسيقى ونصوص.', '', 15],
  ['u07', 'marketing', 'خطة محتوى لشهر', 'خطة نشر لصفحة إنستغرام: 12 منشور، الهاشتاغات والتوقيت.', '', 8],
  ['u09', 'design', 'شعار لمبادرة طلابية', 'شعار بسيط لمبادرة تطوعية، بثلاث نسخ.', '', 19],
  ['u12', 'math', 'ملخص دعم الباك', 'ملخص في 6 صفحات للدوال اللوغاريتمية مع تمارين.', '', 11],
  ['u13', 'english', 'تسجيل محادثة: مقابلة عمل', 'محاكاة مقابلة عمل بالإنجليزية مع تصحيح الأخطاء.', '', 3],
  ['u16', 'design', 'واجهة تطبيق توصيل', 'تصميم 4 شاشات لتطبيق توصيل، بـ Figma.', 'https://example.com', 17]
];

async function seed(env) {
  const stmts = [];
  const pass = await pbkdf2('demo-' + randomHex(6), randomHex(8), 10000);
  const salt = randomHex(8);
  DEMO_USERS.forEach(u => {
    stmts.push(env.DB.prepare(
      `INSERT OR IGNORE INTO users (id, username, name, salt, hash, city, uni, bio, teach, teach_level, learn, learn_level, mode, avail, points, rating_sum, rating_count, sessions_count, demo, created_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,?)`
    ).bind(u[0], u[1], u[2], salt, pass, 'مكناس', u[3], u[14], u[4], u[5], u[6], u[7], u[8], JSON.stringify(u[9]), u[10], u[11], u[12], u[13], new Date(Date.now() - 40 * 86400000).toISOString()));
  });
  DEMO_EVIDENCE.forEach((e, i) => {
    stmts.push(env.DB.prepare(
      `INSERT OR IGNORE INTO evidence (id, user_id, session_id, skill, title, body, link, created_at) VALUES (?,?,?,?,?,?,?,?)`
    ).bind('ev' + (i + 1), e[0], null, e[1], e[2], e[3], e[4] || '', new Date(Date.now() - e[5] * 86400000).toISOString()));
  });
  /* حصص منجزة بين الحسابات التجريبية */
  const pairs = [
    ['u01', 'u02', 'english', 'online', 'swap'], ['u02', 'u04', 'code', 'online', 'point'],
    ['u05', 'u12', 'math', 'onsite', 'swap'], ['u04', 'u06', 'video', 'online', 'point'],
    ['u07', 'u03', 'french', 'online', 'swap'], ['u09', 'u01', 'design', 'onsite', 'point'],
    ['u13', 'u08', 'english', 'online', 'swap'], ['u16', 'u07', 'marketing', 'online', 'point']
  ];
  pairs.forEach((p, i) => {
    stmts.push(env.DB.prepare(
      `INSERT OR IGNORE INTO sessions (id, teacher_id, learner_id, skill, mode, when_at, pay, status, created_at, completed_at)
       VALUES (?,?,?,?,?,?,?,?,?,?)`
    ).bind('s' + (i + 1), p[0], p[1], p[2], p[3], new Date(Date.now() - (20 - i) * 86400000).toISOString(), p[4], 'completed', new Date(Date.now() - (21 - i) * 86400000).toISOString(), new Date(Date.now() - (20 - i) * 86400000).toISOString()));
  });
  /* تقييمات */
  const ratings = [
    ['s1', 'u02', 'u01', 5, 'شرح واضح وصبر، تعلمت نكتب بريد مهني بالإنجليزية.'],
    ['s1', 'u01', 'u02', 5, 'متعلم مجتهد، والأسئلة ديالو دقيقة.'],
    ['s2', 'u04', 'u02', 5, 'بدا معايا من الصفر، ودابا كنكتب سكريبتات صغيرة.'],
    ['s3', 'u12', 'u05', 5, 'طريقة سهلة فالتكاملات، تمرينات كافية.'],
    ['s4', 'u06', 'u04', 4, 'تعلمت القص والانتقالات، باقي الصوت.'],
    ['s5', 'u03', 'u07', 5, 'محادثة فرنسية بلا حكم، وكنصحح ليا فالحين.'],
    ['s6', 'u01', 'u09', 4, 'أساسيات التصميم واضحة، عطاتني تمارين عملية.'],
    ['s7', 'u08', 'u13', 5, 'جو مريح، وكنهضر بثقة أكبر.'],
    ['s8', 'u07', 'u16', 5, 'خطة المحتوى ديالي ولات واضحة.'],
    ['s2', 'u02', 'u04', 5, 'مطور متمكن، وفّى بالوقت.']
  ];
  ratings.forEach((r, i) => {
    stmts.push(env.DB.prepare(
      `INSERT OR IGNORE INTO ratings (id, session_id, rater_id, ratee_id, stars, comment, created_at) VALUES (?,?,?,?,?,?,?)`
    ).bind('r' + (i + 1), r[0], r[1], r[2], r[3], r[4], new Date(Date.now() - (18 - i) * 86400000).toISOString()));
  });
  /* محادثات تجريبية */
  stmts.push(env.DB.prepare(`INSERT OR IGNORE INTO threads (id, a_id, b_id, created_at, last_at) VALUES (?,?,?,?,?)`)
    .bind('t1', 'u01', 'u02', new Date(Date.now() - 5 * 86400000).toISOString(), new Date(Date.now() - 4 * 86400000).toISOString()));
  const msgs = [
    ['m1', 't1', 'u01', 'سلام ياسين، شفت بروفايلك. واش مازال متاح تبدل الإنجليزية مقابل التصميم؟', 5],
    ['m2', 't1', 'u02', 'وعليكم السلام سلمى، إيه متاح. نبداو هاد السيمانة؟', 4]
  ];
  msgs.forEach(m => {
    stmts.push(env.DB.prepare(`INSERT OR IGNORE INTO messages (id, thread_id, sender_id, body, created_at) VALUES (?,?,?,?,?)`)
      .bind(m[0], m[1], m[2], m[3], new Date(Date.now() - m[4] * 86400000).toISOString()));
  });
  await env.DB.batch(stmts);
}


/* ===== بدّلني — مسارات الـAPI ===== */

function publicUser(u, extra) {
  const rating = u.rating_count ? u.rating_sum / u.rating_count : 0;
  return Object.assign({
    id: u.id, name: u.name, city: u.city, uni: u.uni, bio: u.bio || '',
    teach: u.teach, teachLevel: u.teach_level, learn: u.learn, learnLevel: u.learn_level,
    mode: u.mode, avail: parseJSON(u.avail, []), points: u.points,
    rating: Math.round(rating * 10) / 10, ratingCount: u.rating_count,
    sessions: u.sessions_count, demo: !!u.demo
  }, extra || {});
}

async function currentUser(req, env) {
  const raw = cookieGet(req, 'bd');
  if (!raw) return null;
  const parts = raw.split('.');
  if (parts.length !== 3) return null;
  const [uid, exp, sig] = parts;
  if (Number(exp) < Date.now()) return null;
  const secretRow = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind('secret').first();
  if (!secretRow) return null;
  const good = await hmac(secretRow.v, uid + '.' + exp);
  if (good !== sig) return null;
  return await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(uid).first();
}

async function makeCookie(env, uid) {
  const secretRow = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind('secret').first();
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 60;
  const sig = await hmac(secretRow.v, uid + '.' + exp);
  return `bd=${uid}.${exp}.${sig}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 60}; Secure`;
}

function overlap(a, b) {
  const set = new Set(a || []);
  return (b || []).filter(x => set.has(x)).length;
}
function modeCompat(a, b) {
  if (a === 'both' || b === 'both') return true;
  return a === b;
}

function scoreMatch(me, other) {
  let score = 0;
  const direct = me.teach === other.learn && me.learn === other.teach;
  const teachesWhatIWant = other.teach === me.learn;
  const wantsWhatITeach = other.learn === me.teach;
  if (!teachesWhatIWant && !direct) return null;
  if (direct) score += 55;
  else score += 30;
  if (wantsWhatITeach) score += 12;
  if (me.city && other.city && me.city === other.city) score += 14;
  if (modeCompat(me.mode, other.mode)) score += 8;
  const ov = overlap(me.avail, other.avail);
  score += Math.min(ov, 4) * 4;
  const levels = { beginner: 1, intermediate: 2, advanced: 3 };
  if ((levels[other.teach_level] || 2) > (levels[me.learn_level] || 1)) score += 4;
  if (other.rating_count >= 3 && other.rating_sum / other.rating_count >= 4.5) score += 3;
  let reason;
  if (direct) reason = `تبادل مباشر: يُعلّمك ${skillLabel(other.teach)} ويتعلّم منك ${skillLabel(me.teach)}.`;
  else if (wantsWhatITeach) reason = `يُتقن ${skillLabel(other.teach)} ويريد ${skillLabel(other.learn)} — وهي مهارتك.`;
  else reason = `يُتقن ${skillLabel(other.teach)}، ويمكنك الحجز معه بنقطة.`;
  if (ov > 0) reason += ` ولديكما ${ov} وقت مشترك.`;
  return { score, direct, reason };
}
function skillLabel(id) {
  const s = SKILLS.find(x => x.id === id);
  return s ? s.name : (id || '');
}

async function listMatches(env, me, limit) {
  const { results } = await env.DB.prepare('SELECT * FROM users WHERE id != ? LIMIT 400').bind(me.id).all();
  const mine = publicUser(me);
  const scored = [];
  for (const row of results) {
    const o = publicUser(row);
    const m = scoreMatch(mine, o);
    if (m) scored.push({ person: o, score: m.score, direct: m.direct, reason: m.reason });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit || 12);
}

async function handleApi(req, env, url) {
  await ensureSchema(env);
  const path = url.pathname.replace(/^\/api/, '');
  const method = req.method;
  let body = {};
  if (method === 'POST' || method === 'PUT') {
    try { body = await req.json(); } catch (e) { body = {}; }
  }
  const me = await currentUser(req, env);

  /* ---------- bootstrap ---------- */
  if (path === '/bootstrap') {
    const out = { me: me ? publicUser(me) : null, skills: SKILLS, counts: { unread: 0, requests: 0 } };
    if (url.searchParams.get('home')) {
      const c = await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first();
      const s = await env.DB.prepare('SELECT COUNT(*) AS n FROM sessions WHERE status = ?').bind('completed').first();
      const e = await env.DB.prepare('SELECT COUNT(*) AS n FROM evidence').first();
      out.stats = { members: c.n, sessions: s.n, evidence: e.n };
      const { results: counts } = await env.DB.prepare('SELECT teach AS id, COUNT(*) AS n FROM users GROUP BY teach').all();
      out.skillCounts = {};
      counts.forEach(r => { out.skillCounts[r.id] = r.n; });
      const { results: featured } = await env.DB.prepare('SELECT * FROM users ORDER BY rating_count DESC, sessions_count DESC LIMIT 6').all();
      out.featured = featured.map(u => publicUser(u));
      if (me) out.matchPreview = await listMatches(env, me, 4);
    }
    if (me) {
      const un = await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM messages m JOIN threads t ON t.id = m.thread_id
         LEFT JOIN reads r ON r.thread_id = m.thread_id AND r.user_id = ?
         WHERE (t.a_id = ? OR t.b_id = ?) AND m.sender_id != ? AND (r.last_at IS NULL OR m.created_at > r.last_at)`
      ).bind(me.id, me.id, me.id, me.id).first();
      const pr = await env.DB.prepare('SELECT COUNT(*) AS n FROM requests WHERE to_id = ? AND status = ?').bind(me.id, 'pending').first();
      out.counts = { unread: un.n, requests: pr.n };
    }
    return json(out);
  }

  /* ---------- auth ---------- */
  if (path === '/signup' && method === 'POST') {
    const name = String(body.name || '').trim();
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (name.length < 3) return bad('الاسم قصير جدًا.');
    if (!/^[a-z0-9_.-]{3,24}$/.test(username)) return bad('اسم المستخدم يجب أن يتكون من حروف لاتينية وأرقام (3 على الأقل).');
    if (password.length < 6) return bad('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
    if (!SKILLS.find(s => s.id === body.teach) || !SKILLS.find(s => s.id === body.learn)) return bad('اختر مهارة صحيحة.');
    if (body.teach === body.learn) return bad('اختر مهارتين مختلفتين.');
    const exists = await env.DB.prepare('SELECT id FROM users WHERE username = ?').bind(username).first();
    if (exists) return bad('اسم المستخدم مستعمل، اختر آخر.', 409);
    const salt = randomHex(16);
    const hash = await pbkdf2(password, salt, 10000);
    const id = rid('u');
    await env.DB.prepare(
      `INSERT INTO users (id, username, name, salt, hash, city, uni, bio, teach, teach_level, learn, learn_level, mode, avail, points, rating_sum, rating_count, sessions_count, demo, created_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,0,0,0,0,?)`
    ).bind(id, username, name, salt, hash, body.city || 'مكناس', body.uni || '', '',
      body.teach, body.teachLevel || 'intermediate', body.learn, body.learnLevel || 'beginner',
      body.mode || 'both', JSON.stringify(body.avail || []), nowISO()).run();
    const cookie = await makeCookie(env, id);
    const row = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first();
    return json({ me: publicUser(row) }, 200, { 'set-cookie': cookie });
  }

  if (path === '/login' && method === 'POST') {
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    const u = await env.DB.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
    if (!u) return bad('اسم المستخدم أو كلمة المرور غير صحيحة.', 401);
    const hash = await pbkdf2(password, u.salt, 10000);
    if (hash !== u.hash) return bad('اسم المستخدم أو كلمة المرور غير صحيحة.', 401);
    const cookie = await makeCookie(env, u.id);
    return json({ me: publicUser(u) }, 200, { 'set-cookie': cookie });
  }

  if (path === '/logout' && method === 'POST') {
    return json({ ok: true }, 200, { 'set-cookie': 'bd=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' });
  }

  /* ---------- people ---------- */
  if (path === '/people' && method === 'GET') {
    const q = (url.searchParams.get('q') || '').trim();
    const skill = url.searchParams.get('skill') || '';
    let sql = 'SELECT * FROM users WHERE 1=1';
    const args = [];
    if (skill) { sql += ' AND (teach = ? OR learn = ?)'; args.push(skill, skill); }
    if (q) { sql += ' AND (name LIKE ? OR city LIKE ? OR uni LIKE ?)'; args.push('%' + q + '%', '%' + q + '%', '%' + q + '%'); }
    sql += ' ORDER BY rating_count DESC, sessions_count DESC LIMIT 40';
    const { results } = await env.DB.prepare(sql).bind(...args).all();
    return json({ people: results.map(u => publicUser(u)) });
  }

  const personMatch = path.match(/^\/people\/([\w-]+)$/);
  if (personMatch && method === 'GET') {
    const u = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(personMatch[1]).first();
    if (!u) return bad('لم نجد هذا العضو.', 404);
    const { results: evidence } = await env.DB.prepare(
      'SELECT id, skill, title, body, link, created_at FROM evidence WHERE user_id = ? ORDER BY created_at DESC LIMIT 20'
    ).bind(u.id).all();
    const { results: reviews } = await env.DB.prepare(
      `SELECT r.stars, r.comment, r.created_at, u.name AS rater_name
       FROM ratings r JOIN users u ON u.id = r.rater_id WHERE r.ratee_id = ? ORDER BY r.created_at DESC LIMIT 12`
    ).bind(u.id).all();
    return json({
      person: publicUser(u),
      evidence: evidence.map(e => ({ id: e.id, skill: e.skill, title: e.title, body: e.body, link: e.link, createdAt: e.created_at })),
      reviews: reviews.map(r => ({ stars: r.stars, comment: r.comment, createdAt: r.created_at, raterName: r.rater_name }))
    });
  }

  if (path === '/matches' && method === 'GET') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    return json({ matches: await listMatches(env, me, 20) });
  }

  /* ---------- profile ---------- */
  if (path === '/profile' && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    if (body.teach === body.learn) return bad('اختر مهارتين مختلفتين.');
    await env.DB.prepare(
      `UPDATE users SET name = ?, city = ?, uni = ?, bio = ?, teach = ?, teach_level = ?, learn = ?, learn_level = ?, mode = ?, avail = ? WHERE id = ?`
    ).bind(
      String(body.name || me.name).trim(), body.city || me.city, body.uni || me.uni, String(body.bio || '').slice(0, 400),
      body.teach || me.teach, body.teachLevel || me.teach_level, body.learn || me.learn, body.learnLevel || me.learn_level,
      body.mode || me.mode, JSON.stringify(body.avail || []), me.id
    ).run();
    const row = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(me.id).first();
    return json({ me: publicUser(row) });
  }

  /* ---------- requests ---------- */
  if (path === '/requests' && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const to = String(body.to || '');
    if (to === me.id) return bad('لا يمكنك إرسال طلب لنفسك.');
    const other = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(to).first();
    if (!other) return bad('العضو غير موجود.', 404);
    const dup = await env.DB.prepare('SELECT id FROM requests WHERE from_id = ? AND to_id = ? AND status = ?').bind(me.id, to, 'pending').first();
    if (dup) return bad('لديك طلب قيد الانتظار عند هذا العضو.', 409);
    const thread = await ensureThread(env, me.id, to);
    const id = rid('rq');
    await env.DB.prepare(
      `INSERT INTO requests (id, from_id, to_id, skill, my_skill, message, status, thread_id, created_at) VALUES (?,?,?,?,?,?,?,?,?)`
    ).bind(id, me.id, to, other.teach, me.teach, String(body.message || '').slice(0, 500), 'pending', thread, nowISO()).run();
    if (body.message) {
      await env.DB.prepare('INSERT INTO messages (id, thread_id, sender_id, body, created_at) VALUES (?,?,?,?,?)')
        .bind(rid('ms'), thread, me.id, String(body.message).slice(0, 500), nowISO()).run();
      await env.DB.prepare('UPDATE threads SET last_at = ? WHERE id = ?').bind(nowISO(), thread).run();
    }
    return json({ ok: true, threadId: thread });
  }

  if (path === '/requests' && method === 'GET') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const { results: inc } = await env.DB.prepare(
      `SELECT r.*, u.name AS p_name, u.city AS p_city, u.uni AS p_uni, u.demo AS p_demo, u.teach AS p_teach, u.learn AS p_learn, u.mode AS p_mode, u.avail AS p_avail, u.points AS p_points, u.rating_sum AS p_rs, u.rating_count AS p_rc, u.sessions_count AS p_sc
       FROM requests r JOIN users u ON u.id = r.from_id WHERE r.to_id = ? ORDER BY r.created_at DESC LIMIT 30`
    ).bind(me.id).all();
    const { results: out } = await env.DB.prepare(
      `SELECT r.*, u.name AS p_name, u.city AS p_city, u.uni AS p_uni, u.demo AS p_demo, u.teach AS p_teach, u.learn AS p_learn, u.mode AS p_mode, u.avail AS p_avail, u.points AS p_points, u.rating_sum AS p_rs, u.rating_count AS p_rc, u.sessions_count AS p_sc
       FROM requests r JOIN users u ON u.id = r.to_id WHERE r.from_id = ? ORDER BY r.created_at DESC LIMIT 30`
    ).bind(me.id).all();
    const map = (r, incoming) => ({
      id: r.id, status: r.status, message: r.message, skill: r.skill, mySkill: r.my_skill,
      createdAt: r.created_at, threadId: r.thread_id,
      person: {
        id: incoming ? r.from_id : r.to_id,
        name: r.p_name, city: r.p_city, uni: r.p_uni, demo: r.p_demo, teach: r.p_teach, learn: r.p_learn,
        mode: r.p_mode, avail: parseJSON(r.p_avail, []), points: r.p_points,
        rating: r.p_rc ? Math.round((r.p_rs / r.p_rc) * 10) / 10 : 0, ratingCount: r.p_rc, sessions: r.p_sc
      }
    });
    return json({ incoming: inc.map(r => map(r, true)), outgoing: out.map(r => map(r, false)) });
  }

  const reqRespond = path.match(/^\/requests\/([\w-]+)\/respond$/);
  if (reqRespond && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const r = await env.DB.prepare('SELECT * FROM requests WHERE id = ?').bind(reqRespond[1]).first();
    if (!r) return bad('الطلب غير موجود.', 404);
    if (r.to_id !== me.id) return bad('هذا الطلب ليس لك.', 403);
    if (r.status !== 'pending') return bad('تمت معالجة هذا الطلب من قبل.');
    const status = body.accept ? 'accepted' : 'declined';
    await env.DB.prepare('UPDATE requests SET status = ? WHERE id = ?').bind(status, r.id).run();
    const msg = body.accept
      ? 'قبلت طلب التبادل. نقدرو نحددو حصة من صفحة الحصص.'
      : 'سمح ليا، ما نقدرش دابا. نتمنى نلقاو فرصة أخرى.';
    await env.DB.prepare('INSERT INTO messages (id, thread_id, sender_id, body, created_at) VALUES (?,?,?,?,?)')
      .bind(rid('ms'), r.thread_id, me.id, msg, nowISO()).run();
    await env.DB.prepare('UPDATE threads SET last_at = ? WHERE id = ?').bind(nowISO(), r.thread_id).run();
    return json({ ok: true, status });
  }

  /* ---------- sessions ---------- */
  if (path === '/sessions' && method === 'GET') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const { results } = await env.DB.prepare(
      `SELECT s.*, t.name AS t_name, t.city AS t_city, t.demo AS t_demo, t.teach AS t_teach, t.learn AS t_learn, t.mode AS t_mode, t.avail AS t_avail, t.points AS t_points, t.rating_sum AS t_rs, t.rating_count AS t_rc, t.sessions_count AS t_sc,
              l.name AS l_name, l.city AS l_city, l.demo AS l_demo, l.teach AS l_teach, l.learn AS l_learn, l.mode AS l_mode, l.avail AS l_avail, l.points AS l_points, l.rating_sum AS l_rs, l.rating_count AS l_rc, l.sessions_count AS l_sc
       FROM sessions s JOIN users t ON t.id = s.teacher_id JOIN users l ON l.id = s.learner_id
       WHERE s.teacher_id = ? OR s.learner_id = ? ORDER BY s.when_at DESC LIMIT 60`
    ).bind(me.id, me.id).all();
    const { results: myRatings } = await env.DB.prepare('SELECT session_id, stars FROM ratings WHERE rater_id = ?').bind(me.id).all();
    const ratingMap = {};
    myRatings.forEach(r => { ratingMap[r.session_id] = r.stars; });
    const shaped = results.map(s => {
      const isTeacher = s.teacher_id === me.id;
      const other = isTeacher
        ? { id: s.learner_id, name: s.l_name, city: s.l_city, demo: s.l_demo, teach: s.l_teach, learn: s.l_learn, mode: s.l_mode, avail: parseJSON(s.l_avail, []), points: s.l_points, rating: s.l_rc ? s.l_rs / s.l_rc : 0, ratingCount: s.l_rc, sessions: s.l_sc }
        : { id: s.teacher_id, name: s.t_name, city: s.t_city, demo: s.t_demo, teach: s.t_teach, learn: s.t_learn, mode: s.t_mode, avail: parseJSON(s.t_avail, []), points: s.t_points, rating: s.t_rc ? s.t_rs / s.t_rc : 0, ratingCount: s.t_rc, sessions: s.t_sc };
      return {
        id: s.id, skill: s.skill, mode: s.mode, whenAt: s.when_at, pay: s.pay, status: s.status,
        role: isTeacher ? 'teacher' : 'learner', other, myRating: ratingMap[s.id] || null
      };
    });
    const now = Date.now();
    const upcoming = shaped.filter(s => s.status === 'scheduled' && new Date(s.whenAt).getTime() > now - 3600000);
    const past = shaped.filter(s => !(s.status === 'scheduled' && new Date(s.whenAt).getTime() > now - 3600000));
    return json({ upcoming, past });
  }

  if (path === '/sessions' && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const teacher = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(String(body.teacher || '')).first();
    if (!teacher) return bad('الأستاذ غير موجود.', 404);
    if (teacher.id === me.id) return bad('لا يمكنك حجز حصة مع نفسك.');
    const when = String(body.when || '');
    const whenDate = new Date(when);
    if (isNaN(whenDate.getTime())) return bad('الوقت غير صحيح.');
    if (whenDate.getTime() < Date.now() - 60000) return bad('هذا الوقت قد فات، اختر وقتًا جديدًا.');
    const mode = ['online', 'onsite'].includes(body.mode) ? body.mode : 'online';
    const pay = body.pay === 'swap' ? 'swap' : 'point';
    if (pay === 'point') {
      const res = await env.DB.prepare('UPDATE users SET points = points - 1 WHERE id = ? AND points >= 1').bind(me.id).run();
      const changed = res.meta && res.meta.changes ? res.meta.changes : 0;
      if (!changed) return bad('لا تملك نقاطًا كافية. علّم شي حد ساعة باش تربح نقطة.', 402);
    }
    const id = rid('ss');
    await env.DB.prepare(
      `INSERT INTO sessions (id, teacher_id, learner_id, skill, mode, when_at, pay, status, created_at) VALUES (?,?,?,?,?,?,?,?,?)`
    ).bind(id, teacher.id, me.id, body.skill || teacher.teach, mode, whenDate.toISOString(), pay, 'scheduled', nowISO()).run();
    const thread = await ensureThread(env, me.id, teacher.id);
    const whenTxt = whenDate.toISOString();
    await env.DB.prepare('INSERT INTO messages (id, thread_id, sender_id, body, created_at) VALUES (?,?,?,?,?)')
      .bind(rid('ms'), thread, me.id, `حجزت حصة ${skillLabel(body.skill || teacher.teach)} معاك. الوقت: ${whenTxt.slice(0, 10)} ${whenTxt.slice(11, 16)} (${mode === 'online' ? 'أونلاين' : 'حضوري'}).`, nowISO()).run();
    await env.DB.prepare('UPDATE threads SET last_at = ? WHERE id = ?').bind(nowISO(), thread).run();
    return json({ ok: true, id, threadId: thread });
  }

  const sessAction = path.match(/^\/sessions\/([\w-]+)\/(complete|cancel|rate)$/);
  if (sessAction && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const s = await env.DB.prepare('SELECT * FROM sessions WHERE id = ?').bind(sessAction[1]).first();
    if (!s) return bad('الحصة غير موجودة.', 404);
    if (s.teacher_id !== me.id && s.learner_id !== me.id) return bad('هذه الحصة ليست لك.', 403);
    const action = sessAction[2];
    if (action === 'complete') {
      if (s.status !== 'scheduled') return bad('الحصة مسجّلة بالفعل.');
      await env.DB.prepare('UPDATE sessions SET status = ?, completed_at = ? WHERE id = ?').bind('completed', nowISO(), s.id).run();
      await env.DB.prepare('UPDATE users SET sessions_count = sessions_count + 1 WHERE id IN (?, ?)').bind(s.teacher_id, s.learner_id).run();
      if (s.pay === 'point') {
        await env.DB.prepare('UPDATE users SET points = points + 1 WHERE id = ?').bind(s.teacher_id).run();
      }
      return json({ ok: true });
    }
    if (action === 'cancel') {
      if (s.status !== 'scheduled') return bad('لا يمكن إلغاء حصة مسجّلة.');
      await env.DB.prepare('UPDATE sessions SET status = ? WHERE id = ?').bind('cancelled', s.id).run();
      if (s.pay === 'point') {
        await env.DB.prepare('UPDATE users SET points = points + 1 WHERE id = ?').bind(s.learner_id).run();
      }
      return json({ ok: true });
    }
    if (action === 'rate') {
      if (s.status !== 'completed') return bad('يُفتح التقييم بعد إتمام الحصة.');
      const existing = await env.DB.prepare('SELECT id FROM ratings WHERE session_id = ? AND rater_id = ?').bind(s.id, me.id).first();
      if (existing) return bad('قيّمت هذه الحصة من قبل.');
      const starsN = Math.max(1, Math.min(5, Number(body.stars) || 5));
      const ratee = s.teacher_id === me.id ? s.learner_id : s.teacher_id;
      await env.DB.prepare('INSERT INTO ratings (id, session_id, rater_id, ratee_id, stars, comment, created_at) VALUES (?,?,?,?,?,?,?)')
        .bind(rid('rt'), s.id, me.id, ratee, starsN, String(body.comment || '').slice(0, 400), nowISO()).run();
      await env.DB.prepare('UPDATE users SET rating_sum = rating_sum + ?, rating_count = rating_count + 1 WHERE id = ?').bind(starsN, ratee).run();
      return json({ ok: true });
    }
  }

  /* ---------- evidence ---------- */
  if (path === '/evidence' && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const s = await env.DB.prepare('SELECT * FROM sessions WHERE id = ?').bind(String(body.session || '')).first();
    if (!s) return bad('الحصة غير موجودة.', 404);
    if (s.learner_id !== me.id) return bad('الدليل يُنشر من طرف المتعلم.');
    if (s.status !== 'completed') return bad('انشر الدليل بعد إتمام الحصة.');
    const title = String(body.title || '').trim();
    if (title.length < 3) return bad('اكتب عنوانًا للدليل.');
    const link = String(body.link || '').trim();
    if (link && !/^https?:\/\/\S+$/i.test(link)) return bad('يجب أن يبدأ الرابط بـ https://');
    await env.DB.prepare('INSERT INTO evidence (id, user_id, session_id, skill, title, body, link, created_at) VALUES (?,?,?,?,?,?,?,?)')
      .bind(rid('ev'), me.id, s.id, s.skill, title.slice(0, 120), String(body.body || '').slice(0, 800), link, nowISO()).run();
    return json({ ok: true });
  }

  /* ---------- threads ---------- */
  if (path === '/threads' && method === 'GET') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const { results } = await env.DB.prepare(
      `SELECT t.*, 
        (SELECT body FROM messages WHERE thread_id = t.id ORDER BY created_at DESC LIMIT 1) AS last_body,
        (SELECT COUNT(*) FROM messages m LEFT JOIN reads r ON r.thread_id = m.thread_id AND r.user_id = ?
           WHERE m.thread_id = t.id AND m.sender_id != ? AND (r.last_at IS NULL OR m.created_at > r.last_at)) AS unread
       FROM threads t WHERE t.a_id = ? OR t.b_id = ? ORDER BY t.last_at DESC LIMIT 40`
    ).bind(me.id, me.id, me.id, me.id).all();
    const ids = results.map(t => (t.a_id === me.id ? t.b_id : t.a_id));
    let others = {};
    if (ids.length) {
      const qs = ids.map(() => '?').join(',');
      const { results: us } = await env.DB.prepare(`SELECT * FROM users WHERE id IN (${qs})`).bind(...ids).all();
      us.forEach(u => { others[u.id] = publicUser(u); });
    }
    const threads = results.map(t => {
      const oid = t.a_id === me.id ? t.b_id : t.a_id;
      return { id: t.id, lastAt: t.last_at, last: t.last_body || '', unread: t.unread > 0, other: others[oid] || { id: oid, name: 'عضو' } };
    });
    return json({ threads });
  }

  if (path === '/threads' && method === 'POST') {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const to = String(body.to || '');
    if (!to || to === me.id) return bad('العضو غير صحيح.');
    const other = await env.DB.prepare('SELECT id FROM users WHERE id = ?').bind(to).first();
    if (!other) return bad('العضو غير موجود.', 404);
    const threadId = await ensureThread(env, me.id, to);
    return json({ threadId });
  }

  const threadGet = path.match(/^\/threads\/([\w-]+)$/);
  if (threadGet && (method === 'GET' || method === 'POST')) {
    if (!me) return bad('يجب تسجيل الدخول.', 401);
    const t = await env.DB.prepare('SELECT * FROM threads WHERE id = ?').bind(threadGet[1]).first();
    if (!t) return bad('المحادثة غير موجودة.', 404);
    if (t.a_id !== me.id && t.b_id !== me.id) return bad('هذه المحادثة ليست لك.', 403);
    const oid = t.a_id === me.id ? t.b_id : t.a_id;
    if (method === 'POST') {
      const b = String(body.body || '').trim();
      if (!b) return bad('الرسالة فارغة.');
      await env.DB.prepare('INSERT INTO messages (id, thread_id, sender_id, body, created_at) VALUES (?,?,?,?,?)')
        .bind(rid('ms'), t.id, me.id, b.slice(0, 1000), nowISO()).run();
      await env.DB.prepare('UPDATE threads SET last_at = ? WHERE id = ?').bind(nowISO(), t.id).run();
      await env.DB.prepare('INSERT OR REPLACE INTO reads (thread_id, user_id, last_at) VALUES (?,?,?)').bind(t.id, me.id, nowISO()).run();
    }
    const { results: msgs } = await env.DB.prepare('SELECT * FROM messages WHERE thread_id = ? ORDER BY created_at ASC LIMIT 200').bind(t.id).all();
    if (method === 'GET') {
      await env.DB.prepare('INSERT OR REPLACE INTO reads (thread_id, user_id, last_at) VALUES (?,?,?)').bind(t.id, me.id, nowISO()).run();
    }
    const other = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(oid).first();
    return json({
      thread: { id: t.id, other: publicUser(other) },
      messages: msgs.map(m => ({ id: m.id, body: m.body, mine: m.sender_id === me.id, createdAt: m.created_at }))
    });
  }

  return bad('المسار غير موجود.', 404);
}

async function ensureThread(env, a, b) {
  const found = await env.DB.prepare(
    'SELECT id FROM threads WHERE (a_id = ? AND b_id = ?) OR (a_id = ? AND b_id = ?)'
  ).bind(a, b, b, a).first();
  if (found) return found.id;
  const id = rid('th');
  await env.DB.prepare('INSERT INTO threads (id, a_id, b_id, created_at, last_at) VALUES (?,?,?,?,?)')
    .bind(id, a, b, nowISO(), nowISO()).run();
  return id;
}


/* ===== بدّلني — نقطة الدخول ===== */
function htmlResponse(html, status) {
  return new Response(html, {
    status: status || 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'x-frame-options': 'SAMEORIGIN'
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env, url);
      } catch (e) {
        console.error('api error', e && e.stack || e);
        return json({ error: 'حدث خطأ في الخادم، حاول بعد قليل.', detail: String((e && (e.stack || e.message)) || e).slice(0, 500) }, 500);
      }
    }

    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }

    if (url.pathname === '/health') {
      return json({ ok: true, app: 'baddelni' });
    }

    /* كلشي باقي كيرجع التطبيق (SPA) */
    return htmlResponse(APP_HTML);
  }
};
