import type { LucideIcon } from 'lucide-react'
import { BookOpen, Church, Cross, Heart, Sun, Users } from 'lucide-react'

export interface Pastoral {
  id: string
  nome: string
  categoria: string
  dimensao: 'liturgia' | 'formacao' | 'servico'
  icone: LucideIcon
  perspectiva: string
  atuacao: string
  participacao: string
  provisoria?: boolean
}

export const dimensoes = {
  liturgia: 'Vida litúrgica',
  formacao: 'Formação e evangelização',
  servico: 'Serviço e acolhimento',
} as const

export const pastorais: Pastoral[] = [
  {
    id: 'dizimo',
    nome: 'Pastoral do Dízimo',
    categoria: 'Partilha e corresponsabilidade',
    dimensao: 'servico',
    icone: Heart,
    perspectiva:
      'A Pastoral do Dízimo tem como missão conscientizar os fiéis sobre a importância da partilha como um ato de fé, gratidão e corresponsabilidade pela manutenção da Igreja. Por meio da acolhida e do diálogo, a equipe trabalha para mostrar que o dízimo vai além de uma contribuição financeira, sendo um instrumento vital que sustenta as dimensões religiosa, missionária e social da comunidade paroquial.',
    atuacao:
      'Os agentes atuam no acolhimento dos dizimistas antes e depois das celebrações, na atualização de cadastros, na prestação de contas transparente e na realização de campanhas de sensibilização.',
    participacao:
      'Quem deseja ingressar nessa pastoral encontra um ambiente fraterno, ideal para pessoas comunicativas, organizadas e que desejam servir à Igreja promovendo a cultura da generosidade.',
  },
  {
    id: 'catequese',
    nome: 'Pastoral da Catequese',
    categoria: 'Iniciação à vida cristã',
    dimensao: 'formacao',
    icone: BookOpen,
    perspectiva:
      'A Pastoral da Catequese é responsável pela iniciação à vida cristã, preparando crianças, jovens e adultos para receberem os sacramentos da Eucaristia e da Crisma, além de aprofundar o conhecimento sobre a Palavra de Deus e a doutrina católica. O objetivo principal é formar discípulos missionários, ajudando cada catequizando a construir uma relação pessoal e duradoura com Jesus Cristo e com a comunidade.',
    atuacao:
      'Os catequistas conduzem encontros semanais dinâmicos, participam de formações contínuas e acompanham as famílias durante todo o processo de amadurecimento na fé.',
    participacao:
      'Para fazer parte dessa missão, basta ter amor pela evangelização, disposição para estudar e testemunhar o Evangelho, caminhando junto aos que estão dando os primeiros passos na vida eclesial.',
  },
  {
    id: 'batismo',
    nome: 'Pastoral do Batismo',
    categoria: 'Acolhida e sacramentos',
    dimensao: 'liturgia',
    icone: Church,
    perspectiva:
      'A Pastoral do Batismo acolhe as famílias que desejam iniciar seus filhos na fé cristã por meio do primeiro sacramento da Igreja. Sua função é despertar nos pais e padrinhos a consciência da responsabilidade espiritual que assumem ao educar a criança nos caminhos do Evangelho, integrando-a à família de Deus.',
    atuacao:
      'Na prática, os agentes realizam encontros de preparação (cursos de batismo), organizam a documentação necessária e auxiliam o celebrante durante o rito litúrgico na igreja.',
    participacao:
      'É uma pastoral acolhedora e missionária, aberta a casais e leigos que gostam de receber bem as pessoas e transmitir a alegria do nascimento para a vida nova em Cristo.',
  },
  {
    id: 'guarda',
    nome: 'Pastoral da Guarda',
    categoria: 'Acolhimento e organização',
    dimensao: 'servico',
    icone: Users,
    perspectiva:
      'A Pastoral da Guarda dedica-se a zelar pela ordem, segurança e bem-estar de todos os fiéis que frequentam as celebrações, eventos e festas da paróquia. Inspirados pelo espírito de serviço e vigilância fraterna, seus membros garantem que o ambiente da igreja seja sempre tranquilo, organizado e propício à oração e ao encontro com Deus.',
    atuacao:
      'Durante as missas e grandes solenidades, a equipe atua na orientação do fluxo de pessoas, no cuidado com o patrimônio da comunidade e no apoio imediato a idosos, crianças ou qualquer pessoa que necessite de auxílio.',
    participacao:
      'Podem participar homens e mulheres dispostos a doar seu tempo com atenção, cordialidade e senso de responsabilidade pelo próximo.',
  },
  {
    id: 'anunciacao',
    nome: 'Grupo de Evangelização Anunciação',
    categoria: 'Oração e anúncio do Evangelho',
    dimensao: 'formacao',
    icone: Sun,
    perspectiva:
      'O Grupo de Evangelização Anunciação tem como carisma levar a Boa Nova de Jesus Cristo de forma viva e acolhedora, promovendo o encontro pessoal com Deus por meio da oração, do louvor e da partilha da Palavra. O grupo busca reavivar a fé dos paroquianos e alcançar aqueles que estão afastados da vida comunitária.',
    atuacao:
      'Suas atividades envolvem reuniões semanais de oração, pregações, momentos de espiritualidade e ações missionárias dentro e fora da paróquia.',
    participacao:
      'É um espaço aberto a jovens e adultos que desejam aprofundar sua experiência espiritual, desenvolver seus carismas e trabalhar ativamente no anúncio do Evangelho.',
  },
  {
    id: 'eesa',
    nome: 'EESA — Escola de Evangelização Santo André',
    categoria: 'Formação de evangelizadores',
    dimensao: 'formacao',
    icone: BookOpen,
    perspectiva:
      'A Escola de Evangelização Santo André (EESA) é um projeto internacional de nova evangelização que tem como missão formar evangelizadores capacitados para anunciar Jesus Cristo com fervor, novos métodos e novas expressões. Inspirada no apóstolo Santo André — que teve a iniciativa de levar seu irmão Pedro até Jesus —, a escola busca despertar nos batizados o compromisso missionário e o amor profundo pela Palavra de Deus.',
    atuacao:
      'Por meio de cursos dinâmicos, vivenciais e fundamentados na doutrina da Igreja, a EESA oferece uma formação sistemática que transforma a vida espiritual dos participantes e os prepara para atuar em diversas frentes da paróquia.',
    participacao:
      'Qualquer paroquiano que deseje ter um encontro vivo com Deus, aprofundar sua fé e aprender de forma prática como evangelizar pode participar dos cursos e integrar essa missão.',
  },
  {
    id: 'apostolado-oracao',
    nome: 'Apostolado da Oração',
    categoria: 'Rede Mundial de Oração do Papa',
    dimensao: 'liturgia',
    icone: Heart,
    perspectiva:
      'O Apostolado da Oração é um movimento tradicional da Igreja que tem como missão cultivar a devoção ao Sagrado Coração de Jesus e rezar pelas intenções do Papa e pelas necessidades da humanidade. Seus membros oferecem diariamente suas vidas, trabalhos e orações em reparação e intercessão pela Igreja e pelo mundo.',
    atuacao:
      'A atuação do grupo inclui a participação fiel na missa da primeira sexta-feira de cada mês, a recitação do terço, a visita a doentes e o apoio espiritual constante à paróquia.',
    participacao:
      'Pessoas de todas as idades — especialmente aquelas que possuem forte inclinação para a vida contemplativa e de intercessão — são muito bem-vindas para integrar essa corrente de fé.',
  },
  {
    id: 'terco-dos-homens',
    nome: 'Terço dos Homens',
    categoria: 'Devoção mariana e fraternidade',
    dimensao: 'liturgia',
    icone: Users,
    perspectiva:
      'O Terço dos Homens é um movimento que reúne homens de todas as idades para rezar o Santo Terço, fortalecendo a espiritualidade masculina e o papel do homem como pilar de fé na família e na sociedade. Através da devoção a Nossa Senhora, o grupo busca aproximar os homens de Deus e da vida sacramental da Igreja.',
    atuacao:
      'Os encontros acontecem semanalmente na paróquia, em um clima simples, fraterno e acolhedor, onde a oração se une à reflexão da Palavra e à partilha de experiências de vida.',
    participacao:
      'Não é necessário ter conhecimento prévio; basta o desejo de rezar, fortalecer a fé e caminhar junto a outros irmãos na Igreja.',
  },
  {
    id: 'mesce',
    nome: 'MESCE',
    categoria: 'Ministros Extraordinários da Sagrada Comunhão Eucarística',
    dimensao: 'liturgia',
    icone: Cross,
    perspectiva:
      'Os Ministros Extraordinários da Sagrada Comunhão Eucarística (MESCE) têm a nobre função de auxiliar o sacerdote na distribuição da Eucaristia durante as missas e levar o Corpo de Cristo aos enfermos e idosos impossibilitados de ir à igreja. É um ministério de profundo amor e reverência ao Santíssimo Sacramento.',
    atuacao:
      'Além do serviço no altar, os ministros realizam visitas periódicas às residências e hospitais, levando conforto espiritual, oração e a comunhão aos que sofrem.',
    participacao:
      'Os membros são convidados pelo pároco e passam por uma formação litúrgica e espiritual específica, sendo um serviço indicado para leigos comprometidos e com sólida vida de fé.',
  },
  {
    id: 'servidores-do-altar',
    nome: 'Servidores do Altar',
    categoria: 'Serviço e amor à liturgia',
    dimensao: 'liturgia',
    icone: Church,
    perspectiva:
      'O grupo dos Servidores do Altar é formado por crianças, adolescentes e jovens que auxiliam o sacerdote nas celebrações litúrgicas, servindo ao altar com zelo, disciplina e alegria. Essa pastoral desperta desde cedo o amor pela Eucaristia, o respeito pelo sagrado e o espírito de serviço na casa de Deus.',
    atuacao:
      'Durante as missas, os coroinhas cuidam dos objetos litúrgicos, auxiliam no ofertório, conduzem o turíbulo e a cruz processional, ajudando para que a liturgia transcorra com beleza e organização.',
    participacao:
      'Para participar, basta que a criança ou jovem tenha interesse em servir ao altar, contar com o apoio dos pais e participar dos encontros de formação.',
  },
  {
    id: 'liturgia',
    nome: 'Pastoral da Liturgia',
    categoria: 'Celebração e vida sacramental',
    dimensao: 'liturgia',
    icone: BookOpen,
    perspectiva:
      'A Pastoral da Liturgia é responsável por preparar, organizar e animar as celebrações da paróquia, garantindo que cada missa ou rito seja vivido com profundidade, beleza e fiel observância às normas da Igreja. Seu propósito é ajudar a assembleia a participar ativamente do mistério celebrado, favorecendo o encontro com Deus.',
    atuacao:
      'A equipe atua na escala de leitores, na preparação dos comentários, na ornamentação do espaço celebrativo e na coordenação dos momentos da missa, sempre em sintonia com o calendário litúrgico.',
    participacao:
      'Pessoas que gostam de ler bem, têm sensibilidade para a espiritualidade e desejam servir na organização das celebrações têm espaço garantido nessa pastoral.',
  },
  {
    id: 'musica',
    nome: 'Pastoral da Música',
    categoria: 'Música, oração e liturgia',
    dimensao: 'liturgia',
    icone: Sun,
    perspectiva:
      'A Pastoral da Música coloca os dons musicais a serviço da evangelização e da liturgia. Por meio do canto e da música, ajuda a assembleia a rezar, participar das celebrações e viver com mais profundidade os mistérios da fé.',
    atuacao:
      'Sua missão envolve a preparação dos cantos litúrgicos, a organização dos serviços musicais nas celebrações e o cuidado com a harmonia entre música, tempo litúrgico e momentos da Santa Missa.',
    participacao:
      'Pessoas que gostam de cantar, tocar instrumentos ou colaborar na organização musical podem encontrar nesse serviço uma oportunidade de colocar seus talentos a serviço de Deus e da comunidade.',
    provisoria: true,
  },
]
