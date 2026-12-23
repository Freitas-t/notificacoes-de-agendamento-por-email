function enviarEmail(destinatario, assunto, mensagem){
  
  GmailApp.sendEmail(
    destinatario,
    assunto,
    "Existe um novo conteúdo disponível para agendamento.",
    {
      htmlBody: mensagem
    }
  );

}