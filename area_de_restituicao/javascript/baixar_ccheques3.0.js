/**
 * Gera os iframes para exibição dos contracheques com base no intervalo de datas e matrícula.
 */
function gerarPDFs() {
    const matricula = document.getElementById('matricula').value.trim();
    const anoInicio = parseInt(document.getElementById('anoInicio').value);
    const mesInicio = parseInt(document.getElementById('mesInicio').value);
    const anoFim = parseInt(document.getElementById('anoFim').value);
    const mesFim = parseInt(document.getElementById('mesFim').value);

    const pdfContainer = document.getElementById('pdfContainer');
    pdfContainer.innerHTML = ''; // Limpa PDFs anteriores

    if (!matricula || isNaN(anoInicio) || isNaN(mesInicio) || isNaN(anoFim) || isNaN(mesFim)) {
        alert("Por favor, preencha todos os campos de matrícula e datas corretamente.");
        return;
    }

    // Loop para gerar os links dos PDFs dentro do intervalo especificado
    for (let ano = anoInicio; ano <= anoFim; ano++) {
        const mesInicioCorrigido = (ano === anoInicio) ? mesInicio : 1;
        const mesFimCorrigido = (ano === anoFim) ? mesFim : 12;

        for (let mes = mesInicioCorrigido; mes <= mesFimCorrigido; mes++) {
            const link = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
            criarVisualizadorPDF(link);
        }
    }
}

/**
 * Abre um contracheque para um mês específico do ano de início.
 * @param {number} mes - O número do mês a ser aberto.
 */
function abrirMes(mes) {
    const matricula = document.getElementById('matricula').value.trim();
    const ano = document.getElementById('anoInicio').value;

    if (!matricula || !ano) {
        alert("Por favor, preencha a matrícula e o ano de início.");
        return;
    }

    const link = `https://rhbahia.ba.gov.br/auditor/contracheque/file/pdf/${ano}/${mes}/1/${matricula}`;
    criarVisualizadorPDF(link);
}

/**
 * Cria a estrutura visual (div e iframe) para exibir um único PDF na tela.
 * @param {string} linkPDF - O link direto para o arquivo PDF.
 */
function criarVisualizadorPDF(linkPDF) {
    const pdfContainer = document.getElementById('pdfContainer');
    
    // Cria o elemento div principal com a classe 'pdf-item'
    const pdfItemDiv = document.createElement('div');
    pdfItemDiv.className = 'pdf-item';

    // Cria o iframe com todos os atributos necessários
    const iframe = document.createElement('iframe');
    iframe.setAttribute('webkitallowfullscreen', '');
    iframe.setAttribute('mozallowfullscreen', '');
    iframe.setAttribute('frameborder', 'no');
    iframe.width = '970px';
    iframe.height = '600px';

    // Monta a URL do visualizador PDF.js, passando o link do PDF como parâmetro
    // A função encodeURIComponent garante que a URL do PDF seja passada corretamente
    const viewerUrl = `https://rhbahia.ba.gov.br/sites/all/libraries/pdf.js/web/viewer.html?file=${encodeURIComponent(linkPDF)}`;
    iframe.src = viewerUrl;

    // ATRIBUTO CRÍTICO: Armazena o link original do PDF para uso posterior no download
    iframe.setAttribute('data-src', linkPDF);

    // Monta a estrutura
    pdfItemDiv.appendChild(iframe);
    pdfContainer.appendChild(pdfItemDiv);
}


/**
 * NOVA FUNÇÃO: Junta todos os PDFs exibidos e inicia o download de um arquivo único.
 * A função é assíncrona para lidar com as requisições de rede (fetch).
 */
async function juntarEBaixarPDFs() {
    const mergeButton = document.getElementById('mergeButton');
    const statusMessage = document.getElementById('status-message');
    
    // 1. Pega todos os iframes e extrai os links originais dos PDFs do atributo 'data-src'
    const iframes = document.querySelectorAll('#pdfContainer iframe');
    const pdfUrls = Array.from(iframes).map(iframe => iframe.getAttribute('data-src'));

    if (pdfUrls.length === 0) {
        alert("Nenhum contracheque foi gerado para baixar. Por favor, gere os PDFs primeiro.");
        return;
    }

    // 2. Desabilita o botão e informa o usuário que o processo começou
    mergeButton.disabled = true;
    mergeButton.textContent = 'Juntando...';
    statusMessage.textContent = 'Iniciando o processo...';
    
    try {
        // Importa a função PDFDocument da biblioteca pdf-lib
        const { PDFDocument } = PDFLib;
        
        // Cria um novo documento PDF em branco que será o arquivo final
        const pdfFinal = await PDFDocument.create();
        let pdfsProcessados = 0;

        // 3. Itera sobre cada URL de PDF
        for (let i = 0; i < pdfUrls.length; i++) {
            const url = pdfUrls[i];
            statusMessage.textContent = `Baixando e processando ${i + 1} de ${pdfUrls.length}...`;

            try {
                // 4. Baixa o conteúdo do PDF como um ArrayBuffer
                const response = await fetch(url);
                if (!response.ok) {
                    // Se a resposta não for OK (ex: 404 Not Found), pula para o próximo
                    console.error(`Falha ao baixar o PDF da URL: ${url} (Status: ${response.status})`);
                    continue; // Pula para o próximo PDF
                }
                const pdfBytes = await response.arrayBuffer();
                
                // 5. Carrega o PDF baixado
                const pdfIndividual = await PDFDocument.load(pdfBytes, { 
                    // Ignora erros no PDF, tornando o processo mais robusto
                    ignoreEncryption: true 
                });
                
                // 6. Copia todas as páginas do PDF individual para o nosso PDF final
                const paginasCopiadas = await pdfFinal.copyPages(pdfIndividual, pdfIndividual.getPageIndices());
                paginasCopiadas.forEach(pagina => pdfFinal.addPage(pagina));
                pdfsProcessados++;

            } catch (err) {
                console.error(`Erro ao processar o PDF da URL: ${url}`, err);
                // Continua para o próximo mesmo se um falhar
            }
        }
        
        if (pdfsProcessados === 0) {
            throw new Error("Nenhum PDF pôde ser processado. Verifique se está logado no RH Bahia e se os links são válidos.");
        }

        // 7. Salva o PDF final como um array de bytes
        statusMessage.textContent = 'Gerando o arquivo final...';
        const pdfFinalBytes = await pdfFinal.save();

        // 8. Usa a biblioteca FileSaver.js para iniciar o download
        const blob = new Blob([pdfFinalBytes], { type: 'application/pdf' });
        saveAs(blob, `contracheques-unidos-${document.getElementById('matricula').value}.pdf`);
        
        statusMessage.style.color = 'var(--cor-sucesso)';
        statusMessage.textContent = `Sucesso! ${pdfsProcessados} contracheque(s) unidos e baixados.`;

    } catch (error) {
        console.error('Ocorreu um erro geral no processo de junção dos PDFs:', error);
        statusMessage.style.color = 'var(--cor-erro)';
        statusMessage.textContent = `Erro: ${error.message}`;
    } finally {
        // 9. Reabilita o botão, independentemente de ter dado certo ou errado
        mergeButton.disabled = false;
        mergeButton.textContent = 'Juntar e Baixar Todos';
        // Reseta a cor da mensagem após alguns segundos
        setTimeout(() => {
            statusMessage.style.color = 'var(--cor-texto-claro)';
        }, 6000);
    }
}
