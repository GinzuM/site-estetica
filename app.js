document.addEventListener("DOMContentLoaded", () => {
  const c = SITE_CONFIG;

  const criarLinkWhatsApp = (msg) => {
    const texto = encodeURIComponent(msg || c.mensagemWhatsapp);
    return `https://wa.me/${c.whatsapp}?text=${texto}`;
  };

  // Textos principais e Links de CTA
  document.getElementById("page-title").textContent = c.nome;
  document.getElementById("header-logo").textContent = c.nome;
  document.getElementById("hero-title").textContent = c.slogan;
  document.getElementById("hero-subtitle").textContent = c.subtituloHero;

  const linkPadrao = criarLinkWhatsApp(c.mensagemWhatsapp);
  ["header-cta", "hero-cta", "contato-cta", "whatsapp-float"].forEach((id) => {
    document.getElementById(id).href = linkPadrao;
  });

  // Imagens
  document.getElementById("hero-img").src = c.imagens.hero;
  document.getElementById("sobre-img").src = c.imagens.sobre;

  // Diferenciais
  const difContainer = document.getElementById("diferenciais-list");
  c.diferenciais.forEach((item) => {
    const div = document.createElement("div");
    div.className = "diferencial-item";

    const h3 = document.createElement("h3");
    h3.textContent = item.titulo;

    const p = document.createElement("p");
    p.textContent = item.texto;

    div.append(h3, p);
    difContainer.appendChild(div);
  });

  // Serviços
  const servContainer = document.getElementById("servicos-list");
  c.servicos.forEach((serv) => {
    const card = document.createElement("article");
    card.className = "card";

    const body = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = serv.titulo;

    const p = document.createElement("p");
    p.textContent = serv.descricao;
    body.append(h3, p);

    const a = document.createElement("a");
    a.className = "card-link";
    a.href = criarLinkWhatsApp(serv.mensagemBotao);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Agendar este procedimento →";

    card.append(body, a);
    servContainer.appendChild(card);
  });

  // Sobre
  document.getElementById("sobre-title").textContent = c.sobre.titulo;
  const sobreParagrafos = document.getElementById("sobre-paragraphs");
  c.sobre.paragrafos.forEach((texto) => {
    const p = document.createElement("p");
    p.textContent = texto;
    sobreParagrafos.appendChild(p);
  });

  // Avaliações
  const avalContainer = document.getElementById("avaliacoes-list");
  c.avaliacoes.forEach((av) => {
    const card = document.createElement("article");
    card.className = "card";

    const p = document.createElement("p");
    p.textContent = `"${av.texto}"`;

    const span = document.createElement("span");
    span.className = "avaliacao-autor";
    span.textContent = `★★★★★ — ${av.autor}`;

    card.append(p, span);
    avalContainer.appendChild(card);
  });

  // Contato e Mapa
  document.getElementById("contato-endereco").textContent = c.endereco;
  document.getElementById("contato-pagamentos").textContent = c.pagamentos;
  document.getElementById("contato-mapa").src = c.mapaIframeUrl;

  const horariosUl = document.getElementById("contato-horarios");
  c.horarios.forEach((h) => {
    const li = document.createElement("li");
    li.textContent = h;
    horariosUl.appendChild(li);
  });

  if (c.instagram) {
    const instaBtn = document.getElementById("contato-insta");
    instaBtn.href = c.instagram;
    instaBtn.style.display = "inline-block";
  }

  // Rodapé
  const ano = new Date().getFullYear();
  document.getElementById("footer-copy").textContent = `© ${ano} ${c.nome}. Todos os direitos reservados.`;
});