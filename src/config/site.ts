// Informações institucionais centralizadas.
// Qualquer alteração de contato, endereço ou redes sociais deve ser feita aqui.

export const site = {
  nome: 'Paróquia Santa Luzia do Bom Futuro',
  nomeCurto: 'Santa Luzia',
  arquidiocese: 'Arquidiocese de Belém',
  regiaoEpiscopal: 'Região Episcopal Coração Eucarístico de Jesus',
  fundacao: 2014,
  url: 'https://www.paroquiasantaluziadobomfuturo.com',
  descricao:
    'Site oficial da Paróquia Santa Luzia do Bom Futuro, em Belém do Pará. Horários de missas, notícias, pastorais, dízimo e informações da comunidade.',

  endereco: {
    logradouro: 'Rua Bragança, 103A',
    bairro: 'Parque Verde',
    cidade: 'Belém',
    uf: 'PA',
    cep: '66633-630',
    completo: 'Rua Bragança, 103A – Parque Verde, Belém - PA, 66633-630',
    latitude: -1.368678,
    longitude: -48.4394465,
  },

  mapa: {
    link: 'https://www.google.com/maps/place/Par%C3%B3quia+Santa+Luzia+do+Bom+Futuro/@-1.3688296,-48.4396789,18.75z/data=!4m6!3m5!1s0x92a461d4cfdc3283:0x262032cb7b7118ec!8m2!3d-1.368678!4d-48.4394465!16s%2Fg%2F11bzzzcm1m',
    rotas:
      'https://www.google.com/maps/dir/?api=1&destination=-1.368678%2C-48.4394465',
    embed:
      'https://www.google.com/maps?q=-1.368678,-48.4394465&z=17&output=embed',
  },

  whatsapp: {
    numero: '5591983794121',
    exibicao: '(91) 98379-4121',
  },

  secretaria: {
    dias: 'Terça-feira a sábado',
    manha: '08h às 12h',
    tarde: '15h às 18h',
  },

  paroco: 'Pe. Francisco Valter Lopes',

  redes: {
    instagram: {
      url: 'https://www.instagram.com/paroquiasantaluziabomfuturo/',
      usuario: '@paroquiasantaluziabomfuturo',
    },
    facebook: {
      url: 'https://www.facebook.com/profile.php?id=61554055960689',
    },
  },
} as const

export function linkWhatsApp(mensagem?: string) {
  const base = `https://wa.me/${site.whatsapp.numero}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

export const navegacaoPrincipal = [
  { label: 'Início', path: '/' },
  { label: 'Paróquia', path: '/paroquia' },
  { label: 'Notícias', path: '/noticias' },
  { label: 'Missas', path: '/missas' },
  { label: 'Dízimo', path: '/doacoes', labelLongo: 'Dízimo e Doações' },
  { label: 'Pastorais', path: '/pastorais' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Contato', path: '/contato' },
] as const
