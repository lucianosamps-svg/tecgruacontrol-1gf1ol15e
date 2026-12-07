/**
 * Links e rotas úteis do TecGrua Control
 *
 * O fluxo de orçamento é nativo dentro do app (/solicitar-acesso),
 * gerando leads diretos na fila de Solicitações do dashboard.
 */

/**
 * Rota oficial definitiva da ferramenta nativa de orçamento do TecGrua Control.
 */
export const ROTA_ORCAMENTO_INTERNA = '/solicitar-acesso'

/**
 * Abre o wizard nativo de orçamento do TecGrua Control.
 */
export function abrirFerramentaOrcamento() {
  window.location.assign(ROTA_ORCAMENTO_INTERNA)
}
