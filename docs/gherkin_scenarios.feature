Feature: Gestão de Tickets e Cálculo de SLA
  Como usuário do sistema
  Quero cadastrar e processar tickets
  Para acompanhar a classificação de urgência de forma automática

  # ==========================================
  # Criação de Tickets
  # ==========================================

  Scenario: Criar um novo ticket com dados válidos
    Given que o usuário está na tela de gestão de tickets
    And preenche os campos "título", "descrição" e "tipo_cliente"
    When ele clica em "Criar Ticket"
    Then o sistema deve salvar o ticket com status "PENDENTE"
    And o ticket deve aparecer na lista de pendentes sem recarregar a página

  Scenario: Criar ticket com campo obrigatório vazio
    Given que o usuário deixou o campo "descrição" vazio
    When ele tenta criar o ticket
    Then o sistema deve exibir uma mensagem de erro informando que o campo é obrigatório

  # ==========================================
  # Processamento e Classificação
  # ==========================================

  Scenario: Processar fila de tickets pendentes
    Given que existem tickets com status "PENDENTE" no banco de dados
    When o usuário clica em "Processar Fila Pendente"
    Then o sistema deve classificar os tickets conforme a matriz de decisão
    And atualizar a interface mostrando os tickets na lista "Classificada"
    And remover os tickets da lista "Pendente"

  Scenario: Ticket contendo palavras de diferentes impactos
    Given um ticket com descrição "sistema parado e com dúvida"
    And o tipo_cliente é "BASICO"
    When o backend processa a fila
    Then a urgência calculada deve ser "ALTA" (a palavra de maior impacto prevalece)

  # ==========================================
  # Regras da Matriz de Urgência
  # ==========================================

  Scenario Outline: Calcular urgência de ticket conforme tipo de cliente e palavra-chave
    Given um ticket do tipo "<tipo_cliente>"
    And a descrição contém a palavra "<palavra_chave>"
    When o backend processa o ticket
    Then a urgência calculada deve ser "<urgencia>"

    Examples:
      | tipo_cliente | palavra_chave | urgencia  |
      | PREMIUM      | parado        | CRITICA   |
      | PREMIUM      | bug           | ALTA      |
      | PREMIUM      | ajuda         | MEDIA     |
      | BASICO       | parado        | ALTA      |
      | BASICO       | bug           | MEDIA     |
      | BASICO       | ajuda         | BAIXA     |
      | GRATUITO     | parado        | MEDIA     |
      | GRATUITO     | bug           | BAIXA     |
      | GRATUITO     | ajuda         | BAIXA     |

  # ==========================================
  # Feedbacks e Erros
  # ==========================================

  Scenario: Erro no backend ao criar ticket
    Given que o servidor retorna erro 500
    When o usuário tenta criar um ticket
    Then o frontend deve exibir uma mensagem de erro amigável
    And não deve recarregar a página ou travar a interface

  Scenario: Nenhum ticket pendente disponível
    Given que a fila de tickets pendentes está vazia
    When o usuário acessa a página
    Then o sistema deve exibir a lista vazia com a mensagem "Nenhum ticket pendente"
