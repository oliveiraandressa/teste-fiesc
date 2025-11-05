# PriorityFlow - Sistema de Gestão de Tickets com SLA (Avaliação prática - FIESC)
Autor: Andressa de Oliveira

## 📝 Descrição do Projeto
Projeto de avaliação técnica para criação de sistema de tickets com cálculo de SLA e classificação de urgência de acordo com [o enunciado proposto.](./docs/enunciado_teste.md)  

## 🛠 Tecnologias Utilizadas
- **Backend:** Node.js, Express, PostgreSQL
- **Frontend:** ReactJS (Javascript)
- **Testes:** Jest (unitário), Cypress (E2E)
- **Containerização:** Docker
- **Versionamento:** Git

---

## ⚡Decisões Técnicas

### Ambiente e BD  

- **Docker Compose**  
    Garante ambiente consistente.  

- **Estrutura de pastas**  
    A estrutura do projeto foi organizada por responsabilidade para facilitar entendimento, execução e manutenção. 

- **PostgreSQL**  
    Banco de dados escolhido pela organização do desafio.


### Backend  

- **Node.js / Express (javascript)**  
    Backend leve e de fácil integração com PostgreSQL.

### Frontend   
- **Javascript (ReactJS)**  
    Escolhido pela versatilidade e rapidez de desenvolvimento.

### QA e Testes
- **Cypress**  
    Escolhido para testes E2E, permite automatizar navegação no frontend e validar lógica de negócio.

- **Jest**
    Escolhido por ser simples de configurar e usar.

---

## 🚀 Como Rodar o Projeto

Pré-requisitos
- Node 18+, npm 
- Docker e Docker Compose instalados (Windows: Docker Desktop) e em execução na máquina antes de rodar os comandos do Compose.
- PostgreSQL (ou usar via docker-compose)
- Portas livres: 3000 (frontend), 4000 (backend), 5432 (Postgres) e 8080 (Adminer). 
> Se algum estiver ocupado, altere o docker-compose.yml.

### Setup rápido (local)
1. Clonar repo

````powershell
# PowerShell / CMD
git clone https://github.com/SENAI-SD/qa-junior-02521-2025-415.489.938-40.git

cd qa-junior-02521-2025-415.489.938-40.git
````

2. Backend:

````powershell
cd backend
npm ci
npm start
# ajuste o .env com conexão Postgres
````

3. Frontend:
````powershell
  cd frontend
  npm ci
  npm run dev
````

## Executar com Docker (recomendado)

1. Clonar repo:
```powershell
# PowerShell / CMD

git clone https://github.com/SENAI-SD/qa-junior-02521-2025-415.489.938-40.git

cd qa-junior-02521-2025-415.489.938-40.git

docker-compose up --build -d
```
2. Verificar logs:
```bash
docker-compose logs -f backend db frontend
```
3. Acessos:
- Frontend: http://localhost:3000
- Backend (API): http://localhost:4000
- Adminer (opcional): http://localhost:8080 
  conectar com Server=db, Username=user, Password=testeFiesc, Database=tickets

Reiniciar / limpar volumes (remove dados do DB):
```bash
docker-compose down --volumes --remove-orphans
docker-compose up --build -d
```


### Rodar Testes - Cypress 

- Unit tests (Jest):
```powershell
cd backend
npm test
cd ../frontend
npm test
```
- E2E (Cypress):
```powershell
cd frontend
npx cypress open
```
![Evidência do teste automatizado com os test cases propostos](./docs/testes_cypress.gif)

---

## 🧩 Estrutura Principal do Projeto

````
/qa-junior-02521-2025-415.489.938-40

/ (raiz)
  docker-compose.yml        # orquestra DB, backend e frontend
  README.md
  sonar-project.properties  # config Sonar 
  /backend
    package.json            # scripts, dependências
    Dockerfile              # build do container backend
    index.js                # entrypoint do servidor
    /src
      /controllers
      /models
      /routes
  /frontend
    package.json            # scripts, dependências 
    Dockerfile              # build multi-stage do frontend
    index.html
    /src
      main.jsx
      App.jsx
      /components
      /pages
      /assets
        /styles
  /db
    init/
      init.sql              # script de inicialização do Postgres
  /docs
    plano_teste.md


````
---

## ⚙️ Funcionalidades

- Criar tickets com título, descrição e tipo de cliente
- Visualizar fila de tickets pendentes
- Processar fila pendente e classificar tickets por urgência
- Visualizar fila classificada com urgência calculada
- Feedback amigável de erros  

---

## 📌 Requisitos Não Atendidos  

❌ **RQNF7:** Testes de integração para o backend. 
**Motivo:** Não houve tempo o suficiente

❌ **RQNF10**: Relatório SonarQube
**Motivo:** Não houve tempo o suficiente

---

## 🔧 Revisão de Código e Melhorias

Sugestão de melhorias:
- Inclusão de itens que melhorem a acessibilidade do site
- Inclusão de validações de segurança no formulário
- Paginação da API
- Opção de finalizar o ticket

---

## 🐞 Documentação de Bug 

**ID:** `BUG-001`  
**Caso de Teste:** `CT-001`  
**Título:** Problema na barra de rolagem  
**Teste:** Funcional (manual)

### 📋 **Descrição Detalhada**
> **Comportamento Observado:**  
> Ao iniciar os testes, com o aumento do número de cards nas filas, notei que a barra de rolagem não estava funcionando corretamente, impedindo o prosseguimento dos testes. 
>
> **Comportamento Esperado:**  
> Espera-se que a tela se adapte não só em nível de responsividade mas também com o aumento de itens nas filas e que seja possível continuar navegando pela mesma.

---

### 🔁 **Passos para Reproduzir**
1. Acessar a tela inicial 
2. Cadastrar mais de 4 tickets  
3. Tentar rolar a tela pra visualizar os últimos cards

---

### ⚙️ **Informações Técnicas**
- **Severidade:** Alta  
- **Prioridade:** Alta  
- **Status:** Corrigido  
- **Responsável:** Andressa Oliveira 
- **Ambiente:** Chrome (versão atual)
- **Data:** 02/11/2025

---

### 📎 **Anexos / Evidências**
![Evidência do bug](./docs/evidencia.png)


---


## 📂 Documentação

- **QA**
  [Plano de teste](./docs/test_plan.md)  
  [Arquivo Gherkin](./docs/gherkin_scenarios.feature)

- **Outros links úteis**  
  [Ícones utilizados](https://www.svgrepo.com/)