# 🧪 Plano de Testes  

**Projeto:** Priority Flow - FIESC  
**Responsável:** Andressa Oliveira  
**Data de Criação:** 01/11/2025  
**Versão:** 1.0  

---

## 🎯 Objetivo  
Garantir a conformidade da aplicação (frontend e backend) com os requisitos funcionais e não funcionais definidos na especificação, validando a lógica de negócio de classificação de tickets (SLA) e a integração entre camadas.

---

## 🧩 Escopo  

- Criação e listagem de tickets  
- Cálculo de urgência/SLA  
- Atualização dinâmica das filas (pendente/classificado)  
- Feedbacks de UI  
- Persistência no PostgreSQL  

---

## 📊 Regras de Negócio (Matriz de Decisão)  

- Palavras críticas: "parado", "offline", "não funciona", "down", "fora do ar"

- Palavras altas: "erro", "bug", "lento", "lentidão", "falha de acesso"

- Palavras médias: "dúvida", "como fazer", "ajuda", "orientação"

**Prioridade:** Se houver palavras de diferentes impactos, prevalece a de maior urgência.

- PREMIUM: Crítica → CRÍTICA | Alta → ALTA | Média ou nenhuma → MÉDIA

- BÁSICO: Crítica → ALTA | Alta → MÉDIA | Média ou nenhuma → BAIXA

- GRATUITO: Crítica → MÉDIA | Qualquer outra ou nenhuma → BAIXA

---

## ⚙️ Estratégia de Testes  

| Tipo | Objetivo | Ferramenta |
|------|-----------|-------------|
| **Unitário** | Validar a função de cálculo de urgência e cobertura de regras | Jest  |
| **Integração** | Validar comunicação entre backend e banco de dados e retornos HTTP | Jest + Supertest |
| **End-to-End (E2E)** | Garantir que o fluxo completo funcione na interface | Cypress |
| **Funcional Manual** | Identificar falhas de interface e feedbacks incorretos | Execução manual |

---

## 🧪 Categorias de Teste  

| Categoria | Objetivo |
|------------|-----------|
| **Unitário** | Validar lógica do requisito RN004 |
| **Integração** | Validar respostas e persistência |
| **Funcional** | Confirmar o comportamento esperado da aplicação |
| **Regressão** | Evitar quebra de fluxos principais |
| **Usabilidade** | Confirmar clareza e feedbacks adequados ao usuário |

---

## 🔗 Dependências e Pré-Requisitos
- 
Ambiente mínimo para executar e validar a aplicação e os testes (banco de dados, frontend e backend)


## 🔍 Casos de Teste (Propostos no enunciado do desafio)
Os dados desses casos de testes foram adicionados ao [json de testes](../frontend/cypress/fixtures/test_cases.json) proposto no desafio e são validados no mesmo fluxo. Eles estão identificados pela sigla (Ex: CT02)

### CT01 — PREMIUM com "parado" move para CRITICA  
**Dado que** o usuário está na tela de gestão  
**Quando** ele cria um ticket PREMIUM com a palavra "parado" na descrição e processa a fila  
**Então** o ticket sai da fila "Pendente" e aparece em "Classificada" com urgência "CRITICA"

**Status:** ✅ Passou

---

### CT02 — BASICO com "parado" move para ALTA  
**Dado que** o usuário está na tela de gestão  
**Quando** ele cria um ticket BASICO com a palavra "parado" na descrição e processa a fila  
**Então** o ticket aparece em "Classificada" com urgência "ALTA"

**Status:** ✅ Passou

---

### CT03 — GRATUITO com "lento" move para BAIXA  
**Dado que** o usuário está na tela de gestão  
**Quando** ele cria um ticket GRATUITO com a palavra "lento" na descrição e processa a fila  
**Então** o ticket aparece em "Classificada" com urgência "BAIXA"

**Status:** ✅ Passou

---

### CT04 — PREMIUM com "dúvida" e "não funciona" → CRITICA  
**Dado que** o usuário está na tela de gestão  
**Quando** ele cria um ticket PREMIUM cuja descrição contém "dúvida" e "não funciona" e processa a fila  
**Então** o ticket aparece em "Classificada" com urgência "CRITICA"

**Status:** ✅ Passou

---

### CT05 — BASICO sem palavras-chave → BAIXA  
**Dado que** o usuário está na tela de gestão  
**Quando** ele cria um ticket BASICO sem palavras-chave relevantes e processa a fila  
**Então** o ticket aparece em "Classificada" com urgência "BAIXA"

**Status:** ✅ Passou

---

### CT06 — PREMIUM com "AJUDA" → MEDIA  
**Dado que** o usuário está na tela de gestão  
**Quando** ele cria um ticket PREMIUM com a palavra "AJUDA" na descrição e processa a fila  
**Então** o ticket aparece em "Classificada" com urgência "MEDIA"

**Status:** ✅ Passou


## 🔍 Casos de Teste (Extras - manual)

### 1. Criação de Ticket

#### CT07 - Criar ticket com todos os campos válidos  

**Dado que** o usuário está na página principal do sistema  
**Quando** ele preenche título, descrição e seleciona tipo_cliente válido e submete o formulário  
**Então** o ticket deve ser criado e exibido na fila "Pendente"

**Status:** ✅ Passou

---

#### CT08 - Criar ticket com campo obrigatório vazio  

**Dado que** o usuário está no formulário de criação de ticket  
**Quando** ele submete com o campo "Título" vazio  
**Então** o sistema deve apresentar uma validação amigável e não enviar o pedido

**Status:** ✅ Passou

---

#### CT09 - Criar ticket “offline” tipo PREMIUM (checagem de regra)  

**Dado que** a descrição contém a palavra-chave "offline" e o tipo_cliente = PREMIUM  
**Quando** a função calcularUrgencia for executada  
**Então** a urgência retornada deve ser "CRITICA"

**Status:** ✅ Passou

---

#### CT10 - Criar ticket “bug” tipo BÁSICO (checagem de regra)  

**Dado que** a descrição contém "bug" e tipo_cliente = BASICO  
**Quando** a função calcularUrgencia for executada  
**Então** a urgência retornada deve ser "MEDIA"

**Status:** ✅ Passou

---

#### CT11 - Criar ticket “ajuda” tipo GRATUITO (checagem de regra)  

**Dado que** a descrição contém "ajuda" e tipo_cliente = GRATUITO  
**Quando** executar calcularUrgencia  
**Então** a urgência retornada deve ser "BAIXA"

**Status:** ✅ Passou

---

### 2. Processar Fila Pendente

#### CT12 - Processar fila com múltiplos tickets  

**Dado que** existem vários tickets pendentes  
**Quando** o usuário acionar "Processar Fila Pendente"  
**Então** todos os tickets pendentes devem ser atualizados para CLASSIFICADO com urgência calculada

**Status:** ✅ Passou

---

#### CT13 - Ticket com palavras de diferentes impactos (prevalência)  

**Dado que** a descrição contém palavras de impactos distintos (ex.: "offline" e "dúvida")  
**Quando** executar calcularUrgencia para tipo PREMIUM/BASICO/GRATUITO  
**Então** deve prevalecer a palavra de maior impacto conforme matriz

**Status:** ✅ Passou

---

#### CT14 - Atualização sem reload após processamento  

**Dado que** há tickets pendentes exibidos na UI  
**Quando** o usuário processa a fila  
**Então** a interface deve refletir as mudanças sem recarregar a página

**Status:** ✅ Passou

---

### 3. Integração e Feedbacks

#### CT15 - Erro 500 no backend  

**Dado que** o endpoint de processamento retorna 500  
**Quando** o frontend acionar o processamento  
**Então** o frontend deve exibir mensagem de erro amigável e continuar funcional

**Status:** ✅ Passou

---

#### CT16 - Nenhum ticket pendente  

**Dado que** não existem tickets pendentes  
**Quando** o usuário visualiza a fila pendente  
**Então** o frontend deve mostrar indicativo de lista vazia e instruções ou CTA para criar tickets

**Status:** ✅ Passou

---

#### CT17 - Teste de Usabilidade   

**Dado que** o usuário realiza tarefas comuns (criar ticket, processar fila, consultar classificados)  
**Quando** ele executa os fluxos principais da aplicação  
**Então** as ações devem ser intuitivas em até 3 cliques e os feedbacks (toasts/erros) devem ser claros e acionáveis

**Status:** ✅ Passou

---

#### CT18 - Teste de Responsividade   

**Dado que** o usuário acessa a aplicação em dispositivos com larguras variadas  
**Quando** o layout é exibido em mobile, tablet e desktop  
**Então** os elementos principais (formulário, listas, botões) devem se ajustar sem sobreposição e permanecer usáveis

**Status:** ✅ Passou
---


## ✅ Critérios de Aceite

- Todos os testes unitários da regra RN004 (cálculo de urgência) devem passar.  
- O fluxo completo (criar -> processar -> classificar) deve funcionar sem falhas.  
- A UI deve atualizar dinamicamente sem recarregar.  
- As respostas da API devem retornar os códigos HTTP corretos (200, 400, 500).  



## 📊 Prioridades de Execução  

1. Testes Unitários (RN004 - regra de urgência)  
2. Testes E2E (fluxo principal)  
3. Testes de Integração (API e Banco)  
4. Testes Manuais e Exploratório da UI  

---

## 🧠 Abordagem de Teste  

| Abordagem | Descrição | Aplicação |
|------|------------|----------|
| **Caixa Branca** | Valida o código e fluxos internos | Testes Unitários da lógica SLA |
| **Caixa Preta** | Valida entradas e saídas da aplicação | Testes E2E e manuais |

---

## 🧾 Registro de Defeitos

| ID      | Descrição                                     | Tipo        | Severidade | Status     | Responsável | Data       |
| ------- | --------------------------------------------- | ----------- | ---------- | ---------- | ----------- | ---------- |
| [BUG-001](./../README.md#-documentação-de-bug---teste-manual) | Problema na barra de rolagem       | Funcional   | Alta      | Corrigido | Time     | 02/11/2025 |


## 🧮 Métricas de QA

| Métrica                      | Valor |
|-------------------------------|-------|
| Total de Casos de Teste       | 18    |
| Casos Executados              | 18    |
| Casos Aprovados               | 18    |
| Casos Reprovados              | 0     |
| Taxa de Sucesso (%)           | 100%   |
| Defeitos em Aberto            | 0     |
| Defeitos Corrigidos           | 1     |

---

## 📝 Considerações Finais  

- Status geral: 
    - Fluxos críticos (criação, processamento e exibição de tickets) validados com sucesso em ambiente de teste. 
    - Todos os casos propostos (unitários e E2E) passaram nesta rodada de testes.

- Cobertura e confiança: 
    - A regra de urgência (RN004) possui testes unitários abrangentes; 
    - Testes E2E cobrem o fluxo principal, permitindo fazer testes de regressão com facilidade e rapidez. 
    - Taxa de sucesso atual: 100%.

- Riscos e limitações conhecidas: 
    - Testes de performance, segurança e testes em ambiente de produção não foram executados neste ciclo; 




