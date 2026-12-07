import {clauses} from './clauses.ts';

// Explicações editoriais: não substituem a análise do caso concreto.
const explanations: Record<string, [string,string]> = {
 'OBJ-01':['Diz exatamente o que será feito e quais documentos fazem parte do acordo.','Ex.: criar um logotipo e três versões, sem incluir a impressão de cartões. Identifique o orçamento e o briefing pela revisão.'],
 'OBR-01':['Define o que cada pessoa precisa fornecer ou fazer para o trabalho acontecer.','Ex.: o cliente envia os textos; o designer prepara os arquivos. Se houver material sem autorização, a atividade afetada pode ser revista.'],
 'PRA-01':['Explica quando o prazo começa e como muda se faltar algo necessário.','Ex.: a criação começa depois do envio dos textos. Se eles atrasarem, comunique e ajuste o cronograma.'],
 'PRA-02':['Evita que um projeto fique parado indefinidamente sem uma decisão.','Ex.: depois do prazo de resposta e de um aviso, suspenda a etapa dependente. Defina como retomar.'],
 'COM-01':['Indica quem pode pedir mudanças e quais canais serão usados.','Ex.: a pessoa indicada pelo cliente envia uma lista de ajustes pelo e-mail combinado.'],
 'COM-02':['Ajuda a identificar golpes e pedidos falsos de pagamento ou acesso.','Ex.: se alguém pedir PIX em uma nova conta, confirme pelo número que você já conhece, sem usar o contato da mensagem suspeita.'],
 'REV-01':['Explica quantos conjuntos de ajustes estão incluídos no preço.','Ex.: duas rodadas; mudar todo o conceito pode exigir novo orçamento. Corrigir um erro do prestador não consome uma rodada paga.'],
 'APR-01':['Define como uma versão é conferida e aprovada.','Ex.: dê cinco dias úteis para responder, conforme acordo. Sem resposta, notifique; não registre aceite automático.'],
 'FIN-01':['Organiza a entrada e o momento de começar o serviço.','Ex.: entrada de 30% abatida do total, com saldo nos marcos acordados. O percentual é escolhido pelas partes.'],
 'FIN-02':['Define como tratar parcelas vencidas e atividades pendentes.','Ex.: enviar aviso de atraso e suspender apenas a etapa afetada quando cabível, sem apagar arquivos do cliente.'],
 'PI-01':['Explica se o cliente receberá direitos sobre a criação ou apenas autorização para usá-la.','Ex.: especificar quais logos podem ser reproduzidos, adaptados e distribuídos, onde e por quanto tempo. Software tem regras próprias.'],
 'PI-02':['Permite vincular a eficácia de direitos identificados ao pagamento quando isso for válido e acordado.','Ex.: liberar a exploração comercial de determinada arte após a quitação, respeitando direitos já adquiridos.'],
 'ARQ-01':['Distingue arquivos finais, editáveis e materiais internos de criação.','Ex.: entregar PDF e SVG; o arquivo AI só será incluído se estiver contratado ou for legalmente devido.'],
 'ARQ-02':['Explica como tratar estudos e propostas que não foram escolhidos.','Ex.: um esboço rejeitado não vira automaticamente parte da entrega; os materiais sigilosos do cliente continuam protegidos.'],
 'ARQ-03':['Diz como lidar com modificações feitas por outro profissional depois da entrega.','Ex.: um terceiro altera o site; investigue se a alteração causou o defeito antes de atribuir responsabilidade.'],
 'AUT-01':['Diferencia quem criou o trabalho de quem tem direito de utilizá-lo.','Ex.: o cliente recebe direitos de uso sem passar a ser autor da arte. Não exige automaticamente marcar o designer em toda publicação.'],
 'POR-01':['Estabelece quando e onde o trabalho pode ser mostrado no portfólio.','Ex.: divulgar o projeto no site do designer só depois do lançamento autorizado, sem informações confidenciais.'],
 'MAR-01':['Explica que criar uma identidade visual não é o mesmo que registrar uma marca.','Ex.: entregar um logotipo não garante deferimento no INPI, mesmo que haja pesquisa preliminar.'],
 'TER-01':['Informa que materiais externos podem ter regras de utilização próprias.','Ex.: uma fonte paga pode exigir que o cliente adquira sua própria licença.'],
 'TER-02':['Define os cuidados necessários quando ferramentas de IA forem usadas.','Ex.: não enviar dados confidenciais a um serviço externo sem fundamento e autorização quando necessária.'],
 'PRI-01':['Protege informações que não podem ser divulgadas livremente.','Ex.: guardar em sigilo um produto ainda não lançado, respeitando exceções legais.'],
 'PRI-02':['Define os cuidados com dados de pessoas e os papéis das partes.','Ex.: limitar o acesso a uma lista de clientes e acordar como comunicar incidentes de segurança.'],
 'INF-01':['Esclarece quem contrata e mantém serviços externos necessários ao site.','Ex.: indicar quem renova o domínio e o que acontece se o provedor mudar de plano.'],
 'INF-02':['Define quem terá acesso às contas e como transferi-las com segurança.','Ex.: convidar o cliente como administrador e trocar credenciais sem colocar senhas no PDF.'],
 'INF-03':['Separa a correção de defeitos da inclusão de novos recursos.','Ex.: corrigir um botão que não funciona conforme contratado é diferente de criar uma página nova.'],
 'ENT-01':['Lista o que foi entregue e diferencia envio, recebimento e aceite.','Ex.: entregar um ZIP com inventário e hash; pedir confirmação de recebimento por um canal acordado.'],
 'ENT-02':['Define por quanto tempo os arquivos serão guardados e como recuperá-los.','Ex.: manter cópias pelo prazo acordado, sem ignorar obrigações legais de conservação.'],
 'ENC-01':['Organiza os valores devidos ou restituíveis quando o serviço termina antes do previsto.','Ex.: demonstrar etapas concluídas e despesas autorizadas. Penalidade só se cabível, sem afastar o arrependimento legal.'],
 'ENC-02':['Explica como entregar o projeto quando o cliente decide contratar outra pessoa.','Ex.: transferir arquivos e acessos devidos, acertar valores legítimos e identificar a versão original.'],
 'ENC-03':['Trata de acontecimentos extraordinários que impedem o trabalho.','Ex.: comunicar um impedimento comprovado e ajustar as atividades afetadas, sem excluir responsabilidades próprias.'],
 'FOR-01':['Explica como conservar registros para ajudar a demonstrar o que ocorreu.','Ex.: guardar os arquivos originais e seus hashes no THENWHOVEN. Um hash não prova sozinho autoria ou assinatura.'],
 'FOR-02':['Explica como formalizar acordos e aprovações por meios eletrônicos.','Ex.: usar um meio de assinatura adequado ao documento; digitar um nome num PDF não comprova automaticamente a assinatura.'],
 'FOR-03':['Estabelece como as partes podem lidar com desacordos.','Ex.: tentar resolver por escrito e, se necessário, buscar os meios legais disponíveis.'],
 "OBJ-02":["Explica como combinar mudanças que não estavam previstas no serviço.", "Ex.: acrescentar três páginas ao site exige nova proposta e aprovação; corrigir um erro não é serviço extra."],
 "GRA-01":["Explica por que uma cor pode aparecer diferente em tela e papel.", "Ex.: conferir uma amostra impressa antes da tiragem, sem afastar a correção de arquivo preparado incorretamente."],
 "GRA-02":["Define quem confere a prova e quem contrata a produção.", "Ex.: o cliente aprova a prova digital; um defeito na preparação do arquivo continua sujeito à apuração."],
 "INF-04":["Define em quais ambientes o site ou software precisa funcionar.", "Ex.: testar os navegadores e dispositivos combinados antes da entrega."],
 "INF-05":["Estabelece como o site será preparado para pessoas com diferentes necessidades.", "Ex.: navegação por teclado, textos alternativos e contraste serão avaliados conforme requisitos aplicáveis."],
 "INF-06":["Distingue o trabalho de SEO dos resultados que dependem de buscadores.", "Ex.: entregar sitemap e metadados não significa garantir primeira posição no Google."],
 "ENC-04":["Explica o direito de desistir de determinadas contratações de consumo.", "Ex.: em contratação a distância abrangida pelo art. 49 do CDC, respeitar o prazo legal de sete dias e a devolução cabível."]
};
export const guideEntries=clauses.map(c=>({ ...c,meaning:explanations[c.id]?.[0]??'',example:explanations[c.id]?.[1]??''}));
export const PAGE_SIZE=10;
export function pageSlice<T>(items:readonly T[],requested:number){const total=Math.max(1,Math.ceil(items.length/PAGE_SIZE));const page=Math.min(total,Math.max(1,Number.isFinite(requested)?Math.trunc(requested):1));return {page,total,items:items.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE)};}
export const glossary=[['Cláusula','Parte do documento que estabelece uma regra, obrigação, direito ou condição.'],['Contratante e contratado','Quem contrata o serviço e quem se compromete a prestá-lo. Em outros documentos os papéis podem ser diferentes.'],['Escopo','O conjunto de serviços e entregáveis que foi combinado.'],['Rodada de revisão','Um conjunto de ajustes solicitados sobre uma versão. Não confunda com a revisão documental.'],['Revisão documental','Uma nova versão de um documento emitido; não modifica a anterior.'],['Cessão e licença','Cessão transfere direitos patrimoniais nos limites definidos; licença autoriza usos específicos.'],['Homologação e aceite','Conferência e confirmação de conformidade com critérios combinados. Não eliminam garantias legais.'],['Minuta','Texto para revisão e adaptação; não equivale a documento assinado.'],['Hash','Resumo matemático dos bytes de um arquivo, útil para comparar integridade, não para identificar o autor sozinho.'],['Backup','Cópia dos dados locais. Exporte e guarde em lugar seguro; o arquivo JSON não é criptografado.']];
