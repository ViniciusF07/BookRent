# BookRent
Plataforma de aluguel e assinatura de livros, equipada com interface responsiva e um chatbot de suporte comercial integrado à API do Google Gemini.

O BookRent é uma aplicação web completa desenvolvida como projeto acadêmico para a disciplina de **Desenvolvimento Web para IA**. A plataforma funciona como um modelo de negócios focado na economia compartilhada de livros técnicos e literários, permitindo o agendamento de retiradas e assinaturas mensais.

O projeto conta com um catálogo dinâmico integrado visualmente, sistema de filtragem avançada por categorias e um **assistente virtual inteligente (Chatbot) ativo para suporte ao usuário.

---

## 🚀 Funcionalidades Principais

* **Vitrine Comercial Interativa:** Cards estilizados utilizando propriedades modernas de **CSS Grid** e **Flexbox**, garantindo total responsividade.
* **Filtros Dinâmicos:** Filtre os livros em tempo real por categorias (*Tecnologia, Negócios, Desenvolvimento Pessoal e Ciência*).
* **Integração com OpenLibrary API:** O sistema consome dinamicamente capas de livros reais diretamente dos servidores da Open Library.
* **Sistema de Agendamento:** Modal interativo para simulação de reserva de títulos e planos.
* **Chatbot com Inteligência Artificial:** Assistente comercial integrado de forma nativa ao modelo `gemini-2.5-flash` da Google.

---

## 🧠 Arquitetura do Chatbot (IA)

Para atender aos requisitos de segurança e portabilidade exigidos no escopo do projeto, o chatbot foi estruturado com as seguintes premissas técnicas:

1. **SDK Oficial (`@google/genai`):** Implementado via `importmap` no HTML, eliminando requisições HTTP manuais expostas e instabilidades de rotas (erros 404).
2. **Segurança de Credenciais (Descentralizada):** A chave de API do Gemini não fica exposta no código-fonte. O usuário ou avaliador insere seu próprio token no cabeçalho do chat, que é persistido de forma segura no navegador via `LocalStorage`.
3. **Engenharia de Prompt (System Instructions):** O comportamento do modelo foi blindado por meio de diretrizes comerciais estritas, garantindo que o assistente responda apenas sobre preços, prazos, regras de devolução e suporte da BookRent.
4. **Gerenciamento de Contexto:** O script mantém o histórico de conversas ativo (`chatHistory`), permitindo diálogos fluidos e contextuais com o visitante.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica das seções (Cabeçalho, Menu, Corpo Principal, Cards e Rodapé).
* **CSS3:** Estilização responsiva personalizada, variáveis nativas (`:root`) e efeitos visuais fluidos.
* **JavaScript (ES6+):** Manipulação assíncrona do DOM, gerenciamento de estados do carrinho/modal e lógica do chat.
* **Google Gen AI SDK:** Integração de inteligência artificial.

---

## 📦 Como Executar o Projeto

1. Clone este repositório em sua máquina local:
   ```bash
   git clone [https://github.com/SEU-USUARIO/BookRent.git](https://github.com/SEU-USUARIO/BookRent.git)
2. Abra o arquivo index.html diretamente em qualquer navegador moderno.
3. Para ativar o Chatbot, insira uma chave de API válida gerada no Google AI Studio(https://aistudio.google.com/api-keys) diretamente no campo indicado no painel do chat.
