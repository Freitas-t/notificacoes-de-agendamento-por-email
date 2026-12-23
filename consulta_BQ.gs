// No meu caso havia uma necessidade de consultar um banco para obter informações das solicitações
// e resolvi chamando com essa função

function consultaBigQuery(codCriativo){

  const projectId = "NOME_DO_PROJETO"; //
  const query = ` 
    SELECT data_postagem_veiculacao
    FROM \`tabela_das_informações\`
    WHERE codigo_criativo = @codCriativo;
  `;

  const request = {
    query: query,
    useLegacySql: false,
    parameterMode: "NAMED",
    queryParameters:[
      {
        name: "codCriativo",
        parameterType: {
          type: "STRING"
        },
        parameterValue: {
          value: codCriativo
        }
      }
    ]
  }

  const resultado = BigQuery.Jobs.query(request, projectId);
  const dataPostagem = resultado.rows[0].f[0].v;

  //Logger.log(resultado);
  //Logger.log(dataPostagem);

  return dataPostagem;
  
}
