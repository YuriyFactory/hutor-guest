(() => {
  "use strict";
  const app = document.getElementById("app");
  const dialog = document.getElementById("wifi-dialog");
  const $ = id => document.getElementById(id);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  const badge = () => CONTENT.demo
    ? '<span class="badge"><span aria-hidden="true">●</span> Пример текста — заменим на ваш</span>'
    : "";

  $("wifi-network").textContent = CONTENT.wifi.name;
  $("sheet-network").textContent = CONTENT.wifi.name;
  $("sheet-password").textContent = CONTENT.wifi.password;
  $("wifi-demo").hidden = !CONTENT.demo;

  const illustration = `
    <svg class="scene" viewBox="0 0 360 170" role="img" aria-label="Уютный загородный дом среди зимних елей">
      <circle cx="279" cy="42" r="25" fill="var(--sun)"/>
      <path d="M0 136Q80 91 171 126T360 111V170H0Z" fill="var(--hill-back)"/>
      <g fill="var(--tree)">
        <path d="M42 48 19 83h12L10 111h17L8 137h68L57 111h16L53 83h13Z"/>
        <path d="M309 65 290 94h10l-19 25h13l-17 23h64l-18-23h14l-18-25h10Z"/>
        <path d="M88 88 73 111h9L68 132h10l-12 19h44l-12-19h10L93 111h9Z" opacity=".7"/>
      </g>
      <path d="M211 45h16v37h-16z" fill="var(--roof)"/>
      <path d="M119 87 181 39l65 48v62h-127Z" fill="var(--house)"/>
      <path d="M106 88 181 28l77 61-10 11-67-55-68 55Z" fill="var(--roof)"/>
      <path d="M107 86 181 27l76 60" fill="none" stroke="var(--snow)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M169 149v-39a12 12 0 0 1 24 0v39Z" fill="var(--roof)"/>
      <circle cx="187" cy="128" r="2" fill="var(--sun)"/>
      <g fill="var(--sun)" stroke="var(--roof)" stroke-width="3">
        <rect x="133" y="94" width="25" height="27" rx="3"/>
        <rect x="207" y="94" width="25" height="27" rx="3"/>
        <circle cx="181" cy="76" r="9"/>
      </g>
      <path d="M145.5 94v27M133 107h25M219.5 94v27M207 107h25" stroke="var(--roof)" stroke-width="2"/>
      <path d="M0 145Q91 129 180 149T360 139V170H0Z" fill="var(--hill)"/>
      <path d="M171 150h22l20 20h-63Z" fill="var(--path)"/>
      <g fill="var(--snowflake)"><circle cx="28" cy="27" r="3"/><circle cx="105" cy="20" r="2.5"/><circle cx="327" cy="18" r="2"/><circle cx="236" cy="20" r="2"/><circle cx="342" cy="87" r="3"/><circle cx="12" cy="75" r="2"/><circle cx="267" cy="91" r="2.5"/><circle cx="77" cy="49" r="2"/></g>
    </svg>`;

  function start() {
    document.body.dataset.view = "start";
    document.title = "Встреча Нового года 2027";
    app.innerHTML = `
      <section class="welcome">
        <div class="eyebrow">🎄 Новый год на Хуторе</div>
        <div class="scene-wrap sharzh"><img src="./welcome.jpg" alt="Мы все за новогодним столом"></div>
        <h1>Хутор</h1>
        <p class="welcome-text">Друзья, как здорово встречать Новый год вместе!<br>Пара секунд — и ты знаешь, как комфортно встретить Новый год!</p>
        <p class="choose">Выбирай свой вариант</p>
        <div class="choices">
          <a class="choice choice-him" href="#him">
            <span class="choice-icon" aria-hidden="true">😎</span>
            <span class="choice-copy"><strong>Ты же пацан?</strong><small>Советы для своих парней</small></span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>
          <a class="choice choice-her" href="#her">
            <span class="choice-icon" aria-hidden="true">🌸</span>
            <span class="choice-copy"><strong>Вы хрупкая леди?</strong><small>Советы для прекрасных дам</small></span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>
        </div>
        <p class="start-note">Внутри — несколько дружеских советов.<br>Обо всём остальном расскажем сами.</p>
        ${CONTENT.demo ? '<div class="start-badge">' + badge() + '</div>' : ""}
      </section>`;
  }

  function card(item) {
    return `<details class="card">
      <summary><span class="card-icon" aria-hidden="true">${esc(item.icon)}</span>
      <span class="card-title">${esc(item.title)}</span>
      <span class="chevron" aria-hidden="true"></span></summary>
      <div class="card-body">${esc(item.text)}</div>
    </details>`;
  }

  function instructions(key) {
    const v = CONTENT[key];
    const s = CONTENT.shared.sewage;
    document.body.dataset.view = key;
    document.title = "Встреча Нового года 2027";
    app.innerHTML = `
      <article>
        <div class="page-nav">
          <a class="back" href="#" data-back>← На главную</a>
          ${badge()}
        </div>
        <div class="intro"><h1>${esc(v.title)}</h1><p>${esc(v.intro)}</p></div>

        <section class="rule" aria-labelledby="rule-title">
          <div class="rule-head">
            <span class="rule-kicker">${esc(s.eyebrow)}</span>
            <h2 id="rule-title">${esc(s.title)}</h2>
            <p class="rule-lead">${esc(s.lead)}</p>
          </div>
          <div class="rule-body">
            <div class="bin">
              <span class="bin-icon" aria-hidden="true">🗑️</span>
              <p class="bin-main">${esc(s.bin)}</p>
            </div>
            <p class="why">${esc(s.why)}</p>
            <div class="forbidden">
              <h3>${esc(s.forbiddenTitle)}</h3>
              <ul class="forbidden-list">
                ${s.forbidden.map(f => '<li><span class="f-icon" aria-hidden="true">'+esc(f.icon)+'</span><span>'+esc(f.label)+(f.note?'<small>'+esc(f.note)+'</small>':'')+'</span></li>').join("")}
              </ul>
              <p class="muted extra-note">${esc(s.extraNote || s.forbiddenNote)}</p>
            </div>
            <div class="trouble" id="trouble">
              <h3 id="trouble-title">🚨 ${esc(s.troubleTitle)}</h3>
              <p>${esc(s.trouble)}</p>
            </div>
          </div>
        </section>

        <section class="smoking" aria-labelledby="smoking-title">
          <div class="smoking-icon" aria-hidden="true">🚭</div>
          <div>
            <h2 id="smoking-title">${esc(CONTENT.shared.smoking.title)}</h2>
            <p class="smoking-rule">${esc(CONTENT.shared.smoking.rule)}</p>
            <p>${esc(CONTENT.shared.smoking.text)}</p>
          </div>
        </section>

        <section class="section">
          <h2 class="section-title">${esc(v.specificTitle)}</h2>
          ${v.cards.map(c => `<div class="specific">
            <h3><span aria-hidden="true">${esc(c.icon)}</span> ${esc(c.title)}</h3>
            <ul>${c.items.map(i => "<li>" + esc(i) + "</li>").join("")}</ul>
          </div>`).join("")}
        </section>

        <section class="smoking" aria-labelledby="heating-title">
          <div class="smoking-icon" aria-hidden="true">🌡️</div>
          <div>
            <h2 id="heating-title">${esc(CONTENT.shared.heating.title)}</h2>
            <p>${esc(CONTENT.shared.heating.text)}</p>
          </div>
        </section>
        <section class="smoking" aria-labelledby="cinema-title">
          <div class="smoking-icon" aria-hidden="true">🎬</div>
          <div>
            <h2 id="cinema-title">${esc(CONTENT.shared.cinema.title)}</h2>
            <p>${esc(CONTENT.shared.cinema.text)}</p>
          </div>
        </section>
        <section class="smoking" aria-labelledby="gate-title">
          <div class="smoking-icon" aria-hidden="true">🚪</div>
          <div>
            <h2 id="gate-title">${esc(CONTENT.shared.gate.title)}</h2>
            <p>${esc(CONTENT.shared.gate.text)}</p>
          </div>
        </section>
        <section class="smoking" aria-labelledby="trash-title">
          <div class="smoking-icon" aria-hidden="true">🗑️</div>
          <div>
            <h2 id="trash-title">${esc(CONTENT.shared.trash.title)}</h2>
            <p>${esc(CONTENT.shared.trash.text)}</p>
          </div>
        </section>
        <section class="smoking" aria-labelledby="breakage-title">
          <div class="smoking-icon" aria-hidden="true">🛠️</div>
          <div>
            <h2 id="breakage-title">${esc(CONTENT.shared.breakage.title)}</h2>
            <p>${esc(CONTENT.shared.breakage.text)}</p>
          </div>
        </section>

        <div class="end">
          <p>Счастливого Нового года!!! 🎄</p>
          <section class="wifi-inline" aria-labelledby="wifi-inline-title">
            <h2 id="wifi-inline-title">📶 Go в интернет</h2>
            <div class="wi-row"><span>Сеть</span><strong>${esc(CONTENT.wifi.name)}</strong></div>
            <div class="wi-row"><span>Пароль</span><strong class="wi-pass">${esc(CONTENT.wifi.password)}</strong></div>
            <button class="wifi-big" type="button" data-copy-inline>Скопировать пароль</button>
            <p class="wi-hint">Откройте настройки Wi-Fi, выберите сеть ${esc(CONTENT.wifi.name)} и вставьте пароль.</p>
          </section>
          <a class="secondary wide" href="#" data-back>← На главную</a>
        </div>
      </article>`;
  }

  function render(focus = true) {
    const hash = location.hash;
    if (dialog.open) dialog.close();
    if (hash === "#him" || hash === "#her") instructions(hash.slice(1));
    else start();
    window.scrollTo(0, 0);
    if (focus) app.focus({ preventScroll: true });
  }

  document.addEventListener("click", event => {
    const back = event.target.closest("[data-back]");
    if (back) {
      event.preventDefault();
      history.pushState(null, "", location.pathname + location.search);
      render();
    }
  });
  window.addEventListener("hashchange", () => render());
  window.addEventListener("popstate", () => render());

  function resetCopy() {
    $("copy-password").textContent = "Скопировать пароль";
    $("copy-status").textContent = "";
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-copy-inline]");
    if (!b) return;
    const v = CONTENT.wifi.password; let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(v); ok = true; } } catch (_) {}
    if (!ok) { const t = document.createElement("textarea"); t.value = v; t.setAttribute("readonly",""); t.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px"; document.body.appendChild(t); t.select(); t.setSelectionRange(0, v.length); try { ok = document.execCommand("copy"); } catch (_) {} t.remove(); }
    b.textContent = ok ? "✓ Пароль скопирован" : "Скопируйте пароль вручную";
  });
  document.addEventListener("click", e => { if (e.target.closest("[data-wifi]")) $("wifi-open").click(); });
  $("wifi-open").addEventListener("click", () => {
    resetCopy();
    if (!dialog.open) dialog.showModal();
  });
  $("wifi-close").addEventListener("click", () => dialog.close());
  $("wifi-done").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });

  $("copy-password").addEventListener("click", async () => {
    const value = CONTENT.wifi.password;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch (_) { /* используем запасной способ */ }
    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      dialog.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, value.length);
      try { copied = document.execCommand("copy"); } catch (_) {}
      ta.remove();
      $("copy-password").focus();
    }
    if (copied) {
      $("copy-password").textContent = "✓ Пароль скопирован";
      $("copy-status").textContent = "Теперь вставьте его в настройках Wi-Fi.";
    } else {
      const range = document.createRange();
      range.selectNodeContents($("sheet-password"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $("copy-status").textContent = "Не удалось скопировать автоматически. Пароль выделен — скопируйте его вручную.";
    }
  });

  render(false);
})();
