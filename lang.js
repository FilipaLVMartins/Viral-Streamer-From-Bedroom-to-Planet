// =====================================================================
//  TEXTOS DO JOGO (PT / EN)
//  Todos os textos que o jogador vê estão aqui. Para adicionar uma
//  conversa, conquista ou mensagem de chat, basta editar este ficheiro.
//  {name} = nome do canal do jogador.
// =====================================================================

const I18N = {
    // -----------------------------------------------------------------
    //  PORTUGUÊS (PT-PT)
    // -----------------------------------------------------------------
    pt: {
        htmlLang: "pt-PT",
        numberLocale: "pt-PT",
        liveBadge: "● AO VIVO",
        subs: "Subscritores",
        subsShort: "subs",
        totalViews: "Views Acumuladas",
        vps: "Views / Segundo",
        streaming: "🎮 A transmitir:",
        recTitle: "GRAVAR / DIRETO",
        recSub: "CLICA PARA GERAR VIEWS",
        chatHeader: "💬 Chat do Direto",
        welcomeChat: "Bem-vindos ao direto! Sejam simpáticos no chat 💜",
        interactFansBtn: "💬 Interagir com os Fãs",
        donationsTitle: "💰 Donativos",
        newsTitle: "📰 Notícias do Canal",
        eventsSubtext: "Gasta views para participar em eventos e ganhar subscritores. As tuas escolhas contam!",
        toastAchievement: "CONQUISTA DESBLOQUEADA!",
        toastInfo: "NOVIDADE",
        titleUpgrades: "⚡ Equipamento & Equipa",
        sfxBtn: "🔊 Efeitos:",
        musicBtn: "🎵 Música:",
        editProfileBtn: "👤 Editar Perfil",
        saveBtn: "💾 Guardar Jogo",
        resetBtn: "🔄 Reiniciar Progresso",
        on: "LIGADO",
        off: "DESLIGADO",
        musicOn: "LIGADA",
        musicOff: "DESLIGADA",
        level: "Nível",
        current: "Atual",
        notBought: "Ainda não compraste",
        perClick: "view/clique",
        perSec: "views/seg",
        buyBtnText: "Comprar",
        ownedText: "✅ Já é teu",
        participateText: "🎬 Participar",
        joinText: "💬 Ir",
        launchCampaign: "📢 Lançar campanha",
        totalProgress: "Progresso Total:",
        confirmReset: "Queres mesmo apagar todo o teu progresso e começar do zero?",
        savedAlert: "Jogo guardado com sucesso!",
        titleStream: "📹 Ecrã do Direto",
        tabEvents: "🤝 Eventos & Colabs",
        tabAchievements: "🏆 Conquistas",
        bonusUpTo: "💥 Bónus até",
        yearsOld: "anos",
        loginTitle: "🎮 Criar o Teu Canal",
        loginSubtitle: "Configura a tua identidade para começar a transmitir!",
        labelName: "Nome do Streamer / Canal",
        namePlaceholder: "Ex: PedroGamer, ClaraLive...",
        labelGender: "Género do Avatar",
        labelAge: "Idade",
        labelContent: "Tipo de Conteúdo",
        btnStartCareer: "🚀 Começar a Carreira",
        btnSaveProfile: "💾 Guardar Perfil",
        genders: { Masculino: "Masculino ♂", Feminino: "Feminino ♀", Outro: "Outro ⚧" },
        categories: {
            Games: "🎮 Jogos",
            Vlogs: "📹 Vlogs & Dia a Dia",
            Tech: "💻 Tecnologia",
            IRL: "🎙️ Conversa / IRL"
        },
        categoryShort: { Games: "Jogos", Vlogs: "Vlogs", Tech: "Tecnologia", IRL: "Conversa" },
        navStudio: "Estúdio",
        navLife: "Vida Pessoal",
        navMerch: "Loja Merch",
        navMarketing: "Marketing",
        reqLock: "🔒 {subs} subs",
        titleHouses: "🏠 Casas",
        titleCars: "🏎️ Carros & Veículos",
        titleLifestyle: "☕ Vida Social",
        titleMerch: "👕 Produtos de Merchandising (rendimento por segundo)",
        subtextMerch: "Gasta euros para criar a tua marca e ganhar dinheiro mesmo sem clicar!",
        titleMarketing: "📢 Campanhas de Publicidade",
        subtextMarketing: "Investe em publicidade para multiplicar as tuas views durante algum tempo!",
        labelMoneyTitle: "Saldo (€)",
        cooldownWait: "Aguarda",
        plaques: {
            bronze: "Placa de Bronze",
            silver: "Placa de Prata",
            gold: "Placa de Ouro",
            diamond: "Placa de Diamante",
            dark: "Placa de Matéria Escura"
        },
        plaqueUnlockedHeader: "ENTREGUE A",
        plaqueHeaderTitle: "🎉 PARABÉNS! GANHASTE A",
        plaqueSubtextText: "A tua comunidade continua a crescer!",
        plaqueCategoryDesc: "POR ULTRAPASSAR {subs} SUBSCRITORES",
        plaqueCloseBtn: "✨ Continuar a Transmitir",
        bannerLife: "🏡 Casa & Estilo de Vida",
        bannerMerch: "👕 Armazém Oficial de Merchandising",
        bannerMarketing: "📢 Agência de Marketing & Publicidade",
        donated: "doou",
        newsCar: "🏎️ Novo veículo na garagem: {item}! +{subs} subs",
        newsHouse: "🏠 Mudaste-te para: {item}!",
        newsMerch: "👕 Novo produto à venda: {item}!",
        newsMarketing: "📢 Campanha lançada: {item}!",
        newsEvent: "💥 {title}: {subs} subs",
        newsRank: "📍 Subiste de nível: {rank}!",
        boostViral: "🚀 VÍDEO VIRAL! VIEWS x{mult}",
        boostMarketing: "📢 PUBLICIDADE! VIEWS x{mult}",
        boostNetDown: "📡 INTERNET LENTA! VIEWS x{mult}",
        boostHype: "🔥 HYPE NO CHAT! VIEWS x{mult}",
        viralNews: "🚀 Um clip teu está a ficar viral!",
        houseEffects: ["+10% subscritores", "+25% subscritores", "+50% subscritores", "Duplica views e dinheiro!"],
        continueBtn: "Continuar",
        resultGood: "✅ Correu bem!",
        resultBad: "⚠️ Correu mal...",
        secretTitle: "??? Conquista secreta",
        secretDesc: "Continua a jogar para descobrir.",
        achCategories: {
            channel: "📺 Canal",
            money: "💰 Dinheiro & Negócio",
            life: "🏠 Vida",
            events: "🤝 Eventos & Fãs",
            secret: "🤫 Secretas"
        },
        ranks: ["📍 Quarto da Mãe", "🏠 Sótão Gamer", "🎙️ Estúdio Neon", "🏙️ Penthouse", "🚀 Estação Espacial"],
        upgrades: [
            { name: "⌨️ Teclado Mecânico RGB", desc: "+1 view por clique" },
            { name: "🎙️ Microfone de Lapela", desc: "+1 view/seg" },
            { name: "💡 Ring Light Profissional", desc: "+8 views/seg" },
            { name: "🎬 Editor de Vídeo Contratado", desc: "+45 views/seg" },
            { name: "🪑 Cadeira Gamer Pro", desc: "+200 views/seg" },
            { name: "⚡ Patrocínio de Bebida Energética", desc: "+1.100 views/seg" },
            { name: "🖥️ Supercomputador RGB", desc: "+6.000 views/seg" }
        ],
        houses: [
            { name: "🏠 Sótão Gamer" },
            { name: "🎙️ Estúdio Neon Moderno" },
            { name: "🏙️ Penthouse de Luxo" },
            { name: "🚀 Villa na Estação Espacial" }
        ],
        cars: [
            "🚲 Bicicleta Urbana", "🛵 Scooter", "🚗 Carro Usado", "🏍️ Mota Desportiva",
            "🏎️ Coupé Desportivo", "🏎️ Supercarro Italiano", "✈️ Avião Ligeiro", "🛩️ Jato Privado"
        ],
        carDesc: "+{subs} subs (as fotos nas redes sociais rebentam!)",
        lifestyle: [
            { name: "☕ Café com um Streamer Amigo", desc: "Conversa descontraída e troca de ideias" },
            { name: "🍽️ Jantar VIP de Criadores", desc: "Jantar exclusivo com grandes nomes" },
            { name: "✈️ Viagem de Luxo com Fãs", desc: "Férias inesquecíveis com a comunidade" }
        ],
        merch: [
            { name: "👕 T-Shirt Oficial do Canal" },
            { name: "🧥 Hoodie Edição Limitada" },
            { name: "🧢 Boné Neon Personalizado" },
            { name: "🥤 Bebida Energética Própria" }
        ],
        merchDesc: "+{money} / segundo",
        marketing: [
            { name: "📱 Promover Vídeo nas Redes" },
            { name: "⭐ Anúncio com Influencer Famoso" },
            { name: "📺 Anúncio na Televisão" }
        ],
        marketingDesc: "Views x{mult} durante {secs}s",
        events: [
            { name: "🤝 Colab com Streamer", desc: "Faz um direto em conjunto!" },
            { name: "🎟️ Ir a uma Convenção Gaming", desc: "Marca presença num evento enorme!" },
            { name: "🏆 Organizar Torneio", desc: "Cria um campeonato em direto!" },
            { name: "🎁 Sorteio de PC Gamer", desc: "Oferece um setup à comunidade!" }
        ],
        achievements: {
            rec_1:          { title: "Primeiro Take", desc: "Clica no botão de gravar pela primeira vez" },
            clicks_100:     { title: "Dedo Aquecido", desc: "Clica 100 vezes no botão de gravar" },
            clicks_1k:      { title: "Maratona de Cliques", desc: "Clica 1.000 vezes" },
            clicks_10k:     { title: "Dedo de Ouro", desc: "Clica 10.000 vezes" },
            views_100:      { title: "Primeiras Views", desc: "Alcança 100 views acumuladas" },
            views_10k:      { title: "Alguém Está a Ver", desc: "Alcança 10.000 views" },
            views_100k:     { title: "Cem Mil Olhos", desc: "Alcança 100.000 views" },
            views_1m:       { title: "Magnata das Views", desc: "Alcança 1.000.000 de views" },
            views_10m:      { title: "Fenómeno Nacional", desc: "Alcança 10 milhões de views" },
            views_1b:       { title: "Mil Milhões", desc: "Alcança 1.000 milhões de views" },
            subs_100:       { title: "Primeira Centena", desc: "Chega aos 100 subscritores" },
            subs_1k:        { title: "Estrela em Ascensão", desc: "Chega aos 1.000 subscritores" },
            subs_10k:       { title: "Comunidade a Sério", desc: "Chega aos 10.000 subscritores" },
            subs_50k:       { title: "Fenómeno das Redes", desc: "Chega aos 50.000 subscritores" },
            subs_100k:      { title: "Celebridade da Internet", desc: "Chega aos 100.000 subscritores" },
            subs_1m:        { title: "Milionário de Subs", desc: "Chega a 1 milhão de subscritores" },
            subs_10m:       { title: "Lenda Viva", desc: "Chega a 10 milhões de subscritores" },
            planet_rank:    { title: "Streamer do Planeta", desc: "Chega à Estação Espacial" },
            plaques_all:    { title: "Parede Cheia", desc: "Ganha todas as placas" },
            upgrade_first:  { title: "Setup Renovado", desc: "Compra o teu primeiro equipamento" },
            upgrades_50:    { title: "Setup de Sonho", desc: "Compra 50 níveis de equipamento" },
            donation_first: { title: "Primeiro Donativo", desc: "Recebe um donativo de um fã" },
            donations_100:  { title: "Fãs Generosos", desc: "Recebe 100 donativos" },
            money_1k:       { title: "Primeiro Milhar", desc: "Junta €1.000 de saldo" },
            money_100k:     { title: "Conta Recheada", desc: "Junta €100.000 de saldo" },
            merch_first:    { title: "Marca Própria", desc: "Lança o teu primeiro produto de merch" },
            marketing_first:{ title: "Estratega", desc: "Lança a tua primeira campanha" },
            house_first:    { title: "Saíste de Casa!", desc: "Compra a tua primeira casa" },
            houses_all:     { title: "Magnata Imobiliário", desc: "Compra todas as casas" },
            car_first:      { title: "Sobre Rodas", desc: "Compra o teu primeiro veículo" },
            jet:            { title: "Voar em Grande", desc: "Compra o jato privado" },
            social_first:   { title: "Social", desc: "Vai ao teu primeiro encontro social" },
            collab_first:   { title: "Primeira Parceria", desc: "Faz a tua primeira colab" },
            event_first:    { title: "Presença VIP", desc: "Vai à tua primeira convenção" },
            tournament_first:{ title: "Organizador", desc: "Organiza o teu primeiro torneio" },
            giveaway_first: { title: "Coração Generoso", desc: "Faz o teu primeiro sorteio" },
            fans_10:        { title: "Perto dos Fãs", desc: "Interage com os fãs 10 vezes" },
            fans_50:        { title: "Melhor Amigo do Chat", desc: "Interage com os fãs 50 vezes" },
            random_10:      { title: "Nada me Abala", desc: "Vive 10 acontecimentos inesperados em direto" },
            viral_event:    { title: "Tendência Mundial", desc: "Tem um vídeo a ficar viral" },
            speed_clicker:  { title: "Dedos Relâmpago", desc: "Clica 20 vezes em 3 segundos" },
            night_owl:      { title: "Coruja da Noite", desc: "Joga entre as 3h e as 4h da manhã" },
            calm_hater:     { title: "Zen", desc: "Responde com calma a um hater" },
            kind_heart:     { title: "Bom Coração", desc: "Apoia um fã que estava em baixo" }
        },
        chat: {
            common: [
                "Olá do Porto! 👋", "Boas de Lisboa!", "Manda abraço!", "Primeira vez aqui, gosto muito!",
                "GG!!", "Acabei de subscrever ❤", "Melhor direto de sempre", "Já é hora de jantar e eu aqui 😂",
                "Quando é o próximo direto?", "LOL 😂😂", "Saudações do Brasil 🇧🇷", "O som está ótimo hoje",
                "Alguém mais a ver na escola? 👀", "{name} és o maior!", "Ativei as notificações 🔔"
            ],
            Games: ["QUE JOGADA! 🔥", "Clutch!!", "Usa a arma da direita!", "Esse boss é impossível", "Speedrun quando?", "Joga comigo um dia!"],
            Vlogs: ["Onde é esse sítio?", "Que vista linda 😍", "Faz um vlog de viagem!", "O teu gato apareceu! 🐱", "Adoro estes vídeos do dia a dia"],
            Tech: ["Quanto custou essa placa gráfica?", "Faz review ao novo telemóvel!", "RGB = +10 FPS 😎", "Que teclado é esse?", "Explica isso outra vez pf"],
            IRL: ["Concordo totalmente!", "Conta mais dessa história 😂", "Responde à minha pergunta pf", "Isso aconteceu-me também!", "Que conversa boa hoje"]
        },
        donators: ["Nuno_RGB", "Clara_YT", "Vitor_Vlogs", "PixelQueen", "PedroGamer99", "AnaStream", "Rita_Plays", "TiagoTech", "MarianaIRL", "Zé_do_Chat"],
        donationMsgs: ["Para o café! ☕", "Continua o bom trabalho! 🔥", "Manda um abraço no direto!", "Para a próxima pizza 🍕", "Obrigado pelos conselhos!", "És a minha inspiração", "Compra um microfone novo 😂"],

        // --- CONVERSAS COM FÃS (botão "Interagir com os Fãs") ---
        // Cada escolha pode ter: subs, money, views, e "risk" (hipótese de correr mal).
        fanStories: [
            {
                npcName: "Fã de Longa Data", avatar: "💬", badge: "💬 PERGUNTA DO CHAT", title: "Conselho para Começar",
                dialogue: "Sou teu fã desde o início! Que conselho dás a quem quer começar a fazer diretos?",
                choices: [
                    { text: "🌟 «Começa com o que tens e sê sempre autêntico!»", subs: 120, money: 15, feedback: "O teu conselho inspirou muita gente!" },
                    { text: "💸 «Compra o melhor equipamento que conseguires.»", subs: 40, money: 5, feedback: "Alguns fãs acharam o conselho pouco realista." }
                ]
            },
            {
                npcName: "HaterAnónimo", avatar: "😠", badge: "⚠️ HATER NO CHAT", title: "Um Hater Apareceu",
                dialogue: "Este canal é o mais aborrecido da internet. Nem sei porque é que estou aqui.",
                choices: [
                    { text: "😌 «Obrigado por passares na mesma! Fica à vontade.»", subs: 150, feedback: "O chat adorou a tua calma!", achievement: "calm_hater" },
                    { text: "🔥 Responder à letra e gozar com ele", subs: 300, views: 200,
                      risk: { chance: 0.5, subs: -200, feedback: "A discussão correu mal e alguns fãs foram embora." },
                      feedback: "O chat explodiu a rir e o clip ficou famoso!" },
                    { text: "🚫 Banir e continuar o direto", subs: 60, feedback: "Problema resolvido, o chat voltou ao normal." }
                ]
            },
            {
                npcName: "Rita_Plays", avatar: "🎮", badge: "💬 PEDIDO DO CHAT", title: "Jogar com um Fã",
                dialogue: "Posso jogar uma partida contigo? Seria o melhor dia da minha vida!",
                choices: [
                    { text: "🎮 «Claro! Entra no lobby!»", subs: 250, feedback: "A partida foi épica e o chat adorou!" },
                    { text: "📅 «Faço um dia só para jogar com subscritores!»", subs: 180, money: 30, feedback: "Toda a gente quer participar no dia dos subs!" },
                    { text: "🙅 «Hoje não dá, desculpa.»", subs: 10, feedback: "A Rita ficou um bocadinho triste." }
                ]
            },
            {
                npcName: "TiagoTech", avatar: "🖥️", badge: "💬 PERGUNTA DO CHAT", title: "Qual é o teu Setup?",
                dialogue: "Que equipamento usas? O teu som e imagem estão incríveis!",
                choices: [
                    { text: "📋 Mostrar o setup peça a peça", subs: 140, views: 150, feedback: "Tutorial improvisado com muito sucesso!" },
                    { text: "🔗 «Está tudo na descrição!» (links de afiliado)", subs: 60, money: 60, feedback: "Ganhaste uma comissão com os links!" }
                ]
            },
            {
                npcName: "Fã em Baixo", avatar: "🥺", badge: "💜 MOMENTO SÉRIO", title: "Um Fã Precisa de Apoio",
                dialogue: "Tive um dia mesmo mau hoje... Os teus diretos são a única coisa que me anima.",
                choices: [
                    { text: "💜 Parar um momento e falar com carinho", subs: 220, feedback: "A comunidade sentiu-se mais unida que nunca.", achievement: "kind_heart" },
                    { text: "🎉 Fazer uma surpresa e oferecer-lhe uma subscrição", subs: 160, money: -10, feedback: "O chat encheu-se de corações!", achievement: "kind_heart" }
                ]
            },
            {
                npcName: "Zé_do_Chat", avatar: "📣", badge: "💬 PEDIDO DO CHAT", title: "Pedido de Shoutout",
                dialogue: "Dás-me um shoutout? Também comecei um canal pequenino!",
                choices: [
                    { text: "📣 «Vão todos seguir o Zé!»", subs: 130, feedback: "Ajudar os mais pequenos fica sempre bem!" },
                    { text: "🤝 «Vamos fazer uma colab um dia destes!»", subs: 90, views: 300, feedback: "Ficou combinado e o chat ficou entusiasmado." }
                ]
            },
            {
                npcName: "SpamBot3000", avatar: "🤖", badge: "⚠️ TROLL NO CHAT", title: "Spam no Chat",
                dialogue: "COMPRA SEGUIDORES BARATOS!!! COMPRA SEGUIDORES BARATOS!!!",
                choices: [
                    { text: "🛡️ Ativar o modo de moderação", subs: 80, feedback: "Chat limpo! Os fãs agradeceram." },
                    { text: "😂 Ler as mensagens com voz de robô", subs: 160, views: 250, feedback: "Ficou hilariante e virou meme!" }
                ]
            },
            {
                npcName: "Clara_YT", avatar: "🎂", badge: "🎉 MOMENTO ESPECIAL", title: "Aniversário de uma Fã",
                dialogue: "Hoje faço anos!! Cantas-me os parabéns? 🥳",
                choices: [
                    { text: "🎤 Cantar os parabéns (muito desafinado)", subs: 200, feedback: "Ninguém esquece aquela atuação 😂" },
                    { text: "🎁 Oferecer-lhe uma t-shirt do canal", subs: 150, money: -20, feedback: "A Clara mostrou a t-shirt nas redes!" }
                ]
            },
            {
                npcName: "Vitor_Vlogs", avatar: "🗳️", badge: "💬 VOTAÇÃO", title: "Próximo Vídeo",
                dialogue: "Faz uma votação! Qual deve ser o próximo vídeo?",
                choices: [
                    { text: "🌶️ Desafio do picante", subs: 180,
                      risk: { chance: 0.3, subs: 40, feedback: "Foi demasiado picante e tiveste de parar a meio 🥵" },
                      feedback: "As tuas caras valeram ouro!" },
                    { text: "📦 Unboxing de presentes dos fãs", subs: 150, money: 25, feedback: "Os fãs adoraram ver os presentes!" },
                    { text: "❓ Perguntas e respostas", subs: 120, feedback: "Uma conversa muito próxima da comunidade." }
                ]
            },
            {
                npcName: "PixelQueen", avatar: "👑", badge: "💬 PERGUNTA DO CHAT", title: "Qual o Teu Maior Sonho?",
                dialogue: "Se pudesses fazer qualquer coisa com o canal, o que farias?",
                choices: [
                    { text: "🚀 «Fazer um direto do espaço!»", subs: 140, feedback: "O chat quer mesmo ver isso acontecer!" },
                    { text: "🏟️ «Encher um pavilhão de fãs!»", subs: 160, feedback: "Começou logo uma campanha no chat!" }
                ]
            },
            {
                npcName: "Marca Desconhecida", avatar: "📧", badge: "💼 PROPOSTA", title: "Patrocínio Suspeito",
                dialogue: "Pagamos bem para falares do nosso produto milagroso. Ninguém precisa de saber que é publicidade.",
                choices: [
                    { text: "✅ Aceitar o dinheiro", money: 300, subs: 50,
                      risk: { chance: 0.6, subs: -300, money: 300, feedback: "Os fãs descobriram e não gostaram nada..." },
                      feedback: "Correu bem... desta vez." },
                    { text: "❌ «Só faço publicidade honesta.»", subs: 200, feedback: "Os fãs respeitam muito a tua honestidade." }
                ]
            }
        ],

        // --- HISTÓRIAS DOS EVENTOS (separador Eventos & Colabs) ---
        // "mult" multiplica o bónus base de subscritores do evento.
        eventStories: {
            collab: [
                {
                    npcName: "Alex Plays", avatar: "🎧", badge: "🤝 COLAB AO VIVO", title: "Direto com o Alex",
                    dialogue: "Boas! Estamos em direto para 50 mil pessoas! Como queres começar?",
                    choices: [
                        { text: "🎯 «Vamos jogar a sério e mostrar jogadas de alto nível!»", mult: 1.0, feedback: "Os fãs mais competitivos adoraram!" },
                        { text: "😂 «Vamos fazer desafios parvos e rir muito!»", mult: 1.5, feedback: "O vídeo tornou-se viral em memes!" }
                    ]
                },
                {
                    npcName: "Sofia Cozinha", avatar: "👩‍🍳", badge: "🤝 COLAB AO VIVO", title: "Cozinhar em Direto",
                    dialogue: "Bem-vindos à minha cozinha! Hoje vamos fazer pastéis de nata. Já alguma vez cozinhaste?",
                    choices: [
                        { text: "🔥 «Nunca! Mas vou dar o meu melhor.»", mult: 1.8,
                          risk: { chance: 0.4, mult: 1.2, feedback: "Queimaste tudo... mas ao menos foi divertido." },
                          feedback: "Saíram perfeitos à primeira! O chat não acreditou." },
                        { text: "📖 «Eu só provo, tu cozinhas.»", mult: 1.1, feedback: "Uma dupla muito engraçada." }
                    ]
                },
                {
                    npcName: "DJ Nova", avatar: "🎵", badge: "🤝 COLAB AO VIVO", title: "Festa com o DJ Nova",
                    dialogue: "Vamos fazer uma festa em direto! Queres escolher as músicas ou ir para a pista?",
                    choices: [
                        { text: "🎛️ Escolher as músicas", mult: 1.2, feedback: "Bom gosto musical aprovado pelo chat!" },
                        { text: "💃 Dançar à frente da câmara", mult: 2.0,
                          risk: { chance: 0.35, mult: 0.8, feedback: "Tropeçaste no cabo da câmara 😅" },
                          feedback: "Os teus passos de dança estão em todo o lado!" }
                    ]
                }
            ],
            con: [
                {
                    npcName: "Organização da Convenção", avatar: "🎟️", badge: "🎟️ CONVENÇÃO GAMING", title: "Painel no Palco Principal",
                    dialogue: "Tens 10 minutos no palco principal. Há 5.000 pessoas na plateia!",
                    choices: [
                        { text: "🎤 Contar a história do teu canal", mult: 1.3, feedback: "Muita gente ficou emocionada!" },
                        { text: "🎁 Atirar merch para a plateia", mult: 1.6, feedback: "Foi uma loucura total!" }
                    ]
                },
                {
                    npcName: "Fila de Fãs", avatar: "✍️", badge: "🎟️ CONVENÇÃO GAMING", title: "Sessão de Autógrafos",
                    dialogue: "A fila para os autógrafos dá a volta ao pavilhão!",
                    choices: [
                        { text: "⏰ Ficar até assinar para o último fã", mult: 1.8, feedback: "Ninguém foi para casa sem autógrafo!" },
                        { text: "📸 Tirar uma foto de grupo com todos", mult: 1.3, feedback: "A foto foi partilhada por toda a gente." }
                    ]
                },
                {
                    npcName: "Jornalista", avatar: "📰", badge: "🎟️ CONVENÇÃO GAMING", title: "Entrevista na Convenção",
                    dialogue: "Uma revista de videojogos quer entrevistar-te. Que tema queres destacar?",
                    choices: [
                        { text: "🌍 A tua comunidade", mult: 1.4, feedback: "A entrevista foi partilhada milhares de vezes." },
                        { text: "🤫 Revelar um projeto secreto", mult: 2.0,
                          risk: { chance: 0.4, mult: 1.0, feedback: "Ainda não estava pronto e as pessoas ficaram confusas." },
                          feedback: "O hype está nas alturas!" }
                    ]
                }
            ],
            tournament: [
                {
                    npcName: "Comentador", avatar: "🏆", badge: "🏆 TORNEIO AO VIVO", title: "A Grande Final",
                    dialogue: "Estamos na final! O prémio é teu se ganhares esta ronda. Qual é a estratégia?",
                    choices: [
                        { text: "🛡️ Jogar pelo seguro", mult: 1.2, feedback: "Vitória sólida, parabéns!" },
                        { text: "⚔️ Ataque total!", mult: 2.5,
                          risk: { chance: 0.5, mult: 0.8, feedback: "Perdeste no último segundo... mas foi emocionante." },
                          feedback: "VITÓRIA ÉPICA! O clip está em todo o lado!" }
                    ]
                },
                {
                    npcName: "Equipa Técnica", avatar: "🔧", badge: "🏆 TORNEIO AO VIVO", title: "Problemas Técnicos",
                    dialogue: "O servidor caiu a meio do torneio! Os espetadores estão à espera. O que fazemos?",
                    choices: [
                        { text: "🎙️ Entreter o público enquanto se resolve", mult: 1.6, feedback: "Salvaste o torneio com o teu carisma!" },
                        { text: "⏸️ Fazer uma pausa de 10 minutos", mult: 0.9, feedback: "Alguns espetadores saíram." }
                    ]
                }
            ],
            giveaway: [
                {
                    npcName: "Sistema de Sorteio", avatar: "🎁", badge: "🎁 SORTEIO", title: "Sorteio do PC Gamer",
                    dialogue: "Há 200.000 pessoas inscritas no sorteio! Como queres escolher o vencedor?",
                    choices: [
                        { text: "🎲 Roleta em direto", mult: 1.5, feedback: "Que suspense! O vencedor chorou de alegria." },
                        { text: "🎨 Concurso de desenhos dos fãs", mult: 2.0, feedback: "A comunidade mostrou um talento incrível!" }
                    ]
                },
                {
                    npcName: "Vencedor do Sorteio", avatar: "😭", badge: "🎁 SORTEIO", title: "O Vencedor Ligou",
                    dialogue: "Não acredito que ganhei!!! Posso ir buscar o PC pessoalmente?",
                    choices: [
                        { text: "🚗 «Eu levo-to a casa!» (vlog surpresa)", mult: 2.2, feedback: "O vídeo da entrega emocionou toda a gente!" },
                        { text: "📦 Enviar pelo correio", mult: 1.0, feedback: "Chegou bem e o vencedor agradeceu." }
                    ]
                }
            ]
        },

        // --- ENCONTROS SOCIAIS (Vida Pessoal) ---
        socialStories: [
            [
                {
                    badge: "☕ ENCONTRO SOCIAL", title: "Café com o Alex", npcName: "Alex Plays", avatar: "☕",
                    dialogue: "Que bom ver-te! Como estão a correr os teus diretos?",
                    choices: [
                        { text: "🤝 «Vamos trocar dicas!»", subs: 120, feedback: "A conversa deu ótimas ideias para o canal!" },
                        { text: "📸 «Vamos tirar uma foto para o Instagram!»", subs: 150, feedback: "A foto teve imensa interação!" }
                    ]
                },
                {
                    badge: "☕ ENCONTRO SOCIAL", title: "Café com a Sofia", npcName: "Sofia Cozinha", avatar: "🥐",
                    dialogue: "Estou a pensar mudar o estilo do meu canal. O que achas?",
                    choices: [
                        { text: "💡 Dar-lhe ideias novas", subs: 130, feedback: "A Sofia mencionou-te no próximo vídeo!" },
                        { text: "🤝 Propor uma série de vídeos em conjunto", subs: 160, feedback: "A série foi anunciada e os fãs adoraram." }
                    ]
                }
            ],
            [
                {
                    badge: "🍽️ JANTAR VIP", title: "Jantar de Criadores de Conteúdo", npcName: "Anfitrião VIP", avatar: "🍽️",
                    dialogue: "Que bom teres vindo ao jantar! Há vários criadores que querem falar contigo.",
                    choices: [
                        { text: "🥂 Conhecer os maiores streamers", subs: 800, feedback: "Fizeste grandes contactos na indústria!" },
                        { text: "🎤 Fazer um discurso", subs: 1000,
                          risk: { chance: 0.3, subs: 300, feedback: "Os nervos venceram e esqueceste-te do discurso 😳" },
                          feedback: "Toda a gente aplaudiu de pé!" }
                    ]
                },
                {
                    badge: "🍽️ JANTAR VIP", title: "Jantar com Marcas", npcName: "Diretora de Marketing", avatar: "💼",
                    dialogue: "A nossa marca adorava trabalhar contigo. Que tipo de parceria preferes?",
                    choices: [
                        { text: "💰 Patrocínio pago", subs: 300, money: 200, feedback: "Contrato assinado!" },
                        { text: "🎁 Produtos para sortear aos fãs", subs: 900, feedback: "Os fãs vão adorar os prémios!" }
                    ]
                }
            ],
            [
                {
                    badge: "✈️ VIAGEM VIP", title: "Viagem de Luxo com Fãs", npcName: "Comunidade de Fãs", avatar: "🏝️",
                    dialogue: "Chegámos ao resort! Está toda a gente muito entusiasmada!",
                    choices: [
                        { text: "🎉 Fazer uma festa em direto", subs: 4000, feedback: "A viagem tornou-se tendência nas redes!" },
                        { text: "🌅 Vlog calmo ao pôr do sol", subs: 3000, money: 100, feedback: "O vídeo mais bonito do canal." }
                    ]
                },
                {
                    badge: "✈️ VIAGEM VIP", title: "Aventura na Montanha", npcName: "Guia de Montanha", avatar: "🏔️",
                    dialogue: "Querem subir ao pico mais alto? A vista é incrível, mas o caminho é difícil.",
                    choices: [
                        { text: "🧗 Subir até ao topo em direto", subs: 5000,
                          risk: { chance: 0.35, subs: 2000, feedback: "Perdeste o sinal a meio do caminho 📵" },
                          feedback: "Direto do topo do mundo! Histórico!" },
                        { text: "🏕️ Acampar e contar histórias", subs: 3200, feedback: "Uma noite inesquecível com os fãs." }
                    ]
                }
            ]
        ],

        // --- ACONTECIMENTOS INESPERADOS DURANTE O DIRETO ---
        randomEvents: {
            raid: {
                npcName: "Streamer Amigo", avatar: "🚨", badge: "🚨 RAID!", title: "Estás a Receber uma Raid!",
                dialogue: "Trouxe toda a minha comunidade para te conhecer! Dá-lhes as boas-vindas!",
                choices: [
                    { text: "👋 «Bem-vindos todos! Fiquem à vontade!»", subs: 300, feedback: "Muitos dos visitantes ficaram!" },
                    { text: "🎮 Mostrar a tua melhor jogada", subs: 250, views: 400, feedback: "Impressionaste os visitantes!" }
                ]
            },
            sponsor: {
                npcName: "Marca de Periféricos", avatar: "💼", badge: "💼 PATROCÍNIO", title: "Patrocínio Inesperado",
                dialogue: "Vimos o teu direto e queremos patrocinar-te agora mesmo!",
                choices: [
                    { text: "✅ Aceitar e falar da marca", money: 150, subs: 50, feedback: "Dinheiro extra na conta!" },
                    { text: "🎁 Pedir produtos para oferecer aos fãs", subs: 250, feedback: "O chat ficou louco com os prémios!" }
                ]
            },
            drama: {
                npcName: "Chat em Polvorosa", avatar: "🌶️", badge: "🌶️ POLÉMICA", title: "Polémica nas Redes",
                dialogue: "Um clip teu foi tirado de contexto e está a dar que falar. O chat quer uma explicação!",
                choices: [
                    { text: "🙏 Explicar com calma o que aconteceu", subs: 150, feedback: "As pessoas perceberam e apoiaram-te." },
                    { text: "🙈 Ignorar e continuar", subs: 0,
                      risk: { chance: 0.5, subs: -150, feedback: "A polémica cresceu e perdeste alguns subs." },
                      feedback: "A polémica desapareceu sozinha." },
                    { text: "🔥 Fazer um vídeo de resposta", subs: 400, views: 500,
                      risk: { chance: 0.4, subs: -250, feedback: "O vídeo piorou tudo..." },
                      feedback: "O vídeo de resposta foi um sucesso!" }
                ]
            },
            netdown: {
                npcName: "Router", avatar: "📡", badge: "📡 PROBLEMA TÉCNICO", title: "A Internet Está a Falhar!",
                dialogue: "O direto está a cortar e a imagem está pixelizada...",
                choices: [
                    { text: "🔌 Reiniciar o router", feedback: "Voltou tudo ao normal! (as views ficaram lentas uns segundos)", boost: { type: "netdown", mult: 0.5, secs: 10 } },
                    { text: "🎙️ Continuar só com áudio e conversar", subs: 80, feedback: "O chat gostou da conversa mais íntima.", boost: { type: "netdown", mult: 0.5, secs: 20 } }
                ]
            },
            hype: {
                npcName: "Chat", avatar: "🔥", badge: "🔥 HYPE", title: "O Chat Está ao Rubro!",
                dialogue: "O chat está cheio de energia! Como aproveitas o momento?",
                choices: [
                    { text: "🎯 Lançar um desafio ao chat", feedback: "Views a dobrar durante 20 segundos!", boost: { type: "hype", mult: 2, secs: 20 } },
                    { text: "🎁 Fazer um mini sorteio", subs: 200, money: -20, feedback: "Toda a gente ficou contente!" }
                ]
            }
        }
    },

    // -----------------------------------------------------------------
    //  ENGLISH
    // -----------------------------------------------------------------
    en: {
        htmlLang: "en",
        numberLocale: "en-GB",
        liveBadge: "● LIVE",
        subs: "Subscribers",
        subsShort: "subs",
        totalViews: "Total Views",
        vps: "Views / Second",
        streaming: "🎮 Streaming:",
        recTitle: "RECORD / LIVE",
        recSub: "CLICK TO GET VIEWS",
        chatHeader: "💬 Live Chat",
        welcomeChat: "Welcome to the stream! Be nice in chat 💜",
        interactFansBtn: "💬 Talk to Fans",
        donationsTitle: "💰 Donations",
        newsTitle: "📰 Channel News",
        eventsSubtext: "Spend views on events to gain subscribers. Your choices matter!",
        toastAchievement: "ACHIEVEMENT UNLOCKED!",
        toastInfo: "NEWS",
        titleUpgrades: "⚡ Gear & Team",
        sfxBtn: "🔊 SFX:",
        musicBtn: "🎵 Music:",
        editProfileBtn: "👤 Edit Profile",
        saveBtn: "💾 Save Game",
        resetBtn: "🔄 Reset Progress",
        on: "ON",
        off: "OFF",
        musicOn: "ON",
        musicOff: "OFF",
        level: "Level",
        current: "Now",
        notBought: "Not bought yet",
        perClick: "view/click",
        perSec: "views/sec",
        buyBtnText: "Buy",
        ownedText: "✅ Owned",
        participateText: "🎬 Join",
        joinText: "💬 Go",
        launchCampaign: "📢 Launch campaign",
        totalProgress: "Total Progress:",
        confirmReset: "Do you really want to delete all your progress and start over?",
        savedAlert: "Game saved!",
        titleStream: "📹 Stream Screen",
        tabEvents: "🤝 Events & Collabs",
        tabAchievements: "🏆 Achievements",
        bonusUpTo: "💥 Bonus up to",
        yearsOld: "years old",
        loginTitle: "🎮 Create Your Channel",
        loginSubtitle: "Set up your identity to start streaming!",
        labelName: "Streamer / Channel Name",
        namePlaceholder: "e.g. PedroGamer, ClaraLive...",
        labelGender: "Avatar Gender",
        labelAge: "Age",
        labelContent: "Content Type",
        btnStartCareer: "🚀 Start Your Career",
        btnSaveProfile: "💾 Save Profile",
        genders: { Masculino: "Male ♂", Feminino: "Female ♀", Outro: "Other ⚧" },
        categories: {
            Games: "🎮 Gaming",
            Vlogs: "📹 Vlogs & Daily Life",
            Tech: "💻 Tech",
            IRL: "🎙️ Just Chatting / IRL"
        },
        categoryShort: { Games: "Gaming", Vlogs: "Vlogs", Tech: "Tech", IRL: "Just Chatting" },
        navStudio: "Studio",
        navLife: "Personal Life",
        navMerch: "Merch Shop",
        navMarketing: "Marketing",
        reqLock: "🔒 {subs} subs",
        titleHouses: "🏠 Houses",
        titleCars: "🏎️ Cars & Vehicles",
        titleLifestyle: "☕ Social Life",
        titleMerch: "👕 Merch Products (income per second)",
        subtextMerch: "Spend euros to build your brand and earn money even without clicking!",
        titleMarketing: "📢 Ad Campaigns",
        subtextMarketing: "Invest in ads to multiply your views for a while!",
        labelMoneyTitle: "Balance (€)",
        cooldownWait: "Wait",
        plaques: {
            bronze: "Bronze Plaque",
            silver: "Silver Plaque",
            gold: "Gold Plaque",
            diamond: "Diamond Plaque",
            dark: "Dark Matter Plaque"
        },
        plaqueUnlockedHeader: "PRESENTED TO",
        plaqueHeaderTitle: "🎉 CONGRATULATIONS! YOU EARNED THE",
        plaqueSubtextText: "Your community keeps growing!",
        plaqueCategoryDesc: "FOR PASSING {subs} SUBSCRIBERS",
        plaqueCloseBtn: "✨ Keep Streaming",
        bannerLife: "🏡 Home & Lifestyle",
        bannerMerch: "👕 Official Merch Warehouse",
        bannerMarketing: "📢 Marketing & Ad Agency",
        donated: "donated",
        newsCar: "🏎️ New ride in the garage: {item}! +{subs} subs",
        newsHouse: "🏠 You moved to: {item}!",
        newsMerch: "👕 New product on sale: {item}!",
        newsMarketing: "📢 Campaign launched: {item}!",
        newsEvent: "💥 {title}: {subs} subs",
        newsRank: "📍 You levelled up: {rank}!",
        boostViral: "🚀 VIRAL VIDEO! VIEWS x{mult}",
        boostMarketing: "📢 AD CAMPAIGN! VIEWS x{mult}",
        boostNetDown: "📡 SLOW INTERNET! VIEWS x{mult}",
        boostHype: "🔥 CHAT HYPE! VIEWS x{mult}",
        viralNews: "🚀 One of your clips is going viral!",
        houseEffects: ["+10% subscribers", "+25% subscribers", "+50% subscribers", "Doubles views and money!"],
        continueBtn: "Continue",
        resultGood: "✅ It went well!",
        resultBad: "⚠️ It went wrong...",
        secretTitle: "??? Secret achievement",
        secretDesc: "Keep playing to find out.",
        achCategories: {
            channel: "📺 Channel",
            money: "💰 Money & Business",
            life: "🏠 Life",
            events: "🤝 Events & Fans",
            secret: "🤫 Secret"
        },
        ranks: ["📍 Mum's Bedroom", "🏠 Gamer Attic", "🎙️ Neon Studio", "🏙️ Penthouse", "🚀 Space Station"],
        upgrades: [
            { name: "⌨️ RGB Mechanical Keyboard", desc: "+1 view per click" },
            { name: "🎙️ Lapel Microphone", desc: "+1 view/sec" },
            { name: "💡 Pro Ring Light", desc: "+8 views/sec" },
            { name: "🎬 Hired Video Editor", desc: "+45 views/sec" },
            { name: "🪑 Pro Gaming Chair", desc: "+200 views/sec" },
            { name: "⚡ Energy Drink Sponsor", desc: "+1,100 views/sec" },
            { name: "🖥️ RGB Supercomputer", desc: "+6,000 views/sec" }
        ],
        houses: [
            { name: "🏠 Gamer Attic" },
            { name: "🎙️ Modern Neon Studio" },
            { name: "🏙️ Luxury Penthouse" },
            { name: "🚀 Space Station Villa" }
        ],
        cars: [
            "🚲 City Bike", "🛵 Scooter", "🚗 Used Car", "🏍️ Sports Motorbike",
            "🏎️ Sports Coupé", "🏎️ Italian Supercar", "✈️ Light Aircraft", "🛩️ Private Jet"
        ],
        carDesc: "+{subs} subs (your social media photos blow up!)",
        lifestyle: [
            { name: "☕ Coffee with a Streamer Friend", desc: "A relaxed chat and swapping ideas" },
            { name: "🍽️ VIP Creator Dinner", desc: "Exclusive dinner with big names" },
            { name: "✈️ Luxury Trip with Fans", desc: "An unforgettable holiday with your community" }
        ],
        merch: [
            { name: "👕 Official Channel T-Shirt" },
            { name: "🧥 Limited Edition Hoodie" },
            { name: "🧢 Custom Neon Cap" },
            { name: "🥤 Your Own Energy Drink" }
        ],
        merchDesc: "+{money} / second",
        marketing: [
            { name: "📱 Promote Video on Social Media" },
            { name: "⭐ Ad with a Famous Influencer" },
            { name: "📺 TV Commercial" }
        ],
        marketingDesc: "Views x{mult} for {secs}s",
        events: [
            { name: "🤝 Streamer Collab", desc: "Do a joint stream!" },
            { name: "🎟️ Go to a Gaming Convention", desc: "Show up at a huge event!" },
            { name: "🏆 Host a Tournament", desc: "Run a live tournament!" },
            { name: "🎁 Gaming PC Giveaway", desc: "Give a setup to your community!" }
        ],
        achievements: {
            rec_1:          { title: "First Take", desc: "Click the record button for the first time" },
            clicks_100:     { title: "Warmed Up", desc: "Click the record button 100 times" },
            clicks_1k:      { title: "Click Marathon", desc: "Click 1,000 times" },
            clicks_10k:     { title: "Golden Finger", desc: "Click 10,000 times" },
            views_100:      { title: "First Views", desc: "Reach 100 total views" },
            views_10k:      { title: "Someone's Watching", desc: "Reach 10,000 views" },
            views_100k:     { title: "100K Eyes", desc: "Reach 100,000 views" },
            views_1m:       { title: "Views Tycoon", desc: "Reach 1,000,000 views" },
            views_10m:      { title: "National Sensation", desc: "Reach 10 million views" },
            views_1b:       { title: "One Billion", desc: "Reach 1 billion views" },
            subs_100:       { title: "First Hundred", desc: "Reach 100 subscribers" },
            subs_1k:        { title: "Rising Star", desc: "Reach 1,000 subscribers" },
            subs_10k:       { title: "Real Community", desc: "Reach 10,000 subscribers" },
            subs_50k:       { title: "Social Media Sensation", desc: "Reach 50,000 subscribers" },
            subs_100k:      { title: "Internet Celebrity", desc: "Reach 100,000 subscribers" },
            subs_1m:        { title: "Subscriber Millionaire", desc: "Reach 1 million subscribers" },
            subs_10m:       { title: "Living Legend", desc: "Reach 10 million subscribers" },
            planet_rank:    { title: "Planet Streamer", desc: "Reach the Space Station" },
            plaques_all:    { title: "Full Wall", desc: "Earn every plaque" },
            upgrade_first:  { title: "Upgraded Setup", desc: "Buy your first piece of gear" },
            upgrades_50:    { title: "Dream Setup", desc: "Buy 50 gear levels" },
            donation_first: { title: "First Donation", desc: "Receive a donation from a fan" },
            donations_100:  { title: "Generous Fans", desc: "Receive 100 donations" },
            money_1k:       { title: "First Thousand", desc: "Have a €1,000 balance" },
            money_100k:     { title: "Loaded", desc: "Have a €100,000 balance" },
            merch_first:    { title: "Your Own Brand", desc: "Launch your first merch product" },
            marketing_first:{ title: "Strategist", desc: "Launch your first ad campaign" },
            house_first:    { title: "Moved Out!", desc: "Buy your first house" },
            houses_all:     { title: "Property Tycoon", desc: "Buy every house" },
            car_first:      { title: "On Wheels", desc: "Buy your first vehicle" },
            jet:            { title: "Flying High", desc: "Buy the private jet" },
            social_first:   { title: "Social Butterfly", desc: "Go to your first social meetup" },
            collab_first:   { title: "First Partnership", desc: "Do your first collab" },
            event_first:    { title: "VIP Guest", desc: "Go to your first convention" },
            tournament_first:{ title: "Organiser", desc: "Host your first tournament" },
            giveaway_first: { title: "Big Heart", desc: "Do your first giveaway" },
            fans_10:        { title: "Close to the Fans", desc: "Talk to fans 10 times" },
            fans_50:        { title: "Chat's Best Friend", desc: "Talk to fans 50 times" },
            random_10:      { title: "Unshakeable", desc: "Live through 10 surprise moments on stream" },
            viral_event:    { title: "Global Trend", desc: "Have a video go viral" },
            speed_clicker:  { title: "Lightning Fingers", desc: "Click 20 times in 3 seconds" },
            night_owl:      { title: "Night Owl", desc: "Play between 3 and 4 a.m." },
            calm_hater:     { title: "Zen Mode", desc: "Answer a hater calmly" },
            kind_heart:     { title: "Kind Heart", desc: "Support a fan who was feeling down" }
        },
        chat: {
            common: [
                "Hi from London! 👋", "Hello from Lisbon!", "Shoutout please!", "First time here, love it!",
                "GG!!", "Just subscribed ❤", "Best stream ever", "Should be doing homework 😂",
                "When's the next stream?", "LOL 😂😂", "Greetings from Brazil 🇧🇷", "Audio is great today",
                "Anyone else watching at school? 👀", "{name} you're the best!", "Notifications on 🔔"
            ],
            Games: ["WHAT A PLAY! 🔥", "Clutch!!", "Use the gun on the right!", "That boss is impossible", "Speedrun when?", "Play with me one day!"],
            Vlogs: ["Where is that place?", "What a view 😍", "Do a travel vlog!", "Your cat showed up! 🐱", "Love these daily vlogs"],
            Tech: ["How much was that graphics card?", "Review the new phone!", "RGB = +10 FPS 😎", "Which keyboard is that?", "Explain that again pls"],
            IRL: ["Totally agree!", "Tell us more about that 😂", "Answer my question pls", "That happened to me too!", "Great chat today"]
        },
        donators: ["Nuno_RGB", "Clara_YT", "Vitor_Vlogs", "PixelQueen", "PedroGamer99", "AnaStream", "Rita_Plays", "TiagoTech", "MarianaIRL", "Ze_of_Chat"],
        donationMsgs: ["Coffee money! ☕", "Keep up the great work! 🔥", "Shoutout please!", "For your next pizza 🍕", "Thanks for the advice!", "You inspire me", "Buy a new mic 😂"],

        fanStories: [
            {
                npcName: "Day-One Fan", avatar: "💬", badge: "💬 CHAT QUESTION", title: "Advice for Beginners",
                dialogue: "I've watched you since day one! What advice would you give someone who wants to start streaming?",
                choices: [
                    { text: "🌟 “Start with what you have and always be yourself!”", subs: 120, money: 15, feedback: "Your advice inspired lots of people!" },
                    { text: "💸 “Buy the best gear you can afford.”", subs: 40, money: 5, feedback: "Some fans found that advice a bit unrealistic." }
                ]
            },
            {
                npcName: "AnonymousHater", avatar: "😠", badge: "⚠️ HATER IN CHAT", title: "A Hater Showed Up",
                dialogue: "This is the most boring channel on the internet. No idea why I'm even here.",
                choices: [
                    { text: "😌 “Thanks for stopping by anyway! Make yourself at home.”", subs: 150, feedback: "Chat loved how calm you were!", achievement: "calm_hater" },
                    { text: "🔥 Roast them right back", subs: 300, views: 200,
                      risk: { chance: 0.5, subs: -200, feedback: "The argument went badly and some fans left." },
                      feedback: "Chat exploded laughing and the clip went around!" },
                    { text: "🚫 Ban them and carry on", subs: 60, feedback: "Problem solved, chat is back to normal." }
                ]
            },
            {
                npcName: "Rita_Plays", avatar: "🎮", badge: "💬 CHAT REQUEST", title: "Play with a Fan",
                dialogue: "Can I play one match with you? It would be the best day of my life!",
                choices: [
                    { text: "🎮 “Sure! Join the lobby!”", subs: 250, feedback: "The match was epic and chat loved it!" },
                    { text: "📅 “I'll do a whole subscriber game day!”", subs: 180, money: 30, feedback: "Everyone wants to join subscriber day!" },
                    { text: "🙅 “Not today, sorry.”", subs: 10, feedback: "Rita was a little sad." }
                ]
            },
            {
                npcName: "TiagoTech", avatar: "🖥️", badge: "💬 CHAT QUESTION", title: "What's Your Setup?",
                dialogue: "What gear do you use? Your sound and picture look amazing!",
                choices: [
                    { text: "📋 Show the setup piece by piece", subs: 140, views: 150, feedback: "An improvised tutorial that went down really well!" },
                    { text: "🔗 “It's all in the description!” (affiliate links)", subs: 60, money: 60, feedback: "You earned a commission from the links!" }
                ]
            },
            {
                npcName: "Fan Feeling Down", avatar: "🥺", badge: "💜 SERIOUS MOMENT", title: "A Fan Needs Support",
                dialogue: "I had a really bad day... Your streams are the only thing cheering me up.",
                choices: [
                    { text: "💜 Pause for a moment and talk to them kindly", subs: 220, feedback: "The community felt closer than ever.", achievement: "kind_heart" },
                    { text: "🎉 Surprise them with a gifted sub", subs: 160, money: -10, feedback: "Chat filled up with hearts!", achievement: "kind_heart" }
                ]
            },
            {
                npcName: "Ze_of_Chat", avatar: "📣", badge: "💬 CHAT REQUEST", title: "Shoutout Request",
                dialogue: "Can you give me a shoutout? I just started a tiny channel too!",
                choices: [
                    { text: "📣 “Everyone go follow Ze!”", subs: 130, feedback: "Helping smaller creators always looks good!" },
                    { text: "🤝 “Let's do a collab some day!”", subs: 90, views: 300, feedback: "It's a deal, and chat got excited." }
                ]
            },
            {
                npcName: "SpamBot3000", avatar: "🤖", badge: "⚠️ TROLL IN CHAT", title: "Spam in Chat",
                dialogue: "BUY CHEAP FOLLOWERS!!! BUY CHEAP FOLLOWERS!!!",
                choices: [
                    { text: "🛡️ Turn on moderation mode", subs: 80, feedback: "Clean chat! Fans said thanks." },
                    { text: "😂 Read the spam in a robot voice", subs: 160, views: 250, feedback: "Hilarious, it became a meme!" }
                ]
            },
            {
                npcName: "Clara_YT", avatar: "🎂", badge: "🎉 SPECIAL MOMENT", title: "A Fan's Birthday",
                dialogue: "It's my birthday today!! Will you sing happy birthday to me? 🥳",
                choices: [
                    { text: "🎤 Sing happy birthday (very off-key)", subs: 200, feedback: "Nobody will forget that performance 😂" },
                    { text: "🎁 Give her a channel T-shirt", subs: 150, money: -20, feedback: "Clara showed off the T-shirt online!" }
                ]
            },
            {
                npcName: "Vitor_Vlogs", avatar: "🗳️", badge: "💬 POLL", title: "Next Video",
                dialogue: "Run a poll! What should the next video be?",
                choices: [
                    { text: "🌶️ Spicy food challenge", subs: 180,
                      risk: { chance: 0.3, subs: 40, feedback: "Way too spicy, you had to stop halfway 🥵" },
                      feedback: "Your faces were priceless!" },
                    { text: "📦 Unboxing fan gifts", subs: 150, money: 25, feedback: "Fans loved seeing the gifts!" },
                    { text: "❓ Q&A", subs: 120, feedback: "A really personal chat with the community." }
                ]
            },
            {
                npcName: "PixelQueen", avatar: "👑", badge: "💬 CHAT QUESTION", title: "What's Your Biggest Dream?",
                dialogue: "If you could do anything with the channel, what would it be?",
                choices: [
                    { text: "🚀 “Stream from space!”", subs: 140, feedback: "Chat really wants to see that happen!" },
                    { text: "🏟️ “Fill an arena with fans!”", subs: 160, feedback: "Chat started a campaign right away!" }
                ]
            },
            {
                npcName: "Unknown Brand", avatar: "📧", badge: "💼 OFFER", title: "Shady Sponsorship",
                dialogue: "We pay well if you talk about our miracle product. Nobody needs to know it's an ad.",
                choices: [
                    { text: "✅ Take the money", money: 300, subs: 50,
                      risk: { chance: 0.6, subs: -300, money: 300, feedback: "Fans found out and they were not happy..." },
                      feedback: "It worked out... this time." },
                    { text: "❌ “I only do honest ads.”", subs: 200, feedback: "Fans really respect your honesty." }
                ]
            }
        ],

        eventStories: {
            collab: [
                {
                    npcName: "Alex Plays", avatar: "🎧", badge: "🤝 LIVE COLLAB", title: "Stream with Alex",
                    dialogue: "Hey! We're live for 50,000 people! How do you want to start?",
                    choices: [
                        { text: "🎯 “Let's play seriously and show some pro plays!”", mult: 1.0, feedback: "The competitive fans loved it!" },
                        { text: "😂 “Let's do silly challenges and laugh a lot!”", mult: 1.5, feedback: "The video went viral as a meme!" }
                    ]
                },
                {
                    npcName: "Sofia Cooks", avatar: "👩‍🍳", badge: "🤝 LIVE COLLAB", title: "Live Cooking",
                    dialogue: "Welcome to my kitchen! Today we're making Portuguese custard tarts. Ever cooked before?",
                    choices: [
                        { text: "🔥 “Never! But I'll do my best.”", mult: 1.8,
                          risk: { chance: 0.4, mult: 1.2, feedback: "You burned everything... but it was fun." },
                          feedback: "Perfect on the first try! Chat couldn't believe it." },
                        { text: "📖 “I'll just taste, you cook.”", mult: 1.1, feedback: "A really funny duo." }
                    ]
                },
                {
                    npcName: "DJ Nova", avatar: "🎵", badge: "🤝 LIVE COLLAB", title: "Party with DJ Nova",
                    dialogue: "Let's throw a live party! Do you want to pick the music or hit the dance floor?",
                    choices: [
                        { text: "🎛️ Pick the music", mult: 1.2, feedback: "Music taste approved by chat!" },
                        { text: "💃 Dance in front of the camera", mult: 2.0,
                          risk: { chance: 0.35, mult: 0.8, feedback: "You tripped over the camera cable 😅" },
                          feedback: "Your dance moves are everywhere!" }
                    ]
                }
            ],
            con: [
                {
                    npcName: "Convention Staff", avatar: "🎟️", badge: "🎟️ GAMING CONVENTION", title: "Main Stage Panel",
                    dialogue: "You have 10 minutes on the main stage. There are 5,000 people in the crowd!",
                    choices: [
                        { text: "🎤 Tell the story of your channel", mult: 1.3, feedback: "Lots of people got emotional!" },
                        { text: "🎁 Throw merch into the crowd", mult: 1.6, feedback: "It was total chaos!" }
                    ]
                },
                {
                    npcName: "Fan Queue", avatar: "✍️", badge: "🎟️ GAMING CONVENTION", title: "Signing Session",
                    dialogue: "The autograph queue goes all the way around the hall!",
                    choices: [
                        { text: "⏰ Stay until the very last fan", mult: 1.8, feedback: "Nobody went home without an autograph!" },
                        { text: "📸 Take one big group photo", mult: 1.3, feedback: "Everyone shared the photo." }
                    ]
                },
                {
                    npcName: "Journalist", avatar: "📰", badge: "🎟️ GAMING CONVENTION", title: "Convention Interview",
                    dialogue: "A gaming magazine wants to interview you. What do you want to talk about?",
                    choices: [
                        { text: "🌍 Your community", mult: 1.4, feedback: "The interview was shared thousands of times." },
                        { text: "🤫 Reveal a secret project", mult: 2.0,
                          risk: { chance: 0.4, mult: 1.0, feedback: "It wasn't ready yet and people got confused." },
                          feedback: "The hype is through the roof!" }
                    ]
                }
            ],
            tournament: [
                {
                    npcName: "Caster", avatar: "🏆", badge: "🏆 LIVE TOURNAMENT", title: "The Grand Final",
                    dialogue: "We're in the final! The prize is yours if you win this round. What's the plan?",
                    choices: [
                        { text: "🛡️ Play it safe", mult: 1.2, feedback: "Solid win, well done!" },
                        { text: "⚔️ All-out attack!", mult: 2.5,
                          risk: { chance: 0.5, mult: 0.8, feedback: "You lost in the last second... but it was thrilling." },
                          feedback: "EPIC WIN! The clip is everywhere!" }
                    ]
                },
                {
                    npcName: "Tech Crew", avatar: "🔧", badge: "🏆 LIVE TOURNAMENT", title: "Technical Problems",
                    dialogue: "The server crashed mid-tournament! Viewers are waiting. What do we do?",
                    choices: [
                        { text: "🎙️ Entertain the crowd while it gets fixed", mult: 1.6, feedback: "You saved the tournament with your charisma!" },
                        { text: "⏸️ Take a 10-minute break", mult: 0.9, feedback: "Some viewers left." }
                    ]
                }
            ],
            giveaway: [
                {
                    npcName: "Giveaway System", avatar: "🎁", badge: "🎁 GIVEAWAY", title: "Gaming PC Giveaway",
                    dialogue: "200,000 people entered the giveaway! How do you want to pick the winner?",
                    choices: [
                        { text: "🎲 Live wheel spin", mult: 1.5, feedback: "So much suspense! The winner cried with joy." },
                        { text: "🎨 Fan art contest", mult: 2.0, feedback: "The community showed amazing talent!" }
                    ]
                },
                {
                    npcName: "Giveaway Winner", avatar: "😭", badge: "🎁 GIVEAWAY", title: "The Winner Called",
                    dialogue: "I can't believe I won!!! Can I pick up the PC in person?",
                    choices: [
                        { text: "🚗 “I'll deliver it myself!” (surprise vlog)", mult: 2.2, feedback: "The delivery video moved everyone!" },
                        { text: "📦 Send it by post", mult: 1.0, feedback: "It arrived safely and the winner said thanks." }
                    ]
                }
            ]
        },

        socialStories: [
            [
                {
                    badge: "☕ SOCIAL MEETUP", title: "Coffee with Alex", npcName: "Alex Plays", avatar: "☕",
                    dialogue: "Great to see you! How are your streams going?",
                    choices: [
                        { text: "🤝 “Let's swap tips!”", subs: 120, feedback: "The chat over coffee gave you great ideas for the channel!" },
                        { text: "📸 “Let's take a photo for Instagram!”", subs: 150, feedback: "The photo got loads of likes!" }
                    ]
                },
                {
                    badge: "☕ SOCIAL MEETUP", title: "Coffee with Sofia", npcName: "Sofia Cooks", avatar: "🥐",
                    dialogue: "I'm thinking of changing my channel's style. What do you think?",
                    choices: [
                        { text: "💡 Give her new ideas", subs: 130, feedback: "Sofia mentioned you in her next video!" },
                        { text: "🤝 Suggest a video series together", subs: 160, feedback: "The series was announced and fans loved it." }
                    ]
                }
            ],
            [
                {
                    badge: "🍽️ VIP DINNER", title: "Creator Dinner", npcName: "VIP Host", avatar: "🍽️",
                    dialogue: "So glad you could make it! Several creators want to talk to you.",
                    choices: [
                        { text: "🥂 Meet the biggest streamers", subs: 800, feedback: "You made great industry connections!" },
                        { text: "🎤 Give a speech", subs: 1000,
                          risk: { chance: 0.3, subs: 300, feedback: "You got nervous and forgot your speech 😳" },
                          feedback: "Everyone gave you a standing ovation!" }
                    ]
                },
                {
                    badge: "🍽️ VIP DINNER", title: "Dinner with Brands", npcName: "Marketing Director", avatar: "💼",
                    dialogue: "Our brand would love to work with you. What kind of partnership do you prefer?",
                    choices: [
                        { text: "💰 Paid sponsorship", subs: 300, money: 200, feedback: "Contract signed!" },
                        { text: "🎁 Products to give away to fans", subs: 900, feedback: "Fans will love the prizes!" }
                    ]
                }
            ],
            [
                {
                    badge: "✈️ VIP TRIP", title: "Luxury Trip with Fans", npcName: "Fan Community", avatar: "🏝️",
                    dialogue: "We've arrived at the resort! Everyone is super excited!",
                    choices: [
                        { text: "🎉 Throw a live party", subs: 4000, feedback: "The trip trended all over social media!" },
                        { text: "🌅 Calm sunset vlog", subs: 3000, money: 100, feedback: "The most beautiful video on the channel." }
                    ]
                },
                {
                    badge: "✈️ VIP TRIP", title: "Mountain Adventure", npcName: "Mountain Guide", avatar: "🏔️",
                    dialogue: "Want to climb to the highest peak? The view is amazing, but the path is tough.",
                    choices: [
                        { text: "🧗 Climb to the top live", subs: 5000,
                          risk: { chance: 0.35, subs: 2000, feedback: "You lost signal halfway up 📵" },
                          feedback: "Live from the top of the world! Historic!" },
                        { text: "🏕️ Camp and tell stories", subs: 3200, feedback: "An unforgettable night with the fans." }
                    ]
                }
            ]
        ],

        randomEvents: {
            raid: {
                npcName: "Streamer Friend", avatar: "🚨", badge: "🚨 RAID!", title: "You're Being Raided!",
                dialogue: "I brought my whole community to meet you! Say hi to them!",
                choices: [
                    { text: "👋 “Welcome everyone! Make yourselves at home!”", subs: 300, feedback: "Lots of the visitors stayed!" },
                    { text: "🎮 Show off your best play", subs: 250, views: 400, feedback: "You impressed the visitors!" }
                ]
            },
            sponsor: {
                npcName: "Gaming Gear Brand", avatar: "💼", badge: "💼 SPONSORSHIP", title: "Surprise Sponsorship",
                dialogue: "We saw your stream and want to sponsor you right now!",
                choices: [
                    { text: "✅ Accept and talk about the brand", money: 150, subs: 50, feedback: "Extra money in the bank!" },
                    { text: "🎁 Ask for products to give to fans", subs: 250, feedback: "Chat went wild over the prizes!" }
                ]
            },
            drama: {
                npcName: "Angry Chat", avatar: "🌶️", badge: "🌶️ DRAMA", title: "Drama on Social Media",
                dialogue: "A clip of yours was taken out of context and people are talking. Chat wants an explanation!",
                choices: [
                    { text: "🙏 Calmly explain what happened", subs: 150, feedback: "People understood and supported you." },
                    { text: "🙈 Ignore it and carry on", subs: 0,
                      risk: { chance: 0.5, subs: -150, feedback: "The drama grew and you lost some subs." },
                      feedback: "The drama faded away on its own." },
                    { text: "🔥 Make a response video", subs: 400, views: 500,
                      risk: { chance: 0.4, subs: -250, feedback: "The video made everything worse..." },
                      feedback: "The response video was a hit!" }
                ]
            },
            netdown: {
                npcName: "Router", avatar: "📡", badge: "📡 TECH PROBLEM", title: "Your Internet Is Failing!",
                dialogue: "The stream keeps cutting out and the picture is all pixelated...",
                choices: [
                    { text: "🔌 Restart the router", feedback: "All back to normal! (views were slow for a few seconds)", boost: { type: "netdown", mult: 0.5, secs: 10 } },
                    { text: "🎙️ Carry on audio-only and chat", subs: 80, feedback: "Chat enjoyed the more personal talk.", boost: { type: "netdown", mult: 0.5, secs: 20 } }
                ]
            },
            hype: {
                npcName: "Chat", avatar: "🔥", badge: "🔥 HYPE", title: "Chat Is on Fire!",
                dialogue: "Chat is full of energy! How do you make the most of it?",
                choices: [
                    { text: "🎯 Challenge the chat", feedback: "Double views for 20 seconds!", boost: { type: "hype", mult: 2, secs: 20 } },
                    { text: "🎁 Run a mini giveaway", subs: 200, money: -20, feedback: "Everyone was happy!" }
                ]
            }
        }
    }
};
