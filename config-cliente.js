/* ============================================================
   CONFIGURAÇÃO DO CLIENTE — LUZITANA
   Edite SÓ este arquivo para trocar e-mail, telefones, WhatsApp,
   endereços e redes sociais em TODOS os sites (portal, Ar,
   Produtos e Assistência). Não precisa mexer no resto do código.
   ============================================================ */
window.LUZITANA_CONFIG = {
  ar: {
    nome: "Luzitana Ar",
    email: "felipee.fariass.770@gmail.com", // recebe os orçamentos por e-mail
    telefone: "(51) 3343-2099", // aparece no "Ligue agora" e nos contatos
    whatsapp: "555133432099", // só números: 55 + DDD + número
    endereco: "Rua Luzitana, 91",
    enderecoCompleto: "Rua Luzitana, 91 – São João, Porto Alegre – RS, CEP 90520-080",
    instagram: "", // cole o link completo, ex.: https://instagram.com/luzitanaar
    facebook: "", // cole o link completo da página
  },
  assistencia: {
    nome: "Luzitana Assistência",
    email: "felipee.fariass.770@gmail.com", // e-mail da Assistência (textos/links dela)
    telefone: "(51) 3343-1879",
    whatsapp: "555133431879",
    endereco: "Rua Luzitana, 22",
    enderecoCompleto: "Rua Luzitana, 22 – São João, Porto Alegre – RS, CEP 90520-080",
    instagram: "",
    facebook: "",
  },
};

/* ------------------------------------------------------------
   Daqui para baixo é o motor: aplica a configuração acima nos
   textos e links da página e liga o efeito de surgimento ao
   rolar. Não precisa editar.
   ------------------------------------------------------------ */
(function () {
  if (window.__lzConfigAplicado) return;
  window.__lzConfigAplicado = true;
  var cfg = window.LUZITANA_CONFIG;

  /* Valores atuais escritos nas páginas -> valores da configuração */
  var trocas = [
    ["(51) 3343-2099", cfg.ar.telefone],
    ["(51) 3343-1879", cfg.assistencia.telefone],
    ["555133432099", cfg.ar.whatsapp],
    ["555133431879", cfg.assistencia.whatsapp],
    /* o e-mail é trocado por unidade em aplicarConfig (cada site
       usa o e-mail da sua unidade, não um valor único) */
    ["Rua Luzitana, 91 – São João, Porto Alegre – RS, CEP 90520-080", cfg.ar.enderecoCompleto],
    ["Rua Luzitana, 91", cfg.ar.endereco],
    ["Rua Luzitana, 22 – São João, Porto Alegre – RS, CEP 90520-080", cfg.assistencia.enderecoCompleto],
    ["Rua Luzitana, 22", cfg.assistencia.endereco],
  ].filter(function (t) {
    return t[0] !== t[1];
  });
  /* Endereço completo: só troca se for editado acima, para não
     mudar a formatação atual dos rodapés/contatos. */
  [
    [
      "Rua Luzitana, 91 – São João, Porto Alegre – RS, CEP 90520-080",
      cfg.ar.enderecoCompleto,
      [
        "Rua Luzitana, 91 – São João, Porto Alegre – RS · CEP 90520-080",
        "Rua Luzitana, 91 – São João · CEP 90520-080",
      ],
    ],
    [
      "Rua Luzitana, 22 – São João, Porto Alegre – RS, CEP 90520-080",
      cfg.assistencia.enderecoCompleto,
      [
        "Rua Luzitana, 22 – São João, Porto Alegre – RS · CEP 90520-080",
        "Rua Luzitana, 22 – São João · CEP 90520-080",
      ],
    ],
  ].forEach(function (item) {
    if (item[1] && item[1] !== item[0]) {
      item[2].forEach(function (variante) {
        trocas.unshift([variante, item[1]]);
      });
    }
  });

  function digitos(valor) {
    return String(valor || "").replace(/\D/g, "");
  }
  function telefoneHref(unidade) {
    var numero = digitos(unidade.telefone);
    if (numero && numero.indexOf("55") !== 0) numero = "55" + numero;
    return numero ? "tel:+" + numero : null;
  }

  /* Unidade de um elemento: na prévia, cada site fica numa aba
     (data-view); nas páginas reais, vale o caminho da página. */
  function unidadeDe(el) {
    var aba = el.closest ? el.closest("[data-view]") : null;
    if (aba) {
      return aba.getAttribute("data-view") === "assistencia"
        ? cfg.assistencia
        : cfg.ar;
    }
    return /assistencia/i.test(location.pathname)
      ? cfg.assistencia
      : cfg.ar;
  }

  function aplicarConfig() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nos = [];
    while (walker.nextNode()) nos.push(walker.currentNode);
    nos.forEach(function (no) {
      var texto = no.nodeValue;
      trocas.forEach(function (t) {
        texto = texto.split(t[0]).join(t[1]);
      });
      if (texto.indexOf("felipee.fariass.770@gmail.com") !== -1) {
        texto = texto
          .split("felipee.fariass.770@gmail.com")
          .join(unidadeDe(no.parentElement || document.body).email);
      }
      if (texto !== no.nodeValue) no.nodeValue = texto;
    });
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      var novo = href;
      trocas.forEach(function (t) {
        novo = novo.split(t[0]).join(t[1]);
      });
      if (novo.indexOf("felipee.fariass.770@gmail.com") !== -1) {
        novo = novo
          .split("felipee.fariass.770@gmail.com")
          .join(unidadeDe(a).email);
      }
      /* "Ligue agora": o link tel: acompanha o telefone da unidade
         (os formatos tel:+5133432099 e tel:5133432099 não batem
         com o número de WhatsApp trocado acima). */
      if (/^tel:/i.test(href)) {
        var unidade =
          href.indexOf("33431879") !== -1
            ? cfg.assistencia
            : href.indexOf("33432099") !== -1
              ? cfg.ar
              : unidadeDe(a);
        novo = telefoneHref(unidade) || novo;
      }
      if (novo !== href) a.setAttribute("href", novo);
    });
    /* Ícones de redes sociais (Instagram/Facebook) */
    [
      ['a[title="Instagram"], a[aria-label="Instagram"]', "instagram"],
      ['a[title="Facebook"], a[aria-label="Facebook"]', "facebook"],
    ].forEach(function (item) {
      document.querySelectorAll(item[0]).forEach(function (a) {
        var link = unidadeDe(a)[item[1]];
        if (link) {
          a.href = link;
          a.target = "_blank";
          a.rel = "noopener";
        }
      });
    });
  }

  /* Efeito: o conteúdo surge suavemente conforme rola a tela */
  function ligarReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    /* Na prévia, cada site inteiro fica dentro de uma section.lz-site:
       ela fica fora do efeito (só as seções de cada site surgem).
       Seções em abas ocultas são observadas do mesmo jeito: ao trocar
       de aba, o observer dispara para o que estiver na tela. */
    var alvos = document.querySelectorAll("section:not(.lz-site), footer");
    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (e.isIntersecting) {
            obs.unobserve(e.target);
            /* Anima ao entrar, sem esconder o conteudo antes de rolar:
               links e botoes abaixo da dobra continuam alcancaveis. */
            if (e.target.animate) {
              e.target.animate(
                [
                  { opacity: 0, transform: "translateY(28px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                { duration: 700, easing: "ease" },
              );
            }
          }
        });
      },
      /* threshold 0: seção muito alta (ex.: catálogo de Produtos no
         celular) surge assim que a borda entra na tela, sem precisar
         mostrar uma fração dela — nada fica escondido. */
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );
    alvos.forEach(function (el) {
      obs.observe(el);
    });
  }

  function iniciar() {
    aplicarConfig();
    ligarReveal();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
  window.addEventListener("load", aplicarConfig);
})();
