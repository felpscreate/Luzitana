/* ==========================================================================
   LUZITANA — SCRIPT PRINCIPAL (JAVASCRIPT PURO / VANILLA JS)
   ==========================================================================
   O que este arquivo controla:
   1. Dados centralizados de contato (telefones e WhatsApp) para fácil edição.
   2. Abertura e fechamento do menu mobile responsivo.
   3. Abertura e fechamento da janela modal "Fale conosco".
   4. Envio dos formulários da Luzitana Ar e Luzitana Assistência direto para
      o WhatsApp correto com a mensagem formatada.
   ========================================================================== */

// ============================================================================
// 1. CONFIGURAÇÃO CENTRAL DE CONTATOS (EDITE AQUI SE PRECISAR MUDAR NÚMEROS)
// ============================================================================
const CONTATOS_LUZITANA = {
  ar: {
    nome: "Luzitana Ar",
    telefoneFormatado: (window.LUZITANA_CONFIG && window.LUZITANA_CONFIG.ar.telefone) || "(51) 3343-2099",
    whatsappNumero: (window.LUZITANA_CONFIG && window.LUZITANA_CONFIG.ar.whatsapp) || "555133432099", // Formato internacional: 55 + DDD + Número
  },
  assistencia: {
    nome: "Luzitana Assistência",
    telefoneFormatado: (window.LUZITANA_CONFIG && window.LUZITANA_CONFIG.assistencia.telefone) || "(51) 3343-1879",
    whatsappNumero: (window.LUZITANA_CONFIG && window.LUZITANA_CONFIG.assistencia.whatsapp) || "555133431879", // Formato internacional: 55 + DDD + Número
  },
};

// Função auxiliar que monta o link oficial do WhatsApp
function gerarLinkWhatsApp(numeroWhatsApp, mensagem) {
  return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
}

// ============================================================================
// 2. INICIALIZAÇÃO QUANDO A PÁGINA CARREGA
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Atualiza automaticamente o ano no rodapé
  const anoAtualEl = document.getElementById("ano-atual");
  if (anoAtualEl) {
    anoAtualEl.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // Controle do Menu Mobile
  // --------------------------------------------------------------------------
  const btnMenuMobile = document.getElementById("btn-menu-mobile");
  const drawerMobile = document.getElementById("mobile-drawer");

  if (btnMenuMobile && drawerMobile) {
    btnMenuMobile.addEventListener("click", () => {
      const estaAberto = drawerMobile.classList.toggle("open");
      btnMenuMobile.setAttribute(
        "aria-expanded",
        estaAberto ? "true" : "false",
      );
    });

    // Fecha o menu mobile ao clicar em qualquer link interno
    drawerMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawerMobile.classList.remove("open");
        btnMenuMobile.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --------------------------------------------------------------------------
  // Controle do Modal "Fale Conosco"
  // --------------------------------------------------------------------------
  const modalContato = document.getElementById("modal-contato");
  const botoesAbrirModal = document.querySelectorAll("[data-open-modal]");
  const btnFecharModal = document.getElementById("btn-fechar-modal");
  const cardModalAr = document.getElementById("modal-card-ar");
  const cardModalAssistencia = document.getElementById(
    "modal-card-assistencia",
  );

  function abrirModal(unidadeDestaque) {
    if (!modalContato) return;

    // Destaca visualmente a unidade correspondente à página atual
    if (cardModalAr && cardModalAssistencia) {
      cardModalAr.classList.toggle("highlighted", unidadeDestaque === "ar");
      cardModalAssistencia.classList.toggle(
        "highlighted",
        unidadeDestaque === "assistencia",
      );
    }

    modalContato.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function fecharModal() {
    if (!modalContato) return;
    modalContato.classList.remove("open");
    document.body.style.overflow = "";
  }

  botoesAbrirModal.forEach((btn) => {
    btn.addEventListener("click", () => {
      const unidade = btn.getAttribute("data-open-modal") || "ar";
      if (drawerMobile) drawerMobile.classList.remove("open");
      abrirModal(unidade);
    });
  });

  if (btnFecharModal) {
    btnFecharModal.addEventListener("click", fecharModal);
  }

  if (modalContato) {
    modalContato.addEventListener("click", (event) => {
      if (event.target === modalContato) {
        fecharModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      fecharModal();
    }
  });

  // --------------------------------------------------------------------------
  // Ajuda rápida por problema (portal): selecionar abre o pequeno formulário
  // com o nome; ao continuar, abre o WhatsApp da unidade com nome + problema.
  // A taxa de visita de R$ 50 é mencionada apenas para ar-condicionado.
  // --------------------------------------------------------------------------
  const botoesProblema = document.querySelectorAll("[data-help-problem]");
  const modalAjuda = document.getElementById("help-modal");
  const formAjuda = document.getElementById("help-form");
  const tituloAjuda = document.getElementById("help-form-title");
  const problemaAjuda = document.getElementById("help-form-problem");
  const taxaAjuda = document.getElementById("help-form-fee");
  const nomeAjuda = document.getElementById("help-form-name");
  const fecharAjuda = document.getElementById("help-form-close");
  let selecaoAjuda = null;

  if (modalAjuda && formAjuda && botoesProblema.length) {
    function fecharPopupAjuda() {
      modalAjuda.hidden = true;
      document.body.style.overflow = "";
      botoesProblema.forEach((btn) => btn.classList.remove("selected"));
      selecaoAjuda = null;
    }

    botoesProblema.forEach((btn) => {
      btn.addEventListener("click", () => {
        selecaoAjuda = {
          unidade: btn.getAttribute("data-help-unit"),
          problema: btn.getAttribute("data-help-problem"),
          tipo: "problema",
        };

        botoesProblema.forEach((outro) =>
          outro.classList.toggle("selected", outro === btn),
        );

        if (tituloAjuda) {
          tituloAjuda.textContent =
            selecaoAjuda.unidade === "ar"
              ? "Luzitana Ar — Ar-condicionado"
              : "Luzitana Assistência — Eletrodomésticos";
        }
        if (problemaAjuda) problemaAjuda.textContent = selecaoAjuda.problema;
        if (taxaAjuda) taxaAjuda.hidden = selecaoAjuda.unidade !== "ar";

        modalAjuda.hidden = false;
        document.body.style.overflow = "hidden";
        if (nomeAjuda) nomeAjuda.focus({ preventScroll: true });
      });
    });

    // Todos os botões/links de WhatsApp da Luzitana Ar no portal abrem o
    // mesmo pop-up (nome + aviso da taxa) antes de ir para o WhatsApp.
    document
      .querySelectorAll('a[href*="wa.me/"]')
      .forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          selecaoAjuda = {
            unidade: "ar",
            problema: "Solicitar um atendimento da Luzitana Ar.",
            tipo: "generico",
          };
          botoesProblema.forEach((btn) => btn.classList.remove("selected"));
          if (tituloAjuda)
            tituloAjuda.textContent = "Luzitana Ar — Ar-condicionado";
          if (problemaAjuda) problemaAjuda.textContent = selecaoAjuda.problema;
          if (taxaAjuda) taxaAjuda.hidden = false;
          modalAjuda.hidden = false;
          document.body.style.overflow = "hidden";
          if (nomeAjuda) nomeAjuda.focus({ preventScroll: true });
        });
      });

    if (fecharAjuda) {
      fecharAjuda.addEventListener("click", fecharPopupAjuda);
    }

    modalAjuda.addEventListener("click", (event) => {
      if (event.target === modalAjuda) fecharPopupAjuda();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modalAjuda.hidden) fecharPopupAjuda();
    });

    formAjuda.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!selecaoAjuda) return;

      const nome = nomeAjuda ? nomeAjuda.value.trim() : "";
      if (!nome) {
        if (nomeAjuda) nomeAjuda.focus();
        return;
      }

      const contato = CONTATOS_LUZITANA[selecaoAjuda.unidade];
      let linhas;
      if (selecaoAjuda.tipo === "generico") {
        linhas = [
          `Olá! Meu nome é ${nome}. Gostaria de solicitar um atendimento da Luzitana Ar. ` +
            "Estou ciente de que a visita técnica possui uma taxa de R$ 50,00.",
        ];
      } else {
        linhas = [
          `Olá! Meu nome é ${nome}.`,
          selecaoAjuda.problema,
          "Podem me ajudar?",
        ];
        if (selecaoAjuda.unidade === "ar") {
          linhas.push(
            "Estou ciente de que a visita técnica possui uma taxa de R$ 50,00.",
          );
        }
      }

      const url = gerarLinkWhatsApp(contato.whatsappNumero, linhas.join("\n"));
      window.open(url, "_blank", "noopener,noreferrer");
      fecharPopupAjuda();
    });
  }

  // --------------------------------------------------------------------------
  // Formulário da Página LUZITANA AR (Envia para WhatsApp (51) 3343-2099)
  // --------------------------------------------------------------------------
  const formAr = document.getElementById("form-luzitana-ar");
  if (formAr) {
    formAr.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("ar-nome").value.trim();
      const telefone = document.getElementById("ar-telefone").value.trim();
      const servico = document.getElementById("ar-servico").value;
      const ambiente = document.getElementById("ar-ambiente").value;
      const observacoes = document
        .getElementById("ar-observacoes")
        .value.trim();

      const mensagem = [
        "Olá, Luzitana Ar! Gostaria de solicitar atendimento:",
        `• Nome: ${nome}`,
        `• Telefone: ${telefone}`,
        `• Serviço: ${servico}`,
        `• Ambiente: ${ambiente}`,
        `• Detalhes: ${observacoes || "Não informado"}`,
      ].join("\n");

      const url = gerarLinkWhatsApp(
        CONTATOS_LUZITANA.ar.whatsappNumero,
        mensagem,
      );
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // --------------------------------------------------------------------------
  // Formulário da Página LUZITANA ASSISTÊNCIA (Envia para WhatsApp (51) 3343-1879)
  // --------------------------------------------------------------------------
  const formAssistencia = document.getElementById("form-luzitana-assistencia");
  if (formAssistencia) {
    formAssistencia.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("ass-nome").value.trim();
      const telefone = document.getElementById("ass-telefone").value.trim();
      const equipamento = document.getElementById("ass-equipamento").value;
      const marca = document.getElementById("ass-marca").value.trim();
      const problema = document.getElementById("ass-problema").value.trim();

      const mensagem = [
        "Olá, Luzitana Assistência! Gostaria de solicitar orçamento técnico:",
        `• Nome: ${nome}`,
        `• Telefone: ${telefone}`,
        `• Equipamento: ${equipamento}`,
        `• Marca/Modelo: ${marca || "Não informado"}`,
        `• Problema relatado: ${problema}`,
      ].join("\n");

      const url = gerarLinkWhatsApp(
        CONTATOS_LUZITANA.assistencia.whatsappNumero,
        mensagem,
      );
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});

// ============================================================================
// 5. Sombra no cabeçalho ao rolar + revelação das avaliações (efeito do Ar)
// ============================================================================
(function () {
  var headerEl = document.querySelector(".header");
  if (headerEl) {
    var onScroll = function () {
      headerEl.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });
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

/* Botoes de WhatsApp do portal: pop-up de preenchimento por unidade */
(function () {
  var modal = document.getElementById("unit-form-modal");
  if (!modal) return;
  var form = document.getElementById("unit-form");
  var title = document.getElementById("unit-form-title");
  var fee = document.getElementById("unit-form-fee");
  var service = document.getElementById("uf-service");
  var unidade = "ar";
  var SERVICOS = {
    ar: [
      "Instalação de Ar-Condicionado",
      "Manutenção Preventiva",
      "Limpeza e Higienização",
      "Compra de Produto",
      "Outro",
    ],
    assistencia: [
      "Geladeira / refrigerador",
      "Máquina de lavar",
      "Lava e seca",
      "Secadora",
      "Purificador de água",
      "Outro equipamento",
    ],
  };
  function abrir(u) {
    unidade = u;
    var faleConosco = document.getElementById("modal-contato");
    if (faleConosco) faleConosco.classList.remove("open");
    document.body.style.overflow = "hidden";
    title.textContent =
      u === "ar"
        ? "Solicitar atendimento — Luzitana Ar"
        : "Solicitar atendimento — Luzitana Assistência";
    fee.hidden = u !== "ar";
    service.innerHTML =
      '<option value="">Selecione...</option>' +
      SERVICOS[u]
        .map(function (s) {
          return "<option>" + s + "</option>";
        })
        .join("");
    modal.hidden = false;
    document.getElementById("uf-name").focus();
  }
  function fechar() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("unit-form-close").addEventListener("click", fechar);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) fechar();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = document.getElementById("uf-name").value.trim();
    var linhas = [
      unidade === "ar"
        ? "Olá! Gostaria de solicitar um atendimento da Luzitana Ar."
        : "Olá! Gostaria de solicitar um atendimento da Luzitana Assistência.",
      "Nome: " + nome,
      "Telefone: " + document.getElementById("uf-phone").value.trim(),
      "E-mail: " + (document.getElementById("uf-email").value.trim() || "-"),
      "Serviço: " + service.value,
      "Mensagem: " +
        (document.getElementById("uf-message").value.trim() || "-"),
    ];
    if (unidade === "ar")
      linhas.push(
        "Estou ciente de que a visita técnica possui uma taxa de R$ 50,00.",
      );
    var numero = unidade === "ar" ? CONTATOS_LUZITANA.ar.whatsappNumero : CONTATOS_LUZITANA.assistencia.whatsappNumero;
    window.open(
      "https://wa.me/" +
        numero +
        "?text=" +
        encodeURIComponent(linhas.join("\n")),
      "_blank",
      "noopener",
    );
    fechar();
    form.reset();
  });
  /* So os links de WhatsApp do portal: na previa, os sites dividem a
     mesma pagina, entao o escopo e a secao do portal quando ela existe */
  var raizPortal = modal.closest ? modal.closest(".lz-portal") : null;
  (raizPortal || document).addEventListener(
    "click",
    function (e) {
      var a = e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
      if (!a) return;
      if (raizPortal && !raizPortal.contains(a)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      abrir(a.href.indexOf(CONTATOS_LUZITANA.assistencia.whatsappNumero) !== -1 ? "assistencia" : "ar");
    },
    true,
  );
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
    function iniciar() {
      if (feito) return;
      feito = true;
      io.disconnect();
      window.removeEventListener("scroll", checar);
      var t0 = null;
      function passo(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / dur, 1);
        var e = 1 - Math.pow(1 - p, 5);
        el.textContent = fmt(alvo * e);
        if (p < 1) requestAnimationFrame(passo);
        else el.textContent = fmt(alvo);
      }
      requestAnimationFrame(passo);
    }
    function checar() {
      var r = el.getBoundingClientRect();
      if (r.width > 0 && r.top < window.innerHeight * 0.9) iniciar();
    }
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) iniciar();
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    window.addEventListener("scroll", checar, { passive: true });
    checar();
  }
  contador(
    document.getElementById("lz-rating-num"),
    5,
    function (v) {
      return v.toFixed(1).replace(".", ",");
    },
    2600,
  );
  var box = document.querySelector(".reviews-grid-sem-carrossel");
  if (!box) return;
  var slides = Array.prototype.slice
    .call(box.querySelectorAll(".review-card"))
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
      }, 5500);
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

/* MOBILE-ONLY PATCH - CENTRAL INTERACTIONS */
(function(){
 if(!window.matchMedia||!window.matchMedia('(max-width:768px)').matches)return;
 function ready(fn){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();}
 ready(function(){
  const back=document.createElement('div');back.className='mobile-detail-backdrop';
  back.innerHTML='<div class="mobile-detail-dialog" role="dialog" aria-modal="true"><button class="mobile-detail-close" type="button" aria-label="Fechar">×</button><h3></h3><p></p></div>';document.body.appendChild(back);
  const title=back.querySelector('h3'),body=back.querySelector('p');
  function show(t,c){title.textContent=t;body.textContent=c;back.classList.add('open');document.body.style.overflow='hidden';}
  function close(){back.classList.remove('open');document.body.style.overflow='';}
  back.querySelector('button').addEventListener('click',close);back.addEventListener('click',e=>{if(e.target===back)close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  document.querySelectorAll('.review-card').forEach(card=>{card.setAttribute('role','button');card.setAttribute('tabindex','0');const open=()=>show(card.querySelector('.review-top strong')?.textContent||'Avaliação',card.querySelector('p')?.textContent||'');card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
  document.querySelectorAll('.pillar-item').forEach(card=>{card.setAttribute('role','button');card.setAttribute('tabindex','0');const open=()=>show(card.querySelector('h3')?.textContent||'Diferencial',card.querySelector('p')?.textContent||'');card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
  if(!document.querySelector('.mobile-contact-fab')){const fab=document.createElement('button');fab.type='button';fab.className='mobile-contact-fab';fab.setAttribute('aria-label','Fale conosco');fab.innerHTML='<svg viewBox="0 0 32 32" width="29" height="29" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.03 3.2A12.74 12.74 0 0 0 5.08 22.42L3.5 28.8l6.55-1.53A12.7 12.7 0 1 0 16.03 3.2Zm0 2.34a10.36 10.36 0 0 1 8.8 15.84 10.37 10.37 0 0 1-13.82 3.48l-.46-.27-3.62.85.87-3.5-.3-.49A10.39 10.39 0 0 1 16.03 5.54Zm-4.2 5.35c-.2 0-.52.08-.8.38-.28.31-1.05 1.03-1.05 2.5 0 1.48 1.08 2.92 1.23 3.12.15.2 2.08 3.34 5.17 4.55 2.57 1.01 3.09.8 3.65.76.56-.04 1.8-.74 2.05-1.45.25-.72.25-1.33.18-1.45-.08-.13-.28-.2-.59-.36-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.1-.69.15-.2.31-.79.99-.97 1.2-.2.2-.36.23-.66.08-.31-.16-1.29-.48-2.45-1.51-.91-.81-1.52-1.81-1.7-2.12-.18-.3-.02-.47.14-.62.14-.18.31-.36.46-.54.15-.18.2-.31.31-.51.1-.2.05-.38-.03-.54-.08-.15-.69-1.66-.94-2.27-.25-.6-.5-.52-.69-.53h-.59Z"/></svg>';fab.addEventListener('click',()=>{const modal=document.getElementById('modal-contato');if(modal){modal.classList.add('open');document.body.style.overflow='hidden';}});document.body.appendChild(fab);}
 });
})();

/* CENTRAL REVIEWS: two independent, continuously moving rows (3 reviews each). */
(function(){
 function init(){
  const grid=document.querySelector('#avaliacoes .reviews-grid');
  if(!grid||grid.dataset.autoSlider==='true')return;
  const cards=Array.from(grid.querySelectorAll('.review-card'));
  if(cards.length<6)return;
  grid.dataset.autoSlider='true';
  grid.classList.add('reviews-auto-slider');
  grid.innerHTML='';
  [cards.slice(0,3),cards.slice(3,6)].forEach((group,rowIndex)=>{
   const row=document.createElement('div');row.className='reviews-marquee-row';
   const track=document.createElement('div');track.className='reviews-marquee-track'+(rowIndex===1?' reverse':'');
   group.forEach(card=>track.appendChild(card));
   group.forEach(card=>{
    const clone=card.cloneNode(true);clone.classList.remove('reveal','is-visible');clone.setAttribute('aria-hidden','true');clone.setAttribute('tabindex','0');
    clone.addEventListener('click',()=>card.click());
    clone.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});
    track.appendChild(clone);
   });
   row.appendChild(track);grid.appendChild(row);
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* FEEDBACK MOBILE — stagger nas duas fileiras do portal (só mobile):
   cada fileira avança sozinha a cada 4s (a de baixo em sentido contrário,
   como no marquee) e o próximo card vem para a frente; swipe também avança. */
(function () {
  var mq = window.matchMedia && window.matchMedia("(max-width:768px)");
  if (!mq) return;
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rows = [];
  function mostrar(r) {
    r.cards.forEach(function (c, j) {
      var rel =
        (((j - r.idx) % r.cards.length) + r.cards.length) % r.cards.length;
      var pos = rel === 0 ? 0 : rel === 1 ? 1 : -1;
      c.dataset.pos = pos;
      c.tabIndex = pos === 0 ? 0 : -1;
    });
  }
  function avancar(r, dir) {
    r.idx = (r.idx + dir + r.cards.length) % r.cards.length;
    mostrar(r);
  }
  function visivel(r) {
    var b = r.el.getBoundingClientRect();
    return b.bottom > 0 && b.top < window.innerHeight;
  }
  function parar(r) {
    if (r.timer) clearInterval(r.timer);
    if (r.delayTimer) clearTimeout(r.delayTimer);
    r.timer = r.delayTimer = null;
  }
  function agendar(r) {
    parar(r);
    if (reduz) return;
    r.timer = setInterval(function () {
      if (!document.hidden && visivel(r)) avancar(r, r.dir);
    }, 4000);
  }
  function setup() {
    teardown();
    document
      .querySelectorAll("#avaliacoes .reviews-marquee-row")
      .forEach(function (row, i) {
        var cards = Array.prototype.filter.call(
          row.querySelectorAll(".review-card"),
          function (c) {
            return c.getAttribute("aria-hidden") !== "true";
          },
        );
        if (cards.length < 2) return;
        var r = {
          el: row,
          cards: cards,
          idx: i % cards.length,
          dir: i === 1 ? -1 : 1,
          timer: null,
          delayTimer: null,
          suppressUntil: 0,
          tx: null,
        };
        row._lzStagger = r;
        rows.push(r);
        mostrar(r);
        if (i === 1 && !reduz) {
          r.delayTimer = setTimeout(function () {
            agendar(r);
          }, 2000);
        } else {
          agendar(r);
        }
        if (!row.dataset.staggerBound) {
          row.dataset.staggerBound = "true";
          row.addEventListener(
            "touchstart",
            function (e) {
              if (row._lzStagger) row._lzStagger.tx = e.touches[0].clientX;
            },
            { passive: true },
          );
          row.addEventListener(
            "touchend",
            function (e) {
              var s = row._lzStagger;
              if (!s || s.tx === null) return;
              var dx = e.changedTouches[0].clientX - s.tx;
              s.tx = null;
              if (Math.abs(dx) > 40) {
                s.suppressUntil = Date.now() + 400;
                avancar(s, dx < 0 ? 1 : -1);
                agendar(s);
              }
            },
            { passive: true },
          );
          row.addEventListener(
            "click",
            function (e) {
              var s = row._lzStagger;
              if (s && Date.now() < s.suppressUntil) {
                e.preventDefault();
                e.stopPropagation();
              }
            },
            true,
          );
        }
      });
  }
  function teardown() {
    rows.forEach(function (r) {
      parar(r);
      r.cards.forEach(function (c) {
        delete c.dataset.pos;
        c.tabIndex = 0;
      });
      r.el._lzStagger = null;
    });
    rows = [];
  }
  function init() {
    if (mq.matches) setup();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
  if (mq.addEventListener)
    mq.addEventListener("change", function (e) {
      if (e.matches) setup();
      else teardown();
    });
})();

/* MENU MOBILE LIQUID MORPH (só mobile): ao rolar para baixo, o
   cabeçalho some e surge a pílula dourada "Menu =" no topo direito;
   tocar expande o painel azul-marinho com os links que já existem.
   Fecha ao selecionar um item (handlers existentes), tocar fora,
   rolar a página ou apertar Esc. Voltar ao topo restaura o
   cabeçalho normal. Desktop não muda. */
(function () {
  var mq = window.matchMedia && window.matchMedia("(max-width:768px)");
  var header = document.querySelector(".header");
  var drawer = document.getElementById("mobile-drawer");
  var btn = document.getElementById("btn-menu-mobile");
  if (!mq || !header || !drawer || !btn) return;

  /* Botão vira rótulo "Menu" + ícone de 3 linhas (vira "=" na
     pílula e "X" quando aberto, só via CSS mobile). */
  btn.innerHTML =
    '<span class="lz-menu-label">Menu</span>' +
    '<span class="lz-menu-icon" aria-hidden="true">' +
    "<span></span><span></span><span></span></span>";
  var label = btn.querySelector(".lz-menu-label");

  /* X dourado embaixo à direita do painel */
  var list = drawer.querySelector(".mobile-drawer-list") || drawer;
  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lz-menu-close";
  closeBtn.setAttribute("aria-label", "Fechar menu");
  closeBtn.textContent = "×";
  list.appendChild(closeBtn);

  /* Cascata dos itens do painel */
  Array.prototype.forEach.call(list.children, function (item, i) {
    item.style.setProperty("--lz-i", i);
  });

  function aberto() {
    return drawer.classList.contains("open");
  }
  function fechar() {
    if (!aberto()) return;
    drawer.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
  closeBtn.addEventListener("click", fechar);
  /* "Fale conosco" dentro do painel abre o pop-up e fecha o menu */
  drawer.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("[data-open-modal]")) fechar();
  });
  /* Tocar fora do painel e do botão fecha */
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
    /* Rolar a página com o menu aberto fecha o menu */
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
    header.classList.toggle("lz-min", floating && !open);
    header.classList.toggle("lz-float", floating && open);
    header.classList.toggle("lz-open", mq.matches && open);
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
