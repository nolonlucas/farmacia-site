// ============================================================
// DADOS DOS MEDICAMENTOS (equivalente ao estoque em memória)
// ============================================================
const medicamentos = [
  { id:1,  nome:"Dipirona 500mg",      categoria:"Analgésicos",     preco:8.90,  quantidade:150, descricao:"Analgésico e antitérmico de ação rápida.",        emoji:"💊", imagem:"img/produtos/dipirona-500mg.webp",      destaque:true,  oferta:true,  desconto:30 },
  { id:2,  nome:"Dorflex",             categoria:"Analgésicos",     preco:18.50, quantidade:80,  descricao:"Alívio de dores musculares e tensão.",              emoji:"💊", imagem:"img/produtos/dorflex.webp",             destaque:true,  oferta:true,  desconto:25 },
  { id:3,  nome:"Engov",               categoria:"Outros",          preco:14.90, quantidade:60,  descricao:"Ressaca e efeitos do álcool.",                      emoji:"🟡", imagem:"img/produtos/engov.webp",               destaque:true,  oferta:false, desconto:0  },
  { id:4,  nome:"ENO Frutas",          categoria:"Digestivos",      preco:12.90, quantidade:90,  descricao:"Alívio rápido de azia e má digestão.",              emoji:"🧪", imagem:"img/produtos/eno-frutas.webp",          destaque:true,  oferta:true,  desconto:20 },
  { id:5,  nome:"Roacutan 20mg",       categoria:"Dermatológicos",  preco:89.90, quantidade:30,  descricao:"Tratamento para acne severa.",                      emoji:"💊", imagem:"img/produtos/roacutan-20mg.webp",       destaque:false, oferta:false, desconto:0  },
  { id:6,  nome:"Vitamina C 1g",       categoria:"Vitaminas",       preco:22.90, quantidade:200, descricao:"Suplemento vitamínico efervescente.",               emoji:"🟠", imagem:"img/produtos/vitamina-c-1g.webp",       destaque:false, oferta:true,  desconto:15 },
  { id:7,  nome:"Omeprazol 20mg",      categoria:"Digestivos",      preco:15.90, quantidade:120, descricao:"Protetor gástrico de uso contínuo.",                emoji:"💊", imagem:"img/produtos/omeprazol-20mg.webp",      destaque:false, oferta:false, desconto:0  },
  { id:8,  nome:"Loratadina 10mg",     categoria:"Alérgicos",       preco:11.90, quantidade:95,  descricao:"Antialérgico não sedativo.",                        emoji:"💊", imagem:"img/produtos/loratadina-10mg.webp",     destaque:false, oferta:true,  desconto:10 },
  { id:9,  nome:"Amoxicilina 500mg",   categoria:"Antibióticos",    preco:28.90, quantidade:45,  descricao:"Antibiótico de amplo espectro.",                    emoji:"💊", imagem:"img/produtos/amoxicilina-500mg.webp",   destaque:false, oferta:false, desconto:0  },
  { id:10, nome:"Buscopan Composto",   categoria:"Analgésicos",     preco:19.90, quantidade:70,  descricao:"Cólicas e dores abdominais.",                       emoji:"💊", imagem:"img/produtos/buscopan-composto.webp",   destaque:true,  oferta:true,  desconto:35 },
  { id:11, nome:"Neosaldina",          categoria:"Analgésicos",     preco:16.90, quantidade:85,  descricao:"Cefaleia e enxaqueca.",                             emoji:"🔵", imagem:"img/produtos/neosaldina.webp",          destaque:true,  oferta:false, desconto:0  },
  { id:12, nome:"Rennies",             categoria:"Digestivos",      preco:13.50, quantidade:55,  descricao:"Antiácido mastigável.",                             emoji:"🟤", imagem:"img/produtos/rennies.webp",             destaque:false, oferta:true,  desconto:20 },
  { id:13, nome:"Probiótico Simfort",  categoria:"Vitaminas",       preco:79.90, quantidade:35,  descricao:"Equilíbrio da flora intestinal.",                   emoji:"🧫", imagem:"img/produtos/probiotico-simfort.webp",  destaque:false, oferta:false, desconto:0  },
  { id:14, nome:"Cetoprofeno 100mg",   categoria:"Analgésicos",     preco:24.90, quantidade:60,  descricao:"Anti-inflamatório potente.",                        emoji:"💊", imagem:"img/produtos/cetoprofeno-100mg.webp",   destaque:false, oferta:true,  desconto:15 },
  { id:15, nome:"Rivotril 0.5mg",      categoria:"Neurológicos",    preco:38.90, quantidade:25,  descricao:"Ansiedade e epilepsia — uso controlado.",           emoji:"💊", imagem:"img/produtos/rivotril-05mg.webp",       destaque:false, oferta:false, desconto:0  },
  { id:16, nome:"Estomazil",           categoria:"Digestivos",      preco:17.50, quantidade:65,  descricao:"Antiácido e antiflatulento.",                       emoji:"🔴", imagem:"img/produtos/estomazil.webp",           destaque:false, oferta:true,  desconto:10 },
];

const categorias = ["Todos","Analgésicos","Digestivos","Vitaminas","Alérgicos","Antibióticos","Dermatológicos","Neurológicos","Outros"];

// ── helpers ──
function brl(v) { return "R$ " + v.toFixed(2).replace(".", ","); }

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

function precoOriginal(m) {
  return m.oferta && m.desconto > 0 ? m.preco / (1 - m.desconto / 100) : null;
}

// ── Imagem do produto (com fallback automático pro emoji se a imagem falhar) ──
function mediaHTML(m, cls) {
  if (m.imagem) {
    return `<img src="${m.imagem}" alt="${m.nome}" class="${cls}" loading="lazy"
      onerror="this.outerHTML='<span class=&quot;${cls} ${cls}--fallback&quot;>${m.emoji}</span>'"/>`;
  }
  return `<span class="${cls} ${cls}--fallback">${m.emoji}</span>`;
}

// ── Card HTML ──
function cardHTML(m, link = "produto.html") {
  const orig = precoOriginal(m);
  const baixo = m.quantidade < 30;
  return `
    <a href="${link}?id=${m.id}" class="product-card" style="text-decoration:none;color:inherit;">
      ${m.oferta ? `<div class="badge-oferta">-${m.desconto}%</div>` : ""}
      <div class="badge-estoque${baixo ? " baixo" : ""}">${m.quantidade} un.</div>
      <div class="product-emoji">${mediaHTML(m, "product-img")}</div>
      <div class="product-name">${m.nome}</div>
      <div class="product-category">${m.categoria}</div>
      <div class="product-price-box">
        ${orig ? `<div class="price-original">${brl(orig)}</div>` : ""}
        <div class="price-current"><span>R$ </span>${m.preco.toFixed(2).replace(".", ",")}</div>
      </div>
      <button class="btn-add" onclick="event.preventDefault();event.stopPropagation();addToCart(${m.id})">+ Adicionar</button>
    </a>`;
}

// ── Nav ativo ──
function setNavActive() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(a => {
    const href = a.getAttribute("href") || "";
    if (href.includes(page) || (page === "index.html" && href === "index.html")) {
      a.classList.add("active");
    }
  });
}

// ── Busca com autocomplete ──
function setupHeaderSearch() {
  const form  = document.getElementById("header-search");
  const input = document.getElementById("search-input");
  const dd    = document.getElementById("search-dropdown");
  if (!form || !input || !dd) return;

  // submit normal
  form.addEventListener("submit", e => {
    e.preventDefault();
    const q = input.value.trim();
    if (q) { dd.classList.remove("open"); location.href = `produtos.html?busca=${encodeURIComponent(q)}`; }
  });

  // digitar → abrir dropdown
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { dd.classList.remove("open"); return; }
    renderDropdown(q);
    dd.classList.add("open");
  });

  input.addEventListener("focus", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length >= 2) dd.classList.add("open");
  });

  // fechar ao clicar fora
  document.addEventListener("click", e => {
    if (!form.contains(e.target) && !dd.contains(e.target)) {
      dd.classList.remove("open");
    }
  });
}

function renderDropdown(q) {
  const dd = document.getElementById("search-dropdown");
  if (!dd) return;

  // termos sugeridos: nomes que contêm a query
  const termos = medicamentos
    .filter(m => m.nome.toLowerCase().includes(q))
    .slice(0, 5)
    .map(m => m.nome);

  // produtos sugeridos: até 4
  const produtos = medicamentos
    .filter(m => m.nome.toLowerCase().includes(q) || m.categoria.toLowerCase().includes(q) || m.descricao.toLowerCase().includes(q))
    .slice(0, 4);

  if (termos.length === 0 && produtos.length === 0) {
    dd.innerHTML = `<div class="search-dd-empty">Nenhum resultado para "<strong>${q}</strong>"</div>`;
    return;
  }

  const iconeLupa = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;

  let html = "";

  // termos sugeridos
  if (termos.length > 0) {
    html += `<div class="search-dd-section">
      <div class="search-dd-label">Termos sugeridos</div>
      ${termos.map(t => `
        <div class="search-dd-term" onclick="buscarTermo('${t.replace(/'/g,"\\'")}')">
          ${iconeLupa}
          <span>${destacar(t, q)}</span>
        </div>`).join("")}
    </div>`;
  }

  // produtos sugeridos
  if (produtos.length > 0) {
    html += `<div class="search-dd-section" style="padding-bottom:0;">
      <div class="search-dd-label">Produtos sugeridos</div>
    </div>
    <div class="search-dd-products">
      ${produtos.map(m => {
        const orig = precoOriginal(m);
        return `<div class="search-dd-product" onclick="irParaProduto(${m.id})">
          <div class="prod-emoji">${mediaHTML(m, "prod-img")}</div>
          <div class="prod-info">
            ${m.oferta ? `<div class="search-dd-badge">-${m.desconto}%</div>` : ""}
            <div class="prod-name">${destacar(m.nome, q)}</div>
            <div class="prod-cat">${m.categoria}</div>
            ${orig ? `<div class="prod-preco-orig">${brl(orig)}</div>` : ""}
            <div class="prod-preco">${brl(m.preco)}</div>
          </div>
        </div>`;
      }).join("")}
    </div>`;
  }

  dd.innerHTML = html;
}

function destacar(texto, q) {
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`, "gi");
  return texto.replace(re, "<strong>$1</strong>");
}

function buscarTermo(termo) {
  const input = document.getElementById("search-input");
  const dd    = document.getElementById("search-dropdown");
  if (input) input.value = termo;
  if (dd) dd.classList.remove("open");
  location.href = `produtos.html?busca=${encodeURIComponent(termo)}`;
}

function irParaProduto(id) {
  const dd = document.getElementById("search-dropdown");
  if (dd) dd.classList.remove("open");
  location.href = `produto.html?id=${id}`;
}


// ── Header injetável (usado por todas as páginas) ──
function headerHTML(activePage) {
  const isActive = p => activePage === p ? "active" : "";
  return `
  <div class="topbar">🚚 Receba em até 1 hora com entrega rápida &nbsp;|&nbsp; 💊 Retire na farmácia em 30min, grátis!</div>
  <header>
    <div class="header-main">
      <a href="index.html" class="logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="8" fill="#007b6e"/>
          <path d="M14 6v16M6 14h16" stroke="white" stroke-width="3" stroke-linecap="round"/>
        </svg>
        FarmáciaTech
      </a>
      <div class="search-wrap">
        <form class="search-bar" id="header-search" autocomplete="off">
          <input type="text" id="search-input" placeholder="Buscar medicamentos, vitaminas..." autocomplete="off"/>
          <button type="submit">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </form>
        <div class="search-dropdown" id="search-dropdown"></div>
      </div>
      <div class="header-actions">
        <a href="produtos.html" class="header-action">
          <span class="icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
              <rect x="9" y="3" width="6" height="4" rx="1"/>
              <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
            </svg>
          </span>
          <span class="label">Compra com<br>receita</span>
        </a>
        <a href="login.html" id="user-action-link" class="header-action">
          <span class="icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </span>
          <span class="label" id="user-action-label">Entrar ou<br>cadastrar</span>
        </a>
        <a href="estoque.html" class="header-action">
          <span class="icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
            </svg>
          </span>
          <span class="label">Acompanhar<br>pedidos</span>
        </a>
        <a href="carrinho.html" class="header-action">
          <span class="icon" style="position:relative;display:inline-block;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span class="cart-badge" id="cart-count">0</span>
          </span>
          <span class="label">Cesta<br><span id="cart-value">R$ 0,00</span></span>
        </a>
      </div>
    </div>
    <nav>
      <div class="nav-inner">
        <a href="index.html" class="nav-link ${isActive('index')}">Início</a>
        <a href="produtos.html" class="nav-link ${isActive('produtos')}">Medicamentos</a>
        <a href="produtos.html?categoria=Vitaminas" class="nav-link">Vitaminas</a>
        <a href="produtos.html?categoria=Digestivos" class="nav-link">Digestivos</a>
        <a href="produtos.html?categoria=Alérgicos" class="nav-link">Alérgicos</a>
        <a href="estoque.html" class="nav-link ${isActive('estoque')}">Estoque Admin</a>
        <a href="produtos.html?oferta=1" class="nav-btn">Ofertas do dia</a>
      </div>
    </nav>
  `;
}

function footerHTML() {
  return `
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-col">
        <h4 style="display:flex;align-items:center;gap:8px;">
          <svg width="20" height="20" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#007b6e"/><path d="M14 6v16M6 14h16" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>
          FarmáciaTech
        </h4>
        <p style="font-size:13px;line-height:1.6;">Site estático com HTML, CSS e JavaScript puro. Sem dependências externas.</p>
      </div>
      <div class="footer-col">
        <h4>Minha Conta</h4>
        <a href="login.html">Entrar</a>
        <a href="cadastro.html">Criar conta</a>
        <a href="conta.html">Meus pedidos</a>
        <a href="carrinho.html">Minha cesta</a>
      </div>
      <div class="footer-col">
        <h4>Serviços</h4>
        <a href="produtos.html">Compra com receita</a>
        <a href="produtos.html">Manipulação</a>
        <a href="produtos.html">Vacinas e Exames</a>
      </div>
      <div class="footer-col">
        <h4>Institucional</h4>
        <a href="#">Sobre nós</a>
        <a href="#">Política de privacidade</a>
        <a href="estoque.html">Painel Admin</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 FarmáciaTech — Todos os direitos reservados</span>
      <span>CNPJ 00.000.000/0001-00 | CRF-SP 000.000</span>
    </div>
  </div>`;
}

function mountLayout(activePage) {
  const h = document.getElementById("app-header");
  const f = document.getElementById("app-footer");
  if (h) h.innerHTML = headerHTML(activePage);
  if (f) f.innerHTML = footerHTML();
  setupHeaderSearch();
}

// ── Carrossel de banners (hero) ──
function initHeroCarousel(intervalMs = 5000) {
  const track = document.getElementById("hero-track");
  const dotsWrap = document.getElementById("hero-dots");
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) return;

  let current = 0;
  let timer = null;

  track.style.width = `${total * 100}%`;
  slides.forEach(s => { s.style.width = `${100 / total}%`; });

  dotsWrap.innerHTML = slides.map((_, i) =>
    `<button class="hero-dot${i === 0 ? " active" : ""}" aria-label="Ir para o slide ${i + 1}" onclick="goToHeroSlide(${i})"></button>`
  ).join("");

  function render() {
    track.style.transform = `translateX(-${current * (100 / total)}%)`;
    Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle("active", i === current));
  }

  function next() {
    current = (current + 1) % total;
    render();
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, intervalMs);
  }
  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  window.goToHeroSlide = (i) => {
    current = i;
    render();
    startAuto();
  };

  const carousel = document.getElementById("hero-carousel");
  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  render();
  startAuto();
}

document.addEventListener("DOMContentLoaded", () => {
  setNavActive();
  setupHeaderSearch();
});
