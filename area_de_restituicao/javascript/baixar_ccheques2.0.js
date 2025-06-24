// CONTROLE DE ZOOM DOS IFRAMES DOS PDFS
const zoomSlider = document.getElementById('zoomSlider');
const zoomValue = document.getElementById('zoomValue');

zoomSlider.addEventListener('input', () => {
    zoomValue.textContent = `${zoomSlider.value}px`;
    ajustarTamanhoPDFs(zoomSlider.value);
});

function ajustarTamanhoPDFs(tamanho) {
    const iframes = document.querySelectorAll('.pdf-item iframe');
    iframes.forEach(iframe => {
        iframe.style.height = `${tamanho}px`;
    });
}

let pdfCounter = 0;

function gerarPDFs() {
    const matricula = document.getElementById('matricula').value;
    const anoInicio = parseInt(document.getElementById('anoInicio').value);
    const mesInicio = parseInt(document.getElementById('mesInicio').value);
    const anoFim = parseInt(document.getElementById('anoFim').value);
    const mesFim = parseInt(document.getElementById('mesFim').value);

    const pdfContainer = document.getElementById('pdfContainer');
    pdfContainer.innerHTML = ''; // Limpa PDFs anteriores
    pdfCounter = 0; // Reseta o contador

    if (!matricula || isNaN(anoInicio) || isNaN(mesInicio) || isNaN(anoFim) || isNaN(mesFim)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    for (let ano = anoInicio; ano <= anoFim; ano++) {
        const mesInicioCorrigido = ano === anoInicio ? mesInicio : 1;
        const mesFimCorrigido = ano === anoFim ? mesFim : 12;

        for (let mes = mesInicioCorrigido; mes <= mesFimCorrigido; mes++) {
            const link = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
            criarIframe(link, mes, ano);
        }
    }
}

function abrirMes(mes) {
    const matricula = document.getElementById('matricula').value;
    const ano = document.getElementById('anoInicio').value;

    if (!matricula || !ano) {
        alert("Por favor, preencha a matrícula e o ano de início.");
        return;
    }

    const link = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
    criarIframe(link, mes, ano);
}

function criarIframe(link, mes, ano) {
    const container = document.getElementById('pdfContainer');
    const scrollTop = container.scrollTop; // Salva posição do scroll
    
    pdfCounter++;
    
    const pdfItem = document.createElement('div');
    pdfItem.className = 'pdf-item scroll-lock';
    
    const iframe = document.createElement('iframe');
    iframe.src = link;
    iframe.title = `Contracheque ${mes}/${ano}`;
    iframe.style.height = `${zoomSlider.value}px`;
    
    iframe.addEventListener('mouseenter', () => {
        pdfItem.classList.add('interacted');
    });

    pdfItem.appendChild(iframe);
    
    // Insere no início do container
    container.insertBefore(pdfItem, container.firstChild);
    
    // Restaura a posição do scroll
    container.scrollTop = scrollTop;
}
