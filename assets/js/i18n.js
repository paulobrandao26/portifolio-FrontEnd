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
      'lang.titulo': 'Idioma',
      'lang.label': 'Idioma do site',

      'hero.cargo': 'Desenvolvedor de Software',
      'hero.local': 'Recife, PE',
      'hero.lead': 'Crio agentes de IA e aplicações web. Uso IA no dia a dia e tenho noções de RAG.',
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
      'sobre.texto': 'Sou profissional de *desenvolvimento de software* e crio *agentes de IA*, *sites*, *aplicativos* e *automações*. Gosto de entender o problema antes de escolher como resolvê-lo.',
      'sobre.sites': 'Sites',
      'sobre.sitesEx': 'como a Loja Fit',
      'sobre.apps': 'Aplicativos',
      'sobre.appsEx': 'como o Validade Certa',
      'sobre.auto': 'Automação',
      'sobre.autoEx': 'como o Licitalvo',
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
      'proj.equipe-autonoma': 'Nove agentes de IA em duas equipes: uma programa aplicativos sozinha e a outra cuida do estoque e das compras de uma loja. Feito com LangGraph.',
      'proj.agente-avaliacoes': 'Agente de IA que lê as avaliações de um restaurante de delivery, acha os problemas que se repetem e monta um plano de ação com fontes.',
      'proj.publicai-monitor-web': 'Interface para acompanhar licitações públicas e encontrar oportunidades.',
      'proj.agente-whatsapp': 'Robô de atendimento de um pet shop. Responde pelo documento da empresa e chama uma pessoa quando não sabe. Na conversa simulada, você faz o papel do cliente.',
      'proj.site-lojafit': 'Loja virtual de produtos fitness.',
      'proj.alerta-validade': 'Avisa o mercadinho sobre produtos vencidos ou perto de vencer. A IA lê a data de validade pela foto.',
      'proj.voxel-defense': 'Jogo 3D de defesa de torre feito de cubinhos. Joga sozinho ou online com um amigo, no PC e no celular.',
      'proj.site-corrida-de-rua': 'Site de corrida de rua com inscrição online, pagamento e ranking.',
      'proj.assistente-parceiros-rag': 'Assistente com IA que responde dúvidas de restaurantes parceiros sobre repasses, buscando nos documentos certos.',
      'hud.de': 'de',

      'det.abrir': 'Ver detalhes',
      'det.fechar': 'Fechar',
      'det.faz': 'O que faz',
      'det.como': 'Como funciona',
      'det.destaque': 'O que tem de especial',
      'det.tec': 'Tecnologias',
      'det.pausar': 'Pausar vídeo',
      'det.tocar': 'Tocar vídeo',
      'det.assistente-parceiros-rag.faz': 'O dono do restaurante pergunta com as palavras dele sobre repasses, Painel Financeiro e conciliação. A resposta sai de 3 artigos públicos e mostra os trechos usados. É um projeto independente, não oficial.',
      'det.assistente-parceiros-rag.como1': 'A pessoa escreve a dúvida.',
      'det.assistente-parceiros-rag.como2': 'A busca procura pelo sentido e pelas palavras exatas.',
      'det.assistente-parceiros-rag.como3': 'Um segundo modelo escolhe os 4 melhores trechos.',
      'det.assistente-parceiros-rag.como4': 'A IA responde só com esses trechos.',
      'det.assistente-parceiros-rag.destaque1': 'Se a resposta não está nos documentos, ele avisa em vez de inventar.',
      'det.assistente-parceiros-rag.destaque2': 'Em 39 perguntas de teste, o trecho certo chegou à IA em 38.',
      'det.agente-whatsapp.faz': 'O cliente pergunta pelo WhatsApp e o robô responde em poucas frases, só com o que está no documento da empresa. Aqui a conversa é simulada e o pet shop é fictício.',
      'det.agente-whatsapp.como1': 'A pessoa escreve, do jeito dela.',
      'det.agente-whatsapp.como2': 'A busca (RAG) acha os trechos certos entre 90 assuntos.',
      'det.agente-whatsapp.como3': 'A IA resume esses trechos em uma resposta curta.',
      'det.agente-whatsapp.como4': 'O código confere a fonte e os números antes de enviar.',
      'det.agente-whatsapp.destaque1': 'Se ele não sabe, ou se o assunto é saúde, agenda ou nada a ver, chama uma pessoa e entrega um resumo da conversa.',
      'det.agente-whatsapp.destaque2': 'Preço que não está no documento não chega ao cliente.',
      'det.agente-whatsapp.destaque3': 'Em 24 perguntas de teste que não usei para ajustar o robô, ele acertou 23.',
      'det.site-lojafit.faz': 'Loja virtual de suplementos, acessórios e roupas de treino. A pessoa escolhe o produto, monta o carrinho e vai até o pagamento sem criar conta.',
      'det.site-lojafit.como1': 'A vitrine busca os produtos na API.',
      'det.site-lojafit.como2': 'O carrinho calcula quantidades e total.',
      'det.site-lojafit.como3': 'O endereço é preenchido sozinho pelo CEP.',
      'det.site-lojafit.como4': 'O pagamento abre em uma sessão segura da Stripe.',
      'det.site-lojafit.destaque1': 'Tema claro e escuro, com a escolha salva.',
      'det.site-lojafit.destaque2': 'O site conversa com uma API própria na Cloudflare, ligada ao banco Supabase.',
      'det.equipe-autonoma.faz': 'São duas equipes no mesmo aplicativo de conversa. Em Desenvolvimento, dou uma ordem e seis agentes (tech lead, back-end, front-end, QA, segurança e DevOps) criam o app. Em Estoque e compras, três agentes cuidam de uma loja fictícia.',
      'det.equipe-autonoma.como1': 'O LangGraph conduz o caminho e devolve o trabalho a quem errou.',
      'det.equipe-autonoma.como2': 'O código dos agentes roda isolado no Docker e é testado no navegador com Playwright.',
      'det.equipe-autonoma.como3': 'Na loja, um agente vê o que vai faltar ou vencer, outro compara fornecedores e a gerente revisa.',
      'det.equipe-autonoma.como4': 'Nada é publicado nem comprado sem a minha aprovação.',
      'det.equipe-autonoma.destaque1': 'Em provas com 10 problemas escondidos no estoque, a equipe acertou de 7 a 9. A regra comum, sem IA, acertou 6.',
      'det.equipe-autonoma.destaque2': 'Recado falso de fornecedor não vira ordem: o texto de fora é tratado só como informação.',
      'det.equipe-autonoma.destaque3': 'Os agentes consultam os apps que já fizeram e usam um parecido como referência.',
      'det.equipe-autonoma.destaque4': 'O acesso online é só meu. A prévia mostra o app por dentro, com dados fictícios e respostas de ensaio.',
      'det.agente-avaliacoes.faz': 'Lê as avaliações dos clientes de um restaurante, descobre os problemas que se repetem e monta um plano do que fazer. Também escreve rascunhos de resposta. Os dados do exemplo são inventados.',
      'det.agente-avaliacoes.como1': 'A IA marca o tema e o sentimento de cada comentário.',
      'det.agente-avaliacoes.como2': 'O Python conta e acha padrões de dia, hora e data.',
      'det.agente-avaliacoes.como3': 'A busca traz boas práticas de 8 artigos.',
      'det.agente-avaliacoes.como4': 'O plano é montado e conferido antes de aparecer.',
      'det.agente-avaliacoes.destaque1': 'A IA entende o texto e o Python faz as contas, para os números não saírem errados.',
      'det.agente-avaliacoes.destaque2': 'Acertou os temas de 190 das 200 avaliações do teste.',
      'det.publicai-monitor-web.faz': 'Ajuda empresas a achar licitações do governo. A pessoa digita o que vende e vê órgão, valor, prazo e uma nota de oportunidade dada pela IA.',
      'det.publicai-monitor-web.como1': 'A pessoa escolhe um segmento, como Tecnologia, ou digita o que vende.',
      'det.publicai-monitor-web.como2': 'O sistema busca no portal nacional de contratações (PNCP).',
      'det.publicai-monitor-web.como3': 'A IA lê cada licitação, dá nota de 0 a 10 e explica o motivo.',
      'det.publicai-monitor-web.como4': 'As abertas aparecem primeiro, da maior nota para a menor.',
      'det.publicai-monitor-web.destaque1': 'Os dados são públicos e vêm direto do governo.',
      'det.publicai-monitor-web.destaque2': 'Se o servidor demora a acordar, a tela avisa em vez de parecer travada.',
      'det.alerta-validade.faz': 'Avisa o dono do mercadinho sobre o que já venceu e o que vence logo. O cadastro é por lote: uma caixa com 24 iogurtes da mesma data é um cadastro só.',
      'det.alerta-validade.como1': 'A pessoa fotografa ou digita a data de validade.',
      'det.alerta-validade.como2': 'A IA lê a data na foto.',
      'det.alerta-validade.como3': 'A pessoa confere e salva.',
      'det.alerta-validade.como4': 'A lista mostra o que retirar e o que vender primeiro.',
      'det.alerta-validade.destaque1': 'Se uma IA cai ou acaba o limite grátis, outra assume.',
      'det.alerta-validade.destaque2': 'A foto é apagada depois da leitura.',
      'det.alerta-validade.destaque3': '110 testes automáticos cuidam das regras.',
      'det.voxel-defense.faz': 'Jogo 3D no navegador em que você defende o castelo de ondas de monstros. Dá para jogar sozinho ou online com um amigo, no computador e no celular.',
      'det.voxel-defense.como1': 'Escolha o mapa: floresta, deserto, neve ou vulcão.',
      'det.voxel-defense.como2': 'Coloque armas nas placas de pedra.',
      'det.voxel-defense.como3': 'Ande com o herói, atire e jogue bombas.',
      'det.voxel-defense.como4': 'A cada 5 ondas vem um chefão, em primeira pessoa.',
      'det.voxel-defense.destaque1': 'Abre direto no navegador, sem instalar nada.',
      'det.voxel-defense.destaque2': 'No modo online, os dois jogadores se conectam por um link.',
      'det.site-corrida-de-rua.faz': 'Site de uma corrida noturna de 5, 10 e 21 km. O atleta se inscreve, paga e aparece na lista de inscritos.',
      'det.site-corrida-de-rua.como1': 'O atleta escolhe a distância.',
      'det.site-corrida-de-rua.como2': 'Preenche os dados, conferidos na hora.',
      'det.site-corrida-de-rua.como3': 'Paga com cartão, PIX ou boleto no Mercado Pago.',
      'det.site-corrida-de-rua.como4': 'O pagamento aprovado confirma a inscrição sozinho.',
      'det.site-corrida-de-rua.destaque1': 'O preço é definido no servidor, então ninguém muda o valor pelo navegador.',
      'det.site-corrida-de-rua.destaque2': 'A lista pública mostra só o nome de quem já pagou.',

      'fita.texto': 'Agentes de IA ✦ Software ✦ Web ✦ Automação ✦ ',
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
      'lang.titulo': 'Language',
      'lang.label': 'Site language',

      'hero.cargo': 'Software Developer',
      'hero.local': 'Recife, PE',
      'hero.lead': 'I build AI agents and web apps. I use AI daily and know the basics of RAG.',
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
      'sobre.texto': 'I am a *software development* professional who builds *AI agents*, *websites*, *apps* and *automations*. I like to understand the problem before choosing how to solve it.',
      'sobre.sites': 'Websites',
      'sobre.sitesEx': 'like Loja Fit',
      'sobre.apps': 'Apps',
      'sobre.appsEx': 'like Validade Certa',
      'sobre.auto': 'Automation',
      'sobre.autoEx': 'like Licitalvo',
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
      'proj.equipe-autonoma': 'Nine AI agents in two teams: one builds apps on its own and the other runs the stock and purchasing of a store. Built with LangGraph.',
      'proj.agente-avaliacoes': 'AI agent that reads the reviews of a delivery restaurant, finds recurring problems and builds a sourced action plan.',
      'proj.publicai-monitor-web': 'Dashboard to track public tenders and find business opportunities.',
      'proj.agente-whatsapp': 'Customer service bot for a pet shop. It answers from the company’s document and calls a person when it doesn’t know. In the simulated chat, you play the customer.',
      'proj.site-lojafit': 'Online store for fitness products.',
      'proj.alerta-validade': 'Alerts small grocery stores about expired or soon-to-expire products. AI reads the expiry date from a photo.',
      'proj.voxel-defense': '3D voxel tower defense game. Play solo or online with a friend, on PC and mobile.',
      'proj.site-corrida-de-rua': 'Street race website with online sign-up, payment and rankings.',
      'proj.assistente-parceiros-rag': 'AI assistant that answers partner restaurants’ questions about payouts by searching the right documents.',
      'hud.de': 'of',

      'det.abrir': 'See details',
      'det.fechar': 'Close',
      'det.faz': 'What it does',
      'det.como': 'How it works',
      'det.destaque': 'What makes it special',
      'det.tec': 'Technologies',
      'det.pausar': 'Pause video',
      'det.tocar': 'Play video',
      'det.assistente-parceiros-rag.faz': 'Restaurant owners ask, in their own words, about payouts, the finance dashboard and reconciliation. Answers come from 3 public articles, with the passages used shown below. It is an independent, unofficial project.',
      'det.assistente-parceiros-rag.como1': 'The person types a question.',
      'det.assistente-parceiros-rag.como2': 'Search looks for both meaning and exact words.',
      'det.assistente-parceiros-rag.como3': 'A second model picks the 4 best passages.',
      'det.assistente-parceiros-rag.como4': 'The AI answers using only those passages.',
      'det.assistente-parceiros-rag.destaque1': 'If the answer is not in the documents, it says so instead of making one up.',
      'det.assistente-parceiros-rag.destaque2': 'In 39 test questions, the right passage reached the AI in 38.',
      'det.agente-whatsapp.faz': 'Customers ask on WhatsApp and the bot answers in a few sentences, using only what is in the company’s document. Here the chat is simulated and the pet shop is fictional.',
      'det.agente-whatsapp.como1': 'The person writes in their own words.',
      'det.agente-whatsapp.como2': 'Search (RAG) finds the right passages among 90 topics.',
      'det.agente-whatsapp.como3': 'The AI sums them up in a short answer.',
      'det.agente-whatsapp.como4': 'Code checks the source and the numbers before sending.',
      'det.agente-whatsapp.destaque1': 'When it doesn’t know, or the topic is health, booking or off-topic, it calls a person and hands over a summary of the chat.',
      'det.agente-whatsapp.destaque2': 'A price that is not in the document never reaches the customer.',
      'det.agente-whatsapp.destaque3': 'In 24 test questions I did not use to tune the bot, it got 23 right.',
      'det.site-lojafit.faz': 'Online store for supplements, accessories and gym clothes. People choose a product, fill the cart and reach payment without creating an account.',
      'det.site-lojafit.como1': 'The storefront loads products from the API.',
      'det.site-lojafit.como2': 'The cart works out quantities and total.',
      'det.site-lojafit.como3': 'The address fills itself in from the postal code.',
      'det.site-lojafit.como4': 'Payment opens in a secure Stripe session.',
      'det.site-lojafit.destaque1': 'Light and dark themes, with the choice saved.',
      'det.site-lojafit.destaque2': 'The site talks to its own API on Cloudflare, connected to a Supabase database.',
      'det.equipe-autonoma.faz': 'Two teams in the same chat app. In Development, I give an order and six agents (tech lead, back-end, front-end, QA, security and DevOps) build the app. In Stock and purchasing, three agents look after a fictional store.',
      'det.equipe-autonoma.como1': 'LangGraph drives the flow and sends work back to whoever got it wrong.',
      'det.equipe-autonoma.como2': 'The agents’ code runs isolated in Docker and is tested in the browser with Playwright.',
      'det.equipe-autonoma.como3': 'In the store, one agent spots what will run out or expire, another compares suppliers and the manager reviews.',
      'det.equipe-autonoma.como4': 'Nothing is published or bought without my approval.',
      'det.equipe-autonoma.destaque1': 'In tests with 10 problems hidden in the stock data, the team got 7 to 9 right. The usual rule, without AI, got 6.',
      'det.equipe-autonoma.destaque2': 'A fake supplier message does not become an order: outside text is treated only as information.',
      'det.equipe-autonoma.destaque3': 'The agents look up apps they have already built and use a similar one as a reference.',
      'det.equipe-autonoma.destaque4': 'Online access is mine only. The preview shows the app from the inside, with made-up data and rehearsed replies.',
      'det.agente-avaliacoes.faz': 'Reads a restaurant’s customer reviews, finds the problems that keep coming back and builds an action plan. It also drafts replies. The sample data is made up.',
      'det.agente-avaliacoes.como1': 'The AI tags the topic and sentiment of each review.',
      'det.agente-avaliacoes.como2': 'Python counts and finds patterns by day, hour and date.',
      'det.agente-avaliacoes.como3': 'Search brings good practices from 8 articles.',
      'det.agente-avaliacoes.como4': 'The plan is built and checked before it is shown.',
      'det.agente-avaliacoes.destaque1': 'The AI reads the text and Python does the maths, so the numbers stay right.',
      'det.agente-avaliacoes.destaque2': 'It got the topics right in 190 of the 200 test reviews.',
      'det.publicai-monitor-web.faz': 'Helps companies find government tenders. People type what they sell and see the agency, value, deadline and an opportunity score given by AI.',
      'det.publicai-monitor-web.como1': 'The person picks a segment, such as Technology, or types what they sell.',
      'det.publicai-monitor-web.como2': 'The system searches Brazil’s national procurement portal (PNCP).',
      'det.publicai-monitor-web.como3': 'The AI reads each tender, scores it from 0 to 10 and explains why.',
      'det.publicai-monitor-web.como4': 'Open tenders come first, from highest to lowest score.',
      'det.publicai-monitor-web.destaque1': 'The data is public and comes straight from the government.',
      'det.publicai-monitor-web.destaque2': 'If the server is slow to wake up, the screen says so instead of looking frozen.',
      'det.alerta-validade.faz': 'Warns small grocery owners about what has expired and what will expire soon. Items are added by batch: a box of 24 yogurts with the same date is a single entry.',
      'det.alerta-validade.como1': 'The person photographs or types the expiry date.',
      'det.alerta-validade.como2': 'The AI reads the date in the photo.',
      'det.alerta-validade.como3': 'The person checks it and saves.',
      'det.alerta-validade.como4': 'The list shows what to remove and what to sell first.',
      'det.alerta-validade.destaque1': 'If one AI goes down or hits its free limit, another takes over.',
      'det.alerta-validade.destaque2': 'The photo is deleted after it is read.',
      'det.alerta-validade.destaque3': '110 automated tests protect the rules.',
      'det.voxel-defense.faz': 'A 3D browser game where you defend a castle from waves of monsters. Play alone or online with a friend, on desktop or mobile.',
      'det.voxel-defense.como1': 'Pick a map: forest, desert, snow or volcano.',
      'det.voxel-defense.como2': 'Place weapons on the stone plates.',
      'det.voxel-defense.como3': 'Move the hero, shoot and throw bombs.',
      'det.voxel-defense.como4': 'Every 5 waves a boss arrives, in first person.',
      'det.voxel-defense.destaque1': 'It opens right in the browser, nothing to install.',
      'det.voxel-defense.destaque2': 'Online, the two players connect through a link.',
      'det.site-corrida-de-rua.faz': 'Website for a 5, 10 and 21 km night race. Athletes sign up, pay and appear on the entry list.',
      'det.site-corrida-de-rua.como1': 'The athlete picks a distance.',
      'det.site-corrida-de-rua.como2': 'Fills in their details, checked on the spot.',
      'det.site-corrida-de-rua.como3': 'Pays by card, PIX or bank slip through Mercado Pago.',
      'det.site-corrida-de-rua.como4': 'An approved payment confirms the entry automatically.',
      'det.site-corrida-de-rua.destaque1': 'The price is set on the server, so nobody can change it in the browser.',
      'det.site-corrida-de-rua.destaque2': 'The public list shows only the names of people who have paid.',

      'fita.texto': 'AI agents ✦ Software ✦ Web ✦ Automation ✦ ',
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
