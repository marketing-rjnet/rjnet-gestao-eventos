// D-105: gerador mínimo de planilha .xlsx (Office Open XML), 100% no
// cliente e sem dependência nova — mesmo espírito do QR Code gerado em
// <canvas>: o projeto evita lib pra algo que cabe num arquivo. CSV não
// guarda cor, mesclagem nem congelamento de cabeçalho; quando o relatório
// precisa ser lido "organizado" (seções com faixa colorida), é .xlsx.
//
// Escopo deliberadamente pequeno: 1 aba, texto/número, cabeçalho
// congelado, larguras de coluna e linhas de SEÇÃO (faixa colorida
// mesclada na largura da tabela). Sem fórmulas, datas nativas ou estilos
// por célula. O .zip é gravado sem compressão (método STORE) — válido pra
// Excel/Google Sheets/LibreOffice e suficiente pro tamanho de um relatório.
//
// Sem imports de propósito: testável standalone em Node (tests/xlsx.unit.test.js).

const MIME_XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const NS_MAIN = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const NS_REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const NS_PKG_REL = 'http://schemas.openxmlformats.org/package/2006/relationships';

// Caracteres proibidos em XML 1.0 (controle) somem; o resto é escapado.
function escaparXml(valor) {
  return String(valor)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function letraColuna(indice) {
  let n = indice + 1;
  let letra = '';
  while (n > 0) {
    const resto = (n - 1) % 26;
    letra = String.fromCharCode(65 + resto) + letra;
    n = Math.floor((n - 1) / 26);
  }
  return letra;
}

function normalizarCor(cor) {
  return ('FF' + String(cor || '000000').replace('#', '').toUpperCase()).slice(-8);
}

function celula(ref, valor, estilo) {
  const s = estilo ? ` s="${estilo}"` : '';
  if (typeof valor === 'number' && Number.isFinite(valor)) return `<c r="${ref}"${s}><v>${valor}</v></c>`;
  if (valor === null || valor === undefined || valor === '') return estilo ? `<c r="${ref}"${s}/>` : '';
  return `<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${escaparXml(valor)}</t></is></c>`;
}

// colunas: [{ titulo, largura }]
// linhas:  [{ secao: 'Título da faixa', cor: '1E8E3E' } | { valores: [...] }]
// Retorna os bytes do arquivo (Uint8Array) — quem baixa é baixarArquivo().
export function montarXlsx({ nomeAba = 'Planilha', colunas, linhas, corCabecalho = '222222' }) {
  const ultimaColuna = letraColuna(colunas.length - 1);

  // Um estilo (fonte branca em negrito + fundo sólido) por cor usada.
  const cores = [];
  const estiloPorCor = new Map();
  const registrarCor = (cor) => {
    const argb = normalizarCor(cor);
    if (!estiloPorCor.has(argb)) {
      cores.push(argb);
      estiloPorCor.set(argb, cores.length); // cellXfs[0] é o estilo padrão
    }
    return estiloPorCor.get(argb);
  };
  const estiloCabecalho = registrarCor(corCabecalho);

  const linhasXml = [];
  const mesclagens = [];

  const cabecalho = colunas.map((c, i) => celula(`${letraColuna(i)}1`, c.titulo, estiloCabecalho)).join('');
  linhasXml.push(`<row r="1">${cabecalho}</row>`);

  linhas.forEach((linha, idx) => {
    const r = idx + 2;
    if (linha.secao !== undefined) {
      const estilo = registrarCor(linha.cor);
      const celulas = colunas.map((_, i) => celula(`${letraColuna(i)}${r}`, i === 0 ? linha.secao : '', estilo)).join('');
      linhasXml.push(`<row r="${r}">${celulas}</row>`);
      if (colunas.length > 1) mesclagens.push(`A${r}:${ultimaColuna}${r}`);
      return;
    }
    const celulas = (linha.valores || []).map((v, i) => celula(`${letraColuna(i)}${r}`, v, 0)).join('');
    linhasXml.push(`<row r="${r}">${celulas}</row>`);
  });

  const cols = colunas
    .map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${c.largura || 12}" customWidth="1"/>`)
    .join('');
  const mergeXml = mesclagens.length
    ? `<mergeCells count="${mesclagens.length}">${mesclagens.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>`
    : '';

  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${NS_MAIN}" xmlns:r="${NS_REL}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${cols}</cols><sheetData>${linhasXml.join('')}</sheetData>${mergeXml}</worksheet>`;

  const fills = cores
    .map((argb) => `<fill><patternFill patternType="solid"><fgColor rgb="${argb}"/><bgColor indexed="64"/></patternFill></fill>`)
    .join('');
  const xfsCor = cores
    .map((_, i) => `<xf numFmtId="0" fontId="1" fillId="${i + 2}" borderId="0" xfId="0" applyFont="1" applyFill="1"/>`)
    .join('');
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="${NS_MAIN}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="${cores.length + 2}"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fills}</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${cores.length + 1}"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${xfsCor}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;

  const nomeSeguro = String(nomeAba).replace(/[[\]:*?/\\]/g, ' ').trim().slice(0, 31) || 'Planilha';
  const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="${NS_MAIN}" xmlns:r="${NS_REL}"><sheets><sheet name="${escaparXml(nomeSeguro)}" sheetId="1" r:id="rId1"/></sheets></workbook>`;

  const arquivos = [
    ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
    ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${NS_PKG_REL}"><Relationship Id="rId1" Type="${NS_REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', workbook],
    ['xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${NS_PKG_REL}"><Relationship Id="rId1" Type="${NS_REL}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${NS_REL}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', styles],
    ['xl/worksheets/sheet1.xml', sheet],
  ];
  return zipSemCompressao(arquivos);
}

// ── ZIP (método STORE) ────────────────────────────────────────────────
const TABELA_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = TABELA_CRC[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function zipSemCompressao(arquivos) {
  const enc = new TextEncoder();
  const agora = new Date();
  const hora = (agora.getHours() << 11) | (agora.getMinutes() << 5) | Math.floor(agora.getSeconds() / 2);
  const data = ((agora.getFullYear() - 1980) << 9) | ((agora.getMonth() + 1) << 5) | agora.getDate();

  const entradas = arquivos.map(([nome, conteudo]) => {
    const nomeBytes = enc.encode(nome);
    const dados = enc.encode(conteudo);
    return { nomeBytes, dados, crc: crc32(dados) };
  });

  const tamanhoLocal = entradas.reduce((acc, e) => acc + 30 + e.nomeBytes.length + e.dados.length, 0);
  const tamanhoCentral = entradas.reduce((acc, e) => acc + 46 + e.nomeBytes.length, 0);
  const buffer = new Uint8Array(tamanhoLocal + tamanhoCentral + 22);
  const view = new DataView(buffer.buffer);
  let p = 0;
  const u16 = (v) => { view.setUint16(p, v, true); p += 2; };
  const u32 = (v) => { view.setUint32(p, v, true); p += 4; };
  const bytes = (b) => { buffer.set(b, p); p += b.length; };

  const offsets = [];
  for (const e of entradas) {
    offsets.push(p);
    u32(0x04034b50); u16(20); u16(0x0800); u16(0); u16(hora); u16(data);
    u32(e.crc); u32(e.dados.length); u32(e.dados.length);
    u16(e.nomeBytes.length); u16(0);
    bytes(e.nomeBytes); bytes(e.dados);
  }
  const inicioCentral = p;
  entradas.forEach((e, i) => {
    u32(0x02014b50); u16(20); u16(20); u16(0x0800); u16(0); u16(hora); u16(data);
    u32(e.crc); u32(e.dados.length); u32(e.dados.length);
    u16(e.nomeBytes.length); u16(0); u16(0); u16(0); u16(0); u32(0); u32(offsets[i]);
    bytes(e.nomeBytes);
  });
  const tamanhoDiretorio = p - inicioCentral;
  u32(0x06054b50); u16(0); u16(0); u16(entradas.length); u16(entradas.length);
  u32(tamanhoDiretorio); u32(inicioCentral); u16(0);
  return buffer;
}

export function baixarXlsx(bytes, nomeArquivo) {
  const blob = new Blob([bytes], { type: MIME_XLSX });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nomeArquivo;
  a.click();
  URL.revokeObjectURL(url);
}

function slugArquivo(nome) {
  return (nome || 'dia').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^_|_$)/g, '') || 'dia';
}

// D-105 (substitui exportDesafioEntriesCSV, D-089/D-095/D-098/D-099):
// planilha de UM dia do Desafio RJNet já organizada em 3 seções —
// 🏆 Ganhadores → Ranking Top 10 → Demais participantes — no mesmo
// formato que o marketing montava à mão a partir do CSV. Sem regra de
// negócio aqui: o chamador (DesafioDashboard.jsx) resolve a melhor
// tentativa e separa as seções via organizarResultadoDesafio()
// (desafioCronometro.js); este arquivo só formata colunas e faixas.
// `premiosRanking` (opcional, desafio.premiosRanking) cruza a posição do
// Top 10 com o prêmio configurado pra ela (D-095).
// onAudit: callback opcional (async) chamado após o download com { totalRegistros }
// (colunas iguais às do CSV anterior — só a ORGANIZAÇÃO das linhas mudou)
export const COLUNAS_PLANILHA_DESAFIO = [
  { titulo: 'Nome', largura: 31 },
  { titulo: 'Telefone', largura: 17 },
  { titulo: 'Já Cliente RJNET', largura: 18 },
  { titulo: 'Melhor Resultado', largura: 17 },
  { titulo: 'Tentativas', largura: 12 },
  { titulo: 'Acerto exato?', largura: 15 },
  { titulo: 'Diferença', largura: 12 },
  { titulo: 'Posição no Ranking', largura: 20 },
  { titulo: 'Prêmio do Ranking', largura: 19 },
  { titulo: 'Prêmio', largura: 18 },
  { titulo: 'Entregue', largura: 10 },
  { titulo: 'Responsável entrega', largura: 21 },
  { titulo: 'Cadastrado em', largura: 22 },
];

export function linhasPlanilhaDesafio({ ganhadores, ranking, demais }, formatarDiferencaFn, premiosRanking, limiteRanking = 10) {
  const premioPorPosicao = new Map((premiosRanking || []).map((p) => [p.position, p.nome]));
  const linha = (e, posicao) => ({
    valores: [
      e.participantName, e.phone || '', e.jaClienteRjnet ? 'Sim' : 'Não',
      e.resultDisplay || '', e.attemptCount ?? '',
      e.isExactHit ? 'Sim' : 'Não',
      e.isExactHit || e.differenceCentiseconds == null ? '' : formatarDiferencaFn(e.differenceCentiseconds),
      posicao ? `${posicao}º` : '',
      posicao ? (premioPorPosicao.get(posicao) || '') : '',
      e.prizeType || '', e.delivered ? 'Sim' : 'Não', e.deliveryResponsible || '',
      new Date(e.criadoEm).toLocaleString('pt-BR'),
    ],
  });
  const linhas = [];
  if (ganhadores.length) {
    linhas.push({ secao: `🏆 GANHADORES — ACERTO EXATO (${ganhadores.length})`, cor: '1E8E3E' });
    ganhadores.forEach((e) => linhas.push(linha(e, null)));
  }
  if (ranking.length) {
    linhas.push({ secao: `RANKING — TOP ${limiteRanking} (${ranking.length})`, cor: '1A5FB4' });
    ranking.forEach((e, idx) => linhas.push(linha(e, idx + 1)));
  }
  if (demais.length) {
    linhas.push({ secao: `DEMAIS PARTICIPANTES (${demais.length})`, cor: '6B6B6B' });
    demais.forEach((e) => linhas.push(linha(e, null)));
  }
  return linhas;
}

export function exportDesafioPlanilha(secoes, desafioNome, formatarDiferencaFn, onAudit, premiosRanking) {
  const total = secoes.ganhadores.length + secoes.ranking.length + secoes.demais.length;
  if (total === 0) return;
  const bytes = montarXlsx({
    nomeAba: 'Resultado',
    colunas: COLUNAS_PLANILHA_DESAFIO,
    linhas: linhasPlanilhaDesafio(secoes, formatarDiferencaFn, premiosRanking),
  });
  baixarXlsx(bytes, `desafio_${slugArquivo(desafioNome)}_${new Date().toISOString().slice(0, 10)}.xlsx`);
  if (onAudit) onAudit({ totalRegistros: total });
}
