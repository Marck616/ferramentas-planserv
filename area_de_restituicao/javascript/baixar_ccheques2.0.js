// Variável global para controle
let isLoading = false;
let pdfQueue = [];
const MAX_CONCURRENT_LOADS = 5; // Número máximo de PDFs carregando simultaneamente

// Controle de Zoom
const zoomSlider = document.getElementById('zoomSlider');
const zoomValue = document.getElementById('zoomValue');

zoomSlider.addEventListener('input', () => {
    const size = parseInt(zoomSlider.value);
    zoomValue.textContent = `${size}px`;
    ajustarTamanhoPDFs(size);
});

function ajustarTamanhoPDFs(tamanho) {
    document.querySelectorAll('.pdf-item iframe').forEach(iframe => {
        iframe.style.height = `${tamanho}px`;
    });
}

// Função principal para gerar PDFs
async function gerarPDFs() {
    if (isLoading) return;
    
    const matricula = document.getElementById('matricula').value;
    const anoInicio = parseInt(document.getElementById('anoInicio').value);
    const mesInicio = parseInt(document.getElementById('mesInicio').value);
    const anoFim = parseInt(document.getElementById('anoFim').value);
    const mesFim = parseInt(document.getElementById('mesFim').value);

    if (!matricula || isNaN(anoInicio) || isNaN(mesInicio) || isNaN(anoFim) || isNaN(mesFim)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    // Limpa container e prepara fila
    const pdfContainer = document.getElementById('pdfContainer');
    pdfContainer.innerHTML = '<div class="loading">Carregando...</div>';
    pdfQueue = [];
    isLoading = true;

    // Prepara a fila de PDFs a serem carregados
    for (let ano = anoInicio; ano <= anoFim; ano++) {
        const mesInicioCorrigido = ano === anoInicio ? mesInicio : 1;
        const mesFimCorrigido = ano === anoFim ? mesFim : 12;

        for (let mes = mesInicioCorrigido; mes <= mesFimCorrigido; mes++) {
            const url = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
            pdfQueue.push({ url, mes, ano });
        }
    }

    // Processa a fila em lotes
    processQueue();
}

// Função para processar a fila de PDFs
async function processQueue() {
    const container = document.getElementById('pdfContainer');
    
    // Se já limpou a mensagem de loading, mantém o conteúdo
    if (container.querySelector('.loading')) {
        container.innerHTML = '';
    }

    // Pega os próximos itens da fila
    const itemsToProcess = pdfQueue.splice(0, MAX_CONCURRENT_LOADS);
    
    if (itemsToProcess.length === 0) {
        isLoading = false;
        return;
    }

    // Cria os elementos para cada PDF
    itemsToProcess.forEach(({ url, mes, ano }) => {
        criarIframe(url, mes, ano);
    });

    // Espera um breve momento antes de processar o próximo lote
    setTimeout(processQueue, 500);
}

// Função para criar iframes
function criarIframe(url, mes, ano) {
    const container = document.getElementById('pdfContainer');
    const scrollTop = container.scrollTop;

    const pdfItem = document.createElement('div');
    pdfItem.className = 'pdf-item';
    pdfItem.innerHTML = `
        <div class="pdf-header">Contracheque ${mes.toString().padStart(2, '0')}/${ano}</div>
        <iframe src="${url}" 
                data-mes="${mes}" 
                data-ano="${ano}" 
                loading="lazy"
                style="height: ${zoomSlider.value}px"></iframe>
    `;

    // Insere no início do container
    container.insertBefore(pdfItem, container.firstChild);
    
    // Restaura a posição do scroll
    requestAnimationFrame(() => {
        container.scrollTop = scrollTop;
    });
}

// Função para abrir um mês específico
function abrirMes(mes) {
    const matricula = document.getElementById('matricula').value;
    const ano = document.getElementById('anoInicio').value;

    if (!matricula || !ano) {
        alert("Por favor, preencha a matrícula e o ano de início.");
        return;
    }

    const url = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
    criarIframe(url, mes, ano);
}
