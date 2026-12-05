/* ============================================================
   Idiomas (PT | EN). Os textos ficam aqui, sem serviço externo.
   Marque no HTML:
     data-i18n="chave"                    → troca o texto
     data-i18n-rico                       → junto com data-i18n: *palavra* vira <strong>
     data-i18n-attr="alt:chave;aria-label:chave" → troca atributos
     data-lang-btn="pt|en"                → botões do seletor
   Ao trocar, dispara o evento "idioma" no document.
   ============================================================ */
(function () {
  const textos = {
    pt: {
      'meta.titulo': 'Paulo Brandão | Portfólio Full Stack',
      'meta.desc': 'Portfólio de Paulo Brandão, desenvolvedor full stack com projetos em aplicações web, APIs e inteligência artificial.',
      'skip': 'Pular para o conteúdo',
      'logo.inicio': 'Paulo Brandão, início',
      'nav.label': 'Navegação principal',
      'nav.sobre': 'Sobre',
      'nav.projetos': 'Projetos',
      'nav.contato': 'Contato',
      'lang.label': 'Idioma do site',

      'hero.cargo': 'Desenvolvedor Full Stack',
      'hero.local': 'Recife, PE',
      'hero.lead': 'Transformo ideias em aplicações web.',
      'hero.verProjetos': 'Ver projetos',
      'hero.curriculo': 'Abrir currículo',
      'hero.alt': 'Ilustração em pixel art de Paulo Brandão programando em um notebook',
      'hero.rolarLabel': 'Rolar para a próxima seção',
      'hero.rolar': 'Role',
      'hero.oi': 'Oi, eu sou o Paulo',
      'hero.nota': 'esse sou eu, em pixel art',
      'email.copiar': 'Copiar e-mail',
      'email.copiado': 'Copiado!',

      'sobre.titulo': 'Sobre mim',
      'sobre.texto': 'Estudo Análise e Desenvolvimento de Sistemas e crio sites, aplicativos e projetos de automação. Gosto de entender o problema antes de escolher como resolvê-lo.',
      'sobre.sites': 'Sites',
      'sobre.sitesEx': 'como a Loja Fit',
      'sobre.apps': 'Aplicativos',
      'sobre.appsEx': 'como o Validade Certa',
      'sobre.auto': 'Automação',
      'sobre.autoEx': 'como o PublicAI Monitor',
      'sobre.fotoAlt': 'Foto de perfil de Paulo Brandão',
      'sobre.curriculo': 'Currículo',

      'faixa.label': 'Tecnologias que uso',
      'faixa.auto': 'Automação',
      'faixa.ia': 'IA',

      'proj.titulo': 'Projetos',
      'proj.dica': 'Alguns projetos que desenvolvi.',
      'proj.deslize': 'Deslize para o lado.',
      'proj.lista': 'Lista de projetos',
      'proj.online': 'Ver online',
      'proj.repoPublico': 'Repositório público',
      'proj.fallback': 'Confira este projeto no GitHub.',
      'proj.agente-avaliacoes': 'Agente de IA que lê as avaliações de um restaurante de delivery, acha os problemas que se repetem e monta um plano de ação com fontes. LangChain, LangGraph e LangSmith.',
      'proj.publicai-monitor-web': 'Interface para acompanhar licitações públicas e encontrar oportunidades.',
      'proj.site-lojafit': 'Loja virtual de produtos fitness.',
      'proj.alerta-validade': 'Avisa o mercadinho sobre produtos vencidos ou perto de vencer. A IA lê a data de validade pela foto.',
      'proj.voxel-defense': 'Jogo 3D de defesa de torre feito de cubinhos. Joga sozinho ou online com um amigo, no PC e no celular.',
      'proj.site-corrida-de-rua': 'Site de corrida de rua com inscrição online, pagamento e ranking.',
      'proj.assistente-parceiros-rag': 'Assistente com IA que responde dúvidas de restaurantes parceiros sobre repasses, buscando nos documentos certos.',
      'hud.de': 'de',

      'contato.titulo': 'Vamos conversar sobre seu próximo projeto.',
      'contato.linkedin': 'LinkedIn de Paulo Brandão',
      'contato.github': 'GitHub de Paulo Brandão',
      'contato.instagram': 'Instagram de Paulo Brandão',
      'form.nome': 'Nome',
      'form.nomePh': 'Digite o seu nome completo',
      'form.email': 'E-mail',
      'form.emailPh': 'Digite o seu e-mail',
      'form.assunto': 'Assunto',
      'form.assuntoPh': 'Digite o assunto da mensagem',
      'form.mensagem': 'Mensagem',
      'form.mensagemPh': 'Escreva a sua mensagem aqui...',
      'form.enviar': 'Enviar mensagem',
      'form.enviando': 'Enviando...',
      'erro.nome': 'O nome deve ter no mínimo 3 caracteres.',
      'erro.email': 'Digite um e-mail válido, como nome@email.com.',
      'erro.assunto': 'O assunto deve ter no mínimo 5 caracteres.',
      'erro.mensagem': 'A mensagem não pode ficar vazia.',

      'rodape.inicio': 'Voltar ao início',
      'rodape.feito': 'Desenvolvido por Paulo Brandão, 2026',
      'rodape.topo': 'Voltar ao topo',

      'sucesso.titulo': 'Mensagem enviada | Paulo Brandão',
      'sucesso.h1': 'Mensagem enviada.',
      'sucesso.texto': 'Obrigado por entrar em contato. Logo mais eu retorno a sua mensagem.',
      'sucesso.voltar': 'Voltar para o início',
    },
    en: {
      'meta.titulo': 'Paulo Brandão | Full Stack Portfolio',
      'meta.desc': 'Portfolio of Paulo Brandão, a full stack developer building web applications, APIs and AI projects.',
      'skip': 'Skip to content',
      'logo.inicio': 'Paulo Brandão, home',
      'nav.label': 'Main navigation',
      'nav.sobre': 'About',
      'nav.projetos': 'Projects',
      'nav.contato': 'Contact',
      'lang.label': 'Site language',

      'hero.cargo': 'Full Stack Developer',
      'hero.local': 'Recife, PE',
      'hero.lead': 'I turn ideas into web applications.',
      'hero.verProjetos': 'View projects',
      'hero.curriculo': 'Open résumé',
      'hero.alt': 'Pixel art illustration of Paulo Brandão coding on a laptop',
      'hero.rolarLabel': 'Scroll to the next section',
      'hero.rolar': 'Scroll',
      'hero.oi': "Hi, I'm Paulo",
      'hero.nota': "that's me, in pixel art",
      'email.copiar': 'Copy email',
      'email.copiado': 'Copied!',

      'sobre.titulo': 'About me',
      'sobre.texto': 'I study Systems Analysis and Development and build websites, apps and automation projects. I like to understand the problem before choosing how to solve it.',
      'sobre.sites': 'Websites',
      'sobre.sitesEx': 'like Loja Fit',
      'sobre.apps': 'Apps',
      'sobre.appsEx': 'like Validade Certa',
      'sobre.auto': 'Automation',
      'sobre.autoEx': 'like PublicAI Monitor',
      'sobre.fotoAlt': 'Profile photo of Paulo Brandão',
      'sobre.curriculo': 'Résumé',

      'faixa.label': 'Technologies I use',
      'faixa.auto': 'Automation',
      'faixa.ia': 'AI',

      'proj.titulo': 'Projects',
      'proj.dica': 'Some projects I have built.',
      'proj.deslize': 'Swipe sideways.',
      'proj.lista': 'Project list',
      'proj.online': 'Live demo',
      'proj.repoPublico': 'Public repository',
      'proj.fallback': 'Check out this project on GitHub.',
      'proj.agente-avaliacoes': 'AI agent that reads the reviews of a delivery restaurant, finds recurring problems and builds a sourced action plan. LangChain, LangGraph and LangSmith.',
      'proj.publicai-monitor-web': 'Dashboard to track public tenders and find business opportunities.',
      'proj.site-lojafit': 'Online store for fitness products.',
      'proj.alerta-validade': 'Alerts small grocery stores about expired or soon-to-expire products. AI reads the expiry date from a photo.',
      'proj.voxel-defense': '3D voxel tower defense game. Play solo or online with a friend, on PC and mobile.',
      'proj.site-corrida-de-rua': 'Street race website with online sign-up, payment and rankings.',
      'proj.assistente-parceiros-rag': 'AI assistant that answers partner restaurants’ questions about payouts by searching the right documents.',
      'hud.de': 'of',

      'contato.titulo': 'Let’s talk about your next project.',
      'contato.linkedin': 'Paulo Brandão on LinkedIn',
      'contato.github': 'Paulo Brandão on GitHub',
      'contato.instagram': 'Paulo Brandão on Instagram',
      'form.nome': 'Name',
      'form.nomePh': 'Your full name',
      'form.email': 'Email',
      'form.emailPh': 'Your email address',
      'form.assunto': 'Subject',
      'form.assuntoPh': 'What is it about?',
      'form.mensagem': 'Message',
      'form.mensagemPh': 'Write your message here...',
      'form.enviar': 'Send message',
      'form.enviando': 'Sending...',
      'erro.nome': 'Your name must have at least 3 characters.',
      'erro.email': 'Enter a valid email, like name@email.com.',
      'erro.assunto': 'The subject must have at least 5 characters.',
      'erro.mensagem': 'The message cannot be empty.',

      'rodape.inicio': 'Back to home',
      'rodape.feito': 'Built by Paulo Brandão, 2026',
      'rodape.topo': 'Back to top',

      'sucesso.titulo': 'Message sent | Paulo Brandão',
      'sucesso.h1': 'Message sent.',
      'sucesso.texto': 'Thanks for reaching out. I will get back to you soon.',
      'sucesso.voltar': 'Back to home',
    },
  };

  const CHAVE = 'portfolio-idioma';
  const raiz = document.documentElement;

  function lerSalvo() {
    try { return localStorage.getItem(CHAVE); } catch (_) { return null; }
  }
  function salvar(idioma) {
    try { localStorage.setItem(CHAVE, idioma); } catch (_) { /* modo privado: só não lembra */ }
  }

  // Sem escolha salva: segue o idioma do navegador (português → PT, outros → EN)
  function idiomaInicial() {
    const salvo = lerSalvo();
    if (salvo && textos[salvo]) return salvo;
    return /^pt\b/i.test(navigator.language || 'pt') ? 'pt' : 'en';
  }

  let atual = 'pt';

  // "*palavra*" vira <strong>palavra</strong>, sem innerHTML
  function montarRico(el, texto) {
    el.replaceChildren();
    texto.split(/\*([^*]+)\*/).forEach((parte, i) => {
      if (!parte) return;
      if (i % 2 === 1) {
        const forte = document.createElement('strong');
        forte.textContent = parte;
        el.append(forte);
      } else {
        el.append(document.createTextNode(parte));
      }
    });
  }

  function t(chave) {
    const valor = textos[atual][chave];
    return valor !== undefined ? valor : (textos.pt[chave] !== undefined ? textos.pt[chave] : '');
  }

  function aplicar(idioma) {
    atual = textos[idioma] ? idioma : 'pt';
    raiz.lang = atual === 'en' ? 'en' : 'pt-BR';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const valor = t(el.dataset.i18n);
      if (!valor) return;
      if (el.hasAttribute('data-i18n-rico')) montarRico(el, valor);
      else if (el.textContent !== valor) el.textContent = valor;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((par) => {
        const [atributo, chave] = par.split(':').map((s) => s.trim());
        if (atributo && chave) el.setAttribute(atributo, t(chave));
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach((botao) => {
      botao.setAttribute('aria-pressed', String(botao.dataset.langBtn === atual));
    });

    document.dispatchEvent(new CustomEvent('idioma', { detail: atual }));
  }

  document.querySelectorAll('[data-lang-btn]').forEach((botao) => {
    botao.addEventListener('click', () => {
      if (botao.dataset.langBtn === atual) return;
      salvar(botao.dataset.langBtn);
      aplicar(botao.dataset.langBtn);
    });
  });

  window.i18n = { t, aplicar, get idioma() { return atual; } };
  aplicar(idiomaInicial());
})();
