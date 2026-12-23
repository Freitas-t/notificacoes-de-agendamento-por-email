// Antes de testar, execute essa função para criar o gatilho necessário para o correto funcionamento da automação.
function criarGatilho(){

  const gatilhos = ScriptApp.getProjectTriggers();

  const jaExiste = gatilhos.some(
    gatilho => gatilho.getHandlerFunction() === "aoReceberResposta"
  );
  if (jaExiste){
    Logger.log("O gatilho já existe.");
    return;
  }

  ScriptApp.newTrigger("aoReceberResposta")
    .forSpreadsheet(PLANILHA_ID)
    .onFormSubmit()
    .create();
  Logger.log("Gatilho criado com sucesso.");
}