const _a = (window.LUZITANA_CONFIG && window.LUZITANA_CONFIG.assistencia.whatsapp) || "555133431879";
const _b = "(max-width:640px)";
const _c = [
  "Capa1.png",
  "Capa1.jpg",
  "Capa1.JPG",
  "Capa2.png",
  "Capa2.jpg",
  "Capa2.JPG",
];
const _d = [
  "Serviço para equipamentos que não gelam,fazem ruído,vazam água ou apresentam falhas elétricas.",
  "Atendimento para falhas de centrifugação,enchimento,drenagem,vibração,painel e motor.",
  "Diagnóstico para falhas na lavagem,secagem,aquecimento,travamentos,painel e ciclos incompletos.",
  "Manutenção para equipamentos que não aquecem,não giram,fazem ruído ou apresentam falhas no ciclo de secagem.",
  "Troca de filtros,manutenção,vazamentos,baixa pressão,falhas no resfriamento e higienização.",
  "Fornecimento de peças,manutenção preventiva e corretiva para prolongar a vida útil dos eletrodomésticos.",
];
const _e = [
  "Agendamos visita técnica em até 24 horas para resolver o problema o mais rápido possível.",
  "Trabalhamos com preço justo e formas de pagamento facilitadas.",
  "Orçamento transparente e garantia sobre o serviço realizado para sua tranquilidade.",
];
function _f() {
  return window.matchMedia(_b).matches;
}
function _g(message) {
  return "https://wa.me/" + _a + "?text=" + encodeURIComponent(message);
}
function _h(_t) {
  const data = new FormData(_t);
  return [
    "Olá,vim pelo site e gostaria de atendimento da Luzitana.",
    "Nome:" + (data.get("name") || "-"),
    "Telefone:" + (data.get("phone") || "-"),
    "E-mail:" + (data.get("email") || "-"),
    "Serviço:" + (data.get("service") || "-"),
    "Mensagem:" + (data.get("message") || "-"),
  ].join("\n");
}
function _i(_t, _u = false) {
  const message = _h(_t);
  window.open(_g(message), "_blank", "noopener");
  if (_u) {
    _t.reset();
  }
}
function _j(_v, _w, _x) {
  let index = 0;
  function _y() {
    if (index >= _v.length) {
      _x?.();
      return;
    }
    const src = _v[index++];
    const img = new Image();
    img.onload = () => _w(src, _y);
    img.onerror = _y;
    img.src = src;
  }
  _y();
}
function _k() {
  const _z = document.querySelector("#heroBackground");
  const _A = [];
  _j(
    _c,
    (src, next) => {
      if (!_z) return;
      const slide = document.createElement("div");
      slide.className = "B";
      slide.innerHTML = `<img src="${src}" alt="Luzitana Assistência Técnica">`;
      _z.appendChild(slide);
      _A.push(slide);
      next();
    },
    () => {
      if (!_A.length) return;
      let _B = 0;
      _A[0].classList.add("am");
      if (_A.length > 1) {
        setInterval(() => {
          _A[_B].classList.remove("am");
          _B = (_B + 1) % _A.length;
          _A[_B].classList.add("am");
        }, 6000);
      }
    },
  );
}
function _l() {
  const _C = document.querySelector(".J");
  const _D = document.querySelector("#navLinks");
  if (!_C || !_D) return;
  _C.addEventListener("click", () => {
    const isOpen = _D.classList.toggle("aE");
    _C.setAttribute("aria-expanded", String(isOpen));
  });
  _D.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      _D.classList.remove("aE");
      _C.setAttribute("aria-expanded", "false");
    });
  });
}
function _m() {
  const _E = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aH");
          _E.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".aq").forEach((item) => _E.observe(item));
}
function _n(popup) {
  if (!popup) return;
  popup.classList.add("aE");
  popup.setAttribute("aria-hidden", "false");
}
function _o(popup) {
  if (!popup) return;
  popup.classList.remove("aE");
  popup.setAttribute("aria-hidden", "true");
}
function _p() {
  const _F = document.querySelector("#mobileInfoPopup");
  const _G = document.querySelector("#mobileBudgetPopup");
  const _H = document.querySelector("#mobilePopupTitle");
  const _I = document.querySelector("#mobilePopupText");
  const _J = document.querySelector(".l");
  const _K = document.querySelector("#floatOptions");
  const _L = document.querySelector("#budgetOption");
  const _M = document.querySelector("#mobileBudgetForm");
  function _N(title, text) {
    if (!_f()) return;
    _H.textContent = title;
    _I.textContent = text;
    _n(_F);
  }
  document.querySelectorAll(".y").forEach((popup) => {
    popup.addEventListener("click", (event) => {
      if (event.target === popup || event.target.classList.contains("d")) {
        _o(popup);
      }
    });
  });
  document.querySelectorAll("#servicos .az").forEach((card, index) => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3")?.textContent || "Serviço";
      const text = _d[index] || card.querySelector("p")?.textContent || "";
      _N(title, text);
    });
  });
  document.querySelectorAll("#diferenciais .az").forEach((card, index) => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3")?.textContent || "Diferencial";
      const text = _e[index] || card.querySelector("p")?.textContent || "";
      _N(title, text);
    });
  });
  _J?.addEventListener("click", (event) => {
    if (!_f()) return;
    event.preventDefault();
    _K?.classList.toggle("aE");
  });
  _L?.addEventListener("click", () => {
    _K?.classList.remove("aE");
    _n(_G);
  });
  _M?.addEventListener("submit", (event) => {
    event.preventDefault();
    _i(_M, true);
    _o(_G);
  });
}
function _q() {
  const _Q = window.matchMedia(_b);
  const _O = document.querySelector(".L");
  const _P = Array.from(document.querySelectorAll(".L .ar"));
  if (!_O || !_P.length) return;
  let _R = 0;
  let _S;
  const _T = document.createElement("button");
  _T.className = "N";
  _T.type = "button";
  _T.textContent = "Próximo";
  _O.insertAdjacentElement("afterend", _T);
  function _W(index) {
    _P.forEach((card, cardIndex) => {
      card.classList.toggle("p", cardIndex === index);
    });
  }
  function _V() {
    _R = (_R + 1) % _P.length;
    _W(_R);
  }
  function _U() {
    if (_Q.matches) {
      _W(_R);
      _T.style.display = "inline-flex";
      if (!_S) {
        _S = setInterval(_V, 5200);
      }
      return;
    }
    _P.forEach((card) => card.classList.remove("p"));
    _T.style.display = "none";
    clearInterval(_S);
    _S = null;
  }
  _T.addEventListener("click", _V);
  _Q.addEventListener("change", _U);
  _U();
}
function _r() {
  const form = document.querySelector("#leadForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    _i(form);
  });
}
function _s() {
  _k();
  _l();
  _m();
  _r();
  _p();
}
document.addEventListener("DOMContentLoaded", _s);
window.addEventListener(
  "scroll",
  () => {
    var n = document.querySelector(".ap");
    if (n) n.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

(function () {
  var ax = document.querySelector(".ax");
  var nav = document.querySelector(".ap");
  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
    if (ax) {
      var r = ax.getBoundingClientRect();
      var prog = Math.min(
        1,
        Math.max(
          0,
          (window.innerHeight - r.top) / (window.innerHeight + r.height),
        ),
      );
      ax.style.setProperty("--dash", prog * 560 + "px");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchmove", onScroll, { passive: true });
  onScroll();
})();

/* Interactive Mouse-Following Glow */
(function () {
  if (
    !window.matchMedia ||
    !window.matchMedia("(hover:hover) and (pointer:fine)").matches
  )
    return;
  var g = document.createElement("div");
  g.className = "lz-glow";
  g.setAttribute("aria-hidden", "true");
  document.body.appendChild(g);
  var tx = innerWidth / 2,
    ty = innerHeight / 2,
    x = tx,
    y = ty,
    raf = null;
  function loop() {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    g.style.transform = "translate(" + x + "px," + y + "px)";
    if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }
  document.addEventListener(
    "pointermove",
    function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      g.classList.add("on");
      if (!raf) raf = requestAnimationFrame(loop);
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", function () {
    g.classList.remove("on");
  });
})();

/* Mini chat Assistencia (modelo Luzitana Ar) */
(function () {
  var chat = document.getElementById("lzchat-a");
  if (!chat) return;
  var opts = document.getElementById("lzchat-a-opts");
  var form = document.getElementById("lzchat-a-form");
  var selected = document.getElementById("lzchat-a-selected");
  var outroWrap = document.getElementById("lzchat-a-outro-wrap");
  var outroInput = document.getElementById("lzchat-a-outro");
  var nameInput = document.getElementById("lzchat-a-name");
  var problema = "";
  function fechar() {
    chat.hidden = true;
  }
  document.getElementById("lzchat-a-close").addEventListener("click", fechar);
  document
    .getElementById("lzchat-a-back")
    .addEventListener("click", function () {
      form.hidden = true;
      opts.hidden = false;
    });
  opts.querySelectorAll(".lzchat-a-opt").forEach(function (b) {
    b.addEventListener("click", function () {
      problema = b.getAttribute("data-problem");
      selected.textContent = problema === "outro" ? "Outro problema" : problema;
      outroWrap.hidden = problema !== "outro";
      opts.hidden = true;
      form.hidden = false;
      (problema === "outro" ? outroInput : nameInput).focus();
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = nameInput.value.trim();
    if (!nome) {
      nameInput.focus();
      return;
    }
    var texto = problema;
    if (problema === "outro") {
      texto =
        outroInput.value.trim() || "Outro problema com meu eletrodoméstico.";
      if (!/[.!?]$/.test(texto)) texto += ".";
    }
    var msg = "Olá! Meu nome é " + nome + ". " + texto + " Podem me ajudar?";
    window.open(
      "https://wa.me/" + _a + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
    fechar();
  });
  var flutuante = document.querySelector("a.l");
  if (flutuante) {
    flutuante.addEventListener(
      "click",
      function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        chat.hidden = !chat.hidden;
      },
      true,
    );
  }
})();

/* Pop-up orcamento Assistencia: listeners diretos (sem onclick inline).
   Entre em contato / Agendar atendimento / Solicitar orcamento abrem o
   pop-up; o envio abre o WhatsApp da Assistencia com tudo preenchido. */
(function () {
  var modal = document.getElementById("orcModal");
  var form = document.getElementById("orcForm");
  if (!modal || !form) return;
  function abrir(e) {
    if (e) e.preventDefault();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }
  function fechar() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll("[data-abrir-orcamento]").forEach(function (b) {
    b.addEventListener("click", abrir);
  });
  document.querySelectorAll("[data-fechar-orcamento]").forEach(function (b) {
    b.addEventListener("click", fechar);
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) fechar();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var msg = [
      "Olá, gostaria de solicitar um orçamento com a Luzitana Assistência.",
      "Nome: " + (d.get("name") || "-"),
      "Telefone: " + (d.get("phone") || "-"),
      "E-mail: " + (d.get("email") || "-"),
      "Serviço: " + (d.get("service") || "-"),
      "Mensagem: " + (d.get("message") || "-"),
    ].join("\n");
    window.open(
      "https://wa.me/" + _a + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
    fechar();
    form.reset();
  });
})();

/* Carrossel de depoimentos + contadores */
(function () {
  var reduz =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function contador(el, alvo, fmt, dur) {
    if (!el) return;
    if (reduz || !("IntersectionObserver" in window)) {
      el.textContent = fmt(alvo);
      return;
    }
    var feito = false;
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting && !feito) {
            feito = true;
            io.disconnect();
            var t0 = null;
            function passo(t) {
              if (!t0) t0 = t;
              var p = Math.min((t - t0) / dur, 1);
              var e = 1 - Math.pow(1 - p, 3);
              el.textContent = fmt(alvo * e);
              if (p < 1) requestAnimationFrame(passo);
              else el.textContent = fmt(alvo);
            }
            requestAnimationFrame(passo);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
  }
  contador(
    document.querySelector(".M"),
    1000,
    function (v) {
      return "★ +" + Math.round(v) + " avaliações";
    },
    1800,
  );
  var box = document.querySelector(".L");
  if (!box) return;
  var slides = Array.prototype.slice
    .call(box.querySelectorAll(".ar"))
    .filter(function (c) {
      return c.getAttribute("aria-hidden") !== "true";
    });
  if (slides.length < 2) return;
  box.classList.add("lz-carousel");
  slides.forEach(function (s) {
    s.classList.add("lz-slide");
  });
  var prev = document.createElement("button");
  prev.type = "button";
  prev.className = "lz-car-btn lz-car-prev";
  prev.setAttribute("aria-label", "Depoimento anterior");
  prev.textContent = "‹";
  var next = document.createElement("button");
  next.type = "button";
  next.className = "lz-car-btn lz-car-next";
  next.setAttribute("aria-label", "Próximo depoimento");
  next.textContent = "›";
  var dots = document.createElement("div");
  dots.className = "lz-car-dots";
  var idx = 0,
    timer = null;
  slides.forEach(function (_, i) {
    var d = document.createElement("button");
    d.type = "button";
    d.className = "lz-car-dot";
    d.setAttribute("aria-label", "Ir para depoimento " + (i + 1));
    d.addEventListener("click", function () {
      mostrar(i);
      reiniciar();
    });
    dots.appendChild(d);
  });
  box.appendChild(prev);
  box.appendChild(next);
  box.appendChild(dots);
  function mostrar(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach(function (s, j) {
      var d = j - idx;
      if (d > slides.length / 2) d -= slides.length;
      if (d < -slides.length / 2) d += slides.length;
      s.setAttribute("data-pos", String(d));
      s.classList.toggle("active", j === idx);
    });
    Array.prototype.forEach.call(dots.children, function (d, j) {
      d.classList.toggle("active", j === idx);
    });
  }
  function reiniciar() {
    if (timer) clearInterval(timer);
    if (!reduz)
      timer = setInterval(function () {
        mostrar(idx + 1);
      }, 4000);
  }
  prev.addEventListener("click", function () {
    mostrar(idx - 1);
    reiniciar();
  });
  next.addEventListener("click", function () {
    mostrar(idx + 1);
    reiniciar();
  });
  box.addEventListener("mouseenter", function () {
    if (timer) clearInterval(timer);
  });
  box.addEventListener("mouseleave", reiniciar);
  var tx = null;
  box.addEventListener(
    "touchstart",
    function (e) {
      tx = e.touches[0].clientX;
    },
    { passive: true },
  );
  box.addEventListener(
    "touchend",
    function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 40) {
        mostrar(idx + (dx < 0 ? 1 : -1));
        reiniciar();
      }
      tx = null;
    },
    { passive: true },
  );
  mostrar(0);
  reiniciar();
})();

/* MENU MOBILE LIQUID MORPH (só mobile): ao rolar para baixo, o
   cabeçalho some e surge a pílula dourada "Menu =" no topo direito;
   tocar expande o painel azul-marinho com os links que já existem.
   Fecha ao selecionar um item (handlers existentes), tocar fora,
   rolar a página ou apertar Esc. Voltar ao topo restaura o
   cabeçalho normal. Desktop não muda. */
(function () {
  var mq = window.matchMedia && window.matchMedia("(max-width:768px)");
  var nav = document.querySelector(".ap");
  var drawer = document.getElementById("navLinks");
  var btn = document.querySelector(".ap .J");
  if (!mq || !nav || !drawer || !btn) return;

  btn.innerHTML =
    '<span class="lz-menu-label">Menu</span>' +
    '<span class="lz-menu-icon" aria-hidden="true">' +
    "<span></span><span></span><span></span></span>";
  var label = btn.querySelector(".lz-menu-label");

  /* X dourado embaixo à direita do painel */
  var closeWrap = document.createElement("li");
  closeWrap.className = "lz-menu-close-wrap";
  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lz-menu-close";
  closeBtn.setAttribute("aria-label", "Fechar menu");
  closeBtn.textContent = "×";
  closeWrap.appendChild(closeBtn);
  drawer.appendChild(closeWrap);

  Array.prototype.forEach.call(drawer.children, function (item, i) {
    item.style.setProperty("--lz-i", i);
  });

  function aberto() {
    return drawer.classList.contains("aE");
  }
  function fechar() {
    if (!aberto()) return;
    drawer.classList.remove("aE");
    btn.setAttribute("aria-expanded", "false");
  }
  closeBtn.addEventListener("click", fechar);
  /* "Serviços" só expande o grupo (não navega nem fecha o menu);
     captura para valer também na prévia, onde o clique em âncora
     rolaria a página e fecharia o painel. */
  document.addEventListener(
    "click",
    function (e) {
      if (!window.matchMedia("(max-width:980px)").matches) return;
      var link =
        e.target.closest && e.target.closest("#navLinks li.hd > a");
      if (!link || !drawer.contains(link)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      link.parentElement.classList.toggle("open");
    },
    true,
  );
  document.addEventListener("click", function (e) {
    if (!mq.matches || !aberto()) return;
    if (drawer.contains(e.target) || btn.contains(e.target)) return;
    fechar();
  }, true); /* captura: fecha mesmo se outro handler parar a propagação */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });

  var ticking = false;
  var scrollAoAbrir = null;
  function atualizar() {
    ticking = false;
    var open = aberto();
    if (open && scrollAoAbrir === null) scrollAoAbrir = window.scrollY;
    if (!open) scrollAoAbrir = null;
    if (
      open &&
      mq.matches &&
      scrollAoAbrir !== null &&
      Math.abs(window.scrollY - scrollAoAbrir) > 28
    ) {
      fechar();
      open = false;
      scrollAoAbrir = null;
    }
    var floating = mq.matches && window.scrollY > 120;
    nav.classList.toggle("lz-min", floating && !open);
    nav.classList.toggle("lz-float", floating && open);
    nav.classList.toggle("lz-open", mq.matches && open);
    if (label) label.textContent = open ? "Fechar" : "Menu";
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    if (mq.matches) drawer.setAttribute("aria-hidden", open ? "false" : "true");
    else drawer.removeAttribute("aria-hidden");
  }
  function pedir() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(atualizar);
    }
  }
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", function () {
    if (!mq.matches) fechar();
    pedir();
  });
  if (mq.addEventListener)
    mq.addEventListener("change", function () {
      if (!mq.matches) fechar();
      pedir();
    });
  new MutationObserver(pedir).observe(drawer, {
    attributes: true,
    attributeFilter: ["class"],
  });
  atualizar();
})();
