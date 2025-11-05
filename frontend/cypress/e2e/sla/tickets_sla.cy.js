// cypress/e2e/ticketsSla.spec.js
const testCases = require('../../fixtures/test_cases.json')

/// <reference types="cypress" />

/**
 * Testes baseados no test_case.json
 */

const tipoUrgenciaTexto = {
  CRITICA: "crítica",
  ALTA: "alta",
  MEDIA: "média",
  BAIXA: "baixa",
};
//TODO: trocar url
const baseUrl = 'http://localhost:5173' 

describe('Validação de SLA - Tickets', () => {
  beforeEach(() => {
    // intercepta chamadas que o frontend faz ao backend
    cy.intercept('POST', '**/tickets').as('createTicket')
    cy.intercept('GET', '**/tickets/processar').as('processTickets')
    cy.visit(baseUrl) 
  })

  testCases.forEach(tc => {
    it(tc.case_name, () => {
      // Criar ticket
      cy.get('#titulo').type(tc.payload.titulo)
      cy.get('#descricao').type(tc.payload.descricao)
      cy.get('#tipo_cliente').select(tc.payload.tipo_cliente)
      cy.get('#createTicket').click()

      // espera a resposta da criação do ticket
      cy.wait('@createTicket', { timeout: 10000 }).its('response.statusCode').should((code) => {
        expect([200, 201]).to.include(code)
      })

      // Processar fila
      cy.get('#processarFila').click()

       // espera a resposta do processamento
      cy.wait('@processTickets', { timeout: 15000 }).its('response.statusCode').should('eq', 200)

      // Verificar fila classificada
      cy.get('.ticket-classificado', { timeout: 10000 }).last().should('contain', tc.payload.titulo)
      cy.get('.ticket-classificado', { timeout: 10000 }).last().should('contain', tipoUrgenciaTexto[tc.expected_urgency])

      // checa a urgencia
      cy.get('.ticket-classificado', { timeout: 10000 }).last().find('.badge-custom').should('contain', tipoUrgenciaTexto[tc.expected_urgency])
    })
  })
})
