// Variáveis globais
let userPoints = 0;
let currentChallenge = null;
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizScore = 0;

// Inicialização quando a página carrega
document.addEventListener("DOMContentLoaded", function() {
    initializeApp();
    animateStats();
    setupEventListeners();
    setupEducationModals(); // Nova função para configurar os modais de educação
    initializeCharts(); // Nova função para inicializar os gráficos
});

// Inicialização da aplicação
function initializeApp() {
    // Carregar dados do usuário do localStorage
    loadUserData();
    
    // Configurar navegação suave
    setupSmoothScrolling();
    
    // Configurar links do footer
    setupFooterNavigation();
    
    // Configurar menu mobile
    setupMobileMenu();
    
    // Inicializar quiz
    initializeQuiz();
    
    // Configurar chatbot
    setupChatbot();
}

// Configurar navegação suave
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}

// Configurar navegação do footer
function setupFooterNavigation() {
    const footerLinks = document.querySelectorAll(".footer-nav a");
    footerLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}

// Configurar menu mobile
function setupMobileMenu() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function() {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
}

// Animar estatísticas
function animateStats() {
    const statNumbers = document.querySelectorAll(".stat-number");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute("data-target"));
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

// Animar números
function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 30);
}

// Configurar event listeners
function setupEventListeners() {
    // Scroll para seções
    window.scrollToSection = function(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
}

// === FUNCIONALIDADES DO QUIZ ===

// Inicializar quiz
function initializeQuiz() {
    quizQuestions = [
        {
            question: "Qual é a cor correta da lixeira para papel?",
            options: ["Azul", "Verde", "Amarelo", "Vermelho"],
            correct: 0,
            explanation: "A lixeira azul é destinada ao papel e papelão."
        },
        {
            question: "Quanto tempo leva para uma garrafa PET se degradar na natureza?",
            options: ["10 anos", "50 anos", "100 anos", "Mais de 400 anos"],
            correct: 3,
            explanation: "Uma garrafa PET pode levar mais de 400 anos para se degradar completamente."
        },
        {
            question: "Qual dessas práticas NÃO é considerada consumo consciente?",
            options: ["Reutilizar embalagens", "Comprar apenas o necessário", "Escolher produtos com menos embalagem", "Trocar produtos funcionais por novos"],
            correct: 3,
            explanation: "Trocar produtos que ainda funcionam por novos gera desperdício desnecessário."
        },
        {
            question: "No Ceará, onde devemos descartar óleo de cozinha usado?",
            options: ["Na pia", "No lixo comum", "Em pontos de coleta específicos", "No vaso sanitário"],
            correct: 2,
            explanation: "O óleo deve ser levado a pontos de coleta específicos para reciclagem adequada."
        },
        {
            question: "Qual é a principal vantagem da energia solar no Ceará?",
            options: ["É mais barata", "Temos muito sol durante o ano", "Não precisa de manutenção", "É mais bonita"],
            correct: 1,
            explanation: "O Ceará tem uma das maiores incidências solares do Brasil, tornando a energia solar muito eficiente."
        },
        {
            question: "Quantos litros de água são necessários para produzir 1kg de carne bovina?",
            options: ["100 litros", "500 litros", "1.000 litros", "15.000 litros"],
            correct: 3,
            explanation: "São necessários aproximadamente 15.000 litros de água para produzir 1kg de carne bovina."
        },
        {
            question: "Qual dessas ações economiza mais água no dia a dia?",
            options: ["Fechar a torneira ao escovar os dentes", "Tomar banhos mais rápidos", "Consertar vazamentos", "Usar a máquina de lavar cheia"],
            correct: 2,
            explanation: "Consertar vazamentos pode economizar centenas de litros por dia."
        },
        {
            question: "O que significa o termo \'3 Rs\' da sustentabilidade?",
            options: ["Reciclar, Reutilizar, Reduzir", "Reduzir, Reutilizar, Reciclar", "Renovar, Reciclar, Reutilizar", "Reduzir, Renovar, Reciclar"],
            correct: 1,
            explanation: "Os 3 Rs são: Reduzir (o consumo), Reutilizar (dar nova função) e Reciclar (transformar em novo produto)."
        },
        {
            question: "Qual é o tempo de decomposição de uma lata de alumínio?",
            options: ["1 ano", "10 anos", "100 anos", "200-500 anos"],
            correct: 3,
            explanation: "Uma lata de alumínio pode levar de 200 a 500 anos para se decompor na natureza."
        },
        {
            question: "No contexto do Ceará, qual é uma das principais preocupações ambientais?",
            options: ["Poluição do ar", "Escassez de água", "Desmatamento urbano", "Poluição sonora"],
            correct: 1,
            explanation: "A escassez de água é uma das principais preocupações ambientais do Ceará, especialmente durante os períodos de seca."
        },
        {
            question: "Qual o impacto ambiental de descartar pilhas e baterias no lixo comum?",
            options: ["Contaminação do solo e da água por metais pesados", "Aumento do volume de lixo", "Atração de pragas", "Nenhum impacto significativo"],
            correct: 0,
            explanation: "Pilhas e baterias contêm metais pesados que podem contaminar o solo e a água se descartadas incorretamente."
        },
        {
            question: "O que é obsolescência programada?",
            options: ["Aumento da vida útil de produtos", "Fabricação de produtos para durar pouco tempo", "Reciclagem de produtos eletrônicos", "Consumo consciente de tecnologia"],
            correct: 1,
            explanation: "Obsolescência programada é a prática de fabricar produtos com vida útil limitada para incentivar o consumo de novos itens."
        },
        {
            question: "Qual a importância de consumir produtos da estação?",
            options: ["São mais caros", "São menos nutritivos", "Reduzem o uso de agrotóxicos e o transporte", "Não há diferença"],
            correct: 2,
            explanation: "Consumir produtos da estação reduz a necessidade de agrotóxicos e o transporte, diminuindo a pegada de carbono."
        },
        {
            question: "No Ceará, qual tipo de energia renovável tem maior potencial de crescimento?",
            options: ["Hidrelétrica", "Eólica", "Biomassa", "Geotérmica"],
            correct: 1,
            explanation: "O Ceará possui um grande potencial para energia eólica, com ventos constantes e fortes."
        },
        {
            question: "Qual a melhor forma de descartar medicamentos vencidos?",
            options: ["No lixo comum", "No vaso sanitário", "Em farmácias ou postos de saúde com coleta específica", "Na pia"],
            correct: 2,
            explanation: "Medicamentos vencidos devem ser descartados em locais específicos, como farmácias, para evitar contaminação ambiental."
        }
    ];
}

// Iniciar quiz
function startQuiz() {
    currentQuestionIndex = 0;
    quizScore = 0;
    
    // Embaralhar perguntas
    quizQuestions = shuffleArray(quizQuestions);
    
    // Selecionar apenas 10 perguntas
    quizQuestions = quizQuestions.slice(0, 10);
    
    showQuizModal();
    displayQuestion();
}

// Mostrar modal do quiz
function showQuizModal() {
    const modal = createModal("quiz-modal", "Quiz Ecológico");
    const content = `
        <div class="quiz-container">
            <div class="quiz-header">
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" id="quizProgress" style="width: 0%"></div>
                    </div>
                    <span id="questionCounter">1 de 10</span>
                </div>
                <div class="quiz-score">
                    <i class="fas fa-star"></i>
                    <span id="currentScore">0</span> pontos
                </div>
            </div>
            <div class="quiz-content">
                <h3 id="questionText"></h3>
                <div class="quiz-options" id="quizOptions"></div>
                <div class="quiz-explanation" id="quizExplanation" style="display: none;"></div>
            </div>
            <div class="quiz-actions">
                <button class="btn btn-primary" id="nextQuestion" onclick="nextQuestion()" style="display: none;">
                    Próxima Pergunta
                </button>
                <button class="btn btn-accent" id="finishQuiz" onclick="finishQuiz()" style="display: none;">
                    Finalizar Quiz
                </button>
            </div>
        </div>
    `;
    
    modal.querySelector(".modal-body").innerHTML = content;
    document.body.appendChild(modal);
}

// Exibir pergunta atual
function displayQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    document.getElementById("questionText").textContent = question.question;
    document.getElementById("questionCounter").textContent = `${currentQuestionIndex + 1} de ${quizQuestions.length}`;
    
    const optionsContainer = document.getElementById("quizOptions");
    optionsContainer.innerHTML = "";
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement("div");
        optionElement.className = "quiz-option";
        optionElement.innerHTML = `
            <input type="radio" name="quizOption" value="${index}" id="option${index}">
            <label for="option${index}">${option}</label>
        `;
        optionElement.addEventListener("click", () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Atualizar barra de progresso
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById("quizProgress").style.width = `${progress}%`;
    
    // Esconder elementos de resposta
    document.getElementById("quizExplanation").style.display = "none";
    document.getElementById("nextQuestion").style.display = "none";
    document.getElementById("finishQuiz").style.display = "none";
}

// Selecionar opção
function selectOption(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll(".quiz-option");
    
    // Desabilitar todas as opções
    options.forEach((option, index) => {
        option.classList.remove("selected", "correct", "incorrect");
        if (index === question.correct) {
            option.classList.add("correct");
        } else if (index === selectedIndex && index !== question.correct) {
            option.classList.add("incorrect");
        }
        option.style.pointerEvents = "none";
    });
    
    // Marcar opção selecionada
    options[selectedIndex].classList.add("selected");
    
    // Verificar resposta
    if (selectedIndex === question.correct) {
        quizScore += 10;
        document.getElementById("currentScore").textContent = quizScore;
    }
    
    // Mostrar explicação
    const explanation = document.getElementById("quizExplanation");
    explanation.innerHTML = `<p><strong>Explicação:</strong> ${question.explanation}</p>`;
    explanation.style.display = "block";
    
    // Mostrar botão de próxima pergunta ou finalizar
    if (currentQuestionIndex < quizQuestions.length - 1) {
        document.getElementById("nextQuestion").style.display = "inline-block";
    } else {
        document.getElementById("finishQuiz").style.display = "inline-block";
    }
}

// Próxima pergunta
function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

// Finalizar quiz
function finishQuiz() {
    const modal = document.getElementById("quiz-modal");
    const finalScore = quizScore;
    const percentage = (finalScore / (quizQuestions.length * 10)) * 100;
    
    let message = "";
    let badge = "";
    
    if (percentage >= 80) {
        message = "Excelente! Você é um verdadeiro eco-expert!";
        badge = "🏆 Eco-Expert";
    } else if (percentage >= 60) {
        message = "Muito bem! Você tem bons conhecimentos sobre sustentabilidade!";
        badge = "🥈 Eco-Consciente";
    } else if (percentage >= 40) {
        message = "Bom trabalho! Continue aprendendo sobre consumo consciente!";
        badge = "🥉 Eco-Aprendiz";
    } else {
        message = "Continue estudando! Há muito para aprender sobre sustentabilidade!";
        badge = "📚 Eco-Iniciante";
    }
    
    modal.querySelector(".modal-body").innerHTML = `
        <div class="quiz-result">
            <div class="result-badge">
                <div class="badge-icon">${badge.split(" ")[0]}</div>
                <h3>${badge.split(" ")[1]}</h3>
            </div>
            <div class="result-score">
                <h2>${finalScore} pontos</h2>
                <p>${percentage.toFixed(0)}% de acerto</p>
            </div>
            <p class="result-message">${message}</p>
            <div class="result-actions">
                <button class="btn btn-primary" onclick="startQuiz()">Jogar Novamente</button>
                <button class="btn btn-secondary" onclick="closeModal(\'quiz-modal\')">Fechar</button>
            </div>
        </div>
    `;
    
    // Adicionar pontos ao usuário
    addPoints(finalScore);
}

// === CHATBOT ===

// Configurar chatbot
function setupChatbot() {
    const messageInput = document.getElementById("messageInput");
    if (messageInput) {
        messageInput.addEventListener("keypress", handleKeyPress);
    }
}


function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}


function sendMessage() {
    const messageInput = document.getElementById("messageInput");
    const message = messageInput.value.trim();
    
    if (message) {
       
        
       addUserMessage(message);
      
        messageInput.value = "";
        
        
        processMessage(message);
    }
}


function askQuestion(question) {
    const messageInput = document.getElementById("messageInput");
    messageInput.value = question;
    sendMessage();
}


function addUserMessage(message) {
    const chatMessages = document.getElementById("chatMessages");
    const messageElement = document.createElement("div");
    messageElement.className = "message user-message";
    messageElement.innerHTML = `
        <div class="message-content"><p>${message}</p></div>
        <div class="message-avatar"><i class="fas fa-user"></i></div>
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function addBotMessage(message) {
    const chatMessages = document.getElementById("chatMessages");
    const messageElement = document.createElement("div");
    messageElement.className = "message bot-message";
    messageElement.innerHTML = `
        <div class="message-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-content"><p>${message}</p></div>
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function processMessage(message) {
    const lowerCaseMessage = message.toLowerCase();
    let response = "Desculpe, não entendi sua pergunta. Pode reformular ou escolher uma das opções sugeridas?";

    if (lowerCaseMessage.includes("descartar óleo") || lowerCaseMessage.includes("óleo de cozinha")) {
        response = "Em Fortaleza, você pode descartar óleo de cozinha usado em pontos de coleta específicos, como ecopontos, cooperativas de reciclagem ou alguns supermercados. Nunca descarte na pia ou no lixo comum!";
    } else if (lowerCaseMessage.includes("economizar água") || lowerCaseMessage.includes("uso consciente da água")) {
        response = "Para economizar água, você pode tomar banhos mais curtos, fechar a torneira ao escovar os dentes, consertar vazamentos, usar a máquina de lavar e louça com carga total, e reutilizar a água da chuva ou do enxágue de roupas para outras finalidades.";
    } else if (lowerCaseMessage.includes("coleta seletiva") || lowerCaseMessage.includes("reciclagem")) {
        response = "A coleta seletiva em Fortaleza é realizada em ecopontos espalhados pela cidade e por cooperativas de catadores. Você pode separar papel, plástico, metal e vidro. Verifique o ecoponto mais próximo de você no site da prefeitura.";
    }
    // Novas variações de perguntas
    else if (lowerCaseMessage.includes("energia renovável") || lowerCaseMessage.includes("energia solar") || lowerCaseMessage.includes("energia eólica")) {
        response = "O Ceará tem um enorme potencial para energias renováveis, especialmente solar e eólica, devido à alta incidência solar e ventos constantes. Isso contribui para a sustentabilidade energética do estado.";
    } else if (lowerCaseMessage.includes("desperdício de alimentos") || lowerCaseMessage.includes("evitar desperdício")) {
        response = "Para evitar o desperdício de alimentos, planeje suas compras, armazene corretamente, aproveite integralmente os alimentos (cascas, talos), e congele o que não for consumir imediatamente.";
    } else if (lowerCaseMessage.includes("comprar consciente") || lowerCaseMessage.includes("consumo sustentável")) {
        response = "Comprar conscientemente significa considerar o impacto ambiental e social do produto, preferindo itens duráveis, de empresas sustentáveis, locais e com menos embalagem. Pense na real necessidade antes de comprar.";
    } else if (lowerCaseMessage.includes("lixo eletrônico") || lowerCaseMessage.includes("descartar eletrônicos")) {
        response = "Lixo eletrônico deve ser descartado em pontos de coleta específicos, pois contém substâncias tóxicas. Muitas lojas de eletrônicos e prefeituras oferecem programas de descarte correto.";
    } else if (lowerCaseMessage.includes("pilhas e baterias") || lowerCaseMessage.includes("descartar pilhas")) {
        response = "Pilhas e baterias devem ser descartadas em coletores específicos encontrados em supermercados, lojas de eletrônicos e agências bancárias. Elas contêm metais pesados que contaminam o meio ambiente.";
    } else if (lowerCaseMessage.includes("impacto ambiental") || lowerCaseMessage.includes("mudanças climáticas")) {
        response = "Nossas ações diárias têm um grande impacto ambiental. Pequenas mudanças, como reduzir o consumo, reciclar e economizar recursos, contribuem para mitigar as mudanças climáticas e preservar o planeta.";
    } else if (lowerCaseMessage.includes("compostagem") || lowerCaseMessage.includes("lixo orgânico")) {
        response = "A compostagem é uma ótima forma de transformar lixo orgânico (restos de comida, folhas) em adubo natural. Reduz o volume de lixo e enriquece o solo. Existem composteiras domésticas e programas municipais.";
    } else if (lowerCaseMessage.includes("plástico") || lowerCaseMessage.includes("reduzir plástico")) {
        response = "Para reduzir o uso de plástico, evite sacolas plásticas, use garrafas reutilizáveis, prefira produtos a granel, e opte por embalagens recicláveis ou biodegradáveis. Pequenas atitudes fazem a diferença!";
    } else if (lowerCaseMessage.includes("água da chuva") || lowerCaseMessage.includes("aproveitar água")) {
        response = "Aproveitar a água da chuva é uma excelente prática, especialmente no Ceará. Você pode coletá-la para regar plantas, lavar calçadas ou até mesmo para a descarga do vaso sanitário, reduzindo o consumo de água potável.";
    } else if (lowerCaseMessage.includes("educação ambiental") || lowerCaseMessage.includes("importância de aprender")) {
        response = "A educação ambiental é fundamental para conscientizar as pessoas sobre a importância de proteger o meio ambiente e adotar práticas sustentáveis. É através dela que construímos um futuro mais verde.";
    } else if (lowerCaseMessage.includes("consumo de carne") || lowerCaseMessage.includes("impacto da carne")) {
        response = "A produção de carne, especialmente a bovina, tem um alto impacto ambiental devido ao uso de água, terra e emissões de gases. Reduzir o consumo de carne ou optar por fontes de proteína mais sustentáveis pode ajudar.";
    } else if (lowerCaseMessage.includes("transporte sustentável") || lowerCaseMessage.includes("meios de transporte")) {
        response = "Para um transporte mais sustentável, prefira caminhar, usar bicicleta, transporte público ou carona. Se for usar carro, considere veículos elétricos ou híbridos. Isso reduz a poluição do ar e as emissões de carbono.";
    }

    addBotMessage(response);
}


function setupEducationModals() {
    const educationCards = document.querySelectorAll(".education-card");
    educationCards.forEach(card => {
        const button = card.querySelector(".btn-primary");
        const cardId = card.id;
        if (button) {
            button.addEventListener("click", () => showEducationModal(cardId));
        }
    });
}

function showEducationModal(cardId) {
    let title = "";
    let content = "";

    switch (cardId) {
        case "descarte-correto":
            title = "Descarte Correto";
            content = `
                <h3>A importância do descarte correto</h3>
                <p>O descarte adequado de resíduos é crucial para a saúde do meio ambiente e da população. Separar o lixo e destiná-lo aos locais certos evita a contaminação do solo e da água, além de facilitar a reciclagem.</p>
                <h4>Cores da Coleta Seletiva:</h4>
                <ul>
                    <li><strong>Azul:</strong> Papel e papelão</li>
                    <li><strong>Vermelho:</strong> Plástico</li>
                    <li><strong>Verde:</strong> Vidro</li>
                    <li><strong>Amarelo:</strong> Metal</li>
                    <li><strong>Marrom:</strong> Orgânicos</li>
                    <li><strong>Cinza:</strong> Lixo não reciclável</li>
                </ul>
                <h4>Onde descartar em Fortaleza:</h4>
                <p>Fortaleza conta com diversos ecopontos espalhados pela cidade, além de cooperativas de reciclagem. Verifique o mais próximo de você no site da prefeitura ou em aplicativos específicos.</p>
                <p><strong>Óleo de Cozinha:</strong> Deve ser entregue em pontos de coleta específicos (ecopontos, supermercados com coleta, cooperativas). Nunca descarte na pia!</p>
                <p><strong>Pilhas e Baterias:</strong> Podem ser descartadas em coletores específicos encontrados em supermercados, lojas de eletrônicos e agências bancárias.</p>
                <p><strong>Medicamentos Vencidos:</strong> Devem ser levados a farmácias ou postos de saúde que possuam programas de descarte seguro.</p>
            `;
            break;
        case "compras-conscientes":
            title = "Compras Conscientes";
            content = `
                <h3>Faça escolhas que importam</h3>
                <p>Comprar conscientemente significa pensar no impacto do que você consome, desde a produção até o descarte. É um ato de responsabilidade social e ambiental.</p>
                <h4>Dicas para Compras Conscientes:</h4>
                <ul>
                    <li><strong>Necessidade Real:</strong> Pergunte-se se você realmente precisa do item antes de comprar. Evite compras por impulso.</li>
                    <li><strong>Durabilidade:</strong> Prefira produtos de maior durabilidade e qualidade, que não precisarão ser substituídos rapidamente.</li>
                    <li><strong>Empresas Sustentáveis:</strong> Pesquise sobre as empresas. Dê preferência àquelas com práticas de produção éticas e sustentáveis.</li>
                    <li><strong>Produtos Locais:</strong> Apoie produtores locais. Isso reduz a pegada de carbono do transporte e fortalece a economia da sua região.</li>
                    <li><strong>Menos Embalagem:</strong> Opte por produtos a granel ou com embalagens mínimas, recicláveis ou biodegradáveis.</li>
                    <li><strong>Reutilize e Repare:</strong> Antes de comprar algo novo, veja se pode reutilizar, reparar ou adaptar o que já tem.</li>
                </ul>
                <p>Cada compra é um voto. Vote por um futuro mais sustentável!</p>
            `;
            break;
        case "economia-energia":
            title = "Economia de Energia";
            content = `
                <h3>Economize energia e ajude o planeta</h3>
                <p>A economia de energia é fundamental para reduzir a demanda por fontes não renováveis e diminuir a emissão de gases de efeito estufa. No Ceará, com o grande potencial solar, a energia limpa é uma realidade.</p>
                <h4>Dicas para Economizar Energia:</h4>
                <ul>
                    <li><strong>Iluminação Natural:</strong> Aproveite ao máximo a luz do sol. Abra cortinas e persianas durante o dia.</li>
                    <li><strong>Lâmpadas LED:</strong> Substitua lâmpadas incandescentes e fluorescentes por LED, que são mais eficientes e duram mais.</li>
                    <li><strong>Eletrodomésticos Eficientes:</strong> Ao comprar, verifique o selo Procel. Eletrodomésticos com classificação A são os mais econômicos.</li>
                    <li><strong>Desligue da Tomada:</strong> Tire da tomada aparelhos que não estão em uso (TVs, carregadores, computadores). O modo stand-by consome energia.</li>
                    <li><strong>Ar Condicionado:</strong> Use com moderação, mantenha a temperatura em torno de 23°C e limpe os filtros regularmente.</li>
                            <li><strong>Chuveiro Elétrico:</strong> Reduza o tempo no banho e, se possível, use a chave no modo "verão" para economizar energia.</li>
                        </ul>
                        <p>Considere investir em energia solar, que é abundante no Ceará e pode reduzir significativamente sua conta de luz!</p>
                    `;
                        break;
        }
    
        
        const modal = createModal("education-modal", title);
        modal.querySelector(".modal-body").innerHTML = content;
        document.body.appendChild(modal);
    }