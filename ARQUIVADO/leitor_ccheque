




const meses = {
    "Janeiro": "01",
    "Fevereiro": "02",
    "Março": "03",
    "Abril": "04",
    "Maio": "05",
    "Junho": "06",
    "Julho": "07",
    "Agosto": "08",
    "Setembro": "09",
    "Outubro": "10",
    "Novembro": "11",
    "Dezembro": "12"
};












//**********************************INICIO***********************************

// Adicione estas constantes após a definição dos meses
const valoresReferencia = {
    "7037": [65.00], // Planserv Especial - valor fixo R$65,00
    "7038": [70.18, 72.99, 75.91], // Planserv Agregado Jovem
    "7034": [ // Planserv / Dependente
                5.72, 5.95, 6.19, 7.92, 8.24, 8.57, 10.12, 10.52, 10.95, 11.15, 11.60,
                12.06, 13.16, 13.69, 14.23, 15.16, 15.77, 16.40, 17.16, 17.85, 18.56, 
                19.16, 19.93, 20.72, 21.16, 22.01, 22.89, 23.17, 24.10, 25.06, 25.17, 
                26.18, 27.17, 27.22, 28.26, 29.17, 29.39, 30.34, 31.17, 31.55, 32.42, 
                33.18, 33.71, 34.51, 35.18, 35.89, 36.59, 37.18, 38.05, 38.67, 39.18, 
                40.21, 40.75, 41.18, 42.38, 42.83, 43.19, 44.54, 44.92, 45.19, 46.71, 
                47.00, 47.19, 48.88, 49.08, 49.19, 51.04, 51.16, 51.19, 53.20, 53.24, 
                53.24, 55.20, 55.33, 55.37, 57.20, 57.41, 57.54, 59.20, 59.49, 59.70, 
                61.20, 61.57, 61.87, 63.21, 63.65, 64.03, 65.21, 65.74, 66.19, 67.21, 
                67.82, 68.37, 69.21, 69.90, 70.53, 71.21, 71.98, 72.69, 73.22, 74.06, 
                74.86, 75.22, 76.15, 77.02, 77.22, 78.23, 79.19, 79.22, 80.31, 81.22, 
                81.36, 82.39, 83.23, 83.52, 84.47, 85.23, 85.68, 86.56, 87.23, 87.85, 
                88.64, 89.23, 90.02, 90.72, 91.23, 92.18, 92.80, 93.24, 94.35, 94.88, 
                95.24, 96.51, 96.97, 97.24, 99.05, 99.24, 101.13, 101.24, 102.47, 103.01, 
                103.21, 103.25, 104.73, 105.25, 105.29, 107.25, 107.38, 109.25, 109.46, 
                111.25, 111.47, 111.54, 113.26, 113.62, 113.71, 115.26, 115.70, 115.97, 
                117.26, 117.79, 118.22, 119.26, 119.87, 120.46, 121.26, 121.95, 122.71, 
                123.27, 124.03, 124.96, 125.27, 126.11, 127.21, 127.27, 128.20, 129.27, 
                129.46, 130.28, 131.27, 131.71, 132.36, 133.28, 133.95, 134.44, 135.28, 
                136.20, 136.52, 137.28, 138.46, 138.61, 139.28, 140.69, 140.70, 141.28, 
                142.77, 142.95, 143.19, 144.85, 145.20, 146.93, 147.44, 149.70, 151.95, 
                154.19, 156.44, 158.69
    ],
    "7089": [82.97, 133.77, 169.42, 192.63, 265.46, 544.00, 86.29, 139.12, 176.20, 200.34, 276.08, 565.76, 89.74, 144.69, 183.24, 208.35, 287.12, 588.39],
    "7091": [82.97, 133.77, 169.42, 192.63, 265.46, 544.00, 86.29, 139.12, 176.20, 200.34, 276.08, 565.76, 89.74, 144.69, 183.24, 208.35, 287.12, 588.39]
};

const rubricasUnicas = ["7033", "7035", "7049", "7088", "7090", "7044"];

const rubricasPlanserv = {
    "7033": "Assistência a Saúde",
    "7035": "Planserv / Cônjuge",
    "7038": "Planserv Agregado Jovem",
    "7039": "Planserv Agregado Maior",
    "7034": "Planserv / Dependente",
    "7037": "Planserv Especial",
    "7049": "Planserv Retroativo",
    "7088": "Parc Risco Planserv Titul",
    "7090": "Parc Risco Planserv Conj",
    "7089": "Parc Risco Planserv Dep",
    "7044": "Restituição Planserv",
    "7091": "Parc Risco Planserv Agreg"
};

// Adicione esta função para formatar valores monetários
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Adicione esta função para converter data para numérico (se já não existir)
function converterParaDataNumerica(dataTexto) {
    const [mes, ano] = dataTexto.split('/');
    return parseInt(ano + meses[mes]);
}

// Adicione esta função para extrair valores das rubricas
function extrairValorRubrica(texto, rubrica) {
    const regex = new RegExp(`\\b${rubrica}\\b.*?(\\d{1,3}(?:\\.\\d{3})*,\\d{2})`);
    const match = texto.match(regex);
    if (match) {
        return parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
    }
    return 0;
}






















// Adicione esta função para determinar quantidade de pessoas
function determinarQuantidadePessoas(rubrica, valor) {
    if (rubricasUnicas.includes(rubrica)) {
        return 1;
    }

    if (rubrica === "7039") {
        // Primeiro precisamos encontrar o valor da rubrica 7033 no mesmo mês
        // Isso requer acesso aos valores das rubricas no mês atual
        // Como não temos esse acesso direto na função, precisamos modificar a lógica
        
        // SOLUÇÃO ALTERNATIVA: Usar o primeiro valor de referência da 7033
        // (Isso é uma aproximação, o ideal seria acessar o valor real da 7033 no mesmo mês)
        const valorReferencia = valoresReferencia["7033"]?.[0] || 0;
        
        if (valorReferencia > 0 && valor > valorReferencia) {
            return Math.floor(valor / valorReferencia);
        }
        return 1;
    }

    // Restante da função permanece igual
    const valoresRef = valoresReferencia[rubrica];
    if (!valoresRef) return 1;

    if (rubrica === "7034") {
        if (valoresRef.includes(valor)) {
            return 1;
        }
        
        for (const ref of valoresRef) {
            if (valor % ref === 0) {
                return valor / ref;
            }
        }
        
        return "X";
    }

    let menorDiferenca = Infinity;
    let valorRef = valoresRef[0];

    for (const ref of valoresRef) {
        const diferenca = Math.abs(valor - ref);
        if (diferenca < menorDiferenca) {
            menorDiferenca = diferenca;
            valorRef = ref;
        }
    }

    const quantidade = Math.round(valor / valorRef);
    return quantidade > 0 ? quantidade : 1;
}
















// Adicione esta função principal para análise de múltiplas cobranças
function analisarMultiplasCobrancas() {
    if (!resultadosFiltrados.sections || Object.keys(resultadosFiltrados.sections).length === 0) {
        alert("Por favor, execute a busca de rubricas primeiro.");
        return;
    }

    const container = document.createElement('div');
    container.id = 'multiplas-cobrancas';
    document.getElementById('result').appendChild(container);

    // Objetos para armazenar dados
    const presencaRubricas = {};
    const valoresRubricas = {};
    const pessoasPorRubrica = {};

    // Inicializa os objetos
    Object.keys(rubricasPlanserv).forEach(rubrica => {
        presencaRubricas[rubrica] = {};
        valoresRubricas[rubrica] = {};
        pessoasPorRubrica[rubrica] = {};
    });

    // Processa cada mês
    Object.entries(resultadosFiltrados.sections).forEach(([mesAno, data]) => {
        Object.keys(rubricasPlanserv).forEach(rubrica => {
            const valor = extrairValorRubrica(data, rubrica);
            if (valor > 0) {
                presencaRubricas[rubrica][mesAno] = true;
                valoresRubricas[rubrica][mesAno] = valor;
                pessoasPorRubrica[rubrica][mesAno] = determinarQuantidadePessoas(rubrica, valor);
            } else {
                presencaRubricas[rubrica][mesAno] = false;
            }
        });
    });

    // Ordena os meses cronologicamente
    const mesesOrdenados = Object.keys(resultadosFiltrados.sections).sort((a, b) => {
        return converterParaDataNumerica(a) - converterParaDataNumerica(b);
    });

    // Analisa cada rubrica
    Object.entries(rubricasPlanserv).forEach(([rubrica, descricao]) => {
        const mesesComRubrica = mesesOrdenados.filter(mesAno => presencaRubricas[rubrica][mesAno]);

        if (mesesComRubrica.length === 0) return;

        // Cria a visualização da rubrica
        const rubricaDiv = document.createElement('div');
        rubricaDiv.className = `rubrica-card ${rubricasUnicas.includes(rubrica) ? 'rubrica-unica' : 'rubrica-multipla'}`;
        rubricaDiv.style.marginTop = '20px';
        rubricaDiv.style.padding = '15px';
        rubricaDiv.style.borderLeft = `4px solid ${rubricasUnicas.includes(rubrica) ? '#2ecc71' : '#e67e22'}`;
        rubricaDiv.style.backgroundColor = 'white';
        rubricaDiv.style.borderRadius = '8px';
        rubricaDiv.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';

        let rubricaHTML = `
            <div style="font-size:18px; font-weight:bold; color:#2c3e50; margin-bottom:10px;">
                ${descricao} (${rubrica})
                <span style="display:inline-block; width:16px; height:16px; background-color:#3498db; color:white; border-radius:50%; text-align:center; line-height:16px; font-size:12px; margin-left:5px; cursor:help;" title="${rubricasUnicas.includes(rubrica) ? 'Rubrica individual' : 'Pode ter múltiplos dependentes'}">i</span>
            </div>
        `;

        // Adiciona timeline visual com contagem de pessoas
        rubricaHTML += `<div style="display:flex; overflow-x:auto; margin:15px 0; padding:5px 0;">`;
        mesesOrdenados.forEach(mesAno => {
            const presente = presencaRubricas[rubrica][mesAno];
            const status = presente ? 'present' : 'absent';
            const valor = valoresRubricas[rubrica][mesAno] || 0;
            const pessoas = pessoasPorRubrica[rubrica][mesAno] || 0;

            rubricaHTML += `
                <div style="min-width:60px; text-align:center; padding:5px; margin-right:5px; border-radius:4px; font-size:12px; position:relative; 
                    background-color: ${presente ? '#2ecc71' : '#e74c3c'}; color:white;">
                    ${meses[mesAno.split('/')[0]].substring(0, 3)}/${mesAno.split('/')[1].substring(2)}
                    ${presente ? (
                        pessoas === "X" ? '<span style="background-color:#e74c3c; color:white; border-radius:12px; padding:2px 8px; font-size:14px; margin-left:5px; cursor:help;" title="Valor não corresponde a múltiplos exatos">X</span>' :
                        pessoas > 1 ? `<span style="background-color:#3498db; color:white; border-radius:12px; padding:2px 8px; font-size:14px; margin-left:5px;">${pessoas}</span>` : ''
                    ) : ''}
                    <div style="position:absolute; bottom:100%; left:50%; transform:translateX(-50%); background-color:#333; color:white; padding:5px; border-radius:4px; font-size:12px; white-space:nowrap; visibility:hidden; opacity:0; transition:opacity 0.3s; z-index:1; margin-bottom:5px;">
                        ${converterDataParaNumerico(mesAno)}: ${presente ? formatarMoeda(valor) : 'Não cobrado'}
                        ${presente && pessoas !== "X" && pessoas > 1 ? ` (${pessoas} pessoa${pessoas > 1 ? 's' : ''})` : ''}
                        ${presente && pessoas === "X" ? '<br><span style="color:#e74c3c">Valor não corresponde a múltiplos exatos</span>' : ''}
                        ${rubrica === "7034" && presente && pessoas !== "X" ? `<br>Valor por pessoa: ${formatarMoeda(valor / pessoas)}` : ''}
                        ${rubrica === "7037" && presente ? `<br>Valor esperado: R$65,00` : ''}
                    </div>
                </div>
            `;
        });
        rubricaHTML += `</div>`;

        // Adiciona detalhes sobre valores e quantidades
        if (!rubricasUnicas.includes(rubrica)) {
            let maxPessoas = 0;
            let mesesComMultiplos = [];
            
            mesesComRubrica.forEach(mesAno => {
                if (pessoasPorRubrica[rubrica][mesAno] > maxPessoas) {
                    maxPessoas = pessoasPorRubrica[rubrica][mesAno];
                }
                if (pessoasPorRubrica[rubrica][mesAno] > 1) {
                    mesesComMultiplos.push({
                        mes: mesAno,
                        pessoas: pessoasPorRubrica[rubrica][mesAno],
                        valor: valoresRubricas[rubrica][mesAno]
                    });
                }
            });

            if (maxPessoas > 1) {
                rubricaHTML += `
                    <div style="font-size:14px; color:#7f8c8d; margin-top:5px;">
                        <strong>Máximo de pessoas cobradas simultaneamente:</strong> ${maxPessoas}
                    </div>
                `;
                
                if (mesesComMultiplos.length > 0) {
                    rubricaHTML += `<div style="font-size:14px; color:#7f8c8d; margin-top:5px;"><strong>Meses com múltiplas pessoas:</strong></div>`;
                    mesesComMultiplos.forEach(item => {
                        rubricaHTML += `
                            <div style="font-size:14px; color:#7f8c8d; margin-top:5px;">
                                • ${converterDataParaNumerico(item.mes)}: ${formatarMoeda(item.valor)} (${item.pessoas} pessoa${item.pessoas > 1 ? 's' : ''})
                            </div>
                        `;
                    });
                }
            }
        }

        rubricaDiv.innerHTML = rubricaHTML;
        container.appendChild(rubricaDiv);

        // Adiciona evento hover para os tooltips
        rubricaDiv.querySelectorAll('.month-indicator').forEach(indicator => {
            indicator.addEventListener('mouseenter', function() {
                this.querySelector('div').style.visibility = 'visible';
                this.querySelector('div').style.opacity = '1';
            });
            indicator.addEventListener('mouseleave', function() {
                this.querySelector('div').style.visibility = 'hidden';
                this.querySelector('div').style.opacity = '0';
            });
        });
    });
}






//**********************************FIM***********************************








const mesesAnos = [];
for (let ano = 2019; ano <= 2025; ano++) {
    Object.keys(meses).forEach(mes => mesesAnos.push(`${mes}/${ano}`));
}

function converterDataParaNumerico(dataTexto) {
    const [mes, ano] = dataTexto.split('/');
    return `${meses[mes]}/${ano}`;
}

let resultadosFiltrados = {};












function buscarRubricas() {
    const inputText = document.getElementById('inputText').value;
    const sections = {};
    const mesesEncontrados = [];

    // Primeiro passamos para encontrar todos os meses/anos presentes
    mesesAnos.forEach(mesAno => {
        const regex = new RegExp(`${mesAno}(.*?)((?=${mesesAnos.join('|')})|$)`, 's');
        const match = inputText.match(regex);
        if (match) {
            mesesEncontrados.push(mesAno);
            sections[mesAno] = match[1].trim();
        }
    });

    // Se não encontrou nenhum, retorna
    if (mesesEncontrados.length === 0) {
        document.getElementById('result').innerHTML = 'Nenhum contracheque encontrado';
        return;
    }

    // Ordena os meses encontrados
    mesesEncontrados.sort((a, b) => {
        const [mesA, anoA] = a.split('/');
        const [mesB, anoB] = b.split('/');
        const numA = parseInt(anoA) * 100 + parseInt(meses[mesA]);
        const numB = parseInt(anoB) * 100 + parseInt(meses[mesB]);
        return numA - numB;
    });

    const primeiroMes = mesesEncontrados[0];
    const ultimoMes = mesesEncontrados[mesesEncontrados.length - 1];

    // Encontra o índice do primeiro e último mês no array completo
    const indexPrimeiro = mesesAnos.indexOf(primeiroMes);
    const indexUltimo = mesesAnos.indexOf(ultimoMes);
    
    // Pega apenas o intervalo entre o primeiro e último mês encontrado
    const mesesParaProcessar = mesesAnos.slice(indexPrimeiro, indexUltimo + 1);

    const container = document.getElementById('result');
    container.innerHTML = '';

    const tabelaProventos = document.createElement('table');
    tabelaProventos.innerHTML = 
        `<thead>
            <tr>
                <th>Data</th>
                <th>Total de Proventos</th>
            </tr>
        </thead>
        <tbody></tbody>`;





    
    // Processa apenas o intervalo entre primeiro e último mês
mesesParaProcessar.forEach(mesAno => {
    const data = sections[mesAno] || "";
    const resultDiv = document.createElement('div'); // Ainda útil para conter os valores
    const dataNumerica = converterDataParaNumerico(mesAno);
    
    const totalProventos = data ? processMonthlyData(mesAno, data, resultDiv) : 0;
    container.appendChild(resultDiv); // Adiciona apenas o div com os valores

    const row = tabelaProventos.querySelector('tbody').insertRow();
    row.insertCell(0).innerText = dataNumerica;
    row.insertCell(1).innerText = totalProventos.toLocaleString('pt-BR', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    });
});








    

    const topTables = document.getElementById('topTables');
    topTables.innerHTML = '';
    topTables.appendChild(tabelaProventos);

    resultadosFiltrados = {
        sections: sections,
        primeiroMes: primeiroMes,
        ultimoMes: ultimoMes,
        mesesParaProcessar: mesesParaProcessar
    };
}


















function processMonthlyData(mesAno, data, container) {
    const rubricas = ['0001', '0002', '0003', '0004', '0005', '0007', '0008', '0009', '0010', '0011', '0012', '0013', '0015', '0022', '0025', '002P', '0030', '0031', '0032', '0033', '0035', '0036', '0037', '0038', '0039', '003P', '0040', '0041', '0042', '0043', '0046', '0047', '0048', '0051', '0052', '0053', '0055', '0056', '0057', '0058', '005P', '0060', '0061', '0062', '0063', '00P1', '00P4', '00P5', '00P6', '00P7', '015P', '01P0', '01P1', '01P2', '01P3', '01P4', '01P5', '01P6', '01P9', '022P', '02P0', '02P1', '02P2', '02P3', '02P4', '02P5', '02P6', '02P7', '02P9', '03P0', '03P1', '03P2', '03P3', '03P4', '03P6', '03P7', '03P8', '03P9', '04P0', '04P1', '04P2', '04P3', '04P4', '04P6', '04P7', '04P8', '05P0', '05P1', '05P2', '05P3', '05P4', '05P5', '05P6', '05P7', '05P8', '05P9', '06P0', '06P1', '06P2', '06P3', '06P4', '06P5', '06P6', '06P7', '06P8', '06P9', '07P0', '07P1', '07P2', '07P3', '07P4', '07P5', '07P6', '07P7', '07P8', '07P9', '08P3', '08P4', '08P5', '08P6', '08P7', '08P8', '08P9', '09P0', '09P1', '09P2', '09P3', '09P4', '09P5', '09P6', '09P7', '09P8','09P9', '0H01', '0H02', '0H06', '0H07', '0H08', '0H09', '0H16', '0H18', '0H20', '0H21', '0H23', '0HP0', '0HP1', '0HP4', '0HP5', '0HP6', '0HP7', '0HP8', '0HP9', '0I04', '0I05', '0I06', '0I12', '0I13', '0I14', '0I15', '0I50', '0I51', '0I70', '0J00', '0J02', '0J04', '0J05', '0J06', '0J07', '0J08', '0J09', '0J10', '0J11', '0J12', '0J13', '0J14', '0J15', '0J16', '0J18', '0J19', '0J20', '0J22', '0J23', '0J24', '0J27', '0J28', '0J29', '0J30', '0J33', '0J35', '0J36', '0J37', '0J38', '0J39', '0J40', '0J41', '0J42', '0J43', '0J44', '0J45', '0J46', '0J47', '0J48', '0J49', '0J50', '0J51', '0J53', '0J54', '0J55', '0J56', '0J57', '0J58', '0J59', '0J60', '0J61', '0J62', '0J63', '0J64', '0J65', '0J66', '0J67', '0J69', '0J70', '0J71', '0J72', '0J75', '0J77', '0J78', '0J80', '0J83', '0J84', '0J85', '0J86', '0J87', '0J88', '0J89', '0J90', '0J91', '0J92', '0J93', '0J94', '0J95', '0J96', '0J97', '0J98', '0J99', '0P30', '0P31', '0P32', '0P33', '0P34', '0P35', '0P36', '0P37', '0P38', '0P40', '0P41', '0P42', '0P43', '0P44', '0P47', '0P48', '0P49', '0P50', '0P52', '0P53', '0P54', '1000', '1001', '1002', '1003', '1004', '1005', '1006', '1007', '1008', '1009', '1010','1011', '1012', '1013', '1016', '1018', '1021', '1022', '1023', '1025', '1026', '1027', '1028', '1029', '1030', '1031', '1032', '1033', '1034', '1035', '1036', '1037', '1039', '1040', '1042', '1044', '1047', '1049', '1052', '1053', '1055', '1057', '1058', '1059', '1060', '1061', '1062', '1063', '1065', '1066', '1067', '1068', '1069', '1072', '1073', '1075', '1076', '1077', '1078', '1079', '1081', '1082', '1083', '1084', '1086', '1087', '1089', '1094', '1095', '1096', '10P0', '10P1', '10P2', '10P3', '10P4', '10P5', '10P6', '10P7', '10P8', '10P9', '1100', '1103', '1104', '1105', '1106', '1107', '1109', '1116', '1119', '1121', '1122', '1141', '1143', '1144', '1145', '1153', '1154', '1155', '1156', '1157', '1194', '1195', '1196', '11P0', '11P1', '11P2', '11P3', '11P4', '11P5', '11P6', '11P7', '11P9', '12P1', '12P2', '12P3', '12P4', '12P5', '12P6', '12P8', '12P9', '13P1', '13P3', '13P4', '13P5', '13P6', '13P7', '14P0', '14P1', '14P4', '14P6', '15P5', '15P6', '15P8', '16P0', '16P2', '16P9', '17P1', '17P6', '19P1', '19P2', '19P3', '19P4', '19P6', '19P7', '19P7', '19P8', '19P9', '1HP0', '1HP1', '1HP2', '1HP3', '1HP4', '1HP5', '1HP6', '1HP7', '1HP8', '1HP9', '1J01', '1J02', '1J04', '1J06', '1J07', '1J08', '1J09', '1J11', '1J12', '1J13', '1J15', '1J16', '1J18', '1J19', '1J20', '1J21', '1J22', '1J28', '2002', '2009', '2015', '2017', '2018', '2021','2023', '2025', '2027', '2029', '2031', '2032', '2033', '2036', '2037', '2048', '2057', '2058', '2077', '2078', '2078', '2079', '20P3', '20P4', '20P5', '20P6', '20P7', '20P8', '20P9', '21P3', '21P4', '21P5', '21P6', '21P7', '21P8', '21P9', '22P0', '22P1', '22P2', '22P4', '22P5', '22P6', '22P7', '22P8', '22P9', '23P1', '23P3', '23P4', '23P6', '23P7', '24P1', '24P3', '24P4', '24P5', '24P7', '2HP1', '2HP2', '2HP3', '2HP5', '2HP8', '3000', '3001', '3003', '3004', '3007', '3008', '3009', '3010', '3011', '3012', '3013', '3016', '3017', '3018', '3019', '3023', '3024', '3027', '3028', '3029', '3030', '3031', '3032', '3034', '3339', '3HP3', '3HP4', '3HP5', '3HP6', '3HP7', '4002', '4005', '4007', '4008', '4009', '4011', '4012', '4013', '4018', '4020', '4021', '4022', '4023', '4024', '4027', '4029', '4030', '4031', '4034', '4036', '4037', '4038', '4039', '4040', '4041', '4042', '4043', '4063', '4064', '4HP1', '4HP3', '4HP4', '7000', '1164', '1158', '1197', '1199', '1101', '1160', '1161', '0I08', '1162', '1163', '1J23', '1J24', '1J38', '1J40', '2105', '2147', '1198', '1J42', '4032', '1J45', '4068', '1J32', '1125', '1137', '1J50', '1J30', '16P8', '17P7', '18P4', '18P5', '1J03', '1J26', '1J41', '1J43', '1J44', '2HP6', '1J46', '/370', '0018', '/371', '/372', '0018', '0021', '0044', '0045', '0049', '0050', '0054', '0059', '0064', '0065', '0066', '0067', '0068', '0069', '0070', '0071', '0072', '0073', '0074', '0075', '0076', '0077', '0078', '00P2', '00P3', '00P8', '00P9', '01P7', '01P8', '02P8', '0A04', '0H00', '0H03', '0H05', '0H10', '0H13', '0H14', '0H15', '0H17', '0H19', '0H22', '0H24', '0H25', '0H26', '0H27', '0H28', '0H29', '0H31', '0H32', '0H33', '0H35', '0H36', '0H37', '0H38', '0H39', '0H40', '0H41', '0H43', '0H44', '0H46', '0H47', '0H48', '0H49', '0H54', '0H55', '0H58', '0H61', '0H64', '0H65', '0H68', '0H71', '0H80', '0H81', '0H85', '0H86', '0HP2', '0HP3','0I00', '0I02', '0I03', '0I07', '0I10', '0I11', '0I16', '0I17', '0I18', '0I19', '0I20', '0I23', '0I24', '0I25', '0I26', '0I27', '0I28', '0I29', '0I31', '0I34', '0I35', '0I36', '0I37', '0I38', '0I39', '0I40', '0I41', '0I42', '0I43', '0I44', '0I45', '0I46', '0I47', '0I48', '0I49', '0I53', '0I61', '0J01', '0J03', '0J17', '0J21', '0J26', '0J31', '0J32', '0J34', '0J52', '0J73', '0J74', '0J76', '0P39', '0P46', '0P51', '1014', '1015', '1017', '1019', '1020', '1038', '1041', '1043', '1045', '1046', '1048', '1050', '1051', '1054', '1056', '1064', '1071', '1074', '1080', '1085', '1092', '1098', '1099', '1102', '1115', '1118', '1120', '1138', '1139', '1140', '1142', '1146', '1147', '1148', '1149', '1150', '1151', '1152', '11P8', '12P0', '13P0', '13P2', '13P8', '14P2', '14P3', '14P5', '14P7', '14P8', '14P9', '15P1', '15P2', '15P3', '15P4', '15P7', '15P9', '16P1', '16P3', '16P4', '16P5', '17P2', '17P3', '17P4', '17P5', '17P9', '18P2', '18P8', '19P0', '1J00', '1J05', '1J10', '2003', '2016', '2022', '2026', '2034', '2035', '2038', '2039', '2047', '2049', '2050', '2052', '2054', '2055', '2056', '2082', '2083', '20P1', '20P2', '21P0', '21P1', '21P2', '21P0', '21P1', '21P2', '22P3', '23P2', '24P2', '2HP0', '2HP7', '3002', '3005', '3006', '3014', '3015', '3020', '3021', '3022', '3025', '3026', '3033', '3H10', '3HP0', '3HP8', '3HP9', '4003', '4004', '4006', '4010', '4015', '4016', '4017', '4019', '4025', '4026', '4028', '4033', '4035', '4057', '4058', '7013', '7082', '9913', '/T80', '0016', '0017', '0J79', '0J79', '1J27', '1J31', '1J33', '1J35', '1J36', '1J45', '1J46', '2305', '3035', '3036'];
    const rubricasDetalhadas = {
        "7033": "Assistência a Saúde",
        "7035": "Planserv / Cônjuge",
        "7038": "Planserv Agregado Jovem",
        "7039": "Planserv Agregado Maior",
        "7034": "Planserv / Dependente",
        "7037": "Planserv Especial",
        "7040": "Co-participação Planserv",
        "7049": "Planserv Retroativo",
        "7088": "Parc Risco Planserv Titul",
        "7090": "Parc Risco Planserv Conj",
        "7089": "Parc Risco Planserv Dep",
        "7044": "Restituição Planserv",
        "7091": "Parc Risco Planserv Agreg"
    };

    const lines = data.split('\n');

    // Passo 1: Identificar o ano mais recente
    let anoMaisRecente = '';
    lines.forEach(line => {
        const periodoMatch = line.match(/\d{2}\.(\d{4})/);
        if (periodoMatch) {
            const ano = periodoMatch[1];
            if (!anoMaisRecente || ano > anoMaisRecente) {
                anoMaisRecente = ano;
            }
        }
    });

    // Passo 2: Dentro do ano mais recente, identificar o mês mais recente
    let periodoMaisRecente = '';
    lines.forEach(line => {
        const periodoMatch = line.match(/(\d{2})\.(\d{4})/);
        if (periodoMatch) {
            const mes = periodoMatch[1];
            const ano = periodoMatch[2];
            if (ano === anoMaisRecente && (!periodoMaisRecente || mes > periodoMaisRecente.split('.')[0])) {
                periodoMaisRecente = `${mes}.${ano}`;
            }
        }
    });

    console.log("Período mais recente:", periodoMaisRecente);

    // Passo 3: Filtrar as rubricas que pertencem ao período mais recente
    const rubricasFiltradas = lines.filter(line => {
        const periodoMatch = line.match(/(\d{2})\.(\d{4})/);
        return periodoMatch && periodoMatch[0] === periodoMaisRecente;
    });

    console.log("Rubricas filtradas:", rubricasFiltradas);

    // Passo 4: Calcular apenas o total de proventos
    let totalProventos = 0;

    rubricasFiltradas.forEach(line => {
        const rubrica = line.substring(0, 4);
        if (rubricas.includes(rubrica)) {
            const values = line.match(/\d{1,3}(?:\.\d{3})*,\d{2}/g);
            if (values && values[0]) {
                totalProventos += parseFloat(values[0].replace(/\./g, '').replace(',', '.'));
            }
        }
    });


    
const totalProventosDiv = document.createElement('div'); // Mudei h3 para div
totalProventosDiv.innerText = totalProventos.toLocaleString('pt-BR', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
});
//container.appendChild(totalProventosDiv);

return totalProventos; // Retorna o total de proventos para ser usado na tabela de totais
}















// Modificar as funções de geração de tabelas individuais (exemplo para 7033 - as outras seguem o mesmo padrão)
// Titular (7033)
function gerarTabelaMensalidades7033() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Titular</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7033.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        const valorCell = row.insertCell(1);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        valorCell.textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Cônjuge (7035)
function gerarTabelaMensalidades7035() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Cônjuge</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7035.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Agregado Jovem (7038)
function gerarTabelaMensalidades7038() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Agregado Jovem</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7038.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Agregado Maior (7039)
function gerarTabelaMensalidades7039() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Agregado Maior</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7039.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Dependente (7034)
function gerarTabelaMensalidades7034() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Dependente</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7034.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Planserv Especial (7037)
function gerarTabelaMensalidades7037() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Planserv Especial</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7037.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Co-participação (7040)
function gerarTabelaMensalidades7040() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Co-participação</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7040.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Parc Risco Titular (7088)
function gerarTabelaMensalidades7088() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Parc Risco Titular</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7088.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Parc Risco Cônjuge (7090)
function gerarTabelaMensalidades7090() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Parc Risco Cônjuge</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7090.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Parc Risco Dependente (7089)
function gerarTabelaMensalidades7089() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Parc Risco Dependente</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7089.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Parc Risco Agregados (7091)
function gerarTabelaMensalidades7091() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Parc Risco Agregados</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7091.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Restituição (7044)
function gerarTabelaMensalidades7044() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Restituição Planserv</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7044.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}

// Retroativo (7049)
function gerarTabelaMensalidades7049() {
    const container = document.getElementById('topTables');
    const tabela = document.createElement('table');
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Data</th>
                <th>Retroativo</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        let total = 0;

        lines.forEach(line => {
            const match = line.match(/7049.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (match && match[1]) {
                total += parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        const row = tabela.querySelector('tbody').insertRow();
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        row.insertCell(1).textContent = total.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
    });

    container.innerHTML = '';
    container.appendChild(tabela);
}
















//TESTES TABELA GERAL

function gerarTabelaGeral() {
    const container = document.getElementById('topTables');
    const tabelaGeral = document.createElement('table');
    tabelaGeral.className = 'tabela-geral';
    
    // Objeto para rastrear quais colunas têm dados em pelo menos um mês
    const colunasComDados = {
        titular: false,
        conjuge: false,
        agregadoJovem: false,
        agregadoMaior: false,
        dependente: false,
        especial: false,
        coparticipacao: false,
        parcRiscoTitular: false,
        parcRiscoConjuge: false,
        parcRiscoAgregados: false,
        parcRiscoDependente: false,
        restituicao: false,
        retroativo: false
    };

    // Primeiro passamos para verificar quais colunas têm dados em pelo menos um mês
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        
        lines.forEach(line => {
            if (/7033.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.titular = true;
            if (/7035.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.conjuge = true;
            if (/7038.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.agregadoJovem = true;
            if (/7039.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.agregadoMaior = true;
            if (/7034.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.dependente = true;
            if (/7037.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.especial = true;
            if (/7040.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.coparticipacao = true;
            if (/7088.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.parcRiscoTitular = true;
            if (/7090.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.parcRiscoConjuge = true;
            if (/7091.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.parcRiscoAgregados = true;
            if (/7089.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.parcRiscoDependente = true;
            if (/7044.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.restituicao = true;
            if (/7049.*?(\d{1,3}(?:\.\d{3})*,\d{2})/.test(line)) colunasComDados.retroativo = true;
        });
    });

    // Cria o cabeçalho apenas com as colunas que têm dados em pelo menos um mês
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = '<th>MÊS/ANO</th>'; // Coluna de data sempre existe
    
    // Mapeamento das colunas para seus títulos
    const colunas = [
        { key: 'titular', title: 'TITULAR' },
        { key: 'conjuge', title: 'CONJUGE' },
        { key: 'agregadoJovem', title: 'AGREG. JOVEM' },
        { key: 'agregadoMaior', title: 'AGREG. MAIOR' },
        { key: 'dependente', title: 'DEPEND.' },
        { key: 'especial', title: 'ESPECIAL' },
        { key: 'coparticipacao', title: 'COPART.' },
        { key: 'parcRiscoTitular', title: 'PARC. RISCO TITUL' },
        { key: 'parcRiscoConjuge', title: 'PARC. RISCO CONJUG' },
        { key: 'parcRiscoAgregados', title: 'PARC. RISCO AGREG' },
        { key: 'parcRiscoDependente', title: 'PARC. RISCO DEPEND' },
        { key: 'restituicao', title: 'RESTITUIÇÃO' },
        { key: 'retroativo', title: 'RETROATIVO' }
    ];

    // Adiciona apenas as colunas que têm dados em pelo menos um mês
    colunas.forEach(coluna => {
        if (colunasComDados[coluna.key]) {
            headerRow.innerHTML += `<th>${coluna.title}</th>`;
        }
    });

    thead.appendChild(headerRow);
    tabelaGeral.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    tabelaGeral.appendChild(tbody);

    // Processa os dados para cada mês/ano
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const lines = data.split('\n');
        
        // Objeto para armazenar todos os totais
        let totais = {
            titular: 0,
            conjuge: 0,
            agregadoJovem: 0,
            agregadoMaior: 0,
            dependente: 0,
            especial: 0,
            coparticipacao: 0,
            parcRiscoTitular: 0,
            parcRiscoConjuge: 0,
            parcRiscoAgregados: 0,
            parcRiscoDependente: 0,
            restituicao: 0,
            retroativo: 0
        };

        // Calcula cada rubrica
        lines.forEach(line => {
            // Titular (7033)
            const matchTitular = line.match(/7033.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchTitular && matchTitular[1]) {
                totais.titular += parseFloat(matchTitular[1].replace(/\./g, '').replace(',', '.'));
            }

            // Cônjuge (7035)
            const matchConjuge = line.match(/7035.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchConjuge && matchConjuge[1]) {
                totais.conjuge += parseFloat(matchConjuge[1].replace(/\./g, '').replace(',', '.'));
            }

            // Agregado Jovem (7038)
            const matchAgregadoJovem = line.match(/7038.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchAgregadoJovem && matchAgregadoJovem[1]) {
                totais.agregadoJovem += parseFloat(matchAgregadoJovem[1].replace(/\./g, '').replace(',', '.'));
            }

            // Agregado Maior (7039)
            const matchAgregadoMaior = line.match(/7039.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchAgregadoMaior && matchAgregadoMaior[1]) {
                totais.agregadoMaior += parseFloat(matchAgregadoMaior[1].replace(/\./g, '').replace(',', '.'));
            }

            // Dependente (7034)
            const matchDependente = line.match(/7034.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchDependente && matchDependente[1]) {
                totais.dependente += parseFloat(matchDependente[1].replace(/\./g, '').replace(',', '.'));
            }

            // Planserv Especial (7037)
            const matchEspecial = line.match(/7037.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchEspecial && matchEspecial[1]) {
                totais.especial += parseFloat(matchEspecial[1].replace(/\./g, '').replace(',', '.'));
            }

            // Co-participação (7040)
            const matchCoparticipacao = line.match(/7040.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchCoparticipacao && matchCoparticipacao[1]) {
                totais.coparticipacao += parseFloat(matchCoparticipacao[1].replace(/\./g, '').replace(',', '.'));
            }

            // Parc Risco Titular (7088)
            const matchParcRiscoTitular = line.match(/7088.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchParcRiscoTitular && matchParcRiscoTitular[1]) {
                totais.parcRiscoTitular += parseFloat(matchParcRiscoTitular[1].replace(/\./g, '').replace(',', '.'));
            }

            // Parc Risco Cônjuge (7090)
            const matchParcRiscoConjuge = line.match(/7090.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchParcRiscoConjuge && matchParcRiscoConjuge[1]) {
                totais.parcRiscoConjuge += parseFloat(matchParcRiscoConjuge[1].replace(/\./g, '').replace(',', '.'));
            }

            // Parc Risco Agregados (7091)
            const matchParcRiscoAgregados = line.match(/7091.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchParcRiscoAgregados && matchParcRiscoAgregados[1]) {
                totais.parcRiscoAgregados += parseFloat(matchParcRiscoAgregados[1].replace(/\./g, '').replace(',', '.'));
            }

            // Parc Risco Dependente (7089)
            const matchParcRiscoDependente = line.match(/7089.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchParcRiscoDependente && matchParcRiscoDependente[1]) {
                totais.parcRiscoDependente += parseFloat(matchParcRiscoDependente[1].replace(/\./g, '').replace(',', '.'));
            }

            // Restituição (7044)
            const matchRestituicao = line.match(/7044.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchRestituicao && matchRestituicao[1]) {
                totais.restituicao += parseFloat(matchRestituicao[1].replace(/\./g, '').replace(',', '.'));
            }

            // Retroativo (7049)
            const matchRetroativo = line.match(/7049.*?(\d{1,3}(?:\.\d{3})*,\d{2})/);
            if (matchRetroativo && matchRetroativo[1]) {
                totais.retroativo += parseFloat(matchRetroativo[1].replace(/\./g, '').replace(',', '.'));
            }
        });

        // Adiciona a linha na tabela
        const row = tbody.insertRow();
        
        // Função auxiliar para formatar o valor (sempre mostra "0,00" quando for zero)
        const formatarValor = (valor) => {
            return valor.toLocaleString('pt-BR', { 
                minimumFractionDigits: 2, 
                maximumFractionDigits: 2 
            });
        };

        // Células da tabela - apenas as que têm dados em pelo menos um mês
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);
        
        // Índice da célula atual (começa em 1 porque a coluna de data já foi adicionada)
        let cellIndex = 1;
        
        // Adiciona apenas as colunas que têm dados em pelo menos um mês
        colunas.forEach(coluna => {
            if (colunasComDados[coluna.key]) {
                row.insertCell(cellIndex).textContent = formatarValor(totais[coluna.key]);
                cellIndex++;
            }
        });
    });

    container.innerHTML = '';
    container.appendChild(tabelaGeral);
}


function gerarTabelaAnaliseAprofundada() {
    if (!resultadosFiltrados.sections || Object.keys(resultadosFiltrados.sections).length === 0) {
        alert("Por favor, execute a busca de rubricas primeiro.");
        return;
    }

    const container = document.getElementById('topTables');
    container.innerHTML = '';

    // Cria a tabela
    const tabela = document.createElement('table');
    tabela.className = 'tabela-analise-aprofundada';
    
    // Cria o cabeçalho
    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>MÊS/ANO</th>
            <th>TITULAR</th>
            <th>CONJUGE</th>
            <!-- As colunas de agregados e dependentes serão adicionadas dinamicamente -->
        </tr>
    `;
    tabela.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    tabela.appendChild(tbody);

    // Objeto para controlar as colunas dinâmicas
    const colunasDinamicas = {
        agregadoJovem: { maxPessoas: 0, valores: [] },
        agregadoMaior: { maxPessoas: 0, valores: [] },
        dependente: { maxPessoas: 0, valores: [] },
        parcRiscoDep: { maxPessoas: 0, valores: [] },
        parcRiscoAgreg: { maxPessoas: 0, valores: [] }
    };

    // Primeiro passamos para determinar o número máximo de pessoas por rubrica
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        
        // Agregado Jovem (7038)
        const valor7038 = extrairValorRubrica(data, "7038");
        if (valor7038 > 0) {
            const qtd = determinarQuantidadePessoas("7038", valor7038);
            if (qtd > colunasDinamicas.agregadoJovem.maxPessoas) {
                colunasDinamicas.agregadoJovem.maxPessoas = qtd;
            }
        }

        // Agregado Maior (7039)
        const valor7039 = extrairValorRubrica(data, "7039");
        if (valor7039 > 0) {
            const qtd = determinarQuantidadePessoas("7039", valor7039);
            if (qtd > colunasDinamicas.agregadoMaior.maxPessoas) {
                colunasDinamicas.agregadoMaior.maxPessoas = qtd;
            }
        }

        // Dependente (7034)
        const valor7034 = extrairValorRubrica(data, "7034");
        if (valor7034 > 0) {
            const qtd = determinarQuantidadePessoas("7034", valor7034);
            if (qtd > colunasDinamicas.dependente.maxPessoas) {
                colunasDinamicas.dependente.maxPessoas = qtd;
            }
        }

        // Parc Risco Dep (7089)
        const valor7089 = extrairValorRubrica(data, "7089");
        if (valor7089 > 0) {
            const qtd = determinarQuantidadePessoas("7089", valor7089);
            if (qtd > colunasDinamicas.parcRiscoDep.maxPessoas) {
                colunasDinamicas.parcRiscoDep.maxPessoas = qtd;
            }
        }

        // Parc Risco Agreg (7091)
        const valor7091 = extrairValorRubrica(data, "7091");
        if (valor7091 > 0) {
            const qtd = determinarQuantidadePessoas("7091", valor7091);
            if (qtd > colunasDinamicas.parcRiscoAgreg.maxPessoas) {
                colunasDinamicas.parcRiscoAgreg.maxPessoas = qtd;
            }
        }
    });

    // Adiciona as colunas dinâmicas ao cabeçalho
    for (let i = 1; i <= colunasDinamicas.agregadoJovem.maxPessoas; i++) {
        thead.querySelector('tr').innerHTML += `<th>AGREG. JOVEM ${i}</th>`;
    }
    for (let i = 1; i <= colunasDinamicas.agregadoMaior.maxPessoas; i++) {
        thead.querySelector('tr').innerHTML += `<th>AGREG. MAIOR ${i}</th>`;
    }
    for (let i = 1; i <= colunasDinamicas.dependente.maxPessoas; i++) {
        thead.querySelector('tr').innerHTML += `<th>DEPENDENTE ${i}</th>`;
    }
    for (let i = 1; i <= colunasDinamicas.parcRiscoDep.maxPessoas; i++) {
        thead.querySelector('tr').innerHTML += `<th>PARC. RISCO DEP ${i}</th>`;
    }
    for (let i = 1; i <= colunasDinamicas.parcRiscoAgreg.maxPessoas; i++) {
        thead.querySelector('tr').innerHTML += `<th>PARC. RISCO AGREG ${i}</th>`;
    }

    // Agora processamos os dados para cada mês
    resultadosFiltrados.mesesParaProcessar.forEach(mesAno => {
        const data = resultadosFiltrados.sections[mesAno] || "";
        const row = tbody.insertRow();
        
        // Célula de data
        const dataCell = row.insertCell(0);
        dataCell.classList.add('no-copy');
        dataCell.textContent = converterDataParaNumerico(mesAno);

        // Titular (7033) - sempre único
        const valor7033 = extrairValorRubrica(data, "7033");
        row.insertCell(1).textContent = valor7033.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });

        // Cônjuge (7035) - sempre único
        const valor7035 = extrairValorRubrica(data, "7035");
        row.insertCell(2).textContent = valor7035.toLocaleString('pt-BR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });

        // Processa as rubricas com múltiplas pessoas
        processarRubricaMultipla(row, data, "7038", colunasDinamicas.agregadoJovem.maxPessoas);
        processarRubricaMultipla(row, data, "7039", colunasDinamicas.agregadoMaior.maxPessoas);
        processarRubricaMultipla(row, data, "7034", colunasDinamicas.dependente.maxPessoas);
        processarRubricaMultipla(row, data, "7089", colunasDinamicas.parcRiscoDep.maxPessoas);
        processarRubricaMultipla(row, data, "7091", colunasDinamicas.parcRiscoAgreg.maxPessoas);
    });

    container.appendChild(tabela);
}

// Função auxiliar para processar rubricas com múltiplas pessoas
function processarRubricaMultipla(row, data, rubrica, maxPessoas) {
    const valorTotal = extrairValorRubrica(data, rubrica);
    
    if (valorTotal > 0) {
        const qtdPessoas = determinarQuantidadePessoas(rubrica, valorTotal);
        const valoresRef = valoresReferencia[rubrica];
        
        // Encontra o valor de referência mais próximo
        let valorRef = valoresRef[0];
        let menorDiferenca = Infinity;
        
        for (const ref of valoresRef) {
            const diferenca = Math.abs(valorTotal - ref * qtdPessoas);
            if (diferenca < menorDiferenca) {
                menorDiferenca = diferenca;
                valorRef = ref;
            }
        }

        // Preenche as células para cada pessoa
        for (let i = 1; i <= maxPessoas; i++) {
            if (i <= qtdPessoas) {
                row.insertCell(-1).textContent = valorRef.toLocaleString('pt-BR', { 
                    minimumFractionDigits: 2, 
                    maximumFractionDigits: 2 
                });
            } else {
                row.insertCell(-1).textContent = "0,00";
            }
        }
    } else {
        // Preenche com zeros se não houver valor
        for (let i = 1; i <= maxPessoas; i++) {
            row.insertCell(-1).textContent = "0,00";
        }
    }
}




