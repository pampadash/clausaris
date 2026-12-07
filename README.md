# Atualização 0.11.0 — navegação jurídica e entradas

Links do rodapé e das páginas jurídicas apontam para HTML explícito, com base relativa. Entradas pontuais fade-up + blur de 520 ms em cartões, registros, cláusulas, rodapé, campos agrupados e seções jurídicas; sem animar o palco da hero, painéis de rolagem ou prévia documental. Movimento reduzido e foco respeitados. `npm run validate` agora verifica também os artefatos estáticos do build. As minutas continuam não vigentes.

# Atualização 0.10.0 — modelo documental aprovado

PDF V2 implementado como definição candidata; qualificação e local/data de formalização opcionais. V1 preservado para registros anteriores. Páginas legais são minutas não vigentes; publicação bloqueada por `npm run check:release`. Ver [modelo V2](docs/MODELO-PDF-V2.md) e [publicação](docs/PUBLICACAO.md). Build e PDF efetivo pendentes de homologação. Estética 0.9.0 preservada.

# CLAUSARIS — CONTRATOS E DOCUMENTOS

Prévia de desenvolvimento 0.11.0. Composição documental local, biblioteca de 40 minutas e guia educativo. React, TypeScript, Vite e IndexedDB. Sem backend, conta ou serviço pago. Código proprietário; não publicar esta prévia. Os modelos são minutas sem revisão jurídica profissional.

## Visualizar no Windows

Node 24 e npm. Extraia o ZIP em pasta independente. No PowerShell, dentro da pasta que contém `package.json`:

```powershell
npm install --no-audit --no-fund
npm run validate
npm run dev
```

Abra a URL indicada pelo Vite (normalmente `http://127.0.0.1:5173/`). Use somente dados fictícios. A primeira instalação gera `package-lock.json`; revisar e versionar antes de utilizar `npm ci` e CI. O download PDF usa pdfmake sob demanda, com definição V2 candidata para novas emissões e V1 para registros anteriores. A impressão é alternativa. Homologação da renderização real permanece pendente. Para reaproveitar dados de prévias anteriores, exportar backup antes e importar na nova versão. O nome do banco IndexedDB continua o mesmo para compatibilidade na mesma origem; não pressupor que dados persistem ao trocar origem ou porta.

## Funcionalidades

- Identidade aprovada: CLAUSARIS / CONTRATOS E DOCUMENTOS / “Clareza em cada compromisso”. Fundo minimalista com duas marcas marginais distintas (parágrafo e assinatura); três camadas ilustrativas de leitura de cláusula, estrutura contratual e histórico de revisões; fade-up com blur e maior distância entre texto e CTAs; sem indicador de progresso nem barras de rolagem visíveis. Fades condicionais independentes nos dois painéis no desktop, suspensos para foco visível; fluxo normal no celular. Favicon segue o tema do navegador/SO, não o tema selecionado no aplicativo.

- Início com hero V11 de quatro capítulos e símbolo SVG oficial, preservado byte a byte, navegação, temas claro/escuro/automático e respeito ao movimento reduzido.
- Editor de minutas, seleção, edição e ordenação de cláusulas, documentos por tipo, referências ao orçamento WHEEKFLOW e briefing.
- Guia pesquisável das 40 cláusulas, por categoria, com explicações simples, exemplos, cuidados e referências legais. Glossário e orientações de uso.
- Até 10 grupos ativos, 10 versões ativas por grupo, 10 itens por página no histórico, lixeira, biblioteca e guia. O editor não limita contratos a 10 cláusulas.
- Lixeira por grupos completos, duplicação, exportação de registros e backup versionado JSON. Teto agregado de 4 MiB e 1000 registros; sem exclusão automática. Backups não criptografados. Restauração integral exige confirmação; validar antes de substituir.
- Emissão local não comprova assinatura, aprovação, autoria ou anterioridade. Integração manual com THENWHOVEN; preservar bytes originais e identificadores dos projetos.

- Conferência de campos e alertas, filtro de categoria na biblioteca e pesquisa no histórico. Prévia modal, PDF A4 provisório e exportação de registro com SHA-256 dos dados serializados.
- Configurações com orçamento de armazenamento e persistência do tema.

- Prévia de rascunho sem criação de revisão; comparação textual de revisões do mesmo grupo, sem alterar os registros.
- Ressalvas da aprovação estética: escala, duração e percurso vertical V11 do WHEEKFLOW restaurados; camadas contratuais específicas e respiro dos CTAs mantidos.
- Proposta de modelo personalizado: `docs/MODELO-PDF-PROPOSTA.md` e referência Word editável entregue separadamente (não aprovada). O motor PDF permanece provisório.

## Qualidade

45 testes de núcleo, movimento e apresentação executados em Node 22.16.0 (strip-types experimental). Verificação sintática de 17 arquivos TS/TSX e dois CSS. Hero V11 com animação pausada fora da área visível, atualizações CSS somente quando os valores mudam e sem acompanhamento do cursor. Rolagem suave nativa opcional, não Lenis. Fixture Chromium isolada (componentes hero transpilados com adaptador DOM, sem React) verificou quatro capítulos, ausência de recorte das camadas e overflow horizontal, espaçamento dos CTAs e movimento reduzido em três dimensões de tela. Não equivale a homologação da aplicação completa. Instalação npm ainda bloqueada por DNS; build integral pendente. Ver `docs/TESTES-0.9.0.txt`. Produção não autorizada nesta prévia.

## Governança

Ver `docs/CONTEXTO-IA.md`, `docs/ENGENHARIA.md`, `CHANGELOG.md` e `LICENSE`. Repositório previsto `pampadash/clausaris`, privado durante desenvolvimento e público somente após revisão e autorização de publicação. GitHub Pages condicionado aos termos, sem garantia de disponibilidade ilimitada. Build relativo e prévia noindex. Não versionar dados reais, backups, credenciais ou documentos emitidos. Revisar licenças de dependências e fontes antes do release.

## Homologação 0.12.0

Consulte [roteiro de homologação e repositório](docs/HOMOLOGACAO-RELEASE.md). `npm run test:pdf` usa o motor efetivo; `npm run check:licenses` inventaria avisos. CI manual sem deploy. A publicação continua bloqueada.
