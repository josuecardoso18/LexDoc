import { Alert } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

function texto(valor) {
  return valor || '';
}

function estadoCivilFormatado(valor) {
  const mapa = {
    solteiro: 'solteiro(a)',
    casado: 'casado(a)',
    divorciado: 'divorciado(a)',
    viuvo: 'viúvo(a)',
  };

  return mapa[valor] || valor || '';
}

function dataExtenso() {
  return new Date().toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export async function gerarProcuracaoPDF(cliente, advogado) {
  if (!cliente) {
    Alert.alert('Atenção', 'Selecione um cliente para emitir a procuração.');
    return;
  }

  if (!advogado) {
    Alert.alert('Erro', 'Dados do advogado não encontrados. Faça login novamente.');
    return;
  }

  try {
    const local = texto(cliente.cidade) || texto(advogado.cidade) || 'Niterói';

    const html = `
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>
            body {
              font-family: Arial, Helvetica, sans-serif;
              padding: 45px;
              font-size: 14px;
              line-height: 1.7;
              color: #000;
            }

            h1 {
              text-align: center;
              font-size: 20px;
              margin-bottom: 40px;
            }

            p {
              text-align: justify;
              margin-bottom: 18px;
            }

            .assinatura {
              margin-top: 80px;
              text-align: center;
            }

            .linha {
              margin: 0 auto 5px auto;
              width: 320px;
              border-top: 1px solid #000;
            }
          </style>
        </head>

        <body>
          <h1>PROCURAÇÃO</h1>

          <p>
            <strong>OUTORGANTE:</strong> ${texto(cliente.nome)},
            ${texto(cliente.nacionalidade)},
            ${estadoCivilFormatado(cliente.estadoCivil)},
            ${texto(cliente.profissao)},
            portador(a) da carteira de identidade nº ${texto(cliente.identidade)},
            expedida pelo ${texto(cliente.orgaoExpedidor)},
            inscrito(a) no CPF sob o nº ${texto(cliente.cpf)},
            residente e domiciliado(a) na ${texto(cliente.logradouro)},
            nº ${texto(cliente.numero)},
            ${texto(cliente.complemento)},
            ${texto(cliente.cidade)}/${texto(cliente.uf)},
            CEP ${texto(cliente.cep)}.
          </p>

          <p>
            <strong>OUTORGADO:</strong> ${texto(advogado.nome)},
            advogado(a), inscrito(a) na OAB sob o nº ${texto(advogado.oab)},
            com escritório profissional na ${texto(advogado.logradouro)},
            nº ${texto(advogado.numero)},
            ${texto(advogado.complemento)},
            ${texto(advogado.cidade)}/${texto(advogado.uf)},
            CEP ${texto(advogado.cep)},
            e-mail ${texto(advogado.email)}, telefone ${texto(advogado.telefone)}.
          </p>

          <p>
            Pelo presente instrumento particular de procuração, o(a) OUTORGANTE nomeia e constitui
            seu bastante procurador o(a) OUTORGADO acima qualificado, conferindo-lhe poderes da
            cláusula <em>ad judicia et extra</em>, para o foro em geral, em qualquer Juízo,
            instância ou tribunal, bem como perante órgãos públicos, autarquias, repartições
            administrativas e entidades privadas.
          </p>

          <p>
            Ficam conferidos poderes para propor ações, apresentar defesas, recursos, requerimentos,
            manifestações, acompanhar processos, receber citações e intimações, firmar declarações,
            acordar, transigir, desistir, renunciar, receber e dar quitação, assinar documentos,
            requerer certidões, praticar atos perante órgãos administrativos, substabelecer, com ou
            sem reserva de poderes, e praticar todos os demais atos necessários ao fiel cumprimento
            deste mandato.
          </p>

          <p>${local}, ${dataExtenso()}.</p>

          <div class="assinatura">
            <div class="linha"></div>
            ${texto(cliente.nome)}<br />
            Outorgante
          </div>
        </body>
      </html>
    `;

    const arquivo = await Print.printToFileAsync({ html });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(arquivo.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Compartilhar procuração',
        UTI: 'com.adobe.pdf',
      });
    } else {
      await Print.printAsync({ uri: arquivo.uri });
    }
  } catch (error) {
    Alert.alert('Erro', 'Não foi possível gerar a procuração em PDF.');
  }
}
