export const tel = '(42) 3323-5392';
export const telHref = 'tel:+554233235392';
export const zap = (msg = 'Oi! Gostaria de falar com o Wulf Hospital Veterinário.') =>
  `https://wa.me/554233235392?text=${encodeURIComponent(msg)}`;
export const mapa = 'https://www.google.com/maps/search/?api=1&query=R.+J%C3%BAlia+Wanderley+162+Ponta+Grossa';
export const instagram = 'https://instagram.com/wulfhospitalveterinario';
export const email = 'contato@wulf.com.br';
export const meusPets = 'https://meu.simplespet.com.br/access/login';
export const rt = 'Responsável técnico: Guilherme Dallazen Aguiar, CRMV-\u2060PR\u00a012.451';

export const empresa = { razao: 'Hospital Veterinário e Centro Médico Wulf Ltda.', cnpj: '59.222.754/0001-39' };
// Código do Google Tag Manager (GTM-XXXXXXX), na variável PUBLIC_GTM_ID da Vercel. Vazio: sem rastreio e sem aviso de cookies.
export const gtm = /^GTM-[A-Z0-9]+$/.test(import.meta.env.PUBLIC_GTM_ID ?? '') ? import.meta.env.PUBLIC_GTM_ID : '';

export const nav = [
  ['Serviços', '/servicos'],
  ['Plano Bem-Estar', '/plano-bem-estar-wulf'],
  ['Sobre', '/sobre-nos'],
  ['Blog', '/blog'],
  ['Contato', '/contato'],
];

// cor: ambar | menta | teal | petro
export const servicos = [
  {
    slug: 'atendimento-veterinario-24h', cor: 'ambar', nome: 'Atendimento 24h', foto: 'Consultório da Wulf com mesa de atendimento e maca', img: 'consultorio-2',
    titulo: 'Atendimento veterinário 24 horas', seo: 'Atendimento Veterinário 24h em Ponta Grossa',
    chamada: 'Consultas, urgências e emergências, com médico veterinário no hospital a qualquer hora.',
    texto: 'Atendemos cães e gatos de Ponta Grossa e dos Campos Gerais, de dia, de noite, no domingo e no feriado. Consultório, sala de procedimentos, exames e internação ficam no mesmo prédio, então ninguém precisa atravessar a cidade no meio do atendimento.',
    itens: ['Consulta de clínica geral', 'Urgência e emergência', 'Vacinação com hora marcada, depois da avaliação', 'Vermifugação e check-up', 'Encaminhamento direto para exame, internação ou cirurgia'],
    blocos: [
      ['Quando vir na hora', 'Dificuldade para respirar, dor forte, vômito ou diarreia que não param, trauma, suspeita de intoxicação, convulsão, sangramento, muita apatia ou recusa de comida por tempo demais. Mudou de comportamento de repente? Também vale ligar. Em emergência, ligue antes de sair de casa para a equipe orientar o transporte.'],
      ['Sobre as vacinas', 'Vacina é decisão clínica. O veterinário avalia o animal, considera idade, espécie, rotina e histórico, aplica e registra tudo no prontuário.'],
    ],
    faq: [
      ['Vocês atendem mesmo 24 horas, todos os dias?', 'Sim, inclusive fim de semana e feriado.'],
      ['Preciso agendar?', 'Para consulta de rotina, sim, pelo WhatsApp ou telefone. Em urgência, ligue e venha.'],
      ['Posso receber um diagnóstico por telefone?', 'Não. O diagnóstico depende de examinar o animal e, muitas vezes, de exames complementares.'],
      ['Como funciona na emergência?', `Ligue para ${tel}. A equipe orienta o transporte e prepara o atendimento para quando vocês chegarem.`],
    ],
    msg: 'Oi! Preciso de atendimento veterinário.',
  },
  {
    slug: 'internacao-veterinaria-24h', cor: 'menta', nome: 'Internação', foto: 'Sala de internação da Wulf com boxes individuais', img: 'internacao',
    titulo: 'Internação veterinária 24 horas', seo: 'Internação Veterinária 24h em Ponta Grossa',
    chamada: 'Acompanhamento da equipe dia e noite, com notícias periódicas para a família.',
    texto: 'A internação é para quem precisa de observação, soro, oxigênio, medicação na hora certa ou recuperação depois de uma cirurgia. A equipe está no hospital 24 horas e acompanha cada mudança no quadro.',
    itens: ['Equipe no hospital 24 horas', 'Fluidoterapia, oxigenoterapia e medicação programada', 'Suporte a casos críticos e pós-operatório', 'Acompanhamento de animais idosos ou debilitados', 'Notícias periódicas para a família'],
    blocos: [
      ['Tudo perto', 'Laboratório, exames de imagem e centro cirúrgico ficam no mesmo hospital. Se o quadro muda, a equipe reavalia e pode pedir exame aqui mesmo.'],
    ],
    faq: [
      ['Quanto tempo dura a internação?', 'De algumas horas a alguns dias. O veterinário define o plano de tratamento e a frequência de medicação e monitoramento conforme o caso.'],
      ['Posso visitar?', 'Pode. As visitas são combinadas com a equipe para respeitar o descanso e a segurança de quem está internado.'],
      ['Cães e gatos ficam juntos?', 'Não. Cada espécie tem seu ambiente, o que reduz o estresse.'],
      ['Como fico sabendo do meu animal?', 'A equipe entra em contato periodicamente para contar a evolução, os exames feitos e qualquer mudança no tratamento.'],
    ],
    msg: 'Oi! Quero falar sobre internação.',
  },
  {
    slug: 'exames-diagnostico-veterinario', cor: 'teal', nome: 'Exames', foto: 'Sala de ultrassonografia da Wulf', img: 'exames-ultrassom',
    titulo: 'Exames e diagnóstico', seo: 'Exames e Diagnóstico Veterinário em Ponta Grossa',
    chamada: 'Laboratório, raio-x e ultrassom no próprio hospital, com laudo de médico veterinário.',
    texto: 'Os exames de laboratório e de imagem são feitos no próprio hospital. O resultado chega ao veterinário que está com o caso, na consulta, na urgência ou antes de uma cirurgia.',
    itens: ['Hemograma, bioquímico e perfis laboratoriais', 'Radiografia digital', 'Ultrassonografia', 'Eletrocardiograma e ecocardiograma', 'Endoscopia e colonoscopia'],
    blocos: [
      ['Como funciona', 'O veterinário responsável pelo caso pede o exame, a equipe técnica executa e o resultado é lido junto com a avaliação clínica. Você recebe impresso ou digital, como preferir.'],
    ],
    faq: [
      ['Preciso agendar?', 'Exames de imagem geralmente são agendados. Em urgência, são feitos conforme a necessidade do caso.'],
      ['Precisa de jejum?', 'Depende do exame. A equipe explica o preparo quando você marca.'],
      ['Quem lê o resultado?', 'Um médico veterinário, que elabora o laudo e conversa com você no retorno ou na consulta.'],
      ['O exame substitui a consulta?', 'Não. Ele complementa a avaliação do veterinário.'],
    ],
    msg: 'Oi! Quero marcar um exame.',
  },
  {
    slug: 'cirurgia-anestesia-veterinaria', cor: 'petro', nome: 'Cirurgia', foto: 'centro cirúrgico',
    titulo: 'Cirurgia e anestesia', seo: 'Cirurgia e Anestesia Veterinária em Ponta Grossa',
    chamada: 'Centro cirúrgico próprio, com anestesia monitorada do começo ao fim.',
    texto: 'Fazemos cirurgias eletivas e de urgência em cães e gatos. Um médico veterinário conduz a anestesia e monitora os sinais vitais durante todo o procedimento. A recuperação também acontece sob acompanhamento.',
    itens: ['Cirurgias eletivas e de urgência', 'Avaliação pré-operatória', 'Anestesia com monitoramento', 'Pós-operatório acompanhado', 'Internação, quando o caso pede'],
    blocos: [
      ['Antes da cirurgia', 'O veterinário examina o animal, pede exames quando são necessários e conversa com você sobre o protocolo. É essa etapa que ajuda a reduzir riscos e a escolher a anestesia para aquele paciente.'],
    ],
    faq: [
      ['Tem avaliação antes de operar?', 'Sim. Inclui exame clínico e, quando indicado, exames complementares para reduzir o risco anestésico.'],
      ['Ele volta para casa no mesmo dia?', 'Depende do procedimento e de como ele responde. Algumas cirurgias permitem alta no dia, outras pedem internação.'],
      ['Vocês operam emergência?', 'Sim, conforme a indicação clínica.'],
      ['O resultado é igual para todo animal?', 'Não. Depende do caso, da idade e da saúde de cada paciente. O cirurgião explica o que esperar antes do procedimento.'],
    ],
    msg: 'Oi! Tenho dúvidas sobre uma cirurgia.',
  },
  {
    slug: 'ortopedia-veterinaria', cor: 'ambar', nome: 'ortopedia', foto: 'Veterinária da Wulf com dois cães de grande porte', img: 'equipe-cachorros-grandes',
    titulo: 'Ortopedia veterinária', seo: 'Ortopedia Veterinária em Ponta Grossa',
    chamada: 'Avaliação e tratamento de fraturas, luxações e doenças articulares.',
    texto: 'Atendemos fraturas, luxações, displasia, doenças articulares e ruptura de ligamento. A avaliação usa exames de imagem e o tratamento pode ser cirúrgico ou conservador, conforme o caso.',
    itens: ['Avaliação ortopédica', 'Radiografia de apoio', 'Tratamento conservador ou cirúrgico', 'Acompanhamento pós-operatório'],
    blocos: [],
    faq: [
      ['Ele está mancando. Precisa de consulta?', 'Precisa. Mancar pode ter várias causas e só o exame mostra qual é.'],
      ['Toda fratura precisa de cirurgia?', 'Não. Depende do tipo de fratura, da idade e do estado geral. Alguns casos respondem bem ao tratamento conservador.'],
      ['Só cão idoso tem problema na articulação?', 'Não. É mais comum nos idosos, mas aparece em jovens, principalmente em algumas raças.'],
    ],
    msg: 'Oi! Quero marcar uma avaliação de ortopedia.',
  },
  {
    slug: 'cardiologia-veterinaria', cor: 'menta', nome: 'cardiologia', foto: 'Equipamento de ultrassom usado no ecocardiograma', img: 'exames-ultrassom',
    titulo: 'Cardiologia veterinária', seo: 'Cardiologia Veterinária em Ponta Grossa',
    chamada: 'Consulta, eletrocardiograma e ecocardiograma para cães e gatos.',
    texto: 'Avaliamos o coração de cães e gatos com consulta, eletrocardiograma e ecocardiograma. O acompanhamento é importante para raças predispostas, animais idosos e antes de cirurgias.',
    itens: ['Consulta cardiológica', 'Eletrocardiograma', 'Ecocardiograma', 'Acompanhamento de doenças crônicas'],
    blocos: [],
    faq: [
      ['Quando devo levar?', 'Se houver tosse persistente, cansaço fácil ou desmaio. Também vale para idosos, raças predispostas e antes de cirurgias, quando o veterinário indicar.'],
      ['O que é o ecocardiograma?', 'Um exame de imagem que mostra a estrutura e o funcionamento do coração.'],
      ['Doença cardíaca tem cura?', 'Muitas são crônicas e pedem acompanhamento. O tratamento ajuda na qualidade de vida.'],
    ],
    msg: 'Oi! Quero marcar uma avaliação de cardiologia.',
  },
  {
    slug: 'gastroenterologia-endoscopia-veterinaria', cor: 'teal', nome: 'gastroenterologia', foto: 'Consultório da Wulf', img: 'consultorio-1',
    titulo: 'Gastroenterologia e endoscopia', seo: 'Gastroenterologia e Endoscopia Veterinária em Ponta Grossa',
    chamada: 'Avaliação do sistema digestivo, com endoscopia e colonoscopia.',
    texto: 'Investigamos vômito crônico, diarreia persistente, doenças inflamatórias e ingestão de objetos. A endoscopia e a colonoscopia ajudam no diagnóstico e, em alguns casos, no tratamento.',
    itens: ['Consulta de gastroenterologia', 'Endoscopia', 'Colonoscopia', 'Retirada de corpo estranho por endoscopia, quando possível'],
    blocos: [],
    faq: [
      ['O que é endoscopia?', 'Um exame com câmera flexível que avalia a parte superior do sistema digestivo.'],
      ['Dá para tirar qualquer objeto por endoscopia?', 'Não. Depende do tipo, do tamanho, de onde está e de quanto tempo faz. Quem define é o veterinário.'],
      ['Precisa de anestesia?', 'Sim, para a segurança do animal e a qualidade do exame.'],
    ],
    msg: 'Oi! Quero falar sobre gastroenterologia.',
  },
  {
    slug: 'oftalmologia-veterinaria', cor: 'petro', nome: 'oftalmologia', foto: 'Gato atendido na Wulf', img: 'gato-soro', pos: '50% 18%',
    titulo: 'Oftalmologia veterinária', seo: 'Oftalmologia Veterinária em Ponta Grossa',
    chamada: 'Avaliação de olhos, visão, secreções, traumas e dor ocular.',
    texto: 'Cuidamos de alterações nos olhos de cães e gatos. Secreção, vermelhidão, coceira, dor, olho fechado ou mudança de cor na córnea devem ser avaliados por um veterinário.',
    itens: ['Avaliação oftálmica completa', 'Tratamento de conjuntivites, úlceras e traumas', 'Acompanhamento de doenças crônicas', 'Indicação cirúrgica, quando é o caso'],
    blocos: [],
    faq: [
      ['Quando devo procurar?', 'Diante de secreção, olho fechado, coceira, dor, trauma ou mudança de cor, procure atendimento logo.'],
      ['Posso usar um colírio que tenho em casa?', 'Não sem orientação. O colírio certo depende do que o exame mostrar.'],
      ['Tem raça com mais problema nos olhos?', 'Tem. A consulta orienta os cuidados para cada uma.'],
    ],
    msg: 'Oi! Quero marcar uma avaliação de oftalmologia.',
  },
  {
    slug: 'areas-veterinarias-especializadas', cor: 'ambar', nome: 'outras áreas', foto: 'Tartaruga em consulta na Wulf', img: 'tartaruga-consulta',
    titulo: 'Outras áreas veterinárias', seo: 'Áreas Veterinárias em Ponta Grossa',
    chamada: 'Dermatologia, hematologia, geriatria, ginecologia, obstetrícia e neonatologia.',
    texto: 'Além das áreas com página própria, a Wulf atende dermatologia, hematologia, geriatria, ginecologia, obstetrícia e neonatologia. Quando o caso envolve mais de uma, a equipe acompanha em conjunto.',
    itens: ['Dermatologia', 'Hematologia', 'Geriatria', 'Ginecologia e obstetrícia', 'Neonatologia'],
    blocos: [
      ['Para os mais velhos', 'Animais idosos precisam de acompanhamento mais frequente. A avaliação olha rins, coração, articulações e sentidos no mesmo plano de cuidado.'],
    ],
    faq: [
      ['Vocês atendem problema de pele?', 'Sim. Coceira, alergia e doenças de pele em cães e gatos.'],
      ['Ajudam com viagem?', 'Sim. A equipe orienta sobre exames, vacinas e documentos para viagens nacionais e internacionais.'],
      ['Com quanto tempo começo a preparar uma viagem internacional?', 'Alguns meses antes. Cada país exige vacinas, exames e documentos próprios.'],
    ],
    msg: 'Oi! Quero saber sobre as áreas de atendimento.',
  },
];

// s: chave do nome em manuscrita.json
export const equipe = [
  { s: 'Carina', img: 'equipe/carina', nome: 'Dra. Carina Guimaraes Dallazen', cargo: 'Médica veterinária e cofundadora', crmv: 'CRMV-PR 12.736', areas: 'Gastroenterologia, anestesiologia e diagnóstico por imagem', bio: 'Mestre pela FMVZ-USP, com pós-graduações e aperfeiçoamentos em Diagnóstico por Imagem, Direito Animal, Gastroenterologia, Reprodução Animal, Anestesiologia e Ultrassonografia. Pós-graduanda em Oncologia pela UNESP. Já foi docente em graduação e pós-graduação e atua como perita judicial pelo TJPR.' },
  { s: 'Guilherme', img: 'equipe/guilherme', nome: 'Dr. Guilherme Dallazen Aguiar', cargo: 'Médico veterinário e cofundador', crmv: 'CRMV-PR 12.451', areas: 'Clínica cirúrgica, oftalmologia, ortopedia e geriatria', bio: 'Pós-graduações em Oftalmologia, Clínica Cirúrgica, Ortopedia e Geriatria. Pós-graduando em Neurologia pela Anclivepa. Formações em Ortopedia 360º e Desvios Angulares e aperfeiçoamento em Neurologia Veterinária pelo CIEV.' },
  { s: 'Alexandre', img: 'equipe/alexandre', nome: 'Dr. Alexandre Chiesa', cargo: 'Médico veterinário', areas: 'Cardiologia e anestesia', bio: 'Formado pela Uniguaçu, com formação em Anestesiologia pelo PAV Curitiba e pós-graduação em Cardiologia pelo PAV São Paulo. Aperfeiçoamento em Anestesia Total Intravenosa Avançada, Ecocardiografia e Eletrocardiografia.' },
  { s: 'Lícia', img: 'equipe/licia', nome: 'Dra. Lícia Frenzel Thomas', cargo: 'Médica veterinária', areas: 'Clínica médica', bio: 'Formada pela UFPel, com formação em Intensivismo e Clínica Médica de Pequenos Animais. Pós-graduação em andamento em Hematologia Veterinária.' },
  { s: 'Andriele', img: 'equipe/andriele', nome: 'Dra. Andriele de Jesus Paulista', cargo: 'Médica veterinária', areas: 'Animais exóticos, internamento e clínica geral', bio: 'Formada pelo CESCAGE, com pós-graduações em Clínica Médica de Pequenos Animais pela RCVet e em Medicina de Animais Selvagens pela FACULESTE.' },
  { s: 'Antonielle', img: 'equipe/antonielle', nome: 'Dra. Antonielle Barboza Ortiz', cargo: 'Médica veterinária', areas: 'Internamento e clínica geral', bio: 'Formada pelo CESCAGE, com formação em andamento em Clínica Médica de Pequenos Animais e Dermatologia Veterinária. Cursos em geriatria, neonatologia e Intervenções Assistidas por Animais.' },
  { s: 'Bruna', img: 'equipe/bruna', nome: 'Dra. Bruna Teodoro de Souza', cargo: 'Médica veterinária', crmv: 'CRMV-PR 15.437', areas: 'Internamento e clínica geral', bio: 'Formada pelo CESCAGE, com pós-graduação em Clínica Médica de Pequenos Animais e pós-graduação em andamento em Cirurgia de Pequenos Animais.' },
  { s: 'Raphaela', img: 'equipe/raphaela', nome: 'Dra. Raphaela dos Santos', cargo: 'Médica veterinária', areas: 'Internamento, clínica geral e plantão', bio: 'Formada pelo CESCAGE, com pós-graduação em Clínica Médica de Pequenos Animais pela UNYLEYA e pós-graduação em andamento em Acupuntura pela TUIUTI. Cursos em Comportamento de Felinos e Direito Animal.' },
  { s: 'Joslaine', img: 'equipe/joslaine', nome: 'Dra. Joslaine Kerniske', cargo: 'Médica veterinária', areas: 'Internamento, clínica geral e plantão', bio: 'Graduada em Medicina Veterinária.' },
  { s: 'Aline', img: 'equipe/aline', nome: 'Aline Maria Stadler', cargo: 'Gestora', bio: 'Gestora de Processos e Pessoas pela Estácio, com extensão em Gestão de Conflitos, Gestão de Crise e Tomada de Decisão pela PUCRS.' },
  { s: 'Nikolly', img: 'equipe/nikolly', nome: 'Nikolly Heidmann Soares', cargo: 'Secretária' },
  { s: 'Maria Luiza', img: 'equipe/maria-luiza', nome: 'Maria Luiza Scudlareck', cargo: 'Auxiliar veterinária' },
  { s: 'Carolina', img: 'equipe/carolina', nome: 'Carolina dos Santos', cargo: 'Auxiliar veterinária' },
  { s: 'Nayara', img: 'equipe/nayara', nome: 'Nayara Kwasney', cargo: 'Estagiária' },
  { s: 'Maria Laura', img: 'equipe/maria-laura', nome: 'Maria Laura Borges Iurkiv', cargo: 'Estagiária' },
];

// foto real do site atual; o texto descreve só o que aparece nela
export const pacientes = [
  { img: 'cachorro-feliz', alt: 'Cachorro caramelo sorrindo, com as patas apoiadas na porta', t: 'Sorriso caramelo', p: 'Um dos cães atendidos pela nossa equipe.', pos: '50% 40%' },
  { img: 'pug-curioso', alt: 'Pug olhando pelo vidro da recepção', t: 'Curioso na recepção', p: 'De olho em tudo o que acontece do outro lado do vidro.', pos: '45% 60%' },
  { img: 'equipe-cachorros-grandes', alt: 'Veterinária da Wulf fazendo carinho em dois cães de grande porte', t: 'Dupla de grande porte', p: 'Dois gigantes acompanhados de perto pela equipe.', pos: '50% 40%' },
  { img: 'gato-soro', alt: 'Gato claro olhando para a câmera', t: 'Olhar atento', p: 'Um dos gatos acompanhados na nossa internação.', pos: '45% 30%' },
  { img: 'chinchila-ultrassom', alt: 'Chinchila no colo da veterinária durante um ultrassom', t: 'Ultrassom da chinchila', p: 'Pequenos mamíferos também fazem exame de imagem aqui.', pos: '55% 62%' },
  { img: 'tartaruga-consulta', alt: 'Tartaruga nas mãos da veterinária durante a consulta', t: 'Consulta da tartaruga', p: 'Répteis e outros animais não convencionais são atendidos na Wulf.', pos: '55% 40%' },
  { img: 'internacao-cachorros', alt: 'Dois cães em boxes da internação, embaixo de uma árvore iluminada', t: 'Embaixo da árvore', p: 'Os cães internados têm um ambiente só deles.', pos: '45% 80%' },
];
