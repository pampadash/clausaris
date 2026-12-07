# Engenharia e publicação

- SemVer: 0.x para prévias; 1.0.0 somente após escopo, revisão, homologação e aceite. Tags anotadas no SHA estável e CHANGELOG atualizado.
- Repositório independente `clausaris`; main estável; branches curtas `feat/guia-de-clausulas`, `feat/documentos-pdf`, `fix/validacao-de-dados`, `docs/continuidade` e equivalentes conforme o trabalho. Conventional Commits, assunto descritivo em português, corpo com motivo, validações reais e pendências. Não alegar teste ou CI executados sem evidência.
- Código semântico, nomes consistentes, HTML com landmarks, labels, headings, navegação por teclado, foco visível e movimento reduzido. Revisar responsividade, contraste e ordem de foco em navegador real. Não declarar certificação de acessibilidade.
- Dependências mínimas e lockfile versionado após instalação. CI com npm ci, npm test e build somente após lockfile validado e controle de custo; deployment estático manual/autorizado. Sem cobrança automática, serviços pagos ou provisionamento implícito.
- Prévia permanece noindex. Publicação exigirá origem HTTPS, caminhos corretos para GitHub Pages, revisão dos termos, política de privacidade, armazenamento, licença, inventário de terceiros, SEO e recursos locais. O site não oferece parecer jurídico individualizado.
- Nenhum backup ou dado de cliente no Git, logs, URL, arquivos de teste ou artefatos de CI. Validar importações e concorrência. Preservar snapshots e cadeias de revisão. Separar emissão, recebimento, aprovação e assinatura.
- A versão 0.3.0 não contém workflow de deploy, lockfile, PDF personalizado nem logo definitivo. Não habilitar GitHub Pages antes da homologação e da confirmação de elegibilidade.

- Cada ferramenta e o portal PAMPADASH terão repositórios independentes, sem monorepo obrigatório. Nomes previstos para ferramentas: `clausaris`, `queerion`, `chromaart`, `packstree`; nome técnico do portal a confirmar. Sem criação remota ou publicação nesta etapa.
