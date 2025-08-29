// Este código não precisa mais da lógica de zoom, pois o iframe terá tamanho fixo.
// A funcionalidade de zoom foi removida.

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
            criarIframe(link);
        }
    }
}

// Abertura por mês:
function abrirMes(mes) {
    const matricula = document.getElementById('matricula').value;
    const ano = document.getElementById('anoInicio').value;

    if (!matricula || !ano) {
        alert("Por favor, preencha a matrícula e o ano de início.");
        return;
    }

    const link = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
    criarIframe(link);
}

/**
 * Cria a estrutura de divs e o iframe conforme o modelo solicitado.
 * @param {string} linkPDF - O link direto para o arquivo PDF.
 */
function criarIframe(linkPDF) {
    const pdfContainer = document.getElementById('pdfContainer');
    
    // 1. Cria o elemento div principal com a classe 'col-md-12'
    const colDiv = document.createElement('div');
    colDiv.className = 'col-md-12';

    // 2. Cria o div interno
    const viewDiv = document.createElement('div');
    // ATENÇÃO: Usei uma classe em vez de ID para 'contracheque-pdf-view' 
    // para evitar IDs duplicados se vários PDFs forem gerados.
    viewDiv.className = 'contracheque-pdf-view clear-line';

    // 3. Cria o iframe com todos os atributos necessários
    const iframe = document.createElement('iframe');
    iframe.className = 'pdf';
    iframe.setAttribute('webkitallowfullscreen', '');
    iframe.setAttribute('mozallowfullscreen', '');
    iframe.setAttribute('frameborder', 'no');
    iframe.width = '970px';
    iframe.height = '600px';

    // 4. Monta a URL do visualizador PDF.js, passando o link do PDF como parâmetro
    const viewerUrl = `https://rhbahia.ba.gov.br/sites/all/libraries/pdf.js/web/viewer.html?file=${linkPDF}`;
    iframe.src = viewerUrl;

    // Adiciona o link original do PDF ao atributo data-src
    iframe.setAttribute('data-src', linkPDF);

    // 5. Monta a estrutura aninhando os elementos
    viewDiv.appendChild(iframe);
    colDiv.appendChild(viewDiv);
    pdfContainer.appendChild(colDiv);
}



/**
 * Função para juntar e baixar todos os PDFs exibidos nos iframes.
 * Utiliza as bibliotecas pdf-lib e FileSaver.
 */
async function juntarEBaixarPDFs() {
    const mergeButton = document.getElementById('mergeButton');
    mergeButton.textContent = 'Juntando... Por favor, aguarde.';
    mergeButton.disabled = true;

    try {
        const iframes = document.querySelectorAll('#pdfContainer iframe');

        if (iframes.length === 0) {
            alert('Nenhum contracheque foi gerado para ser baixado.');
            return;
        }

        // Pega as URLs dos PDFs a partir do atributo 'data-src' de cada iframe
        const pdfUrls = Array.from(iframes).map(iframe => iframe.getAttribute('data-src'));

        // Importa a função necessária da biblioteca pdf-lib (que já está carregada globalmente)
        const { PDFDocument } = PDFLib;

        // Cria um novo documento PDF que servirá como o arquivo final unificado
        const mergedPdf = await PDFDocument.create();

        // Itera sobre cada URL, baixa o PDF, e copia suas páginas para o documento final
        for (const url of pdfUrls) {
            try {
                // Faz o fetch do arquivo PDF como um array de bytes
                const pdfBytes = await fetch(url).then(res => res.arrayBuffer());

                // Carrega o documento PDF a partir dos bytes
                const pdfDoc = await PDFDocument.load(pdfBytes);

                // Copia todas as páginas do documento atual para o nosso documento unificado
                const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
                copiedPages.forEach(page => mergedPdf.addPage(page));
                
                console.log(`Contracheque de ${url} adicionado ao arquivo final.`);

            } catch (fetchError) {
                console.error(`Falha ao buscar ou processar o PDF de ${url}:`, fetchError);
                // Alerta sobre o erro específico e interrompe a execução
                alert(`Erro ao baixar o contracheque da URL: ${url}. Verifique o console para mais detalhes. A operação será cancelada.`);
                // Lança o erro para ser pego pelo bloco catch principal
                throw fetchError;
            }
        }

        // Salva o documento PDF unificado como um array de bytes
        const mergedPdfBytes = await mergedPdf.save();

        // Cria um Blob (objeto de arquivo) a partir dos bytes
        const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });

        // Usa a biblioteca FileSaver.js para iniciar o download
        saveAs(blob, 'contracheques_unidos.pdf');

    } catch (error) {
        console.error('Ocorreu um erro geral ao juntar os PDFs:', error);
        alert('Não foi possível completar a junção dos PDFs. Verifique o console do navegador para detalhes técnicos.');
    } finally {
        // Restaura o estado original do botão, seja em caso de sucesso ou falha
        mergeButton.textContent = 'Juntar e Baixar Todos os PDFs';
        mergeButton.disabled = false;
    }
}

