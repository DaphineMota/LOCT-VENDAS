
const products = {
  basic: {
    name: "LOCT Basic",
    image: "assets/loct-basic.webp",
    description:
      "Conceito de chaveiro minimalista em preto fosco, com botão físico SOS e conexão Bluetooth planejada com o celular.",
  },

  prime: {
    name: "LOCT Prime",
    image: "assets/loct-prime.webp",
    description:
      "Conceito de dispositivo premium com GPS e conectividade móvel própria, sujeito a desenvolvimento e testes.",
  },

  gov: {
    name: "LOCT Gov",
    image: "assets/loct-gov.webp",
    description:
      "Conceito de dispositivo para iniciativas institucionais, com modelo de fornecimento e funcionalidades ainda em planejamento.",
  },

  ursinhosLoct: {
    name: "Ursinhos LOCT",
    image: "assets/ursinhos-loct.webp",
    description:
      "Ursinhos de pelúcia com o símbolo exclusivo LOCT, na coleção A beleza da marca. A integração eletrônica ainda será desenvolvida e testada.",
  },

  ursinhos: {
    name: "Ursinhos Coloridos",
    image: "assets/ursinhos.webp",
    description:
      "Pelúcias coloridas da coleção Discretos e seguros, com aparência de acessórios comuns. A integração eletrônica ainda está em estudo.",
  },

  gatinho: {
    name: "Gatinho Preto",
    image: "assets/gatinho.webp",
    description:
      "Conceito de chaveiro de pelúcia em formato de gatinho. A integração eletrônica ainda está em estudo.",
  },
};

// =====================================
// SELETORES
// =====================================

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

$("#year").textContent = new Date().getFullYear();

// =====================================
// FILTROS DOS PRODUTOS
// =====================================

let category = "todos";

const applyFilters = () => {
  const term = $("#search-input")
    .value.trim()
    .toLocaleLowerCase("pt-BR");

  let visible = 0;

  $$(".item").forEach((item) => {
    const show =
      (category === "todos" || item.dataset.category === category) &&
      item.dataset.name.includes(term);

    item.hidden = !show;

    if (show) {
      visible++;
    }
  });

  $("#no-results").hidden = visible !== 0;

  $$(".filter").forEach((btn) => {
    const active = btn.dataset.filter === category;

    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
};

// =====================================
// BOTÕES DOS FILTROS
// =====================================

$$(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    category = btn.dataset.filter;
    applyFilters();
  });
});

// =====================================
// BUSCA DE PRODUTOS
// =====================================

$("#search-toggle").addEventListener("click", () => {
  $("#search-panel").hidden = false;
  $("#search-input").focus();
});

$("#search-close").addEventListener("click", () => {
  $("#search-panel").hidden = true;
  $("#search-input").value = "";

  applyFilters();
});

$("#search-input").addEventListener("input", applyFilters);

// =====================================
// LINKS PARA FILTROS
// =====================================

$$("[data-jump-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    category = link.dataset.jumpFilter;
    $("#search-input").value = "";

    applyFilters();
  });
});

// =====================================
// SACOLA DE COMPRAS
// =====================================

const drawer = $("#drawer");
const overlay = $("#overlay");

const closeDrawer = () => {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");

  overlay.hidden = true;

  $("#bag-toggle").focus();
};

$("#bag-toggle").addEventListener("click", () => {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");

  overlay.hidden = false;

  $("#drawer-close").focus();
});

$("#drawer-close").addEventListener("click", closeDrawer);

$("#continue-shopping").addEventListener("click", closeDrawer);

overlay.addEventListener("click", closeDrawer);

// =====================================
// DETALHES DOS PRODUTOS
// =====================================

const dialog = $("#product-dialog");

$$(".details").forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = products[btn.dataset.product];

    $("#dialog-name").textContent = p.name;
    $("#dialog-image").src = p.image;
    $("#dialog-image").alt = p.name;
    $("#dialog-description").textContent = p.description;

    dialog.showModal();
  });
});

$("#dialog-close").addEventListener("click", () => {
  dialog.close();
});

$("#dialog-shop").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    dialog.close();
  }
});

// =====================================
// TECLA ESC PARA FECHAR A SACOLA
// =====================================

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer.classList.contains("open")) {
    closeDrawer();
  }
});

// =====================================
// LOCT STORE — MENU LATERAL DE COMPRAS
// =====================================

const botaoAbrirLoja = document.getElementById("abrir-loja");
const menuCompras = document.getElementById("menu-compras");
const botaoHamburguer = document.getElementById("menu-toggle");

function abrirMenuCompras() {
  if (!menuCompras || !botaoHamburguer) return;

  menuCompras.classList.add("aberto");
  menuCompras.setAttribute("aria-hidden", "false");

  botaoHamburguer.classList.add("menu-ativo");
  botaoHamburguer.setAttribute("aria-expanded", "true");
  botaoHamburguer.setAttribute("aria-label", "Fechar menu de compras");
}

function fecharMenuCompras() {
  if (!menuCompras || !botaoHamburguer) return;

  menuCompras.classList.remove("aberto");
  menuCompras.setAttribute("aria-hidden", "true");

  botaoHamburguer.classList.remove("menu-ativo");
  botaoHamburguer.setAttribute("aria-expanded", "false");
  botaoHamburguer.setAttribute("aria-label", "Abrir menu de compras");
}

// Abre ou fecha clicando nas três barrinhas.
botaoHamburguer?.addEventListener("click", () => {
  if (menuCompras.classList.contains("aberto")) {
    fecharMenuCompras();
  } else {
    abrirMenuCompras();
  }
});

// "Ir às compras" abre o menu e volta ao topo.
botaoAbrirLoja?.addEventListener("click", (event) => {
  event.preventDefault();

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  abrirMenuCompras();
});

// Fecha ao clicar fora do menu e fora do botão ☰.
document.addEventListener("click", (event) => {
  if (!menuCompras?.classList.contains("aberto")) return;

  const alvo = event.target;

  if (
    !menuCompras.contains(alvo) &&
    !botaoHamburguer.contains(alvo) &&
    !botaoAbrirLoja?.contains(alvo)
  ) {
    fecharMenuCompras();
  }
});

// Fecha ao pressionar Esc.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    fecharMenuCompras();
  }
});


/* =====================================
   LOCT STORE — VISIBILIDADE DOS BOTÕES LIMPAR
===================================== */


function atualizarBotoesLimpar() {
  document.querySelectorAll(".filtro-grupo").forEach((grupo) => {
    const botaoLimpar = grupo.querySelector(".limpar-grupo");

    if (!botaoLimpar) return;

    const possuiSelecao = Boolean(
      grupo.querySelector('input[type="checkbox"]:checked')
    );

    if (possuiSelecao) {
      botaoLimpar.hidden = false;
      botaoLimpar.classList.remove("saindo");
    } else if (!botaoLimpar.hidden) {
      botaoLimpar.classList.add("saindo");
    }
  });
}

// Esconde o botão somente quando a animação termina.
document.querySelectorAll(".limpar-grupo").forEach((botao) => {
  botao.addEventListener("animationend", (event) => {
    if (
      event.animationName === "desaparecerLimpar" &&
      botao.classList.contains("saindo")
    ) {
      botao.hidden = true;
      botao.classList.remove("saindo");
    }
  });
});


// Observa quando o consumidor marca ou desmarca uma opção.
document.querySelectorAll(".filtro-grupo").forEach((grupo) => {
  grupo.addEventListener("change", atualizarBotoesLimpar);
});

// Define o estado correto ao abrir a página.
atualizarBotoesLimpar();


// =====================================
// LOCT STORE — LIMPAR FILTROS POR GRUPO
// =====================================

document.querySelectorAll(".limpar-grupo").forEach((botao) => {
  botao.addEventListener("click", () => {
    const grupo = botao.closest(".filtro-grupo");

    if (!grupo) return;

    // Desmarca todas as opções deste grupo.
    grupo.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      checkbox.checked = false;
    });

    // Atualiza a visibilidade dos botões Limpar.
    atualizarBotoesLimpar();
  });
});
