# Notificações de agendamento por e-mail

Automação desenvolvida em Google Apps Script para monitorar solicitações de agendamento de conteúdos e enviar notificações automáticas aos responsáveis.

## Contexto

O projeto surgiu da necessidade de acompanhar solicitações de agendamento sem depender da verificação constante de uma planilha operacional.

A solução identifica novas solicitações destinadas ao responsável, consulta informações complementares no BigQuery e envia um e-mail contendo os dados necessários para o acompanhamento da demanda.

## Funcionalidades

- Processamento automático de novas respostas de formulário.
- Filtragem por status e responsável.
- Consulta parametrizada ao BigQuery pelo código do criativo.
- Identificação do solicitante.
- Envio de notificações HTML contendo status, data de postagem, solicitante e horário da solicitação.
- Instalação automatizada do gatilho de execução, evitando instalações duplicadas.

## Estrutura do projeto

| Arquivo | Responsabilidade |
| --- | --- |
| `main.gs` | Orquestração do fluxo, validação do status e responsável e composição da notificação. |
| `consulta_BQ.gs` | Consulta SQL parametrizada ao BigQuery. |
| `enviar_email.gs` | Envio de notificações formatadas em HTML. |
| `gatilho.gs` | Criação do gatilho automático de envio de formulário. |
| `sheet_service.gs` | Configuração e acesso à planilha. |
| `text_utils.gs` | Conversão dos e-mails dos solicitantes em nomes. |

## Tecnologias

- Google Apps Script e JavaScript
- Google Sheets
- Google BigQuery e SQL
- Gmail
- HTML

## Configuração e utilização

1. Crie um projeto no Google Apps Script e adicione os arquivos `.gs` deste repositório.
2. Em `sheet_service.gs`, configure o ID da planilha e o nome da aba.
3. Em `main.gs`, ajuste as colunas, os status permitidos, o responsável e o e-mail de destino de acordo com seu fluxo operacional.
4. Em `consulta_BQ.gs`, informe o ID do projeto e o caminho da tabela no BigQuery, adequando os campos da consulta à estrutura de seus dados. Habilite o serviço avançado BigQuery no Apps Script e assegure as permissões necessárias de consulta.
5. Em `text_utils.gs`, configure o mapeamento dos e-mails para os nomes dos solicitantes.
6. Execute a função `criarGatilho()`, em `gatilho.gs`, e conceda as permissões necessárias. O gatilho é instalado para o evento de envio de formulário na planilha configurada.
7. Envie uma resposta de teste pelo formulário, com os dados e status esperados, para verificar o fluxo completo.

> Os identificadores, nomes e e-mails presentes nesta versão são exemplos e devem ser substituídos pelas configurações do ambiente de destino.

## Benefícios operacionais

- Redução da necessidade de monitoramento manual.
- Maior previsibilidade das demandas.
- Registro das solicitações recebidas por e-mail.
- Melhor acompanhamento do fluxo de agendamentos.

---

Projeto desenvolvido em setembro de 2026, aplicado a um ambiente operacional real e disponibilizado no GitHub com configurações anonimizadas.
