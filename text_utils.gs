// Normalização de nomes recebidos na planilha 
// Neste cenário os nomes chegam por email, então se faz preciso normalizar.
function obterNomeSolicitante(email){

  const solicitantes = {
    "email@email.com.br" : "Nome do responsável A",
    "email2@email.com.br" : "Nome do responsável B"
  };

  const emailNormalizado = String(email).trim().toLocaleLowerCase();

  return solicitantes[emailNormalizado] || email;
}