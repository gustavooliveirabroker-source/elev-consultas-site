// ELEV CONSULTAS — filtro das soluções, atalhos para cada consulta, menu, seção atual e barra de ação do celular.
// Sem dependências.
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // filtro dos cartões de solução (o cartão de ajuda aparece sempre)
  var botoes = $$("#filtro button"), cards = $$("#cards .card");
  function filtrar(f) {
    botoes.forEach(function (o) { o.setAttribute("aria-pressed", o.dataset.f === f); });
    cards.forEach(function (c) { c.hidden = f !== "todos" && c.dataset.cat !== "sempre" && c.dataset.cat !== f; });
  }
  botoes.forEach(function (b) { b.addEventListener("click", function () { filtrar(b.dataset.f); }); });

  // atalhos (cartões da abertura, linha do tempo, rodapé): mostram o cartão da consulta com a lista aberta
  $$("[data-abre]").forEach(function (a) {
    a.addEventListener("click", function () {
      var alvo = document.getElementById(a.dataset.abre);
      if (!alvo) return;
      filtrar("todos");
      var lista = alvo.querySelector("details");
      if (lista) lista.open = true;
    });
  });

  // menu do celular: fecha ao escolher um destino ou ao clicar fora
  var menu = document.getElementById("mnav");
  if (menu) {
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.open = false; }); });
    document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  // lista de consultas do cabeçalho: fecha ao escolher, ao clicar fora ou com Esc
  var sub = document.getElementById("sub");
  if (sub) {
    $$("a", sub).forEach(function (a) { a.addEventListener("click", function () { sub.open = false; }); });
    document.addEventListener("click", function (e) { if (sub.open && !sub.contains(e.target)) sub.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") sub.open = false; });
  }

  if (!("IntersectionObserver" in window)) return;

  // menu do computador: marca a seção em que a pessoa está
  var links = $$(".menu > a"), porId = {};
  links.forEach(function (l) { porId[l.getAttribute("href").slice(1)] = l; });
  var espia = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (l) { l.classList.remove("aqui"); });
      porId[e.target.id].classList.add("aqui");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(porId).forEach(function (id) { var s = document.getElementById(id); if (s) espia.observe(s); });

  // celular: a barra de ação entra depois que a abertura sai da tela; de volta ao topo, nenhuma seção fica marcada
  var barra = document.getElementById("barra"), topo = document.getElementById("topo");
  if (topo) {
    new IntersectionObserver(function (es) {
      var naAbertura = es[0].isIntersecting;
      if (barra) barra.classList.toggle("on", !naAbertura);
      if (naAbertura && window.scrollY < 200) links.forEach(function (l) { l.classList.remove("aqui"); });
    }).observe(topo);
  }
})();
