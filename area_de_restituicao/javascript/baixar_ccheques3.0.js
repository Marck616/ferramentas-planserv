// Configuração para o PDF.js encontrar seus arquivos de "worker"
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://mozilla.github.io/pdf.js/build/pdf.worker.js`;

// DECLARAÇÃO GLOBAL DO CACHE
// Deve estar aqui, no topo do arquivo, e declarada apenas UMA VEZ.
let pdfDataCache = {};

function gerarPDFs() {
    const matricula = document.getElementById('matricula').value;
    const anoInicio = parseInt(document.getElementById('anoInicio').value);
    const mesInicio = parseInt(document.getElementById('mesInicio').value);
    const anoFim = parseInt(document.getElementById('anoFim').value);
    const mesFim = parseInt(document.getElementById('mesFim').value);

    const pdfContainer = document.getElementById('pdfContainer');
    pdfContainer.innerHTML = ''; // Limpa PDFs anteriores
    
    // AQUI, apenas limpamos o cache, não o declaramos novamente.
    pdfDataCache = {}; 

    if (!matricula || isNaN(anoInicio) || isNaN(mesInicio) || isNaN(anoFim) || isNaN(mesFim)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    for (let ano = anoInicio; ano <= anoFim; ano++) {
        const mesInicioCorrigido = ano === anoInicio ? mesInicio : 1;
        const mesFimCorrigido = ano === anoFim ? mesFim : 12;

        for (let mes = mesInicioCorrigido; mes <= mesFimCorrigido; mes++) {
            const link = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
            criarVisualizadorPDF(link);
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
    criarVisualizadorPDF(link);
}

async function criarVisualizadorPDF(url) {
    const pdfContainer = document.getElementById('pdfContainer');
    
    const viewerContainer = document.createElement('div');
    viewerContainer.className = 'pdf-viewer-container';
    viewerContainer.innerHTML = `<h4>Contracheque: ${url}</h4>`; // Modificado para usar a URL completa como chave
    pdfContainer.appendChild(viewerContainer);

    try {
        const loadingTask = pdfjsLib.getDocument({
            url: url,
            cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@2.10.377/cmaps/',
            cMapPacked: true,
        });

        const pdf = await loadingTask.promise;
        
        const pdfData = await fetch(url).then(res => res.arrayBuffer());
        pdfDataCache[url] = pdfData;

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 1.5 });

            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            viewerContainer.appendChild(canvas);

            await page.render({ canvasContext: context, viewport: viewport }).promise;
        }

    } catch (error) {
        console.error(`Falha ao carregar o PDF de ${url}:`, error);
        viewerContainer.innerHTML += `<p style="color: red;">Erro ao carregar este PDF. Pode ser um erro de rede ou restrição de CORS.</p>`;
    }
}

async function juntarEBaixarPDFs() {
    const mergeButton = document.getElementById('mergeButton');
    mergeButton.textContent = 'Juntando... Por favor, aguarde.';
    mergeButton.disabled = true;

    try {
        // Pega as URLs dos containers na ordem em que aparecem na página
        const orderedUrls = Array.from(document.querySelectorAll('.pdf-viewer-container h4')).map(h4 => h4.textContent.replace('Contracheque: ', ''));

        if (orderedUrls.length === 0) {
            alert('Nenhum contracheque foi carregado para ser baixado.');
            return;
        }
        
        const { PDFDocument } = PDFLib;
        const mergedPdf = await PDFDocument.create();

        for (const url of orderedUrls) {
             if (pdfDataCache[url]) {
                const pdfBytes = pdfDataCache[url];
                const pdfDoc = await PDFDocument.load(pdfBytes);

                const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
                copiedPages.forEach(page => mergedPdf.addPage(page));
                console.log(`Contracheque de ${url} adicionado ao arquivo final.`);
            }
        }
        
        if (mergedPdf.getPageCount() === 0) {
            alert("Nenhum PDF foi adicionado ao arquivo final. Verifique se houve erros de carregamento.");
            return;
        }

        const mergedPdfBytes = await mergedPdf.save();
        const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
        saveAs(blob, 'contracheques_unidos.pdf');

    } catch (error) {
        console.error('Ocorreu um erro geral ao juntar os PDFs:', error);
        alert('Não foi possível completar a junção dos PDFs. Verifique o console do navegador para detalhes técnicos.');
    } finally {
        mergeButton.textContent = 'Juntar e Baixar Todos os PDFs';
        mergeButton.disabled = false;
    }
}
