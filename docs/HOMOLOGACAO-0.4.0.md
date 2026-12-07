# Homologação local 0.4.0

1. Exportar backup da versão anterior, encerrar Vite e extrair em pasta separada.
2. Node 24: `npm install --no-audit --no-fund`, `npm run validate`, `npm run dev`.
3. Conferir abertura, quatro capítulos da hero por scroll, pular apresentação, modo reduzido e temas claro/escuro/automático. Conferir navegação com teclado e tela estreita.
4. Criar contrato fictício. Conferir bloqueio de campos obrigatórios, alertas, pesquisa e categoria de cláusulas, edição/ordenação e emissão. Alterar a minuta e emitir revisão 2; conferir preservação da primeira.
5. Registros: pesquisa, modal, download PDF, impressão. Conferir PDF A4 com acentos e texto longo, numeração, rodapé e ausência de corte. O modelo final ainda não foi fornecido.
6. Exportar registro JSON com hash e conferir por SHA-256 dos bytes UTF-8 de JSON.stringify(record). Hash não é assinatura ou prova temporal.
7. Testar backup, lixeira, restauração e limites com dados fictícios. Conferir tema após recarga. Não usar dados reais, nem publicar a prévia.
