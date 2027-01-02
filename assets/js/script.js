/* ============================================================
   Portfólio Paulo Brandão
   1) Dados do GitHub (foto e projetos)
   2) Formulário com validação
   3) Efeitos de scroll (GSAP + Lenis). Se as bibliotecas não carregarem
      ou o usuário pedir "menos movimento", o site funciona sem eles.
   ============================================================ */

const raiz = document.documentElement;
const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const temBibliotecas = Boolean(window.gsap && window.ScrollTrigger && window.Lenis);
const animar = temBibliotecas && !reduzirMovimento;
if (!animar) raiz.classList.remove('anim');

/* ---------- 1) GitHub ---------- */
const USUARIO = 'paulobrandao26';

// O GitHub às vezes erra a linguagem principal (ex.: scripts de apoio contam mais que o jogo).
const linguagemCerta = {
  'voxel-defense': 'JavaScript',
  'publicai-monitor-web': 'TypeScript',
  'equipe-autonoma': 'Python',
  'agente-whatsapp': 'Python',
};

const linguagens = {
  JavaScript: 'javascript', TypeScript: 'typescript', Python: 'python', Java: 'java',
  HTML: 'html', CSS: 'css', PHP: 'php', 'C#': 'csharp', Go: 'go', Kotlin: 'kotlin', Swift: 'swift',
};

// Sem o i18n carregado, usa o texto de reserva (padrao) em vez de deixar vazio
const t = (chave, padrao = '') => (window.i18n && window.i18n.t(chave)) || padrao;
const linkSeguro = (url) => (/^https?:\/\//i.test(url || '') ? url : null);

const nomesProjetos = {
  'agente-avaliacoes': 'Agente de Avaliações',
  'equipe-autonoma': 'Devs Agentes',
  'agente-whatsapp': 'Agente de WhatsApp',
  'publicai-monitor-web': 'Licitalvo',
  'site-corrida-de-rua': 'Eixo Run',
  'alerta-validade': 'Validade Certa',
  'voxel-defense': 'Voxel Defense',
  'site-lojafit': 'Site Loja Fit',
  'assistente-parceiros-rag': 'Assistente RAG de Parceiros',
};

function nomeLegivel(nome) {
  const conhecido = nomesProjetos[nome.toLowerCase()];
  if (conhecido) return conhecido;
  return nome.replace(/[-_]/g, ' ').replace(/\b\w/g, (letra) => letra.toUpperCase());
}

function atualizarQuadro(quadro, repositorio) {
  const chave = repositorio.name.toLowerCase();
  quadro.querySelector('[data-name]').textContent = nomeLegivel(repositorio.name);
  const desc = quadro.querySelector('[data-desc]');
  desc.dataset.i18n = t(`proj.${chave}`) ? `proj.${chave}` : 'proj.fallback';
  desc.textContent = t(desc.dataset.i18n, desc.textContent);
  const github = linkSeguro(repositorio.html_url);
  const botaoGithub = quadro.querySelector('[data-github]'); // projeto com repositório privado não tem o botão
  if (github && botaoGithub) botaoGithub.href = github;

  const lang = quadro.querySelector('[data-lang]');
  const linguagem = linguagemCerta[chave] || repositorio.language;
  if (linguagem) {
    delete lang.dataset.i18n;
    lang.textContent = linguagem;
  } else {
    lang.dataset.i18n = 'proj.repoPublico';
    lang.textContent = t('proj.repoPublico', 'Repositório público');
  }
  quadro.querySelector('[data-lang-icon]').src =
    `./assets/icons/languages/${linguagens[linguagem] || 'github'}.svg`;

  let deploy = quadro.querySelector('[data-deploy]');
  const site = linkSeguro(repositorio.homepage);
  if (deploy?.dataset.deploy === 'fixo') return; // "fixo": vale o endereço escrito no HTML, não o do GitHub
  if (site) {
    if (!deploy) {
      deploy = document.createElement('a');
      deploy.className = 'botao botao--branco';
      deploy.dataset.deploy = '';
      deploy.target = '_blank';
      deploy.rel = 'noopener noreferrer';
      deploy.dataset.i18n = 'proj.online';
      deploy.textContent = t('proj.online', 'Ver online');
      quadro.querySelector('.quadro__acoes').append(deploy);
    }
    deploy.href = site;
  } else {
    deploy?.remove();
  }
}

async function carregarProjetos() {
  try {
    const resposta = await fetch(`https://api.github.com/users/${USUARIO}/repos?sort=updated&per_page=100`);
    if (!resposta.ok) throw new Error(`GitHub respondeu ${resposta.status}`);
    const repositorios = await resposta.json();
    const porNome = new Map(repositorios.map((r) => [r.name.toLowerCase(), r]));

    document.querySelectorAll('.quadro[data-repo]').forEach((quadro) => {
      const repositorio = porNome.get(quadro.dataset.repo.toLowerCase());
      if (repositorio) atualizarQuadro(quadro, repositorio);
    });
  } catch (erro) {
    console.error('Não foi possível carregar os projetos do GitHub:', erro);
  }
}

carregarProjetos();

/* ---------- 2) Formulário ---------- */
const formulario = document.querySelector('#formulario');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

formulario.addEventListener('submit', function (event) {
  event.preventDefault();

  formulario.querySelectorAll('.erro').forEach((span) => {
    span.textContent = '';
    delete span.dataset.i18n;
  });

  let valido = true;
  // a chave fica no span, então a mensagem troca junto se o idioma mudar
  function falhar(campo, erro, chave) {
    erro.dataset.i18n = chave;
    erro.textContent = t(chave, 'Confira este campo.');
    if (valido) campo.focus();
    valido = false;
  }

  const nome = document.querySelector('#nome');
  if (nome.value.trim().length < 3) {
    falhar(nome, document.querySelector('#erro-nome'), 'erro.nome');
  }

  const email = document.querySelector('#email');
  if (!emailRegex.test(email.value.trim())) {
    falhar(email, document.querySelector('#erro-email'), 'erro.email');
  }

  const assunto = document.querySelector('#assunto');
  if (assunto.value.trim().length < 5) {
    falhar(assunto, document.querySelector('#erro-assunto'), 'erro.assunto');
  }

  const mensagem = document.querySelector('#mensagem');
  if (mensagem.value.trim().length === 0) {
    falhar(mensagem, document.querySelector('#erro-mensagem'), 'erro.mensagem');
  }

  if (valido) {
    const botao = formulario.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.dataset.i18n = 'form.enviando';
    botao.textContent = t('form.enviando', 'Enviando...');
    formulario.submit();
  }
});

/* ---------- 3) Efeitos ---------- */
const quadros = [...document.querySelectorAll('.quadro')];
const hudAtual = document.querySelector('#hud-atual');
const hudBarra = document.querySelector('#hud-barra');
const hudTotal = document.querySelector('#hud-total');
if (hudTotal) hudTotal.textContent = String(quadros.length).padStart(2, '0');

function atualizarHud(progresso) {
  const p = Math.min(1, Math.max(0, progresso));
  const indice = Math.round(p * (quadros.length - 1)) + 1;
  hudAtual.textContent = String(indice).padStart(2, '0');
  hudBarra.style.transform = `scaleX(${p})`;
}

/* Card aberto: um por vez, com vídeo e explicação */
let aberto = null;
let ultimaTransicao = null;
let centralizar = (quadro) => {
  quadro.scrollIntoView({ block: 'start', inline: 'center', behavior: 'instant' });
  if (animar) ScrollTrigger.refresh(); // a altura da página mudou
};

function trocarTexto(botao, chave) {
  botao.dataset.i18n = chave;
  botao.textContent = t(chave, botao.textContent);
}

function tocar(quadro, ligar) {
  const video = quadro.querySelector('video');
  if (ligar) video.play().catch(() => {}); // o navegador pode bloquear: fica a capa
  else video.pause();
  const botao = quadro.querySelector('.detalhe__pausar');
  const chave = ligar ? 'det.pausar' : 'det.tocar';
  botao.classList.toggle('is-parado', !ligar);
  botao.dataset.i18nAttr = `aria-label:${chave}`;
  botao.setAttribute('aria-label', t(chave, botao.getAttribute('aria-label')));
}

function estaNaTela(quadro) {
  const { top, bottom } = quadro.getBoundingClientRect();
  return bottom > window.innerHeight / 3 && top < window.innerHeight; // uma sobra do card na borda não conta
}

function abrirQuadro(novo) {
  const mudar = () => {
    const anterior = aberto;
    const alvo = novo || anterior;
    if (!alvo) return;
    const visivel = estaNaTela(alvo); // quem já rolou para longe não é puxado de volta
    aberto = novo;
    [anterior, novo].forEach((quadro) => {
      if (!quadro) return;
      const abre = quadro === novo;
      const botao = quadro.querySelector('.quadro__abrir');
      quadro.classList.toggle('is-aberto', abre);
      quadro.querySelector('.detalhe').hidden = !abre;
      botao.setAttribute('aria-expanded', String(abre));
      trocarTexto(botao, abre ? 'det.fechar' : 'det.abrir');
      tocar(quadro, abre && !reduzirMovimento);
    });
    if (!visivel) {
      if (animar) ScrollTrigger.refresh();
      return;
    }
    centralizar(alvo);
    alvo.querySelector('.quadro__abrir').focus({ preventScroll: true });
  };
  if (!document.startViewTransition || reduzirMovimento) { mudar(); return; }
  quadros.forEach((quadro, i) => { quadro.style.viewTransitionName = `quadro-${i}`; });
  const transicao = document.startViewTransition(mudar);
  ultimaTransicao = transicao;
  transicao.ready.catch(() => {}); // clique rápido em outro card: a nova animação assume
  transicao.finished.finally(() => {
    if (transicao === ultimaTransicao) quadros.forEach((quadro) => { quadro.style.viewTransitionName = ''; });
  });
}

quadros.forEach((quadro) => {
  quadro.querySelector('.quadro__abrir').addEventListener('click', () => abrirQuadro(quadro === aberto ? null : quadro));
  quadro.querySelector('.detalhe__fechar').addEventListener('click', () => abrirQuadro(null));
  quadro.querySelector('.detalhe__pausar').addEventListener('click', () => tocar(quadro, quadro.querySelector('video').paused));
  quadro.querySelector('.detalhe__blocos').dataset.lenisPrevent = '';
});
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && aberto) abrirQuadro(null);
});

// Faixa de tecnologias: duplica o conteúdo para o laço ficar contínuo
function prepararFaixa() {
  document.querySelectorAll('.faixa__trilho').forEach((trilho) => {
    const copia = document.createElement('div');
    copia.style.display = 'contents';
    copia.setAttribute('aria-hidden', 'true');
    trilho.innerHTML += `<div style="display:contents" aria-hidden="true">${trilho.innerHTML.repeat(3)}</div>`; // um conjunto só não enche telas largas
    copia.innerHTML = trilho.innerHTML;
    trilho.append(copia);
  });
}

// Carrossel nativo (celular, "menos movimento" ou sem bibliotecas): o HUD acompanha o deslize
function ligarHudNativo() {
  const trilho = document.querySelector('#trilho');
  const atualizar = () => {
    const max = trilho.scrollWidth - trilho.clientWidth;
    atualizarHud(max > 0 ? trilho.scrollLeft / max : 0);
  };
  trilho.addEventListener('scroll', atualizar, { passive: true });
  atualizar();
}

// Lê o texto em palavras, guardando quais pedaços estão em <strong>
// (ex.: "automação" em negrito seguido de "." vira uma palavra só, com dois pedaços)
function lerPalavras(el) {
  const palavras = [];
  let atual = null;
  el.childNodes.forEach((no) => {
    const forte = no.nodeName === 'STRONG';
    no.textContent.split(/(\s+)/).forEach((parte) => {
      if (!parte) return;
      if (/^\s+$/.test(parte)) { atual = null; return; }
      if (!atual) { atual = []; palavras.push(atual); }
      atual.push({ texto: parte, forte });
    });
  });
  return palavras;
}

function montarPalavra(pedacos) {
  const frag = document.createDocumentFragment();
  pedacos.forEach(({ texto, forte }) => {
    if (forte) {
      const b = document.createElement('strong');
      b.textContent = texto;
      frag.append(b);
    } else {
      frag.append(document.createTextNode(texto));
    }
  });
  return frag;
}

function dividirPalavras(el) {
  const palavras = lerPalavras(el);
  el.replaceChildren();
  palavras.forEach((pedacos) => {
    const span = document.createElement('span');
    span.className = 'palavra';
    span.append(montarPalavra(pedacos), ' ');
    el.append(span);
  });
  return el.querySelectorAll('.palavra');
}

function dividirComMascara(el) {
  const palavras = lerPalavras(el);
  el.replaceChildren();
  palavras.forEach((pedacos) => {
    const mascara = document.createElement('span');
    mascara.className = 'palavra-mascara';
    const dentro = document.createElement('span');
    dentro.append(montarPalavra(pedacos));
    mascara.append(dentro);
    el.append(mascara, ' ');
  });
  return el.querySelectorAll('.palavra-mascara > span');
}

// Nome da abertura: uma letra por <span>, para cada uma esticar sozinha (o h1 tem aria-label)
function dividirLetras(el) {
  const letras = [...el.textContent].map((letra) => {
    const span = document.createElement('span');
    span.className = 'letra';
    span.textContent = letra;
    return span;
  });
  el.setAttribute('aria-hidden', 'true');
  el.replaceChildren(...letras);
}

// Repete a frase até cobrir a fita inteira e devolve a largura de uma repetição
const textoFita = document.querySelector('.fita textPath');
const fraseFita = textoFita.textContent;
function montarFita() {
  textoFita.textContent = t('fita.texto', fraseFita).repeat(8);
  return textoFita.parentNode.getComputedTextLength() / 8;
}

/* Copiar e-mail (funciona com ou sem animações) */
const botaoEmail = document.querySelector('[data-copiar-email]');
botaoEmail?.addEventListener('click', async () => {
  const texto = botaoEmail.querySelector('[data-i18n]');
  let copiou = true;
  try {
    await navigator.clipboard.writeText(botaoEmail.dataset.email);
  } catch {
    copiou = false; // sem acesso à área de transferência: mostra o e-mail para a pessoa copiar
  }
  texto.textContent = copiou ? t('email.copiado', 'Copiado!') : botaoEmail.dataset.email;
  botaoEmail.classList.add('is-ok');
  clearTimeout(botaoEmail.espera);
  botaoEmail.espera = setTimeout(() => {
    texto.textContent = t('email.copiar', 'Copiar e-mail');
    botaoEmail.classList.remove('is-ok');
  }, copiou ? 1800 : 6000);
});

function iniciarEfeitos() {
  gsap.registerPlugin(ScrollTrigger);
  window.__animOk = true;

  /* Rolagem suave */
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((tempo) => lenis.raf(tempo * 1000));
  gsap.ticker.lagSmoothing(0);

  /* Telas empilhadas: a tela parada no topo engana a medida do navegador, então a posição de cada uma vem do ScrollTrigger */
  const telas = [...document.querySelectorAll('.tela')].map((tela) => ({ tela, inicio: ScrollTrigger.create({ trigger: tela, start: 'top top', refreshPriority: -1 }) }));
  const medirTelas = () => telas.forEach(({ tela }) => tela.style.setProperty('--altura', `${tela.offsetHeight}px`));
  const vigiaTelas = new ResizeObserver(medirTelas);
  telas.forEach(({ tela }) => vigiaTelas.observe(tela));
  // foco do teclado numa tela já coberta: volta até ela aparecer
  document.addEventListener('focusin', ({ target }) => {
    const i = telas.findIndex(({ tela }) => tela.contains(target));
    const proxima = telas[i + 1];
    if (i < 0 || !proxima || !target.matches(':focus-visible')) return;
    if (proxima.tela.getBoundingClientRect().top < target.getBoundingClientRect().bottom) {
      lenis.scrollTo(proxima.inicio.start - window.innerHeight, { immediate: true });
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (evento) => {
      const id = link.getAttribute('href');
      const alvo = id.length > 1 ? document.querySelector(id) : null;
      if (!alvo) return;
      evento.preventDefault();
      const dona = telas.find(({ tela }) => tela.contains(alvo));
      const destino = dona ? dona.inicio.start + alvo.getBoundingClientRect().top - dona.tela.getBoundingClientRect().top : alvo;
      lenis.scrollTo(id === '#hero' ? 0 : destino, { duration: 1.4 });
    });
  });

  /* Barra de progresso no topo */
  gsap.to('.progresso span', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0 },
  });

  /* Abertura: entrada */
  document.querySelectorAll('[data-hero-linha]').forEach(dividirLetras);
  const letras = [...document.querySelectorAll('.letra')];
  const entrada = gsap.timeline({ defaults: { ease: 'power4.out' } });
  entrada
    .from('[data-hero-linha]', { yPercent: 112, duration: 1.2, stagger: 0.12 }, 0)
    .to('[data-hero-retrato]', { autoAlpha: 1, duration: 0.01 }, 0.1)
    .from('[data-hero-retrato]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut' }, 0.1)
    .fromTo('[data-hero-retrato] img', { scale: 1.45 }, { scale: 1.1, duration: 1.7 }, 0.1)
    .fromTo('[data-hero-intro]', { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, stagger: 0.12 }, 0.7)
    // os adesivos "estouram" na tela um depois do outro
    .fromTo('[data-fig]', { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.09, ease: 'back.out(2.4)' }, 0.9)
    // os trechos de código aparecem aos poucos ao fundo
    .from('[data-codigo]', { autoAlpha: 0, duration: 1.4, stagger: 0.06, ease: 'power2.out' }, 0.5)
    // a anotação e o balão "oi" entram por último
    .fromTo('[data-nota], [data-oi]', { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.2, ease: 'back.out(2)' }, 1.5)
    // o nome estica letra por letra, como uma onda (no celular é o que mostra o efeito)
    .set('.hero__titulo .linha', { overflow: 'visible' }, 1.3)
    .to(letras, { keyframes: { scaleY: [1, 1.2, 1] }, duration: 0.7, stagger: 0.05, ease: 'sine.inOut' }, 1.3);

  /* Abertura: saída ao rolar (o nome se abre ao meio) */
  const saida = gsap.timeline({
    defaults: { ease: 'none', duration: 1 },
    scrollTrigger: { trigger: '.hero-wrap', start: 'top top', end: () => `+=${window.innerHeight}`, scrub: 0.6 },
  });
  saida
    .to('.hero__titulo .linha:first-child', { xPercent: -22 }, 0)
    .to('.hero__titulo .linha:last-child', { xPercent: 22 }, 0)
    .to('.hero__retrato', { y: -90, scale: 0.9 }, 0)
    // cada adesivo sobe numa velocidade diferente (profundidade)
    .to('[data-fig]', { y: (_i, el) => -Number(el.dataset.v) }, 0)
    // some logo no começo da rolagem, antes de chegar perto do logo no topo
    .fromTo('[data-hero-intro]', { opacity: 1, y: 0 }, { opacity: 0, y: -50, duration: 0.35, immediateRender: false }, 0)
    .fromTo('[data-nota], [data-oi]', { opacity: 1 }, { opacity: 0, duration: 0.25, immediateRender: false }, 0);

  /* Abertura → Sobre: a segunda tela sobe em ondas de pixels que se desfazem na ponta.
     O canvas tem 1 ponto por "pixelão" e o CSS amplia, então cada quadro custa pouco. */
  const ondas = document.querySelector('.ondas');
  const pincel = ondas.getContext('2d');
  const LARANJA = 0xff2c6bff; // --destaque e --creme, na ordem ABGR do canvas
  const CREME = 0xffe6eff4;
  let lado = 0;
  let graos = [];
  function medirOndas() {
    lado = window.innerWidth < 900 ? 8 : 12;
    ondas.width = Math.ceil(window.innerWidth / lado);
    ondas.height = Math.ceil((window.innerHeight * 0.55) / lado);
    ondas.style.height = `${ondas.height * lado}px`;
    graos = Array.from({ length: ondas.width * ondas.height }, Math.random);
  }
  medirOndas();
  let larguraOndas = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === larguraOndas) return; // no celular, a barra do navegador some e volta ao rolar
    larguraOndas = window.innerWidth;
    medirOndas();
  });
  const subida = ScrollTrigger.create({ trigger: '.sobre', start: 'top bottom', end: 'top top' });
  gsap.ticker.add((tempo) => {
    if (!subida.isActive) return;
    const { width, height } = ondas;
    const p = subida.progress;
    const forca = Math.min(1, p * 3); // começa rente, para não invadir a abertura parada
    const quadro = pincel.createImageData(width, height);
    const pontos = new Uint32Array(quadro.data.buffer);
    for (let x = 0; x < width; x += 1) {
      const d = (x * lado) / 100;
      const frente = forca * (0.5 + 0.16 * Math.sin(d * 0.8 + tempo * 1.2) + 0.08 * Math.sin(d * 2.1 - tempo * 0.8));
      const fundo = forca * (0.74 + 0.18 * Math.sin(d * 0.6 - tempo * 0.9 + 2));
      for (let y = 0; y < height; y += 1) {
        const i = y * width + x;
        const altura = 1 - (y + 1) / height;
        const grao = graos[i];
        if (altura + grao * (0.2 + 0.4 * p) < frente) pontos[i] = LARANJA;
        else if (altura + (1 - grao) * (0.4 + 0.5 * p) < fundo) pontos[i] = CREME;
      }
    }
    pincel.putImageData(quadro, 0, 0);
  });

  /* Sobre: as palavras se acendem uma a uma */
  const tweensPalavras = new Map();
  function animarPalavras(paragrafo) {
    const antigo = tweensPalavras.get(paragrafo);
    if (antigo) { antigo.scrollTrigger?.kill(); antigo.kill(); }
    const palavras = [...dividirPalavras(paragrafo)];
    const leitura = gsap.timeline({
      defaults: { ease: 'none', duration: 0.5 },
      scrollTrigger: { trigger: paragrafo, start: 'top 82%', end: 'bottom 48%', scrub: true },
    });
    palavras.forEach((palavra, i) => {
      leitura.fromTo(palavra, { opacity: 0.14 }, { opacity: 1 }, i * 0.12);
      // palavra-chave: a marca passa por trás dela, como um leitor de texto
      const chave = palavra.querySelector('strong');
      if (chave) leitura.fromTo(chave, { '--lido': '0%' }, { '--lido': '100%' }, i * 0.12 + 0.2);
    });
    tweensPalavras.set(paragrafo, leitura);
  }
  document.querySelectorAll('[data-palavras]').forEach(animarPalavras);

  /* Título "Projetos": se forma a partir de grãos enquanto a seção chega */
  const tituloProjetos = document.querySelector('[data-dissolver]');
  const filtroGraos = document.querySelector('#dissolver feColorMatrix');
  ScrollTrigger.create({
    trigger: '#projects', start: 'top 85%', end: 'top 20%',
    onUpdate: ({ progress }) => {
      filtroGraos.setAttribute('values', `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  12 0 0 0 ${-7 + 6 * progress}`);
      tituloProjetos.style.filter = progress < 1 ? 'url(#dissolver)' : '';
    },
  });

  /* Revelações simples */
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 50 }, {
      autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  /* Título do contato: palavras sobem de dentro de uma máscara */
  const tituloContato = document.querySelector('[data-palavras-titulo]');
  let tweenTitulo = null;
  let tituloJaEntrou = false;
  function animarTituloContato() {
    if (tweenTitulo) {
      tituloJaEntrou = tituloJaEntrou || tweenTitulo.progress() > 0;
      tweenTitulo.scrollTrigger?.kill();
      tweenTitulo.kill();
      tweenTitulo = null;
    }
    const palavras = dividirComMascara(tituloContato);
    if (tituloJaEntrou) return; // já apareceu: o texto novo fica parado no lugar
    tweenTitulo = gsap.from(palavras, {
      yPercent: 115, duration: 1.1, stagger: 0.07, ease: 'power4.out',
      scrollTrigger: { trigger: tituloContato, start: 'top 80%', once: true },
    });
  }
  if (tituloContato) animarTituloContato();

  /* Faixa de tecnologias: a velocidade acompanha a rolagem */
  prepararFaixa();
  const faixas = [...document.querySelectorAll('[data-faixa]')].map((linha) => ({
    trilho: linha.querySelector('.faixa__trilho'),
    direcao: Number(linha.dataset.faixa),
    deslocamento: 0,
    metade: 1,
  }));
  const medirFaixas = () => faixas.forEach((f) => { f.metade = f.trilho.scrollWidth / 2; });
  medirFaixas();
  window.addEventListener('resize', medirFaixas);
  gsap.ticker.add((_tempo, delta) => {
    const quadro = delta / 16.67;
    const extra = Math.min(Math.abs(lenis.velocity || 0), 40) * 0.55;
    faixas.forEach((f) => {
      f.deslocamento = (f.deslocamento + (0.7 + extra) * quadro) % f.metade;
      const x = f.direcao === 1 ? -f.deslocamento : f.deslocamento - f.metade;
      f.trilho.style.transform = `translate3d(${x}px,0,0)`;
    });
  });

  /* Fita: o texto corre por dentro e acelera com a rolagem, só enquanto aparece na tela */
  let passoFita = montarFita();
  let andouFita = 0;
  const fitaNaTela = ScrollTrigger.create({ trigger: '.fita', start: 'top bottom', end: 'bottom top', refreshPriority: -1 });
  gsap.ticker.add((_tempo, delta) => {
    if (!fitaNaTela.isActive || !passoFita) return;
    const extra = Math.min(Math.abs(lenis.velocity || 0), 40) * 0.3;
    andouFita = (andouFita + (1 + extra) * (delta / 16.67)) % passoFita;
    textoFita.setAttribute('startOffset', andouFita - passoFita);
  });

  /* Projetos */
  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px)', () => {
    const pin = document.querySelector('.projetos__pin');
    const trilho = document.querySelector('#trilho');
    const distancia = () => Math.max(0, trilho.scrollWidth - window.innerWidth);

    const andar = gsap.to(trilho, {
      x: () => -distancia(), ease: 'none',
      scrollTrigger: {
        trigger: pin, pin: true, start: 'top top', end: () => `+=${Math.round(distancia() * 1.6)}`,
        scrub: 0.7, invalidateOnRefresh: true,
        onUpdate: (self) => atualizarHud(self.progress),
      },
    });

    // cada card balança de um lado para o outro enquanto atravessa a tela
    quadros.forEach((quadro, i) => {
      const lado = i % 2 === 0 ? 1 : -1;
      gsap.fromTo(quadro, { rotate: 3 * lado }, {
        rotate: -3 * lado, ease: 'none',
        scrollTrigger: { trigger: quadro, containerAnimation: andar, start: 'left right', end: 'right left', scrub: true },
      });
    });

    // leva o card para o meio andando com a página, porque é ela que move o trilho
    const centralizarNativo = centralizar;
    centralizar = (quadro) => {
      const { start, end } = andar.scrollTrigger;
      const caixa = quadro.getBoundingClientRect();
      const meio = caixa.left + caixa.width / 2 - trilho.getBoundingClientRect().left;
      const parte = gsap.utils.clamp(0, 1, (meio - window.innerWidth / 2) / (distancia() || 1));
      lenis.scrollTo(start + parte * (end - start), { immediate: true, force: true });
      ScrollTrigger.update();
      andar.scrollTrigger.getTween()?.progress(1);
    };

    return () => { atualizarHud(0); centralizar = centralizarNativo; };
  });

  mm.add('(max-width: 899px)', () => {
    ligarHudNativo();
  });

  /* Cursor e botões magnéticos (só com mouse) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursor = document.querySelector('.cursor');
    const mudarX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
    const mudarY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
    window.addEventListener('pointermove', (e) => {
      cursor.classList.add('is-on');
      mudarX(e.clientX);
      mudarY(e.clientY);
    });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    document.querySelectorAll('a, button, input, textarea, .quadro').forEach((el) => {
      el.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
    });

    // trechos de código da abertura fogem um pouco do mouse (os mais "perto" andam mais)
    const codigos = [...document.querySelectorAll('[data-codigo]')].map((el) => ({
      x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }),
      p: Number(el.dataset.p) || 0.5,
    }));
    window.addEventListener('pointermove', (e) => {
      const dx = e.clientX / window.innerWidth - 0.5;
      const dy = e.clientY / window.innerHeight - 0.5;
      codigos.forEach((c) => { c.x(-dx * 70 * c.p); c.y(-dy * 45 * c.p); });
    });

    // as letras do nome esticam perto do mouse
    const abertura = document.querySelector('.hero');
    const esticar = letras.map((letra) => gsap.quickTo(letra, 'scaleY', { duration: 0.4, ease: 'power3' }));
    abertura.addEventListener('pointermove', (e) => {
      if (entrada.isActive()) return;
      const caixas = letras.map((letra) => letra.getBoundingClientRect());
      caixas.forEach((r, i) => {
        const distancia = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
        esticar[i](1 + 0.2 * Math.max(0, 1 - distancia / 170));
      });
    });
    abertura.addEventListener('pointerleave', () => { if (!entrada.isActive()) esticar.forEach((mudar) => mudar(1)); });

    document.querySelectorAll('.hero .botao, .form .botao').forEach((botao) => {
      botao.addEventListener('pointermove', (e) => {
        const r = botao.getBoundingClientRect();
        gsap.to(botao, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 });
      });
      botao.addEventListener('pointerleave', () => {
        gsap.to(botao, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }

  /* Troca de idioma: refaz as palavras animadas e recalcula tamanhos */
  document.addEventListener('idioma', () => {
    const recentralizar = aberto && estaNaTela(aberto);
    document.querySelectorAll('[data-palavras]').forEach(animarPalavras);
    if (tituloContato) animarTituloContato();
    medirFaixas();
    passoFita = montarFita();
    ScrollTrigger.refresh();
    if (recentralizar) centralizar(aberto);
  });

  /* A seção de projetos trava a tela e empurra o que vem depois: mede de cima para baixo */
  ScrollTrigger.sort();

  /* Recalcula as posições quando fontes e imagens terminarem de carregar */
  window.addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => { passoFita = montarFita(); ScrollTrigger.refresh(); });
}

if (animar) {
  iniciarEfeitos();
} else {
  if (!reduzirMovimento) prepararFaixa(); // a faixa corre por CSS
  ligarHudNativo();
  montarFita();
  document.addEventListener('idioma', montarFita);
}
