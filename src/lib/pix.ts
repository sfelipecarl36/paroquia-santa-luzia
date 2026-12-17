// Geração do código "Pix Copia e Cola" (BR Code estático, sem valor definido).

function campoPix(id: string, valor: string) {
  return `${id}${String(valor.length).padStart(2, '0')}${valor}`
}

function calcularCRC16(texto: string) {
  let crc = 0xffff

  for (let i = 0; i < texto.length; i++) {
    crc ^= texto.charCodeAt(i) << 8

    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) !== 0 ? (crc << 1) ^ 0x1021 : crc << 1
      crc &= 0xffff
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0')
}

export function gerarCodigoPix(chave: string, beneficiario: string, tipoChave: string) {
  const tipo = tipoChave.toLowerCase().trim()

  let chaveFormatada = chave.trim()

  if (tipo.includes('celular') || tipo.includes('telefone') || tipo.includes('fone')) {
    const numeros = chave.replace(/\D/g, '')

    if (numeros.length === 11) {
      chaveFormatada = `+55${numeros}`
    } else if (numeros.length === 13 && numeros.startsWith('55')) {
      chaveFormatada = `+${numeros}`
    } else if (chave.startsWith('+55')) {
      chaveFormatada = `+${numeros}`
    } else {
      throw new Error('A chave de celular deve conter DDD e número válido.')
    }
  }

  const nomeBeneficiario = beneficiario
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, '')
    .trim()
    .slice(0, 25)

  if (!nomeBeneficiario) {
    throw new Error('Nome do beneficiário inválido.')
  }

  const cidade = 'BELEM'

  const identificacaoPix = campoPix('00', 'BR.GOV.BCB.PIX') + campoPix('01', chaveFormatada)
  const dadosAdicionais = campoPix('05', '***')

  const payload =
    campoPix('00', '01') +
    campoPix('01', '12') +
    campoPix('26', identificacaoPix) +
    campoPix('52', '0000') +
    campoPix('53', '986') +
    campoPix('58', 'BR') +
    campoPix('59', nomeBeneficiario) +
    campoPix('60', cidade) +
    campoPix('62', dadosAdicionais)

  const payloadComCRC = `${payload}6304`
  return `${payloadComCRC}${calcularCRC16(payloadComCRC)}`
}
