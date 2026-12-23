const PLANILHA_ID = "ID_DA_PLANILHA"
const NOME_ABA = "Nome da aba a ser utilizada"

function obeterPlanilha(){
  const spreadsheet = SpreadsheetApp.openById(PLANILHA_ID);
  const sheet = spreadsheet.getSheetByName(NOME_ABA);

  if (!sheet){
      throw new Error ("A aba não foi encontrada");
  }

  return sheet;
}