# Orientações Avaliação Prática – Estudo de Caso: Gestor de Prioridade 

1. Introdução 

Olá, candidato(a)! 

Seja bem-vindo(a) à nossa avaliação prática. Este desafio foi projetado para nos ajudar a compreender suas habilidades técnicas na resolução de problemas, sua capacidade de atuar em softwares de qualidade e sua familiaridade com boas práticas. 

O objetivo é desenvolver uma pequena aplicação web, o "Gestor de Prioridade", que simula uma ferramenta de HelpDesk para triagem de tickets de suporte. 

O ponto central do desafio está na implementação da lógica de negócio que, a partir de uma fila de “tickets” pendentes, classifica e aplica a urgência (SLA) correta com base em regras de negócio definidas. O frontend servirá como a interface para criar “tickets” e visualizar o resultado do processamento. 

Desejamos a você boa sorte e estamos ansiosos para ver sua solução! 


2. Resumo do Desafio 

A avaliação consiste na criação de: 

Frontend: Uma interface web simples onde o usuário possa cadastrar novos tickets e visualizar as filas de tickets pendentes e classificados. 

Backend: A lógica responsável por receber os tickets, salvá-los no banco e, principalmente, aplicar as regras de negócio para cálculo do SLA. 

Testes Unitários: Cobertura de testes que valide a correta implementação da lógica de negócio do cálculo de SLA. 

Testes automatizados: Implemente o teste de fumaça (Robot Framework, Cypress ou Playwright). 

 

3. O que será avaliado 

Qualidade do Código-Fonte: Clareza, organização, manutenibilidade, complexidade cognitiva e adesão a convenções de estilo. 

Lógica de Negócio: Correta implementação do algoritmo de classificação de SLA. 

Arquitetura e Design: Divisão clara de responsabilidades entre camadas, classes e/ou módulos. 

Qualidade dos Testes: Relevância e eficácia dos testes unitários na validação das regras de negócio. 

Boas Práticas de Versionamento: Clareza e organização no histórico de commits do Git. 

Qualidade da Usabilidade: Uma interface simples, intuitiva e que forneça feedback claro ao usuário. 

Documentação: Clareza das instruções para configuração e execução do projeto no arquivo README.md. 

 

4. Requisitos Não Funcionais (RQNF) 

**RQNF1** - Indispensável: O sistema (backend e frontend) deve ser desenvolvido utilizando uma das seguintes linguagens orientadas a objeto: Java, PHP ou Javascript. O banco de dados deverá ser o PostgreSQL. 

**RQNF2** - Diferencial: A aplicação deve ser executável via Docker. Não é obrigatória a separação em contêineres distintos para frontend e backend. 

**RQNF3** - Indispensável: A regra de negócio relacionada ao cálculo de urgência/SLA deve possuir cobertura de testes unitários. 

**RQNF4** - Diferencial: O backend deverá retornar códigos de status HTTP adequados para cada tipo de resposta. 

**RQNF5**- Indispensável: O frontend deve ser capaz de tratar possíveis erros e apresentar um feedback amigável ao usuário. 

**RQNF6** - Indispensável: A aplicação deverá possuir um arquivo README.md, documentando o projeto, as decisões tomadas e, principalmente, as instruções de como configurar e executar a aplicação. 

**RQNF7** - Diferencial: A criação de testes de integração para o backend. 

**RQNF8** - Indispensável: A criação de testes E2E (Robot, Cypress ou Playwright) que naveguem pela interface web. 

**RQNF9** - Indispensável: Após o desenvolvimento da aplicação, realize uma revisão no código fonte e, com suas palavras, aponte no "readme" do projeto possibilidades de melhoria. 

**RQNF10**- Diferencial: utilizando a ferramenta SonarQube, forneça um relatório no “readme” do projeto, apontando os problemas encontrados, e cite pontos prioritários de ajustes a curto prazo que tragam maior benefício com o menor risco possível para o projeto. 

**RQNF11** - Indispensável: escreva em Gherkin especificações de uso e aponte no “readme” a localização da documentação versionada. 

**RQNF12** - Indispensável: crie um plano de testes visando entregar a aplicação com a maior cobertura possível e defina qual estratégia deve ser adotada para realizar os testes a curto prazo, elencando as prioridades. Aponte no “readme” a localização do arquivo versionado. 

**RQNF13** - Indispensável: indique no plano de testes quais foram os testes de caixa branca e caixa preta executados. 

**RQNF14** - Indispensável: indique no plano de testes quais as categorias de testes foram executadas. 

**RQNF15** - Indispensável: fornecer um relatório descrevendo no “readme” do projeto pelo menos um bug identificado por um teste funcional manual na sua aplicação. 

**RQNF16** - Indispensável: fornecer um relatório descrevendo no “readme” do projeto os requisitos (funcionais e não funcionais) que não foram atendidos e o motivo pelo qual não foi possível atendê-los. 


5. Requisitos Funcionais e Regras de Negócio (RF e RN) 

5.1. Dados padrão: 

    Para garantir a consistência da avaliação, utilize os dados de entrada (cenários) definidos na seção "7. Casos de teste" (e/ou do arquivo test_cases.json fornecido no repositório da prova) para guiar a criação dos seus testes unitários e E2E. 

5.2. Requisitos e Regras 

**RF001:** Tela Única de Gestão (Layout) O sistema deve prover uma única página web que consolida todas as funcionalidades da aplicação (criar e visualizar). 

**RN001.1** (Formulário): A página deve exibir, em um local (ex: topo ou lateral), um formulário para criação de novos “tickets”. 

    Campos: titulo (input text), descricao (textarea) e tipo_cliente (select/dropdown: 'GRATUITO', 'BASICO', 'PREMIUM'). 

**RN001.2** (Filas de Visualização): A página deve exibir, de forma clara (ex: lado a lado ou um abaixo do outro), duas listas/tabelas: 

    Lista 1 (Fila Pendente): Deve conter todos os “tickets” com status: 'PENDENTE'. 

    Lista 2 (Fila Classificada): Deve conter todos os “tickets” com status: 'CLASSIFICADO', exibindo claramente a urgencia_calculada (Baixa, Média, Alta, Crítica). 

**RN001.3** (Botão de Ação): A página deve exibir um botão principal (ex: "Processar Fila Pendente") que dispara a lógica de classificação em lote. 

**RF002:** Ação - Criar Ticket Define a interação do formulário (de RN001.1). 

**RN002.1:** Ao submeter o formulário de criação de ticket: 

A lógica de backend deve salvar o ticket no banco PostgreSQL com status: 'PENDENTE' e urgencia_calculada: NULL. 

**RN002.2** (Feedback de UI): Após salvar, a Lista 1 (Fila Pendente) na tela deve ser atualizada (sem a necessidade de um refresh completo da página) para exibir o ticket recém-criado. 

**RF003:** Ação - Processar Fila de Triagem (Lógica Principal) Define a interação do botão (de RN001.3). 

**RN003.1:** Ao clicar no botão "Processar Fila Pendente": 

    A lógica de backend deve buscar no banco de dados todos os tickets que estejam com status: 'PENDENTE'. 

**RN003.2:** O sistema deve iterar sobre cada ticket encontrado e aplicar a "Matriz de Decisão de Urgência" (definida no RF004) para definir sua urgência. 

****RN003.3:** **Cada ticket processado deve ser atualizado no banco com a urgencia_calculada correta (BAIXA, MEDIA, ALTA, CRITICA) e seu status deve ser alterado para 'CLASSIFICADO'. 

**RN003.4** (Feedback de UI): Após o processamento ser concluído, as listas na tela devem ser atualizadas: 

    Os tickets processados devem sumir da "Lista 1 (Fila Pendente)". 

    Os mesmos “tickets” devem aparecer na "Lista 2 (Fila Classificada)" com sua respectiva urgência. 

**RF004:** Matriz de Decisão de Urgência. Esta é a regra de negócio central, que deve ser implementada no backend. A urgência é definida por uma matriz que cruza o tipo_cliente com palavras-chave (case-insensitive) encontradas no campo descricao. 

**RN004.1:** Palavras-chave de Impacto: 

    Críticas: "parado", "offline", "não funciona", "down", "fora do ar". 

    Altas: "erro", "bug", "lento", "lentidão", "falha de acesso". 

    Médias: "dúvida", "como fazer", "ajuda", "orientação". 

**RN004.2:** (REGRA PRINCIPAL) Se a descrição de um ticket contiver palavras de diferentes impactos (ex: "parado" e "dúvida"), a palavra-chave de maior impacto (Crítica, neste caso) deve prevalecer no cálculo. 

**RN004.3:** Matriz de Classificação: 

    Se tipo_cliente == 'PREMIUM': 

    Se contiver palavras Críticas -> Urgência = CRITICA 

    Senão, se contiver palavras Altas -> Urgência = ALTA 

    Senão (contiver Médias ou nenhuma palavra-chave) -> Urgência = MEDIA 

    Se tipo_cliente == 'BASICO': 

    Se contiver palavras Críticas -> Urgência = ALTA 

    Senão, se contiver palavras Altas -> Urgência = MEDIA 

    Senão (contiver Médias ou nenhuma palavra-chave) -> Urgência = BAIXA 

    Se tipo_cliente == 'GRATUITO': 

    Se contiver palavras Críticas -> Urgência = MEDIA 

    Senão (qualquer outra palavra-chave ou nenhuma) -> Urgência = BAIXA 

6. Protótipo:  

![prototipo](prototipo.png)

7. Casos de teste: 

    Cenário de teste 1: Na tela de gestão, criar um ticket PREMIUM com a palavra "parado" na descrição. O ticket deve aparecer na "Fila Pendente". Em seguida, clicar em "Processar Fila". 

    Resultado Esperado: O ticket deve sair da lista "Pendente" e aparecer na lista "Classificada" com a urgência CRITICA. 

    Cenário de teste 2: Na tela de gestão, criar um ticket BASICO com a palavra "parado". Clicar em "Processar Fila". 

    Resultado Esperado: O ticket deve mover-se para a lista "Classificada" com a urgência ALTA. 

    Cenário de teste 3: Na tela de gestão, criar um ticket GRATUITO com a palavra "lento". Clicar em "Processar Fila". 

    Resultado Esperado: O ticket deve mover-se para a lista "Classificada" com a urgência BAIXA. 

    Cenário de teste 4: Na tela de gestão, criar um ticket PREMIUM com "dúvida" e "não funciona" na descrição. Clicar em "Processar Fila". 

    Resultado Esperado: O ticket deve mover-se para a lista "Classificada" com a urgência CRITICA (validando a RN 004.2). 

    Cenário de teste 5: Na tela de gestão, criar um ticket BASICO sem palavras-chave. Clicar em "Processar Fila". 

    Resultado Esperado: O ticket deve mover-se para a lista "Classificada" com a urgência BAIXA. 

    Cenário de teste 6: Na tela de gestão, criar um ticket PREMIUM com "AJUDA". Clicar em "Processar Fila". 

    Resultado Esperado: O ticket deve mover-se para a lista "Classificada" com a urgência MEDIA. 