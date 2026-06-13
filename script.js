// Dados estruturados para os componentes dinâmicos (Ato de Engenharia)
const carrosselDados = [
    {
        titulo: "Consumo de Café: Estabilidade de Volume, Salto em Valor",
        descricao: "Análises de 2026 indicam que o consumidor não aumentou a quantidade total de xícaras diárias, mas exige grãos com certificações de sustentabilidade e processos de torrefação finos. O faturamento bruto do setor subiu 18% devido ao preço médio superior."
    },
    {
        titulo: "Produção de Uva: Resiliência Térmica nas Alturas",
        descricao: "Regiões produtoras que investiram em cobertura plástica avançada e mapeamento genético registraram aumento de 22% na entrega de caixas prontas por hectare, mitigando os efeitos do El Niño tardio."
    },
    {
        titulo: "Tendência Integrada: Agroturismo em Alta",
        descricao: "Propriedades híbridas que alinham a experiência de colheita de uvas finas com cafeterias de fazenda blindaram suas receitas contra flutuações severas das commodities."
    }
];

const faqDados = [
    {
        pergunta: "A estagnação de volume de consumo do café pode prejudicar o pequeno produtor?",
        resposta: "Apenas se ele focar em café commodity. Os dados mostram que cooperativas focadas em cafés gourmet de alta pontuação conseguiram manter contratos de longo prazo com margem líquida superior à média histórica."
    },
    {
        pergunta: "Quais variedades de uva estão apresentando maior conversão financeira?",
        resposta: "As uvas de mesa sem sementes (seedless), com foco no mercado interno metropolitano e na exportação direta para a América do Norte, comandam os maiores preços por quilo em 2026."
    },
    {
        pergunta: "Como o relatório ajuda no planejamento estratégico do plantio?",
        resposta: "Ele compila curvas de demanda logística e climáticas cruzadas, indicando as semanas ótimas para colheita e distribuição a fim de evitar sobreposição de oferta no mercado atacadista."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. Renderização do Carrossel
    const track = document.getElementById("carousel-track");
    carrosselDados.forEach(item => {
        const slide = document.createElement("div");
        slide.className = "carousel-item";
        slide.innerHTML = `
            <h3>${item.titulo}</h3>
            <p>${item.descricao}</p>
        `;
        track.appendChild(slide);
    });

    let indexCorrente = 0;
    const slides = document.querySelectorAll(".carousel-item");
    const totalSlides = slides.length;
    const btnNext = document.getElementById("carousel-next");
    const btnPrev = document.getElementById("carousel-prev");

    function atualizarCarrossel() {
        track.style.transform = `translateX(-${indexCorrente * 100}%)`;
    }

    btnNext.addEventListener("click", () => {
        indexCorrente = (indexCorrente + 1) % totalSlides;
        atualizarCarrossel();
    });

    btnPrev.addEventListener("click", () => {
        indexCorrente = (indexCorrente - 1 + totalSlides) % totalSlides;
        atualizarCarrossel();
    });

    // 2. Renderização do Acordeão (FAQ)
    const accordionContainer = document.getElementById("faq-accordion");
    faqDados.forEach((item, idx) => {
        const accItem = document.createElement("div");
        accItem.className = "accordion-item";

        const button = document.createElement("button");
        button.className = "accordion-header";
        button.setAttribute("aria-expanded", "false");
        button.innerHTML = `<span>${item.pergunta}</span><span class="icon">▼</span>`;

        const content = document.createElement("div");
        content.className = "accordion-content";
        content.innerHTML = `<p style="padding: 1rem 0;">${item.resposta}</p>`;

        button.addEventListener("click", () => {
            const expandido = button.getAttribute("aria-expanded") === "true";
            button.setAttribute("aria-expanded", !expandido);
            content.style.maxHeight = expandido ? "0px" : `${content.scrollHeight}px`;
            button.querySelector(".icon").textContent = expandido ? "▼" : "▲";
        });

        accItem.appendChild(button);
        accItem.appendChild(content);
        accordionContainer.appendChild(accItem);
    });

    // 3. Controle de Acessibilidade (Fontes e Contraste)
    let tamanhoFonteAtual = 16;
    const rootElement = document.documentElement;

    document.getElementById("btn-font-increase").addEventListener("click", () => {
        if (tamanhoFonteAtual < 24) {
            tamanhoFonteAtual += 2;
            rootElement.style.fontSize = `${tamanhoFonteAtual}px`;
        }
    });

    document.getElementById("btn-font-decrease").addEventListener("click", () => {
        if (tamanhoFonteAtual > 12) {
            tamanhoFonteAtual -= 2;
            rootElement.style.fontSize = `${tamanhoFonteAtual}px`;
        }
    });

    document.getElementById("btn-contrast").addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
    });
});