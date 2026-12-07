# Homologação e preparação de release — 0.12.0

A estética e as correções 0.11.0 foram aprovadas pelo responsável. Nenhum deploy, release ou mudança de visibilidade autorizados automaticamente. Esta versão não contém mudanças de interface ou de formato de dados.

## Windows (PowerShell)

Na raiz extraída que contém package.json, com Node 24:

```powershell
npm install --no-audit --no-fund
npm run validate
npm run test:pdf
npm run check:licenses
npm audit --omit=dev --audit-level=high
```

A instalação gera package-lock.json. Versioná-lo; nas execuções subsequentes usar npm ci. Verificar as pendências de licença e avisos, sem substituir arquivos de licença. O teste PDF usa a biblioteca e definição reais, gera três PDFs fictícios (V1, V2, V2 multipágina) em test-results/pdfs. Abrir os três e conferir títulos, identificação, acentos, campos em branco, linhas de formalização, rodapé, margens e cortes; a checagem de estrutura PDF não prova fidelidade visual. Testar também emissão e download pela interface, histórico/revisão, lixeira, importação e links jurídicos com dados fictícios. Verificar rede sem transmissão de documentos.

## Repositório

Criar repositório privado vazio `pampadash/clausaris` (sem README, licença ou gitignore automáticos). Não habilitar Pages ainda. Depois de validar, revisar arquivos e gerar lockfile:

```powershell
git init -b main
git add .
git diff --cached --stat
git diff --cached --check
git status --short
git commit -m "feat: preparar base documental do CLAUSARIS"
git remote add origin https://github.com/pampadash/clausaris.git
git push -u origin main
```

O fluxo de CI é manual, sem deploy. Não acionar em repositório privado sem verificar franquia, orçamento de US$0 e autorização da variável CLAUSARIS_CI_ENABLED. Job ignorado não equivale a CI aprovada. Confirmar licença final, contato, documentos legais, elegibilidade Pages e revisão de privacidade antes de tornar público. O gate check:release permanece bloqueado deliberadamente. Não executar tag, release ou deploy ainda.

## Risco de mesma origem

GitHub Pages publica projetos de uma conta sob o mesmo domínio github.io e caminhos diferentes. IndexedDB e localStorage são separados por origem, não por caminho. Nomes exclusivos evitam colisões, não acesso entre aplicativos da mesma origem. Não considerar isolamento efetivo entre projetos. Avaliar origem exclusiva, hospedagem alternativa elegível ou uso local antes de tratar contratos reais. Não mover dados existentes nem mudar a origem sem backup explícito.

## Referências oficiais verificadas

- Limites e uso permitido: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Registro de IP: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Privacidade: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- CI/custo: https://docs.github.com/en/actions/concepts/billing-and-usage

Sem garantia de ausência de suspensão. Contato e titularidade finais dependem de confirmação. Minutas não vigentes mantidas; revisão jurídica antes de recomendar modelos para uso real.
