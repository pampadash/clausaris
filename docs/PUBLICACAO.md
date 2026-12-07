# Publicação — candidato 1.0.0-rc.1 (07/12/2026)

O responsável aprovou os textos institucionais e a licença proprietária como base para publicação e autorizou preparar SEO, versão estável, revisão de exposição pública e CI, sob custo adicional zero, elegibilidade e proteção de dados. A vigência e o deploy continuam condicionados à hospedagem e homologação.

## Hospedagem e exposição

- Repositório privado pampadash/clausaris, main sincronizada. A inspeção do diff inicial (74 arquivos) encontrou uma referência privada do Notion em docs/CONTEXTO-IA.md; retirada do arquivo atual, mas preservada no histórico. Não tornar público, reescrever histórico, apagar branches ou mover arquivos sem autorização específica. A busca por padrões de tokens/chaves não é auditoria exaustiva. Revisar também commits, PRs, logs, autor e artefatos antes de exposição.
- GitHub Pages: restrição de sites primordialmente destinados a facilitar transações comerciais, registro de IP e armazenamento de mesma origem em subdiretórios. A elegibilidade do CLAUSARIS não está confirmada. Referências: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits e https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages .
- Alternativa histórica Netlify Free (descartada pelo responsável em 07/12/2026 por pausa ao esgotar créditos): 300 créditos mensais compartilhados, limite rígido e pausa ao esgotar, subdomínio próprio por aplicação. Publicação manual de dist permite manter código privado e não requer integração Git. Não criar conta, assinar plano, publicar, habilitar recursos adicionais ou afirmar disponibilidade do nome sem confirmação. Conferir conta Free, condições aplicáveis, termos, privacidade, registros de acesso, retenção, DPA/transferências internacionais, HTTPS e configuração real. Referências: https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/ ; https://docs.netlify.com/manage/domains/domains-fundamentals/understand-domains/ ; https://www.netlify.com/legal/acceptable-use-policy/ ; https://www.netlify.com/privacy/ .
- Alternativa local: distribuir/executar build em origem confiável e preservar backups; sem exposição pública. Não prometer disponibilidade ininterrupta nem ausência de suspensão. A mudança de origem exige exportação/importação de backups, não migração automática.

## Revisão de hospedagem — requisito de continuidade

O responsável rejeita suspensão por esgotamento de franquia. Não contratar planos pagos nem escolher alternativas com pausa mensal rígida. Nenhum provedor gratuito garante disponibilidade absoluta. Cloudflare Pages ou Workers exclusivamente com Static Assets declara requisições estáticas gratuitas e ilimitadas, sem franquia de tráfego; limites de deploy/tamanho/abuso permanecem. Não ativar funções, Workers scripts ou serviços tarifados. Cloudflare foi anteriormente deixada de lado por questões de privacidade; não retomar sem confirmação e revisão das condições aplicáveis. Referências: https://developers.cloudflare.com/pages/functions/pricing/ ; https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ ; https://developers.cloudflare.com/pages/platform/limits/ .

Surge anuncia ausência de cobrança por largura de banda e continuidade dos sites durante limites de publicação (https://surge.sh/pricing), mas os termos restringem a oferta de subdomínios surge.sh a teste, aprendizado e desenvolvimento, a critério do provedor; não confirmar adequação à produção sem esclarecimento. Logs incluem IP e user agent. https://surge.sh/terms ; https://surge.sh/privacy . statichost.eu informa 10 GB gratuitos e continuidade após exceder a franquia, porém contata clientes para pagamento; não atende à garantia de custo zero continuado. https://www.statichost.eu/faq/ ; https://www.statichost.eu/pricing/ . Sem escolha final ou criação de hospedagem.

## SEO de prévia

npm run build executa prepare-site.mjs no dist: descrições específicas, Open Graph textual, Twitter summary, noindex/nofollow, robots bloqueado, sitemap vazio, llms.txt sem registros privados. CLAUSARIS_PUBLIC_BASE é opcional, deve ser HTTPS real com barra final e sem credenciais, parâmetros ou fragmento; só configurar após confirmar URL. Mesmo com URL, a prévia continua não indexável e CLAUSARIS_RELEASE=1 falha deliberadamente. Robots de subdiretório não controla a origem inteira; noindex não é controle de acesso.

Imagem OG PNG 1200x630 incorporada em public/og.png no commit 61c601e e verificada no build Windows; antes da publicação efetiva, confirmar URLs absolutas, canonical/sitemap das quatro páginas públicas, robots da raiz, llms e referências do provedor; ajustar a política de privacidade à hospedagem selecionada e definir vigência. Não gerar URLs fictícias nem indexar conteúdo do usuário. O gate check:release permanece bloqueado.

## CI e homologação

A CI é manual, sem deploy, com permissões contents:read e timeout de 10 minutos; repositório privado exige variável CLAUSARIS_CI_ENABLED=true. Só ativar após comprovar franquia suficiente e orçamento US$0 com bloqueio de uso. Não confundir job ignorado com aprovação. Referências: https://docs.github.com/en/actions/concepts/billing-and-usage e https://docs.github.com/en/billing/reference/product-usage-included .

No Windows, após sincronizar: npm run validate:full e npm audit --omit=dev --audit-level=high. Depois npm run preview; testar navegação jurídica, retorno, download PDF pela interface, armazenamento e revisão/lixeira com dados fictícios; verificar aba Network, origem e ausência de transmissão de contratos. Conferir artefatos e avisos de terceiros. Não versionar dados reais. Licenças e PDFs anteriores passaram nos testes registrados; nova CI necessária para o candidato.

## Gate final

Aprovação dos textos-base não equivale a parecer jurídico ou autorização incondicional de deploy. Revisar e confirmar a hospedagem, vigência, OG e SEO, orçamento, CI e teste de navegador; só então preparar 1.0.0 (sem rc), tag anotada e release, mediante confirmação da publicação. Não alterar projetos anteriores.
