# CLAUSARIS — CONTRATOS E DOCUMENTOS

Candidato à versão 1.0.0, ainda sem tag ou publicação. O build padrão permanece uma prévia não indexável. Composição documental local, biblioteca de 40 minutas e guia educativo. React, TypeScript, Vite e IndexedDB. Sem backend, conta ou serviço pago. Código proprietário; não publicar esta prévia. Os modelos são minutas sem revisão jurídica profissional.

## Visualizar no Windows

Node 24 e npm. Extraia o ZIP em pasta independente. No PowerShell, dentro da pasta que contém `package.json`:

```powershell
npm ci --no-audit --no-fund
npm run validate
npm run dev
```

Abra a URL indicada pelo Vite (normalmente `http://127.0.0.1:5173/`). Use somente dados fictícios. O lockfile já está versionado. Utilize `npm ci` para reproduzir as dependências. O download PDF usa pdfmake sob demanda, com definição V2 para novas emissões e V1 para registros anteriores. A impressão é alternativa. Os três PDFs sintéticos foram gerados com sucesso e conferidos; teste também o download pela interface. Para reaproveitar dados de prévias anteriores, exportar backup antes e importar na nova versão. O nome do banco IndexedDB continua o mesmo para compatibilidade na mesma origem; não pressupor que dados persistem ao trocar origem ou porta.

## Funcionalidades

- Identidade aprovada: CLAUSARIS / CONTRATOS E DOCUMENTOS / “Clareza em cada compromisso”. Fundo minimalista com duas marcas marginais distintas (parágrafo e assinatura); três camadas ilustrativas de leitura de cláusula, estrutura contratual e histórico de revisões; fade-up com blur e maior distância entre texto e CTAs; sem indicador de progresso nem barras de rolagem visíveis. Fades condicionais independentes nos dois painéis no desktop, suspensos para foco visível; fluxo normal no celular. Favicon segue o tema do navegador/SO, não o tema selecionado no aplicativo.

- Início com hero V11 de quatro capítulos e símbolo SVG oficial, preservado byte a byte, navegação, temas claro/escuro/automático e respeito ao movimento reduzido.
- Editor de minutas, seleção, edição e ordenação de cláusulas, documentos por tipo, referências ao orçamento WHEEKFLOW e briefing.
- Guia pesquisável das 40 cláusulas, por categoria, com explicações simples, exemplos, cuidados e referências legais. Glossário e orientações de uso.
- Até 10 grupos ativos, 10 versões ativas por grupo, 10 itens por página no histórico, lixeira, biblioteca e guia. O editor não limita contratos a 10 cláusulas.
- Lixeira por grupos completos, duplicação, exportação de registros e backup versionado JSON. Teto agregado de 4 MiB e 1000 registros; sem exclusão automática. Backups não criptografados. Restauração integral exige confirmação; validar antes de substituir.
- Emissão local não comprova assinatura, aprovação, autoria ou anterioridade. Integração manual com THENWHOVEN; preservar bytes originais e identificadores dos projetos.

- Conferência de campos e alertas, filtro de categoria na biblioteca e pesquisa no histórico. Prévia modal, PDF A4 V2 e exportação de registro com SHA-256 dos dados serializados.
- Configurações com orçamento de armazenamento e persistência do tema.

- Prévia de rascunho sem criação de revisão; comparação textual de revisões do mesmo grupo, sem alterar os registros.
- Ressalvas da aprovação estética: escala, duração e percurso vertical V11 do WHEEKFLOW restaurados; camadas contratuais específicas e respiro dos CTAs mantidos.
- Modelo documental personalizado V2 aprovado pelo responsável; definição em `docs/MODELO-PDF-V2.md`.

## Qualidade

Homologação Windows: 54/54 testes, TypeScript, build Vite, verificação dos artefatos e três PDFs sintéticos (2, 2 e 7 páginas). Inventário de licenças com zero pendências automáticas no commit 9c26e02; auditoria npm de produção sem vulnerabilidades reportadas na execução anterior. Isso não equivale a auditoria de segurança ou jurídica exaustiva. CI e homologação completa pelo navegador ainda pendentes. A hero V11 respeita movimento reduzido; recursos gráficos, fontes e motor de PDF são locais e o PDF é carregado sob demanda. Produção não autorizada nesta prévia.

## Governança

Ver `docs/CONTEXTO-IA.md`, `docs/ENGENHARIA.md`, `CHANGELOG.md` e `LICENSE`. Repositório `pampadash/clausaris`, criado e sincronizado, privado durante desenvolvimento e público somente após revisão e autorização de publicação. Cloudflare Pages Free por Direct Upload, exclusivamente estático, condicionado à confirmação da conta, origem e condições jurídicas; sem garantia de disponibilidade ilimitada. Build relativo e prévia noindex. Não versionar dados reais, backups, credenciais ou documentos emitidos. Revisar licenças de dependências e fontes antes do release.

## Homologação 0.12.0

Consulte [roteiro de homologação e repositório](docs/HOMOLOGACAO-RELEASE.md). `npm run test:pdf` usa o motor efetivo; `npm run check:licenses` inventaria avisos. CI manual sem deploy. A publicação continua bloqueada.

## Responsável e contato

Idealização, autoria, desenvolvimento e design: Yan William Veloso da Costa (Amarath Pampadash). Contato institucional: [yanveloso1611@gmail.com](mailto:yanveloso1611@gmail.com) · +55 (91) 9 8074-2854. Os mesmos dados constam das três minutas jurídicas. Não envie documentos de clientes ou dados sigilosos por esses canais sem necessidade. Licença proprietária aprovada como base para publicação; avisos de terceiros gerados em `dist/third-party-notices.txt` após verificação. Identificação, canais, textos jurídicos e licença aprovados como base; vigência e publicação condicionadas à hospedagem e à homologação.
