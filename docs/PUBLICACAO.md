# Publicação — CLAUSARIS 1.0.0, candidato sem tag

Decisões do responsável em 07/12/2026: textos institucionais e licença aprovados como base; Cloudflare autorizada exclusivamente estática, condicionada a revisão jurídica, proteção de dados e custo adicional zero. Orçamento GitHub Actions US$0 com Usage blocked comprovado por captura. Não autoriza contratação de serviços pagos nem abertura do repositório.

## Hospedagem selecionada

Cloudflare Pages Free, Direct Upload, projeto independente clausaris (nome pretendido, não reservado). Upload somente da pasta dist final validada; subdomínio pages.dev próprio a confirmar. Não conectar GitHub, nem ativar Functions, Workers scripts, R2, KV, D1, analytics, Zaraz, terceiros ou planos tarifados. Não inserir contratos reais, backups, chaves, fontes avulsas ou informações internas no upload. Pages redireciona índices HTML de subpastas para caminhos com barra final; canonicals de produção usam esses caminhos. 404.html evita fallback SPA em caminhos inexistentes. _headers inclui CSP, proteção contra enquadramento, política de referência e permissões; conferir respostas HTTP efetivas. A Cloudflare declara requisições estáticas gratuitas e ilimitadas, mas limites técnicos, termos e possibilidade de encerramento do serviço gratuito continuam aplicáveis; não há garantia de permanência ou SLA. Documentação atual recomenda Workers Static Assets para projetos novos; Pages Direct Upload permanece documentado e foi escolhido pelo fluxo de envio de arquivos sem CLI ou script de servidor.

Fontes consultadas em 07/12/2026:
- https://developers.cloudflare.com/pages/get-started/direct-upload/
- https://developers.cloudflare.com/pages/functions/pricing/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/configuration/headers/
- https://www.cloudflare.com/terms/

## Revisão jurídica da hospedagem

O software é local-first; a Cloudflare hospeda apenas os arquivos públicos do software. A infraestrutura pode processar IP e metadados técnicos; o provedor declara tratamento de logs por período limitado, inclusive EUA e Europa. Não foi confirmado prazo específico de retenção para este projeto. O DPA público prevê proteção e obrigações para tratamento em nome do cliente, inclusive na modalidade Self-Serve, mas sua seção de transferência restrita refere-se expressamente a regimes europeus, suíço e britânico; não foram localizadas cláusulas-padrão brasileiras específicas. Não presumir que as cláusulas europeias ou certificações equivalem às cláusulas ANPD. A ANPD distingue coleta direta internacional (art. 6 da Res. 19/2024) de transferência entre agentes; verificar se e como isso se aplica aos fluxos reais da infraestrutura, inclusive eventual papel de operador, acesso a logs e compartilhamentos. Legítimo interesse é base proposta para entrega/segurança estritamente necessária, sujeito a avaliação de necessidade, proporcionalidade, expectativa e direitos; não é automaticamente mecanismo de transferência internacional. Quando houver transferência, identificar mecanismo válido do art. 33 LGPD, além da base legal. Conferir DPA aplicável à conta, condições de logs, subprocessadores e eventuais custos de assistência. Não declarar conformidade integral nem preencher confirmação jurídica apenas porque o provedor oferece DPA. Caso não seja possível confirmar o enquadramento, manter publicação bloqueada e distribuir versão local, sem contratar serviços pagos.

Fontes:
- https://www.cloudflare.com/privacypolicy/
- https://www.cloudflare.com/cloudflare-customer-dpa/
- https://www.cloudflare.com/pt-br/trust-hub/brazil-lgpd/
- https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/
- https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm

## Build e SEO

npm run build permanece prévia não vigente, noindex/nofollow, robots bloqueado, sitemap vazio, llms sem dados privados. Versão do código 1.0.0 candidata, ainda não release oficial. OG PNG oficial presente, hash conferido. npm run build:release executa validate:full, production-site.mjs e check:release. Este comando exige release-config.json local (ignorado pelo Git), preenchido somente após evidências reais:
- provider: cloudflare-pages; base: URL HTTPS de produção confirmada, raiz de subdomínio pages.dev, barra final.
- staticOnly, zeroCostConfirmed, privacyReviewed, legalApproved, browserValidated e publishAuthorized: booleanos true somente após confirmação específica.
- ciRun: URL real da execução CI aprovada para o código de lançamento.
- privacyStatement: texto público efetivamente revisado que explique a base legal e a caracterização/mecanismo de transferência aplicável; sem HTML, mínimo 60 caracteres. Nunca inventar fundamento ou alegar conformidade sem revisão.

O gerador não publica nem verifica independentemente a veracidade dessas declarações. Bloqueia configuração ausente/incompleta, versão não estável, arquivos fora da lista esperada, imagem OG alterada e inventário incompleto. No build de produção, só as quatro páginas públicas recebem canonicals e sitemap; 404 permanece noindex; robots permite rastreamento; OG e llms absolutos. A vigência dos documentos institucionais começa na publicação autorizada, não na geração local. A configuração de privacidade pendente é substituída por texto revisado; os modelos contratuais continuam minutas educativas. Não usar CLAUSARIS_RELEASE=1 no build padrão.

## CI, conta e homologação

Repositório privado pampadash/clausaris. CI manual, sem deploy, timeout 10 min, permissions contents:read. Variável CLAUSARIS_CI_ENABLED=true e execução manual em fix/preparacao-release. Orçamento zero com bloqueio de excedentes confirmado; usar franquia incluída, parar se indisponível. Não confundir job ignorado com CI aprovada. Candidato anterior 61c601e: 58/58 testes, PDFs, build e inventário aprovados no Windows. Candidato atual exige nova CI. Verificar localmente e depois na hospedagem: links jurídicos e retorno, emissão PDF pela interface com dados fictícios, comparação, backup, lixeira, ausência de envio de contratos pela aba Network, CSP, cookies técnicos e isolamento de origem. O CSP deve ser testado com a geração real de PDF. Alteração de origem exige backup/importação voluntária. Em caso de erro, corrigir antes da publicação.

## Exposição e encerramento

O commit inicial contém referência interna ao Notion; retirada da versão atual não remove o histórico. Não tornar público, apagar ou reescrever histórico sem autorização. Não publicar o código nem docs internos no site. Netlify Free rejeitado por pausa mensal; outras alternativas analisadas não foram selecionadas. Preservar histórico privado. Somente após CI e gates confirmados, merge autorizado, tag anotada v1.0.0, release, upload manual de dist e homologação da URL. Sem deploy automático. Manter cópia local independente e não alterar projetos anteriores.

## Roteiro final operacional

Projeto confirmado: clausaris, produção main, URL https://clausaris.pages.dev/; conta e configuração tarifária precisam ser conferidas. Candidato anterior com CI aprovada e homologação local confirmada pelo responsável. Nova alteração de interface requer CI de 65 testes e verificação de modais no navegador. `release-config.example.json` é modelo seguro, não autorização: copiar para `release-config.json` (ignorado pelo Git) somente para configurar evidências reais. A avaliação jurídica do fluxo de dados técnicos e mecanismo aplicável permanece aberta. Não marcar privacyReviewed ou legalApproved como true sem conclusão sustentada, nem publishAuthorized antes da autorização de lançamento. Após aprovação de todas as condições e CI, conferir o diff, autorizar merge, sincronizar main e executar `npm run build:release`. Somente se gate passar, criar tag anotada e release conforme autorização e executar `npx wrangler@4.171.1 pages deploy dist --project-name=clausaris --branch=main`. Não publicar outro diretório, não usar Workers Functions ou integração Git. Conferir URL, HTTPS, 404, headers, robots, sitemap, OG, links, PDF e ausência de envio de documentos com dados fictícios. Não forçar liberação do gate. Não repetir build local integral se apenas documentação mudar e a evidência do código continuar correspondente.
