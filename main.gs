function aoReceberResposta(e) {

  const linha = e.range.getRow();
  const sheet = e.range.getSheet();

// Todos as variáveis são as existestentes e que são pertinentes ao envio do email.
// Ajustar a sua real necessidade.
  const horaSolicitada = sheet.getRange(linha, 1).getValue();
  const codCriativo = sheet.getRange(linha, 2).getValue();
  const status = sheet.getRange(linha, 10).getValue();
  const responsavel = sheet.getRange(linha, 14).getValue();
  const emailSolicitante = sheet.getRange(linha, 22).getValue();
  const solicitante = obterNomeSolicitante(emailSolicitante);
  const statusPermitidos = ["Pode Agendar", "Postar Manual"];

  if(
    statusPermitidos.includes(status) &&
    responsavel === "Nome do responsável ou dado disponível"
  ){
    const horaFormatada = Utilities.formatDate(
      horaSolicitada,
      Session.getScriptTimeZone(),
      "dd/MM/yyyy HH:mm"
    );

    const dataDePostagem = consultaBigQuery(codCriativo);

    const dataPostagemConvertida = new Date(dataDePostagem);

    const postagemFormatada = Utilities.formatDate(
      dataPostagemConvertida,
      Session.getScriptTimeZone(),
      "dd/MM/yyyy HH:mm"
    );

    const destinatario = "exemplo@email.com";
    const assunto = "Novo agendamento recebido";

    const mensagem = `
    <h2>Novo agendamento recebido</h2>
    
    <p>
    Existe um novo conteúdo com status <strong>${status}</strong>.
    </p>

    <p>
    <strong>Data de postagem:</strong> ${postagemFormatada}
    </p>

    <p>
    <strong>Solicitado por:</strong> ${solicitante}
    </p>
    
    <p>
      <strong>Solicitado em:</strong> ${horaFormatada}
      </p>
    `;

    enviarEmail(destinatario, assunto, mensagem);
  }
}