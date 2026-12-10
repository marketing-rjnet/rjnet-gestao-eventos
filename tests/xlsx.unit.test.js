/**
 * Testes unitários do gerador de planilha .xlsx (D-105) — src/utils/xlsx.js:
 * - estrutura do .zip (diretório central, CRC, arquivos obrigatórios do OOXML)
 * - cabeçalho, faixas de seção mescladas, cabeçalho congelado, escape de XML
 * - linhas da planilha do Desafio RJNet na ordem Ganhadores → Ranking → Demais
 *
 * Para rodar: node tests/xlsx.unit.test.js
 *
 * Mesmo princípio dos demais *.unit.test.js: o módulo não tem imports de
 * propósito, então importamos o arquivo REAL via data-URL ESM. O .zip é
 * gravado sem compressão (STORE), então dá pra ler o XML direto dos bytes.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

let passed = 0;
let failed = 0;

function assert(desc, cond) {
  if (cond) { console.log(`  ✓ ${desc}`); passed++; }
  else       { console.error(`  ✗ ${desc}`); failed++; }
}

// Leitor mínimo de .zip STORE — independente do gravador, pra não validar
// o código com ele mesmo.
function lerZip(bytes) {
  const buf = Buffer.from(bytes);
  const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  const total = buf.readUInt16LE(eocd + 10);
  const tamanhoCentral = buf.readUInt32LE(eocd + 12);
  const inicioCentral = buf.readUInt32LE(eocd + 16);
  const arquivos = {};
  let p = inicioCentral;
  for (let i = 0; i < total; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('assinatura do diretório central inválida');
    const metodo = buf.readUInt16LE(p + 10);
    const crc = buf.readUInt32LE(p + 16);
    const tamanho = buf.readUInt32LE(p + 24);
    const nomeLen = buf.readUInt16LE(p + 28);
    const local = buf.readUInt32LE(p + 42);
    const nome = buf.toString('utf8', p + 46, p + 46 + nomeLen);
    if (buf.readUInt32LE(local) !== 0x04034b50) throw new Error('assinatura de cabeçalho local inválida');
    const inicioDados = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const dados = buf.subarray(inicioDados, inicioDados + tamanho);
    arquivos[nome] = { metodo, crcOk: zlib.crc32(dados) === crc, texto: dados.toString('utf8') };
    p += 46 + nomeLen;
  }
  return { arquivos, tamanhoCentralOk: p - inicioCentral === tamanhoCentral, fimOk: eocd + 22 === buf.length };
}

(async () => {
  const src = fs.readFileSync(path.join(__dirname, '../src/utils/xlsx.js'), 'utf8');
  const { montarXlsx, linhasPlanilhaDesafio, COLUNAS_PLANILHA_DESAFIO } =
    await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));

  console.log('montarXlsx — pacote .zip válido');
  const bytes = montarXlsx({
    nomeAba: 'Resultado',
    colunas: [{ titulo: 'Nome', largura: 30 }, { titulo: 'Qtd', largura: 10 }, { titulo: 'Obs' }],
    linhas: [
      { secao: '🏆 GANHADORES (1)', cor: '1E8E3E' },
      { valores: ['Ana & <Bia> "Teste"', 2, ''] },
      { secao: 'DEMAIS (1)', cor: '#6b6b6b' },
      { valores: ['João\u0007', 0, 'ok'] },
    ],
  });
  assert('começa com assinatura PK', bytes[0] === 0x50 && bytes[1] === 0x4b);
  const zip = lerZip(bytes);
  const obrigatorios = ['[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/_rels/workbook.xml.rels', 'xl/styles.xml', 'xl/worksheets/sheet1.xml'];
  assert('contém os 6 arquivos do pacote OOXML', obrigatorios.every((n) => zip.arquivos[n]));
  assert('todos sem compressão (STORE) e com CRC32 correto', Object.values(zip.arquivos).every((a) => a.metodo === 0 && a.crcOk));
  assert('tamanho do diretório central declarado bate com o real', zip.tamanhoCentralOk);
  assert('registro final (EOCD) termina exatamente no fim do arquivo', zip.fimOk);

  console.log('\nmontarXlsx — conteúdo da aba');
  const sheet = zip.arquivos['xl/worksheets/sheet1.xml'].texto;
  assert('cabeçalho na linha 1', sheet.includes('<c r="A1" s="1" t="inlineStr"><is><t xml:space="preserve">Nome</t>'));
  assert('cabeçalho congelado (pane ySplit=1)', sheet.includes('<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>'));
  assert('faixas de seção mescladas na largura da tabela', sheet.includes('<mergeCell ref="A2:C2"/>') && sheet.includes('<mergeCell ref="A4:C4"/>'));
  assert('texto com & < > " escapado', sheet.includes('Ana &amp; &lt;Bia&gt; &quot;Teste&quot;'));
  assert('caractere de controle removido (XML 1.0 válido)', sheet.includes('>João<') && !sheet.includes('\u0007'));
  assert('número gravado como número (sem "número armazenado como texto")', sheet.includes('<c r="B3"><v>2</v></c>'));
  assert('largura de coluna aplicada', sheet.includes('<col min="1" max="1" width="30" customWidth="1"/>'));
  const styles = zip.arquivos['xl/styles.xml'].texto;
  assert('cor da faixa aceita com ou sem # (normalizada pra ARGB)', styles.includes('FF1E8E3E') && styles.includes('FF6B6B6B') && styles.includes('FF222222'));
  assert('nome da aba no workbook', zip.arquivos['xl/workbook.xml'].texto.includes('<sheet name="Resultado"'));

  console.log('\nlinhasPlanilhaDesafio — 3 seções na ordem certa (D-105)');
  const base = { phone: '(24) 99999-0000', jaClienteRjnet: false, attemptCount: 2, criadoEm: '2026-12-05T16:00:00-03:00' };
  const secoes = {
    ganhadores: [{ ...base, id: 'g', participantName: 'Ganhador', resultDisplay: '00:03:33', isExactHit: true, differenceCentiseconds: 0 }],
    ranking: [{ ...base, id: 'r', participantName: 'Primeiro', resultDisplay: '00:03:34', isExactHit: false, differenceCentiseconds: 1 }],
    demais: [{ ...base, id: 'd', participantName: 'Outro', resultDisplay: '00:04:00', isExactHit: false, differenceCentiseconds: 27 }],
  };
  const fmt = (c) => `dif-${c}`;
  const linhas = linhasPlanilhaDesafio(secoes, fmt, [{ position: 1, nome: 'HBO Max' }]);
  assert('ordem: faixa ganhadores, ganhador, faixa ranking, 1º, faixa demais, resto',
    linhas.map((l) => l.secao || l.valores[0]).join(' | ') ===
    '🏆 GANHADORES — ACERTO EXATO (1) | Ganhador | RANKING — TOP 10 (1) | Primeiro | DEMAIS PARTICIPANTES (1) | Outro');
  assert('cada linha de participante tem as 13 colunas do cabeçalho', linhas.filter((l) => l.valores).every((l) => l.valores.length === COLUNAS_PLANILHA_DESAFIO.length));
  assert('ganhador sem diferença e sem posição', linhas[1].valores[6] === '' && linhas[1].valores[7] === '');
  assert('1º do ranking com posição e prêmio da posição', linhas[3].valores[7] === '1º' && linhas[3].valores[8] === 'HBO Max');
  assert('diferença formatada pelo chamador', linhas[3].valores[6] === 'dif-1');
  assert('demais sem posição no ranking', linhas[5].valores[7] === '' && linhas[5].valores[8] === '');
  const soDemais = linhasPlanilhaDesafio({ ganhadores: [], ranking: [], demais: secoes.demais }, fmt, []);
  assert('seção vazia não gera faixa', soDemais.length === 2 && soDemais[0].secao === 'DEMAIS PARTICIPANTES (1)');

  console.log(`\n${passed} passaram, ${failed} falharam`);
  if (failed > 0) process.exit(1);
})();
