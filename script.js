// ===============================
// BOOKRENT - script.js
// Catálogo de livros, planos, modal de agendamento,
// FAQ, formulário de contato e chatbot com IA (Gemini)
// ===============================

// ===============================
// DADOS DO CATÁLOGO
// ===============================
// Cada livro tem id, título, autor, preço, categoria e se está disponível.
// O campo "cover" é só um placeholder enquanto a capa de verdade
// é buscada na OpenLibrary (mais abaixo).
const CATALOG = [
    {
        id: 1,
        title: "Código Limpo",
        author: "Robert C. Martin",
        price: "R$ 18,00",
        cover: "https://covers.openlibrary.org/b/id/0012004890-L.jpg",
        category: "tecnologia",
        disponivel: true
    },
    {
        id: 2,
        title: "Padrões de Projeto",
        author: "Erich Gamma",
        price: "R$ 14,90",
        cover: "https://covers.openlibrary.org/b/id/1754351-L.jpg",
        category: "tecnologia",
        disponivel: true
    },
    {
        id: 3,
        title: "O Programador Pragmático",
        author: "David Thomas",
        price: "R$ 16,50",
        cover: "https://covers.openlibrary.org/b/id/0013770015-L.jpg",
        category: "tecnologia",
        disponivel: true
    },
    {
        id: 4,
        title: "Arquitetura Limpa",
        author: "Robert C. Martin",
        price: "R$ 19,90",
        cover: "https://covers.openlibrary.org/b/id/0013889303-L.jpg",
        category: "tecnologia",
        disponivel: true
    },
    {
        id: 5,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        price: "R$ 15,00",
        cover: "https://covers.openlibrary.org/b/id/0010143650-L.jpg",
        category: "tecnologia",
        disponivel: false
    },
    {
        id: 6,
        title: "Think Python",
        author: "Allen B. Downey",
        price: "R$ 12,90",
        cover: "https://covers.openlibrary.org/b/id/7363360-L.jpg",
        category: "tecnologia",
        disponivel: true
    },
    {
        id: 7,
        title: "De Zero a Um",
        author: "Peter Thiel",
        price: "R$ 13,90",
        cover: "https://covers.openlibrary.org/b/id/0013173173-L.jpg",
        category: "negocios",
        disponivel: true
    },
    {
        id: 8,
        title: "A Startup Enxuta",
        author: "Eric Ries",
        price: "R$ 14,50",
        cover: "https://covers.openlibrary.org/b/id/7258484-L.jpg",
        category: "negocios",
        disponivel: true
    },
    {
        id: 9,
        title: "Sprint",
        author: "Jake Knapp",
        price: "R$ 16,00",
        cover: "https://covers.openlibrary.org/b/id/7431269-L.jpg",
        category: "negocios",
        disponivel: false
    },
    {
        id: 10,
        title: "Mindset: A nova psicologia do sucesso",
        author: "Carol S. Dweck",
        price: "R$ 11,90",
        cover: "https://covers.openlibrary.org/b/id/0008571819-L.jpg",
        category: "desenvolvimento",
        disponivel: true
    },
    {
        id: 11,
        title: "Hábitos Atômicos um Método Fácil e Comprovado de Criar Bons Hábitos e se Livrar dos Maus",
        author: "James Clear",
        price: "R$ 13,50",
        cover: "https://covers.openlibrary.org/b/id/15087154-L.jpg",
        category: "desenvolvimento",
        disponivel: true
    },
    {
        id: 12,
        title: "Rapido e Devagar",
        author: "Daniel Kahneman",
        price: "R$ 17,90",
        cover: "https://covers.openlibrary.org/b/id/15120821-L.jpg",
        category: "ciencia",
        disponivel: true
    },
    {
        id: 13,
        title: "Uma breve história do tempo",
        author: "Stephen Hawking",
        price: "R$ 12,00",
        cover: "https://covers.openlibrary.org/b/id/15131920-L.jpg",
        category: "ciencia",
        disponivel: true
    },
    {
        id: 14,
        title: "The Selfish Gene 30th Anniversary Edition",
        author: "Richard Dawkins",
        price: "R$ 14,00",
        cover: "https://covers.openlibrary.org/b/id/133936-L.jpg",
        category: "ciencia",
        disponivel: true
    },
    {
        id: 15,
        title: "Aprendendo a Aprender",
        author: "Barbara Oakley",
        price: "R$ 15,50",
        cover: "https://covers.openlibrary.org/b/id/0013387593-L.jpg",
        category: "desenvolvimento",
        disponivel: false
    },
    {
        id: 16,
        title: "Essencialismo",
        author: "Greg McKeown",
        price: "R$ 15,50",
        cover: "https://covers.openlibrary.org/b/id/0010401970-L.jpg",
        category: "desenvolvimento",
        disponivel: true
    }
];

// Títulos e autores em português, pra mostrar na tela
// (independente do nome usado na busca da OpenLibrary)
const DISPLAY_TITLES = {
    1:  { title: "Código Limpo",                          author: "Robert C. Martin" },
    2:  { title: "Padrões de Projeto",                    author: "Erich Gamma et al." },
    3:  { title: "O Programador Pragmático",              author: "David Thomas & Andrew Hunt" },
    4:  { title: "Arquitetura Limpa",                     author: "Robert C. Martin" },
    5:  { title: "The Pragmatic Programmer",              author: "Hunt & Thomas" },
    6:  { title: "Pense em Python",                       author: "Allen B. Downey" },
    7:  { title: "De Zero a Um",                          author: "Peter Thiel" },
    8:  { title: "A Startup Enxuta",                      author: "Eric Ries" },
    9:  { title: "Sprint",                                author: "Jake Knapp" },
    10: { title: "Mindset: A Nova Psicologia do Sucesso", author: "Carol S. Dweck" },
    11: { title: "Hábitos Atômicos",                      author: "James Clear" },
    12: { title: "Rápido e Devagar",                      author: "Daniel Kahneman" },
    13: { title: "Uma Breve História do Tempo",           author: "Stephen Hawking" },
    14: { title: "O Gene Egoísta",                        author: "Richard Dawkins" },
    15: { title: "Aprendendo a Aprender",                 author: "Barbara Oakley" },
    16: { title: "Essencialismo",                         author: "Greg McKeown" }
};


// ===============================
// BUSCA DE CAPAS NA OPENLIBRARY
// ===============================
// A OpenLibrary tem uma API gratuita de busca de livros.
// Para cada livro do catálogo, fazemos uma busca pelo título + autor
// e usamos a capa (cover) que vier no resultado da busca.
// Assim a capa, o título e o autor sempre vêm da mesma fonte.

async function buscarCapaOpenLibrary(idLivro, titulo, autor) {
    try {
        // usa só o primeiro nome do autor pra busca não falhar
        // por causa de "et al.", "&", vírgulas etc.
        let primeiroNomeAutor = autor.split(/[\s,&]/)[0].trim();

        let url = "https://openlibrary.org/search.json" +
            "?title=" + encodeURIComponent(titulo) +
            "&author=" + encodeURIComponent(primeiroNomeAutor) +
            "&limit=5&fields=cover_i,title,author_name";

        let resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("HTTP " + resposta.status);
        }

        let dados = await resposta.json();

        if (!dados.docs || dados.docs.length === 0) {
            return null;
        }

        // procura o primeiro resultado que tenha capa (cover_i)
        let capaEncontrada = null;
        for (let i = 0; i < dados.docs.length; i++) {
            if (dados.docs[i].cover_i) {
                capaEncontrada = dados.docs[i];
                break;
            }
        }

        if (!capaEncontrada) {
            return null;
        }

        return "https://covers.openlibrary.org/b/id/" + capaEncontrada.cover_i + "-L.jpg";

    } catch (erro) {
        console.warn("Não consegui buscar a capa do livro #" + idLivro + ": " + erro.message);
        return null;
    }
}

async function carregarCapaLivro(livro, grid) {
    let capaUrl = await buscarCapaOpenLibrary(livro.id, livro.title, livro.author);

    if (!capaUrl) {
        return;
    }

    // só atualiza se a imagem ainda estiver na tela
    // (o usuário pode ter mudado o filtro nesse meio tempo)
    let img = grid.querySelector("img[data-ol-id='" + livro.id + "']");
    if (!img) {
        return;
    }

    // pré-carrega a imagem nova antes de trocar, pra não dar uma "piscada"
    let imagemNova = new Image();

    imagemNova.onload = function () {
        let imgAtual = grid.querySelector("img[data-ol-id='" + livro.id + "']");
        if (imgAtual === img) {
            img.src = capaUrl;
            img.style.display = "";

            let placeholder = img.nextElementSibling;
            if (placeholder) {
                placeholder.style.display = "none";
            }
        }
    };

    imagemNova.onerror = function () {
        // se der erro, fica com a capa de placeholder mesmo
    };

    imagemNova.src = capaUrl;
}


// ===============================
// TEXTO QUE A IA VAI SEGUIR (SYSTEM PROMPT)
// ===============================
// Monta um resumo do catálogo, livro por livro, pra colocar
// dentro do texto de instruções da IA.
function montarResumoCatalogo() {
    let texto = "";

    for (let i = 0; i < CATALOG.length; i++) {
        let livro = CATALOG[i];
        let d = DISPLAY_TITLES[livro.id];
        let status = livro.disponivel ? "Disponível" : "Alugado no momento";

        texto += "- \"" + d.title + "\" de " + d.author + " | " + livro.price +
                 "/14 dias | Categoria: " + livro.category + " | " + status + "\n";
    }

    return texto;
}

// Esse texto é enviado pra IA como "instrução de sistema":
// ele explica quem a IA é, o que ela sabe e como deve responder.
const SYSTEM_PROMPT = `Você é o Assistente Inteligente da BookRent, a principal plataforma brasileira de aluguel e assinatura de livros físicos. Seu nome é "BR" e você é especialista em recomendar livros e explicar os serviços da plataforma.

INFORMAÇÕES DA PLATAFORMA:
- Aluguel avulso: 14 dias por livro, preços de R$9,90 a R$19,90
- Plano Básico: R$29/mês — 2 livros simultâneos, 14 dias, retirada em pontos parceiros
- Plano Plus: R$59/mês — 5 livros simultâneos, 21 dias, entrega em domicílio grátis, 1 livro para ficar por mês
- Plano Corporativo: R$149/mês — livros ilimitados, até 10 usuários, entrega 24h, relatórios
- Entrega padrão: até 48h (Planos Plus e Corp.) ou retirada em pontos parceiros (Básico)
- Devolução: no mesmo ponto, ou coleta agendada por R$7,90
- Em caso de perda/dano severo: valor de reposição do livro cobrado
- Cancelamento: sem multa, acesso até fim do período pago
- Renovação de prazo: permitida 1 vez por aluguel

CATÁLOGO DISPONÍVEL (resumo):
${montarResumoCatalogo()}

REGRAS DE ATENDIMENTO:
- Responda sempre em português do Brasil, de forma amigável e profissional
- Seja conciso: respostas de 2-4 parágrafos no máximo
- Se o cliente perguntar sobre livro que não está no catálogo, diga que pode verificar disponibilidade e sugira algo similar do catálogo
- Nunca invente informações — se não souber, diga que vai verificar
- Use emojis com moderação para tornar a conversa mais agradável
- Sempre ofereça ajuda adicional ao final da resposta`;


// ===============================
// VARIÁVEIS GLOBAIS
// ===============================
let chatHistory = [];                 // histórico da conversa (formato Gemini)
let currentFilter = "todos";          // filtro do catálogo selecionado
let selectedBook = null;              // livro escolhido no modal de agendamento
let chatOpen = false;                 // chat está aberto ou fechado
let apiKey = localStorage.getItem("bookrent_gemini_key") || "";

// elementos do cabeçalho / menu
let header    = document.getElementById("header");
let hamburger = document.getElementById("hamburger");
let navbar    = document.getElementById("navbar");

// elementos do modal de agendamento
let modalOverlay  = document.getElementById("modal-overlay");
let modalClose    = document.getElementById("modal-close");
let modalBookInfo = document.getElementById("modal-book-info");
let rentForm      = document.getElementById("rent-form");
let rentDate      = document.getElementById("rent-date");
let rentDelivery  = document.getElementById("rent-delivery");

// elementos do chatbot
let chatbotToggle   = document.getElementById("chatbot-toggle");
let chatbotPanel    = document.getElementById("chatbot-panel");
let chatbotCloseBtn = document.getElementById("chatbot-close-btn");
let chatMessages    = document.getElementById("chatbot-messages");
let chatInput       = document.getElementById("chatbot-user-input");
let btnSendChat     = document.getElementById("btn-send-chat");
let keyInput        = document.getElementById("chatbot-key-input");
let btnSaveKey      = document.getElementById("btn-save-key");
let btnClearChat    = document.getElementById("btn-clear-chat");
let keyBar          = document.getElementById("chatbot-key-bar");


// ===============================
// CATÁLOGO DE LIVROS
// ===============================
function renderizarCatalogo(filtro) {
    if (filtro === undefined) {
        filtro = "todos";
    }

    let grid = document.getElementById("book-grid");
    let html = "";
    let livrosFiltrados = [];

    // monta a lista de livros que batem com o filtro escolhido
    for (let i = 0; i < CATALOG.length; i++) {
        let livro = CATALOG[i];

        if (filtro !== "todos" && livro.category !== filtro) {
            continue;
        }

        livrosFiltrados.push(livro);

        let d = DISPLAY_TITLES[livro.id];
        let statusClasse = livro.disponivel ? "status-disponivel" : "status-alugado";
        let statusTexto  = livro.disponivel ? "Disponível" : "Alugado";
        let botaoTexto   = livro.disponivel ? "Agendar Retirada" : "Indisponível";
        let botaoDisabled = livro.disponivel ? "" : "disabled";

        html += "<div class='book-card' data-id='" + livro.id + "'>";
        html += "  <div class='book-status " + statusClasse + "'>" + statusTexto + "</div>";
        html += "  <img class='book-card-img' src='" + livro.cover + "' data-ol-id='" + livro.id + "'";
        html += "       alt='" + d.title + "' loading='lazy'";
        html += "       onerror=\"this.style.display='none'; this.nextElementSibling.style.display='flex';\">";
        html += "  <div class='book-card-img-placeholder' style='display:none;'>📚</div>";
        html += "  <div class='book-card-body'>";
        html += "    <span class='book-category'>" + obterNomeCategoria(livro.category) + "</span>";
        html += "    <h3>" + d.title + "</h3>";
        html += "    <p class='author'>" + d.author + "</p>";
        html += "    <p class='book-price'>" + livro.price + " / 14 dias</p>";
        html += "    <button class='btn-rent' " + botaoDisabled + " onclick='abrirModalAgendamento(" + livro.id + ")'>" + botaoTexto + "</button>";
        html += "  </div>";
        html += "</div>";
    }

    grid.innerHTML = html;

    // busca as capas de verdade na OpenLibrary, uma por vez,
    // com um pequeno atraso entre cada (pra não sobrecarregar a API)
    for (let i = 0; i < livrosFiltrados.length; i++) {
        let livro = livrosFiltrados[i];
        setTimeout(function () {
            carregarCapaLivro(livro, grid);
        }, i * 150);
    }
}

function obterNomeCategoria(categoria) {
    if (categoria === "tecnologia")     return "Tecnologia";
    if (categoria === "negocios")       return "Negócios";
    if (categoria === "desenvolvimento") return "Des. Pessoal";
    if (categoria === "ciencia")        return "Ciência";
    return categoria;
}

// ===============================
// FILTROS DO CATÁLOGO
// ===============================
let botoesFiltro = document.querySelectorAll(".filter-btn");

for (let i = 0; i < botoesFiltro.length; i++) {
    botoesFiltro[i].addEventListener("click", function () {
        for (let j = 0; j < botoesFiltro.length; j++) {
            botoesFiltro[j].classList.remove("active");
        }
        this.classList.add("active");

        currentFilter = this.dataset.filter;
        renderizarCatalogo(currentFilter);
    });
}


// ===============================
// MODAL DE AGENDAMENTO
// ===============================
function abrirModalAgendamento(idLivro) {
    let livro = null;

    for (let i = 0; i < CATALOG.length; i++) {
        if (CATALOG[i].id === idLivro) {
            livro = CATALOG[i];
            break;
        }
    }

    if (!livro || !livro.disponivel) {
        return;
    }

    selectedBook = livro;
    let d = DISPLAY_TITLES[livro.id];

    modalBookInfo.innerHTML =
        "<strong>" + d.title + "</strong>" +
        "<span>" + d.author + " — " + livro.price + " / 14 dias</span>";

    // data mínima pra retirada é amanhã
    let amanha = new Date();
    amanha.setDate(amanha.getDate() + 1);
    rentDate.min = amanha.toISOString().split("T")[0];
    rentDate.value = "";

    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function fecharModal() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
    selectedBook = null;
}

modalClose.addEventListener("click", fecharModal);

modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) {
        fecharModal();
    }
});

rentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let data     = rentDate.value;
    let entrega  = rentDelivery.value;

    if (!data) {
        mostrarAviso("Selecione uma data de retirada.", "error");
        return;
    }

    let d = {};
    if (selectedBook) {
        d = DISPLAY_TITLES[selectedBook.id];
    }

    let dataFormatada = new Date(data + "T12:00:00").toLocaleDateString("pt-BR");
    let tituloLivro = d.title || "Livro";
    let mensagemEntrega = (entrega === "domicilio")
        ? "Entrega em domicílio agendada."
        : "Retire no ponto parceiro.";

    fecharModal();

    mostrarAviso(
        "✅ Agendamento confirmado! \"" + tituloLivro + "\" para " + dataFormatada + ". " + mensagemEntrega,
        "success"
    );
});


// ===============================
// FAQ (perguntas frequentes)
// ===============================
let perguntasFaq = document.querySelectorAll(".faq-question");

for (let i = 0; i < perguntasFaq.length; i++) {
    perguntasFaq[i].addEventListener("click", function () {
        let item = this.closest(".faq-item");
        let estavaAberto = item.classList.contains("open");

        let todosItens = document.querySelectorAll(".faq-item");
        for (let j = 0; j < todosItens.length; j++) {
            todosItens[j].classList.remove("open");
        }

        if (!estavaAberto) {
            item.classList.add("open");
        }
    });
}


// ===============================
// CABEÇALHO: ROLAGEM + MENU HAMBÚRGUER
// ===============================
window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

hamburger.addEventListener("click", function () {
    navbar.classList.toggle("open");
    hamburger.classList.toggle("active");
});

let linksNavbar = document.querySelectorAll(".navbar a");

for (let i = 0; i < linksNavbar.length; i++) {
    linksNavbar[i].addEventListener("click", function () {
        navbar.classList.remove("open");
        hamburger.classList.remove("active");
    });
}

// destaca no menu o link da seção que está sendo vista no momento
let secoesPagina = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
    let secaoAtual = "";

    for (let i = 0; i < secoesPagina.length; i++) {
        let topo = secoesPagina[i].getBoundingClientRect().top;

        // quando o topo da seção já passou um pouco da parte de cima da tela,
        // consideramos que ela é a seção "atual"
        if (topo <= 150) {
            secaoAtual = secoesPagina[i].id;
        }
    }

    for (let i = 0; i < linksNavbar.length; i++) {
        let link = linksNavbar[i];

        if (link.getAttribute("href") === "#" + secaoAtual) {
            link.style.fontWeight = "700";
            link.style.color = "var(--azul-escuro)";
        } else {
            link.style.fontWeight = "500";
            link.style.color = "";
        }
    }
});


// ===============================
// FORMULÁRIO DE CONTATO
// ===============================
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    mostrarAviso("✅ Mensagem enviada com sucesso! Retornaremos em breve.", "success");
    e.target.reset();
});


// ===============================
// CHATBOT - ABRIR / FECHAR / CHAVE DA API
// ===============================

// se já tem uma chave salva no navegador, preenche o campo
// e esconde a barra de "cole sua chave"
if (apiKey) {
    keyInput.value = apiKey;
    keyBar.classList.add("hidden");
}

chatbotToggle.addEventListener("click", function () {
    chatOpen = !chatOpen;
    chatbotPanel.classList.toggle("open", chatOpen);
});

chatbotCloseBtn.addEventListener("click", function () {
    chatOpen = false;
    chatbotPanel.classList.remove("open");
});

btnSaveKey.addEventListener("click", function () {
    let chave = keyInput.value.trim();

    if (!chave) {
        mostrarAviso("Cole uma chave válida da API Gemini.", "error");
        return;
    }

    apiKey = chave;
    localStorage.setItem("bookrent_gemini_key", chave);
    keyBar.classList.add("hidden");
    mostrarAviso("✅ Chave salva! Pode começar a conversar.", "success");
});

btnClearChat.addEventListener("click", function () {
    chatHistory = [];

    chatMessages.innerHTML =
        "<div class='bot-msg-wrap'>" +
        "  <div class='bot-avatar'>BR</div>" +
        "  <div class='bot-msg'>Conversa reiniciada! Como posso te ajudar? 😊</div>" +
        "</div>";

    document.getElementById("chatbot-suggestions").style.display = "flex";
});

btnSendChat.addEventListener("click", enviarMensagemChat);

chatInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        enviarMensagemChat();
    }
});

// botões de sugestão de pergunta (aparecem na primeira abertura do chat)
let botoesSugestao = document.querySelectorAll(".suggestion-btn");

for (let i = 0; i < botoesSugestao.length; i++) {
    botoesSugestao[i].addEventListener("click", function () {
        let mensagem = this.dataset.msg;
        chatInput.value = mensagem;
        document.getElementById("chatbot-suggestions").style.display = "none";
        enviarMensagemChat();
    });
}

function enviarMensagemChat() {
    let texto = chatInput.value.trim();

    if (!texto) {
        return;
    }

    chatInput.value = "";
    enviarParaIA(texto);
}


// ===============================
// FUNÇÕES AUXILIARES DO CHAT
// ===============================
function adicionarMensagemUsuario(texto) {
    let div = document.createElement("div");
    div.className = "user-msg-wrap";
    div.innerHTML = "<div class='user-msg'>" + escaparHtml(texto) + "</div>";

    chatMessages.appendChild(div);
    rolarChatParaFinal();
}

function adicionarMensagemBot(texto) {
    let div = document.createElement("div");
    div.className = "bot-msg-wrap";
    div.innerHTML =
        "<div class='bot-avatar'>BR</div>" +
        "<div class='bot-msg'>" + formatarTextoBot(texto) + "</div>";

    chatMessages.appendChild(div);
    rolarChatParaFinal();
}

function mostrarDigitando() {
    let div = document.createElement("div");
    div.className = "bot-msg-wrap typing-indicator";
    div.innerHTML =
        "<div class='bot-avatar'>BR</div>" +
        "<div class='bot-msg chatbot-typing'>" +
        "  <div class='typing-dots'><span></span><span></span><span></span></div>" +
        "</div>";

    chatMessages.appendChild(div);
    rolarChatParaFinal();
    return div;
}

function rolarChatParaFinal() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escaparHtml(texto) {
    let div = document.createElement("div");
    div.appendChild(document.createTextNode(texto));
    return div.innerHTML;
}

function formatarTextoBot(texto) {
    return escaparHtml(texto)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/\n/g, "<br>");
}


// ===============================
// ENVIO DE MENSAGEM PARA A IA (GEMINI)
// ===============================
// Formato do histórico do Gemini:
//   { role: 'user',  parts: [{ text: '...' }] }
//   { role: 'model', parts: [{ text: '...' }] }
// O "systemInstruction" (texto de instrução geral) é enviado separado.
async function enviarParaIA(mensagemUsuario) {
    if (!apiKey) {
        keyBar.classList.remove("hidden");
        chatbotPanel.classList.add("open");
        chatOpen = true;
        mostrarAviso("⚠️ Insira sua chave da API Gemini para usar o chat.", "error");
        return;
    }

    // esconde as sugestões depois da primeira mensagem
    document.getElementById("chatbot-suggestions").style.display = "none";

    adicionarMensagemUsuario(mensagemUsuario);

    // adiciona a mensagem do usuário ao histórico
    chatHistory.push({ role: "user", parts: [{ text: mensagemUsuario }] });

    let elementoDigitando = mostrarDigitando();

    try {
        let resposta = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: chatHistory,
                    systemInstruction: {
                        parts: [{ text: SYSTEM_PROMPT }]
                    },
                    generationConfig: {
                        maxOutputTokens: 1000,
                        temperature: 0.7
                    }
                })
            }
        );

        let dados = await resposta.json();

        // remove o "Digitando..."
        if (chatMessages.contains(elementoDigitando)) {
            chatMessages.removeChild(elementoDigitando);
        }

        // trata erros que a API do Gemini pode retornar
        if (dados.error) {
            // remove a última mensagem do usuário do histórico (a requisição falhou)
            chatHistory.pop();

            let mensagemErro;

            if (dados.error.code === 400) {
                mensagemErro = "❌ Requisição inválida. Verifique sua chave de API do Gemini.";
            } else if (dados.error.code === 403) {
                mensagemErro = "❌ Acesso negado. Chave de API inválida ou sem permissão para o Gemini.";
            } else if (dados.error.code === 429) {
                mensagemErro = "⚠️ Limite de requisições atingido. Aguarde alguns instantes e tente novamente.";
            } else {
                mensagemErro = "❌ Erro Gemini (" + dados.error.code + "): " + dados.error.message;
            }

            adicionarMensagemBot(mensagemErro);
            return;
        }

        // pega o texto de resposta da IA
        let respostaBot = "Desculpe, não consegui processar sua mensagem.";

        if (dados.candidates && dados.candidates[0] &&
            dados.candidates[0].content && dados.candidates[0].content.parts &&
            dados.candidates[0].content.parts[0] && dados.candidates[0].content.parts[0].text) {
            respostaBot = dados.candidates[0].content.parts[0].text;
        }

        // adiciona a resposta da IA ao histórico (role "model")
        chatHistory.push({ role: "model", parts: [{ text: respostaBot }] });
        adicionarMensagemBot(respostaBot);

    } catch (erro) {
        if (chatMessages.contains(elementoDigitando)) {
            chatMessages.removeChild(elementoDigitando);
        }

        // remove a última mensagem do usuário do histórico (a conexão falhou)
        chatHistory.pop();

        console.error("Erro no chat:", erro);
        adicionarMensagemBot("❌ Erro de conexão. Verifique sua internet e tente novamente.");
    }
}


// ===============================
// AVISOS (TOAST)
// ===============================
function mostrarAviso(mensagem, tipo) {
    if (tipo === undefined) {
        tipo = "success";
    }

    // remove avisos antigos que ainda estejam na tela
    let avisosAntigos = document.querySelectorAll(".toast");
    for (let i = 0; i < avisosAntigos.length; i++) {
        avisosAntigos[i].remove();
    }

    let aviso = document.createElement("div");
    aviso.className = "toast " + tipo;
    aviso.textContent = mensagem;
    document.body.appendChild(aviso);

    setTimeout(function () {
        aviso.remove();
    }, 3200);
}


// ===============================
// INICIALIZAÇÃO DA PÁGINA
// ===============================
renderizarCatalogo();

// abre a primeira pergunta do FAQ
let primeiraFaq = document.querySelector(".faq-item");
if (primeiraFaq) {
    primeiraFaq.classList.add("open");
}
