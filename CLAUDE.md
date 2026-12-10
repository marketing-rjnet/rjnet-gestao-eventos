# RJNet Gestão de Eventos — CLAUDE.md

## Visão Geral

Sistema de gerenciamento de eventos para a RJNet. Permite controle de eventos, estoque de materiais, captura de leads e gestão de equipe comercial.

**Stack:** React 19 + Vite 8 + Supabase (PostgreSQL + Auth) + Chart.js 4  
**Deploy:** Vercel  
**Testes:** Playwright (E2E) + Node.js (unitários)

## Documentação de Referência

@doc/architecture/SYSTEM_MAP.md

| Arquivo | Conteúdo | Quando ler |
|---------|----------|------------|
| `doc/architecture/SYSTEM_MAP.md` | **Arquitetura viva** — estrutura, fluxo de dados e restrições. Carregado automaticamente via `@import` acima. | Toda sessão (automático) |
| `doc/architecture/DECISIONS.md` | Histórico de decisões arquiteturais e técnicas com justificativas | Antes de qualquer mudança arquitetural ou de padrão |
| `doc/architecture/SUPABASE.md` | Configuração detalhada do Supabase (schema, RLS, Edge Functions) | Antes de qualquer alteração no banco ou schema |
| `doc/CHANGELOG.md` | Histórico de mudanças por versão | Consulta histórica |
| `doc/BOAS_PRATICAS.md` | **Boas práticas e dicas do sistema** — fluxo de desenvolvimento, git, preview Vercel, commits atômicos, princípios de UX | Referência geral; ao iniciar qualquer sessão de desenvolvimento |
| `doc/SEGURANCA_MODERACAO.md` | **Moderação da captação pública** — processo de remoção/denúncia para conteúdo ilegal submetido via formulário público, proteções técnicas em vigor (D-067) | Antes de alterar o formulário público ou lidar com um lead suspeito/ilegal |
| `doc/SEGURANCA_HARDENING.md` | **Hardening de segurança (painel + deploy)** — checklist de configuração externa que sustenta os controles do código: ordem de migrações, auto-cadastro off, secret `CORS_ALLOWED_ORIGINS`, padrão `revoke` em SECURITY DEFINER, bucket público (D-078, auditoria de 2026-07-17) | Antes de alterar RLS/Edge Functions/auth, ao aplicar migrações ou preparar deploy; ao criar qualquer função SECURITY DEFINER ou policy nova |
| `doc/aquisicao/AQUISICAO_ANALISE.md` | **Análise arquitetural do módulo de Landing Pages + Aquisição (D-104)** — 13 pontos: arquitetura relevante, entidades reutilizadas, integração, banco, frontend, fluxo, segurança, tracking, impactos, riscos, arquivos | Antes de mexer em Landing Pages/aquisição/tracking ou conectar uma LP nova |
| `doc/aquisicao/INTEGRACAO_LP.md` | **Guia de integração de uma LP** (D-104) — checklist de deploy (migração, Edge Functions, `CORS_ALLOWED_ORIGINS`), contrato do SDK (`data-rjnet-*`, campos do form), UTMs, WhatsApp Fase 1, diagnóstico | Ao conectar a LP Fibra ou qualquer LP futura; ao investigar tracking sem eventos |
| `doc/simulador/SIMULADOR_IMPLEMENTATION_PLAN.md` | 🗂️ **Plano ORIGINAL de implementação do Simulador** (F0–F5 implementadas, D-072/D-073) — parcialmente superado pela evolução do produto em D-074–D-077 (nota no topo do arquivo aponta as divergências); útil como histórico, não como arquitetura corrente | Consulta histórica do desenho original; para o estado atual, use a seção "Simulador" de `SYSTEM_MAP.md` |
| `doc/architecture/ARCHITECTURE_FIX_PLAN.md` | Plano de correções arquiteturais pós-auditoria (D-030) — desvios identificados e corrigidos | Antes de qualquer refatoração estrutural ou auditoria de conformidade arquitetural |
| 🗂️ `doc/architecture/historico/REFATORAÇÃO.md` | **HISTÓRICO.** Estado da refatoração original de `main.jsx` (18/18 concluídas) | Raramente — refatoração encerrada |
| `doc/lgpd/LGPD_AUDIT_AND_COMPLIANCE.md` | **Auditoria oficial de LGPD, segurança e governança** — não conformidades, matriz de dados, riscos | Antes de qualquer alteração que envolva coleta, armazenamento ou compartilhamento de dados |
| `doc/lgpd/PLANO_DE_ACAO_LGPD.md` | **Plano de ação executável** — checklist rastreável de todas as correções LGPD/segurança com status (PA-01 a PA-22) | Ao implementar qualquer correção de conformidade ou segurança |
| `doc/lgpd/RIPD.md` | PA-17/LGPD — Relatório de Impacto à Proteção de Dados Pessoais | Antes de avaliar risco de um novo tratamento de dados pessoais |
| `doc/lgpd/ROPA.md` | PA-18/LGPD — Registro de Operações de Tratamento de Dados Pessoais | Antes de mapear ou alterar um fluxo de dados pessoais |
| `doc/lgpd/POLITICA_DE_PRIVACIDADE.md` | PA-16/LGPD — Política de Privacidade RJNet Telecomunicações | Antes de alterar o texto público de privacidade ou o consentimento exibido ao titular |
| `doc/lgpd/PLANO_INCIDENTES.md` | PA-20/LGPD — Plano de Resposta a Incidentes de Dados Pessoais | Em caso de incidente/vazamento, ou antes de alterar o processo de resposta |
| `doc/lgpd/ROTEIRO_DSAR.md` | PA-15/LGPD — Procedimentos para exercício dos direitos do art. 18 da LGPD (acesso, correção, exclusão) | Ao atender uma solicitação de titular |
| `doc/lgpd/DPA_FORNECEDORES.md` | PA-14/LGPD — Registro de acordos de processamento de dados com fornecedores que recebem dados pessoais de titulares brasileiros | Antes de contratar/alterar um fornecedor que processe dados pessoais |
| `doc/lgpd/PENDENCIAS_POS_AUDITORIA.md` | Checklist de pendências pós-auditoria (gerado em 2026-06-16) — blocos técnico/organizacional/decisão especial; **contém itens ainda em aberto** (ver "Painel de Status Consolidado" — itens 🟡/🔴 — em `PLANO_DE_ACAO_LGPD.md`) — não mover para histórico enquanto isso não for resolvido | Ao planejar o fechamento das pendências organizacionais/jurídicas de LGPD |
| `doc/performance/TECHNICAL_BACKLOG.md` | **Backlog técnico de performance** — TB-001 a TB-012 priorizados (Crítico/Alto/Médio/Baixo) | Antes de qualquer sprint de performance |
| `doc/performance/PERFORMANCE_AUDIT.md` | Auditoria estática de performance — findings PA-001 a PA-NEW-001 | Referência histórica de findings |
| `doc/performance/PERFORMANCE_REVIEW.md` | Revisão/validação de cada achado de `PERFORMANCE_AUDIT.md` (confirmado/falso positivo/parcial) | Depois de `PERFORMANCE_AUDIT.md`, antes de priorizar um achado |
| `doc/performance/QUICK_WINS.md` | Quick wins de performance — QW-001 a QW-006 com status de implementação | Antes de implementar melhorias de performance |
| `doc/performance/ARCHITECTURE_TEST_SUMMARY.md` | Resumo arquitetural para testes de performance, baseado em SYSTEM_MAP/DECISIONS/SUPABASE/CLAUDE.md | Antes de preparar um cenário de teste de carga |
| `doc/performance/HOMOLOGATION_CHECKLIST.md` | Checklist de preparação do ambiente de homologação para testes de carga | Antes de executar qualquer cenário de teste |
| `doc/performance/LOAD_TEST_PLAN.md` | Plano de testes de carga — 4 cenários k6 (Normal, Pico, Crítico, Estresse) | Antes de executar testes |
| `doc/performance/LOAD_TEST_COST_ESTIMATE.md` | Estimativa de impacto e custo dos testes de carga no ambiente de homologação (Supabase Free Tier) | Antes de autorizar a execução de um cenário de teste |
| `tests/load/README.md` | Instruções de execução dos testes de carga k6 — pré-requisitos, comandos por cenário, cleanup obrigatório | Ao executar fisicamente um cenário de teste de carga |
| `doc/performance/LOAD_TEST_REPORT.md` | Template de relatório de resultados dos testes de carga — preencher após cada execução | Após cada execução de testes; ⏸️ ainda não preenchido |
| `doc/performance/HYPOTHESIS_VALIDATION.md` | Hipóteses a validar no Cenário A — template de preenchimento pós-execução | Após execução do Cenário A; ⏸️ ainda não preenchido |
| `doc/performance/PERFORMANCE_HISTORY.md` | Histórico de evolução da performance ao longo do tempo — atualizar após cada execução de testes de carga | Após cada execução de testes; ⏸️ ainda não preenchido |
| `doc/ui/UI_VERSIONS.md` | **Catálogo de versões de UI/UX** — paleta, navegação, telas, componentes, padrões de UX por versão. **V3 é a versão atual em produção** (redesign visual, 2026-06-18); V2 foi implementada por completo (22/22 etapas) e depois superada pela V3 no mesmo dia | Antes de qualquer mudança de interface; ao iniciar nova versão de UI |
| `doc/ui/UX_UI_V3_PROPOSAL.md` | Proposta de redesign visual da V3 — **versão atual em produção** | Antes de qualquer mudança visual na interface corrente |
| `doc/ui/UX_UI_V3_IMPLEMENTATION_PLAN.md` | Plano de implementação da V3 — fases de execução do redesign vigente | Antes de qualquer mudança visual na interface corrente |
| `doc/ui/UX_UI_V3_CHANGELOG.md` | Changelog de implementação da V3 — hashes git, arquivos alterados, comandos de rollback | Referência para rollback pontual de um item da V3 |
| 🗂️ `doc/ui/historico/UX_UI_V2_PROPOSAL.md` | **HISTÓRICO.** Proposta estratégica da V2 — auditoria, problemas, proposta por tela, design system, roadmap em 3 fases. Totalmente implementada e já superada pela V3; mantida como referência de diagnóstico de UX, não como pendência | Consulta histórica de diagnóstico de UX |
| 🗂️ `doc/ui/historico/UX_UI_V2_IMPLEMENTATION_PLAN.md` | **HISTÓRICO.** Plano de implementação da V2 — 22 etapas em 3 fases (A: CSS, B: reorganização, C: componentes). Status: 22/22 concluídas (ver changelog) | Consulta histórica |
| 🗂️ `doc/ui/historico/UX_UI_V2_CHANGELOG.md` | **HISTÓRICO.** Changelog de implementação da V2 — cada etapa com hash git, arquivos alterados, status e comandos de rollback. 22/22 etapas concluídas em 2026-06-18, nenhuma revertida | Consulta histórica / rollback pontual de um item específico da V2 |

---

## Estrutura do Projeto

> **Refatoração concluída** — 18/18 etapas executadas. Ver `doc/architecture/historico/REFATORAÇÃO.md`.

```
src/
├── main.jsx              # Ponto de entrada (~35 linhas) — ErrorBoundary + ReactDOM.createRoot
├── index.css             # Estilos globais (tema dark)
├── api/
│   ├── eventoApi.js      # Factory createEventoApi — CRUD de eventos (etapa 17)
│   ├── leadApi.js        # Factory createLeadApi — CRUD de leads (etapa 17)
│   ├── materialApi.js    # Factory createMaterialApi — CRUD de materiais (etapa 17)
│   ├── vendedorApi.js    # Factory createVendedorApi — CRUD de vendedores (etapa 17)
│   ├── ofertaApi.js      # Factory createOfertaApi — ofertas por serviço + registro de envio (D-057)
│   ├── equipeApi.js      # Factory createEquipeApi — CRUD de usuários Auth com RBAC (modo Supabase)
│   ├── formularioApi.js  # Factory createFormularioApi — CRUD de formulários do Form Builder (D-062)
│   ├── campoPersonalizadoApi.js # Factory createCampoPersonalizadoApi — campos personalizados reutilizáveis (D-063)
│   ├── simuladorApi.js   # Factory createSimuladorApi — campanhas do Simulador, 3 tipos oferta/demanda/quiz (D-072, D-076, D-080)
│   ├── desafioApi.js     # Factory createDesafioApi — dias/participações do Desafio RJNet — Acerte 00:03:33 (D-089)
│   └── landingPageApi.js # Factory createLandingPageApi — Landing Pages, entidade genérica de aquisição (D-104)
├── context/
│   ├── AppContext.js     # createContext — definição do AppContext (etapa 16)
│   ├── AppProvider.jsx   # Provider: orquestra estado + chama factories de API (etapas 16–17)
│   └── index.js          # Re-exports de context (etapa 16)
├── apps/
│   ├── Root.jsx          # Roteador raiz: detecta modo e dark mode (etapa 14)
│   ├── MarketingApp.jsx  # Shell do usuário marketing: navegação, tabs, dark mode (etapa 14)
│   ├── ComercialApp.jsx  # Shell do gerente comercial: Início/Eventos/Ofertas/Relatórios/Desafio(leitura), sem estoque/equipe/monitor (D-059, D-101)
│   └── VendedorApp.jsx   # Shell completo do vendedor + LeadEditInline + OfertaPickerModal (etapa 13, D-057)
├── auth/
│   ├── Login.jsx         # Formulário de login modo legado (etapa 8)
│   ├── LoginAuth.jsx     # Formulário de login Supabase + recuperação de senha (etapa 8)
│   ├── NovaSenha.jsx     # Formulário de redefinição de senha por link (etapa 8)
│   ├── RootAuth.jsx      # Roteador de auth modo Supabase (etapa 8)
│   ├── RootLegacy.jsx    # Roteador de auth modo legado (etapa 8)
│   └── index.js          # Re-exports de auth (etapa 8)
├── components/
│   ├── ui.jsx            # Icon, StatusBadge, TipoBadge, Kpi, ChartView (etapa 6)
│   ├── SyncBadge.jsx     # Indicador visual de sincronização (etapa 7)
│   ├── CronometroInput.jsx # Campo MM:SS:CC com máscara automática (dígitos preenchem da direita pra esquerda), Desafio RJNet (D-098)
│   └── modals/
│       ├── EventModal.jsx             # Modal de criação/edição de evento (etapa 9)
│       ├── MaterialModal.jsx          # Modal de criação/edição de material — modo dual via prop `material` (etapa 9, D-056)
│       ├── MaterialChecklistModal.jsx # Importação em lote: 14 itens pré-definidos, marketing only (D-053)
│       ├── OfertaModal.jsx            # Edição de oferta (imagem+copy) por serviço, marketing only (D-057)
│       └── index.js                   # Re-exports de modais (etapa 9)
├── features/
│   ├── events/
│   │   ├── Dashboard.jsx     # KPIs, gráfico de leads, próximos eventos; cards clicáveis Evento/Mês (etapa 10, D-060)
│   │   ├── EventosTab.jsx    # Lista de eventos com filtros de status (etapa 10)
│   │   ├── EventDetail.jsx   # Detalhe do evento, materiais e leads (etapa 10)
│   │   └── index.js          # Re-exports de events (etapa 10)
│   ├── inventory/
│   │   ├── EstoqueTab.jsx    # Gestão de materiais por nível de estoque (etapa 11)
│   │   └── index.js          # Re-export de inventory (etapa 11)
│   ├── offers/
│   │   ├── OfertasTab.jsx    # Lista fixa (5 serviços): oferta ativa por serviço, marketing only (D-057)
│   │   └── index.js          # Re-export de offers (D-057)
│   ├── leads/
│   │   ├── LeadsTab.jsx      # Filtros, gráfico e exportação CSV de leads; fila de distribuição com export dos leads em espera (D-085) e listas de Eventos/Meses/Leads sem vendedor em accordion (D-086, D-087) (etapa 11)
│   │   ├── MesDetail.jsx     # Detalhe do mês: leads por vendedor + tabela agrupada por dia (accordion, com horário), espelha EventDetail sem materiais (D-060, D-066, D-068)
│   │   └── index.js          # Re-export de leads (etapa 11)
│   ├── checkin/
│   │   ├── CheckinTab.jsx    # Busca de lead por CPF em evento (etapa 11)
│   │   └── index.js          # Re-export de checkin (etapa 11)
│   ├── team/
│   │   ├── EquipeTab.jsx     # Gestão de vendedores modo local (etapa 12)
│   │   ├── EquipeAuthTab.jsx # Gestão de usuários com RBAC modo Supabase (etapa 12)
│   │   └── index.js          # Re-exports de team (etapa 12)
│   ├── monitoring/
│   │   ├── MonitoringTab.jsx # Diagnóstico ao vivo: cards, feed 9 tipos, toolbar sessão ▶/■, limpar log (D-044–D-051)
│   │   └── index.js          # Re-export de monitoring (D-044)
│   ├── formularios/
│   │   ├── FormBuilderTab.jsx # CRUD de formulários + CamposPersonalizadosManager; cada formulário já gera seu próprio QR Code/link, marketing only (D-062, D-063, D-065)
│   │   └── index.js          # Re-export de formularios (D-062)
│   ├── simulador/
│   │   ├── SimuladorTab.jsx  # Campanhas do Simulador (tipos Oferta/Demanda/Quiz): CRUD + construtor de perguntas/faixas + Sorteador (só quem concluiu o quiz, D-083) + QR (UTM impresso embutido) + link, marketing only (D-072, D-075, D-076, D-080, D-083, D-084)
│   │   └── index.js          # Re-export de simulador (D-072)
│   ├── aquisicao/             # Landing Pages + Aquisição (D-104), marketing only — Fibra é só a 1ª LP
│   │   ├── AquisicaoTab.jsx        # Sub-navegação Dashboard/Landing Pages/Campanhas/Conversões + filtros reais
│   │   ├── AquisicaoDashboard.jsx  # KPIs Visitas/Leads/Conversão/WhatsApp, funil, evolução diária, cards por LP
│   │   ├── AquisicaoFunil.jsx      # Funil Visitas→Interações→Leads→Cliques WhatsApp (CSS puro)
│   │   ├── AquisicaoFiltros.jsx    # Período/LP/campanha/source/medium/vendedor/status do lead
│   │   ├── LandingPagesTab.jsx     # Lista + cadastro (LandingPageCard reaproveitado pelo dashboard)
│   │   ├── LandingPageForm.jsx     # Criar/editar LP: identidade, status, WhatsApp (número pode ficar vazio), IDs de tracking
│   │   ├── LandingPageDetail.jsx   # Visão geral/Eventos/Leads/Campanhas/Conversões/Integração (snippet)/Configurar
│   │   ├── CampanhasTab.jsx        # Tabela por UTM (source/medium/campaign/content → visitas/leads/WhatsApp)
│   │   ├── ConversoesTab.jsx       # Leads que clicaram no WhatsApp (whatsapp_click com lead_id)
│   │   └── index.js
│   └── desafio/               # Desafio RJNet — Acerte 00:03:33, gestão marketing only; comercial só leitura/export (D-089, D-098, D-101)
│       ├── DesafioTab.jsx      # Lista/criação de dias do desafio (tempo-alvo + tentativas por participante, configuráveis por dia, D-098)
│       ├── DesafioComercialTab.jsx # Versão comercial: lista de dias + Painel (estatísticas + export da planilha .xlsx), só leitura (D-101, D-105)
│       ├── DesafioDetail.jsx   # Sub-navegação de um dia: Cadastro/Ranking/Ganhadores/Prêmio/Painel/Tela de TV; `subTabs`/`initialSub` opcionais restringem pro comercial (D-101)
│       ├── DesafioCadastro.jsx    # Console do operador: cadastro (nome/telefone/prêmio/1ª tentativa) + lista "Participantes cadastrados" buscável (D-098)
│       ├── DesafioTentativas.jsx  # Bloco progressivo de tentativas de 1 participante — só mostra "+ Adicionar tentativa N" após a anterior; botão "✎" corrige uma tentativa já registrada (D-098, D-100)
│       ├── DesafioEditarParticipante.jsx # Modal de edição rápida nome/telefone sobre o id existente, preserva tentativas/prêmio/ranking (D-098)
│       ├── DesafioRanking.jsx     # Top 10 pela melhor tentativa de cada participante (D-098), coluna Prêmio do participante + Prêmio por posição (D-095)
│       ├── DesafioGanhadores.jsx  # 🏆 Ganhadores Instantâneos (melhor tentativa com acerto exato, D-098) + controle de entrega de prêmio
│       ├── DesafioPremio.jsx      # Prêmio do dia: descrição + imagem opcional, exibido só na Tela de TV (D-091)
│       ├── DesafioPremiosRanking.jsx # Prêmio por posição do ranking (1º-10º), catálogo fixo de 3 opções sem imagem, independente do prêmio geral (D-092, D-093)
│       ├── DesafioDashboard.jsx   # KPIs, últimos participantes, participantes por dia, export da planilha .xlsx organizada em Ganhadores/Ranking/Demais (D-105)
│       ├── DesafioQrLink.jsx      # QR Code + link da tela de TV (`/tv/:slug`)
│       └── index.js
├── public/
│   ├── FormularioPublico.jsx   # Página pública dinâmica do Form Builder, sem sessão (D-062, D-063)
│   ├── SimuladorPublico.jsx    # Página pública — 3 fluxos independentes (Oferta: quiz→perfil deduzido→pacote+combo; Demanda: perguntas→mensagem; Quiz: cadastro ANTES do quiz→perguntas com feedback verde/vermelho→faixa→CTA "Participar do sorteio"), captura UTM, retomada via localStorage; duplicidade bloqueada por WhatsApp no servidor, não por navegador (D-072, D-076, D-077, D-080, D-083, D-084)
│   └── DesafioPublico.jsx      # Tela pública de TV do Desafio RJNet (`/tv/:slug`) — sem sessão, tela cheia, ranking Top 10 + ganhadores em tempo real via RPC + Broadcast, animação de novo ganhador (D-089; modo claro/escuro próprio (botão discreto + `?tema=claro|escuro`, chave `rjnet-tv-theme`)
├── hooks/
│   ├── useApp.js         # Hook useApp() — wrapper de useContext(AppContext) (etapa 7)
│   ├── usePersisted.js   # Hook de sincronização de estado com localStorage/sessionStorage (etapa 15)
│   ├── useRanking.js     # Hook de polling de ranking com debounce e cleanup automático (etapa 15)
│   ├── useDesafioPainelPublico.js # Hook da tela de TV do Desafio RJNet — RPC pública + Broadcast (Supabase) ou poll leve (modo local), sem sessão (D-089)
│   └── useAquisicaoMetricas.js # Métricas de aquisição — RPC aquisicao_metricas (Supabase) ou calcularFunil() sobre localStorage (modo local) (D-104)
├── utils/
│   ├── format.js         # fmtDate, fmtDateLong, initials, label maps (etapa 1)
│   ├── masks.js          # maskCpf, maskTel, validarCpf, validarTelefone (etapa 2)
│   ├── csv.js            # exportLeadsCSV + exportLeadsSemVendedorCSV (fila de distribuição, D-085) (etapa 3)
│   ├── xlsx.js           # montarXlsx() — gerador mínimo de .xlsx sem dependência (zip STORE, faixas de seção, cabeçalho congelado) + exportDesafioPlanilha (Desafio RJNet, substitui o CSV, D-105)
│   ├── ids.js            # genId(prefix) — gerador de IDs temporários para modo local
│   └── mockData.js       # MOCK_MATERIAIS, MOCK_VENDEDORES, MOCK_EVENTOS, MOCK_LEADS (etapa 4)
└── lib/
    ├── supabase.js       # Inicialização do cliente Supabase + supabaseEnabled
    ├── mode.js           # isSupabaseMode(), getMode(), MODE — detecção centralizada de modo (etapa 18)
    ├── dataService.js    # Camada de dados (queries, auth, realtime, retry)
    ├── activityLog.js    # Buffer localStorage + Supabase Realtime broadcast canal rjnet-monitor (D-044, D-045, D-046)
    ├── crypto.js         # PA-05/LGPD: AES-GCM 256 + PBKDF2 para criptografia da fila offline
    ├── security.js       # Sanitização e XSS prevention
    ├── cache.js          # Cache em memória com TTL
    ├── localPublicSubmit.js # Fallback local (sem Supabase) para as páginas públicas (Form Builder, Simulador) — dev/teste only; `criarLeadSimuladorQuizLocal`/`concluirLeadSimuladorQuizLocal` espelham as 2 fases do quiz, `leadSimuladorQuizDuplicado` bloqueia mesmo número na campanha (D-061, D-062, D-083, D-084)
    ├── simulador.js      # Catálogo fixo PERGUNTAS_SIMULADOR + scoring (calcularPerfil/resumoPerfil) — sem imports, espelhado em Deno (D-072)
    ├── desafioCronometro.js # Domínio puro do Desafio RJNet: parse/format MM:SS:CC↔centésimos, cálculo de diferença/acerto exato — sem imports (D-089)
    ├── desafioRealtime.js   # Broadcast do painel do Desafio por dia (canal `desafio-painel-<eventId>`), mesmo idioma de activityLog.js (D-089)
    ├── aquisicao.js      # Domínio puro de Aquisição: EVENTOS_LP (taxonomia própria), INTEGRACOES_TRACKING, MAPA_EVENTOS_EXTERNOS, calcularFunil(), sanitizarTracking/normalizarWhatsapp — sem imports, espelhado no SDK e em Deno (D-104)
    └── constants.js      # Constantes globais — SYNC_STATUS, STATUS_EVENTO, NIVEL_ESTOQUE, CAMPOS_FORMULARIO (etapas 5, D-062)

public/
└── rjnet-lp.js           # SDK público das Landing Pages (Tracking Layer): sessão, UTM, eventos internos, lead, WhatsApp, adapters (interno + GTM) — embutido no <head> da LP, servido pelo CRM (D-104)

supabase/
├── schema.sql               # Schema inicial (4 tabelas + seed)
├── migracao-auth.sql        # RLS policies + integração Auth
├── protecao-dados.sql       # Soft delete
├── migracao-ofertas.sql     # Tabelas ofertas/oferta_envios + bucket Storage (D-057)
├── migracao-leads-mensais.sql  # Coluna mes_referencia + ranking_mes + retenção (D-058)
├── migracao-comercial.sql   # Papel comercial + RLS de eventos/ofertas/leads (D-059)
├── migracao-retencao.sql    # Retenção LGPD automática (PA-10)
├── migracao-qrcode.sql            # Colunas origem/qr_code_id/qr_code_label em leads + RLS ajustada (D-061)
├── migracao-qrcode-retencao.sql   # Retenção LGPD para leads sem evento/mês (D-061)
├── migracao-form-builder.sql      # Tabela formularios + RLS anon (D-062)
├── migracao-campos-personalizados.sql # Tabela campos_personalizados + RLS anon + leads.campos_extras (D-063)
├── migracao-moderacao-formulario.sql  # Coluna leads.origem_ip + índice para rate limit (D-067)
├── migracao-simulador.sql   # Tabela simuladores + colunas simulador_id/perfil_consumo/pontuacao/oferta_recomendada/cidade/utm em leads (D-072)
├── migracao-demanda.sql     # RPC demanda_por_regiao() — relatório interno de demanda por cidade/bairro (D-073)
├── migracao-simulador-perguntas.sql  # Coluna simuladores.perguntas (jsonb) — questionário próprio por campanha (D-075)
├── migracao-simulador-tipos.sql      # Migra tipo perfil_consumo/territorial → oferta/demanda + coluna mensagem_resultado (D-076)
├── migracao-simulador-quiz.sql       # 3º tipo 'quiz' + colunas simuladores.quiz_perguntas/quiz_faixas (D-080)
├── migracao-simulador-peso-oculto.sql # RPC simulador_publico() esconde peso das opções (demanda) da leitura anon; remove policy simuladores_select_publico (D-103)
├── migracao-desafio-cronometro.sql   # Tabelas timer_challenge_events/timer_challenge_entries + RPC pública timer_challenge_painel_publico (D-089)
├── migracao-desafio-remove-numero.sql # Remove timer_challenge_entries.participant_number; RPC ganha minDifferenceCentiseconds/averageCentiseconds (D-090)
├── migracao-desafio-premio.sql        # Colunas timer_challenge_events.prize_description/prize_image_path + bucket desafio-premios + RPC recriada (D-091)
├── migracao-desafio-premio-ranking.sql # Coluna timer_challenge_events.prize_ranking (jsonb, 1 prêmio por posição 1º-10º) + RPC recriada (D-092)
├── migracao-desafio-premio-ranking-fixo.sql # D-093: prêmios do ranking viram catálogo fixo de 3 opções (sem imagem) — limpa iconPath legado
├── migracao-desafio-tentativas.sql    # D-098: tabela timer_challenge_attempts (1 linha por tentativa) + timer_challenge_events.max_attempts + backfill + RPC recriada
├── migracao-desafio-ja-cliente.sql    # D-099: coluna timer_challenge_entries.ja_cliente_rjnet (mesmo campo de leads.ja_cliente_rjnet)
├── migracao-desafio-comercial-select.sql # D-101: amplia as 3 policies de SELECT do Desafio pra papel_atual() in ('marketing','comercial') — escrita continua marketing-only
├── migracao-landing-pages.sql # D-104: tabelas landing_pages/lp_sessions/lp_events + colunas leads.landing_page_id/lp_session_id + RPCs landing_page_publica (anon) e aquisicao_metricas (marketing) + retenção + seed da LP Fibra
├── seed-usuarios-teste.sql
├── config.toml              # Config local do Supabase
└── functions/
    ├── _shared/captacao.ts               # CORS, sanitização, validadores e rate limit compartilhados das portas públicas (D-072)
    ├── atualizar-email-usuario/index.ts  # Edge Function (gerenciamento de usuários)
    ├── submeter-formulario/index.ts      # Edge Function pública — submissão do Form Builder; bloqueio de link, IP e rate limit (D-062, D-063, D-067)
    ├── rastrear-lp/index.ts              # Edge Function pública — tracking das Landing Pages: sessão anônima + eventos internos (whitelist, teto por sessão, sem IP), nunca cria lead (D-104)
    ├── submeter-lp/index.ts              # Edge Function pública — lead da Landing Page no `leads` de sempre (origem='landing_page', UTM da sessão, consentimento, rate limit, dedupe 24h) + evento lead_created (D-104)
    └── submeter-simulador/index.ts       # Edge Function pública — submissão do Simulador; ramifica por tipo oferta/demanda/quiz, recalcula perfil/score/acertos no servidor; tipo quiz usa 2 fases (cadastro/conclusao) em vez de insert único, cadastro bloqueia número de WhatsApp duplicado na campanha (D-072, D-076, D-077, D-080, D-083, D-084)

tests/
├── security.test.js      # E2E: SQL injection, XSS
├── security.unit.test.js # Unit: funções de sanitização
├── lead.unit.test.js     # Unit: validação de leads
├── simulador.unit.test.js # Unit: catálogo + scoring do Simulador (importa o módulo real, D-072)
├── simulador.test.js     # E2E: wizard público do Simulador em modo local (D-072)
├── desafioCronometro.unit.test.js # Unit: parse/format do cronômetro + cálculo de diferença/acerto exato (D-089)
├── desafio.test.js       # E2E: Desafio RJNet — cadastro, ranking, ganhadores, painel, export da planilha .xlsx e tela de TV (D-089, D-105)
├── xlsx.unit.test.js     # Unit: gerador .xlsx (zip/CRC, faixas mescladas, escape XML) + linhas da planilha do Desafio (D-105)
├── aquisicao.unit.test.js # Unit: taxonomia de eventos, sanitização de tracking/WhatsApp, calcularFunil() (mesma regra da RPC) (D-104)
├── aquisicao.test.js     # E2E: tela de Aquisição em modo local + SDK rjnet-lp.js numa LP sintética com Edge Functions interceptadas (D-104)
├── comercial.test.js     # E2E: dashboard comercial
├── estoque.test.js       # E2E: inventário
├── marketing.test.js     # E2E: dashboard marketing
└── helpers/auth.js       # Helpers de autenticação para testes

data/
├── colaboradores.example.json
└── estoque.example.json
```

---

## Scripts

```bash
npm run dev          # Dev server em localhost:3000
npm run build        # Build de produção → dist/
npm run preview      # Preview do build

npm test             # E2E Playwright completo
npm run test:unit    # Testes unitários (security + lead)
npm run test:all     # Suite completa
npm run test:ui      # Playwright modo UI
npm run test:report  # Relatório HTML
npm run test:security # Testes de segurança E2E
```

---

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` e preencha:

```bash
VITE_SUPABASE_URL=        # URL do projeto Supabase
VITE_SUPABASE_ANON_KEY=   # Chave pública anon

VITE_MARKETING_USER=marketing   # Modo local (sem Supabase)
VITE_MARKETING_PASS=

TEST_MARKETING_USER=marketing   # Credenciais para testes E2E
TEST_MARKETING_PASS=
```

Sem `VITE_SUPABASE_URL`, o app usa localStorage como fallback.

---

## Banco de Dados (Supabase / PostgreSQL)

### Tabelas

| Tabela | Descrição |
|--------|-----------|
| `materiais` | Estoque de materiais promocionais |
| `eventos` | Eventos (datas, local, tipo, status, materiais JSONB) |
| `leads` | Leads capturados por vendedor, vinculados a **evento OU mês de referência** (mutuamente exclusivos — D-058) |
| `perfis` | Perfis de usuários Auth (papel: marketing/vendedor/comercial) |
| `vendedores` | Tabela legada (substituída por `perfis` no modo Auth) |
| `ofertas` | Oferta ativa por serviço (imagem+copy), `servico` como PK — máx. 5 linhas (D-057) |
| `oferta_envios` | Indicador de clique em "Enviar oferta" por lead/serviço — não é confirmação de entrega; também aceita evento OU mês (D-057, D-058) |
| `formularios` | Formulários do Form Builder — nome, slug, campos escolhidos do catálogo fixo, campos personalizados vinculados, obrigatoriedade; leitura `anon` restrita a `ativo=true` (D-062) |
| `campos_personalizados` | Catálogo de campos de texto livre reutilizáveis entre formulários, criados pelo marketing; leitura `anon` restrita a `ativo=true` (D-063) |
| `simuladores` | Campanhas do Simulador — identidade (nome, slug, tipo, agrupador); tipo `oferta` usa quiz fixo em código (sem construtor); tipo `demanda` guarda seu PRÓPRIO questionário em `perguntas` (jsonb) + `mensagem_resultado`; tipo `quiz` guarda perguntas com resposta certa em `quiz_perguntas` (jsonb) + faixas de classificação em `quiz_faixas` (jsonb), editados pelo marketing; leitura `anon` restrita a `ativo=true` (D-072, D-075, D-076, D-080) |
| `timer_challenge_events` | Desafio RJNet — Acerte 00:03:33 (D-089): dias/edições do desafio — nome, slug, `target_centiseconds` (tempo-alvo, configurável, default 333), `max_attempts` (tentativas por participante, configurável, default 3, D-098), ativo, `prize_description`/`prize_image_path`/`prize_updated_at` (prêmio do dia, D-091), `prize_ranking` (jsonb, prêmio por posição do ranking 1º-10º, D-092); sem leitura `anon` (tela pública só via RPC) |
| `timer_challenge_entries` | Desafio RJNet (D-089, D-090, D-098, D-099): representa só o PARTICIPANTE de um dia — nome/telefone (sem número identificador, removido em D-090), prêmio que está concorrendo/recebeu (`prize_type`, selecionável já no cadastro desde D-098), controle de entrega (`delivered`/`delivery_responsible`/`delivery_at`), `ja_cliente_rjnet` (mesmo campo de `leads.ja_cliente_rjnet`, só uso interno/CSV, D-099); resultado do cronômetro NÃO fica mais aqui — ver `timer_challenge_attempts` |
| `landing_pages` | D-104 — Landing Pages (entidade GENÉRICA; a LP Fibra é a primeira linha): nome, `slug` único, descrição, domínio, `servico` (enum de servicoInteresse), `status` (`ativa`/`preparacao`/`inativa`), `campanha_padrao`, WhatsApp (`whatsapp_enabled`, `whatsapp_number` — nulo até existir, `whatsapp_label`, `whatsapp_mensagem`), `tracking` jsonb (IDs públicos GTM/GA4/Ads/Meta). Sem leitura `anon` (só via RPC `landing_page_publica`) |
| `lp_sessions` | D-104 — sessão de visita anônima da LP: id UUID gerado no cliente, `landing_page_id`, `landing_page_url`, `referrer`, `utm_source/medium/campaign/term/content` (first touch), `device`; **sem IP nem user-agent**. Só Edge Function escreve; só marketing lê. Retenção 395 dias |
| `lp_events` | D-104 — eventos internos das LPs, UMA tabela pra todos os tipos (`nome` na whitelist `EVENTOS_LP`: page_view/cta_click/form_start/form_submit/lead_created/whatsapp_click), `session_id`/`lead_id` opcionais, `propriedades` jsonb curto. Só Edge Function escreve; só marketing lê |
| `timer_challenge_attempts` | Desafio RJNet (D-098): até `max_attempts` tentativas por participante — `entry_id` (FK), `event_id` (denormalizado, mesmo padrão de `leads.evento_id`), `attempt_number`, resultado (`result_display`/`result_centiseconds`), `difference_centiseconds`, `is_exact_hit` (ganhador instantâneo); "melhor tentativa" (menor diferença) calculada por `melhorTentativa()` (`src/lib/desafioCronometro.js`), replicada na RPC pública |

### Enums usados nos dados

- **status evento:** `planejado`, `ativo`, `encerrado`
- **tipo evento:** `sinalizacao`, `presenca_comercial`, `ativacao_especial`
- **temperatura lead:** `frio`, `morno`, `quente`, `convertido`
- **serviços de interesse (array):** `internet_residencial`, `internet_empresarial`, `rjnet_movel`, `streamings`, `outro` — `servicoInteresse` é `string[]` no frontend; serializado como JSON string na coluna TEXT `servico_interesse` do banco (backward-compat com string simples legada)
- **metas do vendedor:** `META_BRONZE=20`, `META_PRATA=40`, `META_OURO=60` — `META_DIARIA` é alias de `META_OURO`
- **papel perfil:** `marketing`, `vendedor`, `comercial` (D-059 — mesmo nível do marketing em eventos/ofertas/leads, sem estoque nem gestão de equipe)
- **mês de referência do lead (D-058):** `mes_referencia` é `date` com o primeiro dia do mês (ex: `2026-07-01`); `leads.evento_id`/`leads.mes_referencia` são mutuamente exclusivos (`check (num_nonnulls(evento_id, mes_referencia) <= 1)` — relaxado de `= 1` para `<= 1` em D-061, permitindo leads sem nenhum dos dois: origem QR Code/Formulário)
- **atribuição do lead (D-061, D-062, D-063, D-072, D-104):** `origem` (`evento`/`mes`/`qrcode`/`formulario`/`simulador`/`landing_page`), `qr_code_id`/`qr_code_label`, `formulario_id`, `simulador_id`, `landing_page_id`/`lp_session_id` (D-104), `bairro`/`cidade`, `campos_extras` (JSONB), `perfil_consumo`/`pontuacao`/`oferta_recomendada` (Simulador, calculados no servidor), `utm` (JSONB, atribuição de tráfego) — eixo ortogonal ao contexto operacional (evento/mês); leads de captação digital não têm `vendedor_id` até serem distribuídos pelo marketing/comercial

### RLS (Row Level Security)

- `marketing`: acesso total a todas as tabelas
- `comercial` (D-059): escreve em `eventos`, `ofertas` e `leads` no mesmo nível de `marketing` (inclusive leads de qualquer vendedor); **não** tem escrita em `materiais` (estoque) nem em `perfis` (gestão de equipe) — nessas duas, RLS continua restrita a `marketing`
- `vendedor`: leitura de todos os leads; escrita/edição apenas nos próprios leads — exige `vendedor_id is not null and vendedor_id = auth.uid()` (D-061: antes da atribuição, leads de QR Code/Formulário não têm `vendedor_id` e ficam visíveis só para marketing/comercial); regra idêntica para leads de evento ou de mês (D-058), RLS nunca depende de `evento_id`/`mes_referencia`
- `ofertas`: leitura para qualquer papel autenticado; escrita restrita a `marketing`/`comercial` (D-059)
- `oferta_envios`: leitura para marketing/vendedor; inserção pelo marketing (qualquer) ou vendedor (apenas com seu próprio `vendedor_id`)
- `formularios`/`campos_personalizados` (D-062, D-063): **primeiras policies `anon` do projeto** — leitura pública restrita a `ativo=true`, necessária para a página pública do Form Builder renderizar sem sessão; escrita restrita a `marketing`
- `landing_pages` (D-104): escrita `marketing`; leitura interna `papel_atual() is not null` (só metadado — o comercial precisa do nome da LP na fila de distribuição). `lp_sessions`/`lp_events`: leitura `marketing`, **nenhuma policy de escrita** (só as Edge Functions `rastrear-lp`/`submeter-lp` com `service_role`). Sem `anon` nas tabelas — leitura pública só pela RPC `landing_page_publica` (SECURITY DEFINER, `grant to anon`); métricas só pela RPC `aquisicao_metricas` (exige `marketing`)
- `timer_challenge_events`/`timer_challenge_entries`/`timer_challenge_attempts` (D-089, D-098, D-101): escrita restrita a `marketing` (mesmo padrão de Estoque/Equipe); leitura liberada também para `comercial` desde D-101 (só exportação — UI de `comercial` só mostra a sub-aba "Painel", sem cadastro/edição); **sem** policy `anon` — a tela pública de TV nunca lê as tabelas direto, só via a RPC `timer_challenge_painel_publico` (SECURITY DEFINER, único `grant execute ... to anon` do projeto, restrito a ranking Top 10 + ganhadores sem telefone)

### Storage

- Bucket `ofertas` (público) — imagens de oferta por serviço, path `<servico>.<ext>` (D-057). Escrita restrita a `marketing` via policies em `storage.objects`.
- Bucket `desafio-premios` (público) — imagem do prêmio por dia do Desafio, path `<event_id>.<ext>` (D-091). Escrita restrita a `marketing` via policies em `storage.objects`, mesmo padrão do bucket `ofertas`.

---

## Arquitetura

### Gerenciamento de Estado e Camada de Dados

Fonte oficial: `doc/architecture/SYSTEM_MAP.md` §2 "Arquitetura Atual" (auto-carregado no topo deste arquivo) — cobre `AppContext`/`AppProvider`/`usePersisted()`, atualizações otimistas, mapeamento camelCase↔snake_case, `withRetry()`, debounce de realtime e `AbortController`.

### Segurança

- `sanitizeText()` em todos os inputs antes de gravar no DB
- XSS prevenido por: auto-escaping do JSX + `escapeHtml()` explícito quando necessário
- SQL injection prevenido por: Supabase usa queries parametrizadas (sem concatenação)
- RLS como segunda linha de defesa
- Headers CSP, HSTS, X-Frame-Options configurados no `vercel.json`

### Performance

- Cache com TTL de 30s para rankings de eventos
- Chart.js destruído no unmount (evita memory leak)

---

## Módulos da UI

**Navegação do Marketing (D-065, D-089, D-104):** 3 botões diretos no header/bottom nav — Início, Eventos, Relatórios — e um botão "Mais" com dropdown (desktop)/bottom sheet (mobile) agrupado por categoria: **Captação** (Formulários, Simulador), **Aquisição** (Landing Pages — D-104), **Comercial** (Ofertas), **Ativação** (Desafio), **Operação** (Estoque, Check-in), **Sistema** (Equipe, Monitor). Comercial ganha um 5º botão direto "Desafio" (leitura + export, D-101), ainda sem "Mais" — Vendedor não muda.

| Tab | Papel | Funcionalidade |
|-----|-------|---------------|
| Dashboard | marketing, comercial | KPIs, gráfico de leads por serviço, alertas de estoque (leitura, mesmo para comercial) |
| Eventos | marketing, comercial | CRUD de eventos, alocação de materiais, resumo de leads por vendedor (D-059: comercial no mesmo nível do marketing) |
| Estoque | marketing | Gestão de materiais, status de disponibilidade |
| Ofertas | marketing, comercial | Oferta ativa por serviço (imagem 1080x1080 + copy), congelada para o vendedor consumir via WhatsApp (D-057, D-059) |
| Leads | marketing, comercial | Export CSV por evento e por mês de referência (D-058), export CSV dos leads em espera na fila de distribuição (D-085), listas de Eventos/Meses e Leads sem vendedor em accordion fechado por padrão (D-086, D-087), auditoria de exportação (D-059: comercial edita/exclui leads de qualquer vendedor) |
| Equipe | marketing | CRUD de vendedores/usuários (comercial não gerencia equipe — D-059) |
| Formulários | marketing | Form Builder — criação de formulários dinâmicos (catálogo fixo de campos + campos personalizados reutilizáveis); cada formulário já gera seu próprio QR Code/link para divulgação (D-062, D-063; absorve o antigo gerador de QR Code standalone, retirado em D-065) |
| Simulador | marketing | 3 tipos de campanha independentes: **Oferta** (quiz fixo de qualificação → perfil deduzido → pacote + combo de upsell, incluindo plano Móvel), **Demanda** (perguntas configuráveis com peso → mensagem de resultado personalizada) e **Quiz de Acertos** (cadastro ANTES do quiz → perguntas com resposta certa/errada e feedback verde/vermelho → faixa de classificação editável, ex: evento MotoFest → CTA explícito "Participar do sorteio") — este último ganha também um Sorteador entre quem CONCLUIU o quiz; duplicidade de cadastro bloqueada por número de WhatsApp na campanha, nunca por navegador (D-084); cada campanha gera link (tráfego pago) e QR Code (impresso, UTMs embutidos); leads chegam com perfil/pontuação/temperatura calculados no servidor e caem na fila de distribuição (D-072, D-074–D-077, D-080, D-083, D-084) |
| Desafio | marketing (gestão), comercial (leitura + export, D-101) | **Desafio RJNet — Acerte 00:03:33** (D-089, D-090, D-098): cadastro de participantes por dia/edição do desafio (nome/telefone/prêmio que está concorrendo, campo de cronômetro MM:SS:CC com máscara automática — sem "número do participante", D-090), até `maxTentativas` tentativas por participante (padrão 3, configurável por dia) sem recadastrar a pessoa — UI progressiva ("+ Adicionar tentativa N", nunca 3 espaços vazios) e classificação sempre pela MELHOR tentativa (D-098), edição rápida de nome/telefone sobre o participante existente sem duplicar registro (D-098), ranking Top 10 por menor diferença (nunca inclui acertos exatos), colunas de melhor tempo/tentativas/prêmio do participante, lista de 🏆 Ganhadores Instantâneos com controle de entrega de prêmio, sub-aba **Prêmio** com descrição + imagem opcional do prêmio do dia (streamings — Disney+/HBO Max/RJNet Play, D-091) e prêmios individuais por posição do ranking 1º-10º (catálogo fixo de 4 opções — RJNET Móvel/HBO Max/Disney+/RJNET Play, escolhida por botão, sem texto livre nem imagem, D-092/D-093/D-102), painel de estatísticas + export da planilha .xlsx já organizada em 🏆 Ganhadores → Ranking Top 10 → Demais participantes (D-105), e QR Code/link de uma tela pública de TV (`/tv/:slug`) com ranking + KPIs (participantes, ganhadores, menor diferença, média dos tempos, alvo) em tempo real, painel de Prêmio ao lado do ranking (D-091), coluna própria de prêmio por posição (texto) na tabela do ranking sempre com as 10 posições visíveis mesmo sem participante (D-092–D-094) e animação de novo ganhador; múltiplos dias 100% independentes; gestão (cadastro/ranking/prêmio/config) continua marketing-only — `comercial` só vê a sub-aba "Painel" (estatísticas + export da planilha) via `DesafioComercialTab.jsx`, D-101 |
| Monitor | marketing | Diagnóstico ao vivo (3 canais: CustomEvent/storage/Realtime) + histórico 30 dias, cards, feed 7 tipos (D-044–D-046); restrito ao marketing (D-059) |
| Landing Pages (Aquisição) | marketing | **D-104** — Campanha → LP → Visita → Lead → Clique no WhatsApp com dados reais: Dashboard (KPIs Visitas/Leads/Conversão/WhatsApp, funil de 4 etapas, evolução diária, cards por LP), cadastro/detalhe de Landing Pages (entidade genérica; Fibra é a 1ª — novas LPs sem código), Campanhas por UTM, Conversões (leads que clicaram no WhatsApp), filtros período/LP/campanha/source/medium/vendedor/status; aba "Integração" gera o snippet do SDK `rjnet-lp.js`; WhatsApp só como configuração por LP (número nasce nulo) + evento de clique — sem API nesta fase |

---

## Autenticação

Dois modos:

1. **Local:** Credenciais simples (`VITE_MARKETING_USER` / `VITE_MARKETING_PASS`), sem Supabase
2. **Supabase Auth:** Login email/senha com RBAC via RLS — recomendado para produção

---

## Setup para Produção (Supabase)

1. Executar `supabase/schema.sql` no SQL Editor do Supabase
2. Executar `supabase/migracao-auth.sql` para Auth + RLS
3. Criar primeiro usuário marketing:
   ```sql
   UPDATE perfis SET papel = 'marketing', ativo = true WHERE email = 'seu@email.com';
   ```
4. Configurar variáveis de ambiente na Vercel (Settings → Environment Variables)
5. Deploy automático ao fazer push na branch principal

---

## Testes

### E2E (Playwright)

Dois servidores configurados no `playwright.config.js`:
- `localhost:3000` — modo local (localStorage, sem Supabase)
- `localhost:3001` — modo Supabase simulado (env mocked, REST interceptado via `page.route`)

Execução sequencial (1 worker) para evitar conflitos de estado React.

### Unitários (Node.js)

```bash
node tests/security.unit.test.js  # sanitização e validação
node tests/lead.unit.test.js       # validação de leads
node tests/xlsx.unit.test.js       # gerador .xlsx e planilha organizada do Desafio (D-105)
node tests/aquisicao.unit.test.js  # taxonomia de eventos, tracking/WhatsApp e funil de aquisição (D-104)
```

---

## Deploy (Vercel)

- Build: `npm run build` → `dist/`
- Headers de segurança aplicados via `vercel.json`:
  - CSP com `connect-src` permitindo `*.supabase.co`
  - `X-Frame-Options: DENY`, HSTS, `nosniff`, `Permissions-Policy`

---

## Arquivos Críticos

| Arquivo | Linhas | Propósito |
|---------|--------|-----------|
| `src/main.jsx` | ~35 | ErrorBoundary + ponto de entrada React |
| `src/api/eventoApi.js` | ~22 | Factory CRUD de eventos (etapa 17) |
| `src/api/leadApi.js` | ~76 | Factory CRUD de leads + `obterRanking`/`obterRankingMes` (etapa 17, D-058) |
| `src/api/materialApi.js` | ~30 | Factory CRUD de materiais e materiais de evento (etapa 17) |
| `src/api/vendedorApi.js` | ~18 | Factory CRUD de vendedores (etapa 17) |
| `src/api/ofertaApi.js` | ~20 | Factory de ofertas por serviço + registro de envio (D-057) |
| `src/api/equipeApi.js` | ~29 | Factory createEquipeApi — CRUD de usuários Auth com RBAC (modo Supabase) |
| `src/api/formularioApi.js` | ~22 | Factory createFormularioApi — CRUD de formulários do Form Builder (D-062) |
| `src/api/campoPersonalizadoApi.js` | ~31 | Factory createCampoPersonalizadoApi — CRUD de campos personalizados reutilizáveis (D-063) |
| `src/api/simuladorApi.js` | ~40 | Factory createSimuladorApi — CRUD de campanhas do Simulador; semeia perguntas/mensagem pra tipo demanda, quizPerguntas/quizFaixas pra tipo quiz (D-072, D-076, D-080) |
| `src/lib/simulador.js` | ~541 | Catálogos PERGUNTAS_OFERTA (fixo), PACOTES_INTERNET/APPS_ADICIONAIS/PLANOS_MOVEL, quizPerguntasPadrao/quizFaixasPadrao/corrigirQuiz/faixaPorAcertos, perfilPorRespostasOferta/calcularPerfilDinamico/resumoPerfil — sem imports, testável standalone e espelhado em Deno (D-072, D-074, D-075, D-077, D-080) |
| `src/public/SimuladorPublico.jsx` | ~821 | Página pública — 3 fluxos independentes por tipo de campanha (Oferta: quiz→perfil deduzido→pacote+combo; Demanda: perguntas→mensagem; Quiz: cadastro ANTES do quiz→perguntas certo/errado com feedback verde/vermelho→faixa de acertos→CTA "Participar do sorteio", retomada via localStorage e "já cadastrado" por número de WhatsApp), captura de UTM, honeypot, logo centralizada e checkbox LGPD sem overflow no mobile (D-072, D-076, D-077, D-080, D-081, D-083, D-084) |
| `src/features/simulador/SimuladorTab.jsx` | ~594 | Gestão de campanhas (tipos Oferta/Demanda/Quiz): CRUD + construtor de perguntas/mensagem/faixas + Sorteador (só quem concluiu o quiz, D-083) + QR com UTM impresso embutido + link, marketing only (D-072, D-075, D-076, D-080, D-083, D-084) |
| `supabase/migracao-simulador.sql` | ~95 | Tabela simuladores + RLS anon + colunas do Simulador em leads + índices (D-072) |
| `supabase/migracao-simulador-perguntas.sql` | ~30 | Coluna simuladores.perguntas (jsonb) — questionário próprio por campanha (D-075) |
| `supabase/migracao-simulador-tipos.sql` | ~40 | Migra tipo perfil_consumo/territorial → oferta/demanda + coluna mensagem_resultado (D-076) |
| `supabase/migracao-simulador-quiz.sql` | ~45 | 3º tipo 'quiz' na constraint + colunas simuladores.quiz_perguntas/quiz_faixas (D-080) |
| `supabase/migracao-simulador-peso-oculto.sql` | ~55 | RPC `simulador_publico(slug)` (SECURITY DEFINER) esconde `peso` das opções de `perguntas` da leitura pública; remove policy `simuladores_select_publico` (D-103) |
| `supabase/functions/_shared/captacao.ts` | ~80 | Miolo compartilhado das Edge Functions públicas: CORS, sanitização, containsLink, rate limit por IP (D-072) |
| `supabase/functions/submeter-simulador/index.ts` | ~598 | Edge Function pública — ramifica por tipo (oferta: deduz perfil do quiz fixo; demanda: recalcula score das perguntas da campanha; quiz: 2 fases `cadastro`/`conclusao` em vez de insert único, guarda atômica `pontuacao is null`, cadastro recusa número de WhatsApp já cadastrado na campanha), nunca aceita perfil/score/acertos pronto do cliente, sanitiza UTM (D-072, D-076, D-077, D-080, D-083, D-084) |
| `src/lib/aquisicao.js` | ~150 | Domínio puro de Aquisição (D-104): `EVENTOS_LP` (taxonomia própria), `INTEGRACOES_TRACKING`/`MAPA_EVENTOS_EXTERNOS` (pontos de extensão GA4/Ads/Meta), `calcularFunil()` (mesma regra da RPC `aquisicao_metricas`, usada no modo local e nos testes), `sanitizarTracking`/`normalizarWhatsapp`/`montarLinkWhatsapp`/`gerarSnippetLp` — sem imports |
| `public/rjnet-lp.js` | ~280 | SDK público das Landing Pages (Tracking Layer, D-104): sessão em sessionStorage + UTM first-touch + device; config pública via RPC `landing_page_publica`; adapters (`interno` → Edge `rastrear-lp` com buffer/keepalive; `gtm` só com container configurado); `submitLead` → Edge `submeter-lp`; `whatsapp()` rastreia e abre `wa.me` com o número da LP (ou deixa o href da LP seguir); auto-bind `data-rjnet-cta`/`data-rjnet-form`/`data-rjnet-whatsapp`. Tracking nunca bloqueia a conversão |
| `src/api/landingPageApi.js` | ~50 | Factory createLandingPageApi — add/update/remove de LP com normalização de WhatsApp e tracking (D-104) |
| `src/hooks/useAquisicaoMetricas.js` | ~80 | Hook de métricas: RPC (Supabase) ou `calcularFunil()` sobre `rjnet_lp_sessions`/`rjnet_lp_events` do localStorage (modo local); `periodoPadrao()` (D-104) |
| `src/features/aquisicao/AquisicaoTab.jsx` | ~90 | Sub-navegação Dashboard/Landing Pages/Campanhas/Conversões + filtros compartilhados; métricas gerais e da LP aberta em chamadas independentes (D-104) |
| `src/features/aquisicao/LandingPageDetail.jsx` | ~230 | Detalhe de UMA LP: Visão geral (KPIs+funil), Eventos (trilha do tracking), Leads, Campanhas, Conversões, Integração (snippet + instruções + status das integrações), Configurar (form + exclusão) (D-104) |
| `supabase/migracao-landing-pages.sql` | ~330 | Tabelas `landing_pages`/`lp_sessions`/`lp_events`, colunas em `leads`, RLS (sem `anon`, sem escrita autenticada em sessão/evento), RPC `landing_page_publica` (anon) + `aquisicao_metricas` (marketing), retenção + pg_cron, seed da LP Fibra (D-104) |
| `supabase/functions/rastrear-lp/index.ts` | ~170 | Edge Function pública de tracking: LP ativa, UUID, whitelist de eventos, ≤20/req, props achatadas, teto 500/sessão, `lead_id` só se for da mesma LP, sem IP; aceita text/plain (D-104) |
| `supabase/functions/submeter-lp/index.ts` | ~190 | Edge Function pública de lead: honeypot, sanitização, `containsLink`, telefone, consentimento, rate limit por IP, UTM da sessão como fonte de verdade, dedupe 24h por telefone na LP, insert em `leads` + evento `lead_created` (D-104) |
| `src/lib/desafioCronometro.js` | ~120 | Domínio puro do Desafio RJNet — parse/format MM:SS:CC↔centésimos, `calcularResultadoDesafio()` (diferença + acerto exato), `formatarDigitosCronometro()` (máscara automática do cronômetro), `melhorTentativa()` (única fonte de verdade de qual tentativa vale, D-098), `organizarResultadoDesafio()` (separa Ganhadores/Ranking Top 10/Demais pra planilha exportada, D-105), catálogos `TIPOS_PREMIO`/`PREMIOS_POSICAO_RANKING`/`MAX_TENTATIVAS_PADRAO`; sem imports, testável standalone (D-089, D-093, D-098) |
| `src/lib/desafioRealtime.js` | ~35 | Broadcast do painel do Desafio por dia (`desafio-painel-<eventId>`), mesmo idioma de `activityLog.js`; usado pelo painel admin (emissor) e pela tela de TV anônima (receptor) (D-089) |
| `src/components/CronometroInput.jsx` | ~100 | Campo MM:SS:CC com máscara automática — dígitos preenchem da direita pra esquerda via `onKeyDown` (fallback por `onChange` nativo pra autofill/testes); reaproveitado em cadastro, tentativa nova e tempo-alvo (D-098) |
| `src/api/desafioApi.js` | ~200 | Factory createDesafioApi — CRUD de dias + cadastro do participante já com a 1ª tentativa (nome/telefone/prêmio/já-cliente) + `addDesafioTentativa` (tentativa nova sobre id existente, até `maxTentativas`) + `updateDesafioTentativa` (corrige o valor de uma tentativa já registrada, sem criar uma nova, D-100) + `updateDesafioParticipante` (edição rápida nome/telefone/já-cliente) + controle de entrega de prêmio + `saveDesafioPremio`/`saveDesafioPremiosRanking` — ambas com broadcast no `onSuccess` (D-099: faltava, Tela de TV não atualizava em modo Supabase) (D-089, D-091, D-092, D-093, D-098, D-099, D-100) |
| `src/hooks/useDesafioPainelPublico.js` | ~105 | Hook da tela de TV — RPC pública + Broadcast em modo Supabase, poll leve em modo local; detecta ganhador novo comparando com a última lista vista; espelha o prêmio do dia e a agregação por melhor tentativa no `painelLocal()` (D-089, D-091, D-098) |
| `src/public/DesafioPublico.jsx` | ~199 | Tela pública de TV (`/tv/:slug`) — sem sessão, tela cheia, ranking Top 10 (com coluna própria de prêmio por posição, texto do catálogo fixo, D-092/D-093) + painel de Prêmio geral (quando configurado) + ganhadores instantâneos + animação "Novo Ganhador" (confete, ~5s, volta sozinha) (D-089, D-091, D-092, D-093); sempre mostra as 10 posições do ranking, mesmo sem participante ainda, pra deixar claro os 3 prêmios possíveis (D-094); payload da RPC manteve o mesmo contrato após D-098, sem alteração de código |
| `src/features/desafio/DesafioTab.jsx` | ~125 | Lista/criação de dias do desafio (tempo-alvo + tentativas por participante, configuráveis por dia, campo de cronômetro com máscara automática) (D-089, D-098) |
| `src/features/desafio/DesafioDetail.jsx` | ~65 | Sub-navegação de um dia (Cadastro/Ranking/Ganhadores/Prêmio/Painel/Tela de TV); carrega participações (+ tentativas) on-demand (D-089, D-091, D-092, D-098); props opcionais `subTabs`/`initialSub` reaproveitadas pelo comercial pra restringir só ao Painel (D-101) |
| `src/features/desafio/DesafioComercialTab.jsx` | ~75 | Versão comercial (só leitura): lista os dias criados pelo marketing e abre `DesafioDetail` restrito à sub-aba "Painel" (estatísticas + export da planilha .xlsx), D-101 |
| `src/features/desafio/DesafioCadastro.jsx` | ~180 | Console do operador: cadastro (nome/telefone/prêmio/1ª tentativa via `CronometroInput`) + card "Último cadastrado" com tentativas progressivas + lista "Participantes cadastrados" buscável (nova tentativa/edição sem recadastrar) (D-089, D-090, D-098) |
| `src/features/desafio/DesafioTentativas.jsx` | ~110 | Bloco progressivo de tentativas de 1 participante — lista as já registradas, "+ Adicionar tentativa N" só até `maxTentativas`, botão "✎" por linha corrige o valor de uma tentativa já registrada sem criar uma nova (D-098, D-100) |
| `src/features/desafio/DesafioEditarParticipante.jsx` | ~55 | Modal de edição rápida nome/telefone sobre o `id` do participante existente — nunca cria registro novo, preserva tentativas/prêmio/ranking (D-098) |
| `src/features/desafio/DesafioGanhadores.jsx` | ~100 | 🏆 Ganhadores Instantâneos (participantes cuja melhor tentativa acertou exatamente, D-098) + controle de entrega de prêmio (tipo, entregue, responsável, horário) (D-089) |
| `src/features/desafio/DesafioPremio.jsx` | ~90 | Prêmio do dia: descrição (até 500 caracteres) + upload de imagem opcional (bucket `desafio-premios`), preview local via blob URL (D-091) |
| `src/features/desafio/DesafioPremiosRanking.jsx` | ~85 | Prêmios por posição do ranking (1º ao 10º), independente do prêmio geral do dia: cada posição escolhe uma de 4 opções fixas (RJNET Móvel/HBO Max/Disney+/RJNET Play) via botões, sem imagem, 1 botão salva tudo (D-092, D-093, D-102) |
| `supabase/migracao-desafio-cronometro.sql` | ~180 | Tabelas `timer_challenge_events`/`timer_challenge_entries`, RLS marketing-only, RPC pública `timer_challenge_painel_publico` (SECURITY DEFINER, `grant ... to anon`) (D-089) |
| `supabase/migracao-desafio-premio.sql` | ~120 | Colunas `prize_description`/`prize_image_path`/`prize_updated_at` em `timer_challenge_events`, bucket `desafio-premios` + policies, RPC pública recriada com o prêmio no payload (D-091) |
| `supabase/migracao-desafio-premio-ranking.sql` | ~110 | Coluna `prize_ranking` (jsonb, array de até 10 posições) em `timer_challenge_events`, RPC pública recriada de novo com `prizeRanking` no payload (D-092) |
| `supabase/migracao-desafio-premio-ranking-fixo.sql` | ~35 | D-093: limpa a chave `iconPath` legada de `prize_ranking` — prêmios do ranking viram catálogo fixo de 3 opções, sem imagem |
| `src/context/AppProvider.jsx` | ~161 | Provider: orquestra estado, efeitos e factories de API; `carregarLeadsMes` + contexto de refetch dual evento/mês (etapas 16–17, D-058) |
| `src/apps/VendedorApp.jsx` | ~884 | Shell completo do vendedor + LeadEditInline + OfertaPickerModal; seletor Evento/Atividade do Mês (etapa 13, D-057, D-058) |
| `src/apps/ComercialApp.jsx` | ~70 | Shell do gerente comercial: Início/Eventos/Ofertas/Relatórios/Desafio, sem estoque/equipe/monitor e sem gestão de Desafio (D-059, D-101); `abrirEvento` para o card de evento do Início — card de mês fica embutido no próprio `Dashboard.jsx` (D-060) |
| `src/auth/Login.jsx` | ~55 | Login modo legado (etapa 8) |
| `src/auth/LoginAuth.jsx` | ~75 | Login Supabase + recuperação de senha (etapa 8) |
| `src/auth/NovaSenha.jsx` | ~55 | Redefinição de senha por link (etapa 8) |
| `src/auth/RootAuth.jsx` | ~48 | Roteador de auth modo Supabase; 3 papéis — marketing/comercial/vendedor (etapa 8, D-059) |
| `src/auth/RootLegacy.jsx` | ~25 | Roteador de auth modo legado (etapa 8) |
| `src/components/ui.jsx` | ~80 | Componentes UI atômicos extraídos (etapa 6) |
| `src/components/SyncBadge.jsx` | ~14 | Indicador de sincronização (etapa 7) |
| `src/components/modals/EventModal.jsx` | ~90 | Modal de criação/edição de evento (etapa 9) |
| `src/components/modals/MaterialModal.jsx` | ~55 | Modal de criação/edição de material — modo dual via prop `material` (etapa 9, D-056) |
| `src/components/modals/MaterialChecklistModal.jsx` | ~100 | Importação em lote de materiais: 14 itens pré-definidos, seleção + ajuste de quantidade (D-053, marketing only) |
| `src/components/modals/OfertaModal.jsx` | ~65 | Upload de imagem (1080x1080) + copy por serviço, marketing only (D-057) |
| `src/features/offers/OfertasTab.jsx` | ~65 | Lista fixa das 5 ofertas por serviço, marketing only (D-057) |
| `src/features/events/Dashboard.jsx` | ~175 | KPIs, gráfico donut, próximos eventos; 2 hero cards clicáveis Evento/Mês via `obterRanking`/`obterRankingMes`; card de mês abre `MesDetail` embutido, sem trocar de aba (etapa 10, D-060) |
| `src/features/events/EventosTab.jsx` | ~60 | Lista de eventos com filtros (etapa 10) |
| `src/features/events/EventDetail.jsx` | ~175 | Detalhe do evento, materiais e leads (etapa 10) |
| `src/features/leads/MesDetail.jsx` | ~188 | Detalhe do mês: leads por vendedor + tabela agrupada por dia num accordion (`"Hoje"`/`"Ontem"`, dia mais recente aberto por padrão, busca expande dias com match, coluna "Horário" + leads ordenados do mais recente pro mais antigo dentro do dia), espelha `EventDetail.jsx` sem materiais (D-060, D-066, D-068) |
| `src/features/leads/LeadsTab.jsx` | ~607 | Exportação de leads por evento/mês; `FilaDistribuicao` (leads sem vendedor de QR Code/Formulário/Simulador) com export CSV dos leads em espera (D-085); listas de Eventos/Meses/Leads sem vendedor em accordion fechado por padrão, mesmo padrão visual de `MesDetail.jsx` (D-086, D-087); `DemandaPorRegiao` (relatório interno por cidade/bairro) (etapa 11, D-058, D-085, D-086, D-087) |
| `src/features/formularios/FormBuilderTab.jsx` | ~243 | CRUD de formulários + `CamposPersonalizadosManager`; cada formulário já gera seu próprio QR Code/link, marketing only (D-062, D-063, D-065) |
| `src/public/FormularioPublico.jsx` | ~242 | Página pública dinâmica do Form Builder, sem sessão, sem `AppContext` (D-062, D-063); bloqueio de link em texto livre no client (D-067); logo centralizada e checkbox LGPD sem overflow no mobile (D-081) |
| `src/lib/localPublicSubmit.js` | ~99 | Fallback local (sem Supabase) para páginas públicas, dev/teste only; `criarLeadSimuladorQuizLocal`/`concluirLeadSimuladorQuizLocal` espelham as 2 fases do quiz; `leadSimuladorQuizDuplicado` bloqueia mesmo número de WhatsApp na campanha (D-061, D-062, D-083, D-084) |
| `src/hooks/useApp.js` | ~8 | Hook de acesso ao contexto (etapa 7) |
| `src/hooks/usePersisted.js` | ~26 | Hook de persistência em localStorage/sessionStorage (etapa 15) |
| `src/hooks/useRanking.js` | ~42 | Hook de polling de ranking com debounce e cleanup; parâmetro `obterFn` opcional reaproveitado para o placar por mês (etapa 15, D-058) |
| `src/utils/format.js` | ~48 | Formatação de datas, labels e iniciais; `mesesDoAno`/`mesReferenciaLabel`/`mesAtualRef` (etapa 1, D-058, D-060) |
| `src/utils/masks.js` | ~34 | Máscaras e validadores de CPF/telefone (etapa 2) |
| `src/utils/csv.js` | ~165 | Exportação CSV de leads por evento, por mês e da fila de distribuição — `exportLeadsSemVendedorCSV` para os leads "em espera" (etapa 3, D-058, D-085) — o export do Desafio saiu daqui e virou planilha .xlsx em `src/utils/xlsx.js` (D-105) |
| `src/utils/xlsx.js` | ~265 | D-105: `montarXlsx()` — gerador mínimo de .xlsx 100% no cliente, sem dependência (zip STORE + CRC32, 1 aba, faixas de seção coloridas e mescladas, cabeçalho congelado, larguras); `exportDesafioPlanilha()` — planilha de um dia do Desafio em 3 seções (🏆 Ganhadores → Ranking Top 10 → Demais), mesmas 13 colunas do CSV anterior; sem imports, testável em Node |
| `src/utils/mockData.js` | ~57 | Dados mock para modo local (etapa 4) |
| `src/utils/ids.js` | ~2 | `genId(prefix)` — gerador de IDs temporários para modo local |
| `src/lib/constants.js` | ~29 | Constantes centralizadas (etapa 5) |
| `src/lib/mode.js` | ~10 | Detecção de modo Supabase/local centralizada (etapa 18) |
| `src/lib/dataService.js` | ~1450 | Queries Supabase, auth, realtime, retry; `exec()` com onSuccess para lead_sync_ok (D-044b); fetch/ranking por mês em paralelo ao de evento (D-058); `origem_ip` em `LEADS_COLS`/`leadFromDb`/`leadToDb` (D-067); `fetchLeadsPorSimulador` filtra `pontuacao != null` — só quem concluiu o quiz é sorteável (D-083); `db.saveDesafioPremio` — upload no bucket `desafio-premios` + UPDATE parcial (D-091); `db.saveDesafioPremiosRanking` — UPDATE parcial síncrono, catálogo fixo sem imagem (D-092, D-093); `fetchDesafioEntries` faz 2 queries em paralelo (entries + attempts) e agrupa `tentativas` por participante em memória; `db.saveDesafioAttempt` — insert de 1 tentativa (D-098); `db.updateDesafioAttempt` — UPDATE parcial só dos campos de resultado de uma tentativa já existente, nunca attempt_number/entry_id/event_id (D-100); D-104: `landingPageFromDb/ToDb`, `landing_pages` no `fetchAll`, `landing_page_id`/`lp_session_id` em `LEADS_COLS`/`leadFromDb`/`leadToDb`, `fetchLeadsQrCode` inclui `landing_page`, `fetchAquisicaoMetricas` (RPC), `fetchLpEventos`/`fetchLpSessoes`/`fetchLeadsPorLandingPage`/`fetchLpConversoes`, `db.saveLandingPage`/`removeLandingPage` |
| `src/lib/activityLog.js` | ~100 | Buffer localStorage + Supabase Realtime broadcast + receiveActivityLog (D-044, D-045, D-046) |
| `src/features/monitoring/MonitoringTab.jsx` | ~460 | Monitor: 3 listeners (CustomEvent/storage/Realtime), histórico por dia, cards com status de atividade, feed 9 tipos, perf tiers, toolbar sessão, limpar log (D-044–D-051) |
| `src/lib/security.js` | ~57 | Sanitização de inputs; `containsLink()` detecta URL em texto livre (D-067) |
| `supabase/schema.sql` | ~135 | Schema e seed |
| `supabase/migracao-auth.sql` | ~195 | RLS e Auth |
| `supabase/migracao-ofertas.sql` | ~75 | Tabelas ofertas/oferta_envios, RLS e bucket Storage (D-057) |
| `supabase/migracao-leads-mensais.sql` | ~122 | Coluna `mes_referencia`, constraint de exclusividade, RPC `ranking_mes`, retenção LGPD estendida (D-058) |
| `supabase/migracao-comercial.sql` | ~94 | Papel `comercial` + RLS de `eventos`/`ofertas`/`leads`/bucket Storage (D-059) |
| `supabase/migracao-qrcode.sql` | ~68 | Colunas `origem`/`qr_code_id`/`qr_code_label`, constraint relaxada, RLS de visibilidade (D-061) — colunas seguem ativas (compartilhadas com origem `formulario`) mesmo após D-065 retirar o gerador standalone |
| `supabase/migracao-qrcode-retencao.sql` | ~86 | Retenção LGPD para leads sem evento/mês (D-061) |
| `supabase/migracao-form-builder.sql` | ~78 | Tabela `formularios`, colunas `formulario_id`/`bairro` em `leads`, RLS `anon` (D-062) |
| `supabase/migracao-campos-personalizados.sql` | ~63 | Tabela `campos_personalizados`, colunas em `formularios`/`leads`, RLS `anon` (D-063) |
| `supabase/functions/submeter-formulario/index.ts` | ~251 | Edge Function pública — submissão do Form Builder + campos personalizados (D-062, D-063); bloqueio de link, captura de IP e rate limit (D-067) |
| `supabase/migracao-moderacao-formulario.sql` | ~40 | Coluna `leads.origem_ip` + índice para rate limit (D-067) |
| `vercel.json` | ~45 | Headers CSP e segurança (img-src ampliado para Storage, D-057); rewrite SPA para `/f/:path*` (D-062; a rewrite `/qr/:path*` foi retirada em D-065) e `/tv/:path*` (D-089); cache de 5 min + CORS `*` só para `/rjnet-lp.js` (SDK das LPs, D-104) |
| `playwright.config.js` | ~71 | Config E2E dual-server |
