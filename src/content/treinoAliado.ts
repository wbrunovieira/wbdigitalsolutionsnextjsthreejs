// Copy of the /treino-aliado page: WB's own SaaS for gyms, martial arts academies and personal trainers.
// Rule: every claim here is something the product does today (catalog: jiujitsu-saas web/aluno lib/features.ts).
// No price (the owner quotes by business size), no student counts, no scale claims.

export interface TaFeature {
  title: string;
  text: string;
}

export interface TaScreen {
  niche: string;
  label: string;
  caption: string;
  alt: string;
}

export interface TreinoAliadoCopy {
  metaTitle: string;
  metaDescription: string;
  back: string;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    sub: string;
    ctaSite: string;
    ctaWhats: string;
    urlLabel: string;
  };
  ribbon: string[];
  features: { eyebrow: string; title: string; accent: string; items: TaFeature[] };
  app: { eyebrow: string; title: string; accent: string; sub: string; screens: TaScreen[] };
  finance: { eyebrow: string; title: string; accent: string; sub: string; points: string[]; altNumbers: string; altReceipts: string };
  proof: { eyebrow: string; title: string; quote: string; attribution: string; builtBy: string };
  cta: { title: string; accent: string; sub: string; ctaSite: string; ctaWhats: string; note: string };
  /** What the product is, shown next to its name in the nav so a stranger understands the link. */
  navHint: string;
  homeCard: { eyebrow: string; title: string; accent: string; text: string; cta: string; chips: string[]; siteNote: string };
  whatsappMessage: string;
}

const PT_QUOTE =
  'Antes eu controlava a presença e o que ensinava em cada aula de cabeça ou no caderno. Hoje faço a chamada pelo celular e registro a técnica de cada aula em segundos. Meus alunos veem no app o que já treinaram e reveem as posições em 3D, e isso deixou o treino muito mais organizado. A mensalidade cai sozinha e eu sei quem está em dia sem ficar cobrando. E sempre que precisei, fui atendido de perto por quem faz o sistema.';

export const treinoAliadoCopy: Record<string, TreinoAliadoCopy> = {
  'pt-BR': {
    metaTitle: 'Treino Aliado: sistema para academia e personal | WB Digital Solutions',
    metaDescription:
      'Treino Aliado, o sistema da WB para academia de jiu-jitsu, lutas, musculação e personal: chamada pelo celular, app do aluno, treinos e mensalidade por Pix ou cartão.',
    back: '← Voltar para o site',
    hero: {
      eyebrow: 'Produto WB Digital Solutions',
      title: 'O aliado da sua academia,',
      accent: 'do tatame ao caixa.',
      sub: 'Chamada pelo celular, treino no app do aluno, mensalidade que cai sozinha e as contas do mês em uma tela só. Feito por quem desenvolve software e atende de perto.',
      ctaSite: 'Conhecer o site do produto',
      ctaWhats: 'Falar com a WB',
      urlLabel: 'Acesse em',
    },
    ribbon: ['Jiu-jitsu', 'Personal', 'Muay thai', 'Judô', 'Karatê', 'Boxe', 'Musculação', 'Funcional', 'Nutrição', 'Natação'],
    features: {
      eyebrow: 'O que o sistema faz',
      title: 'Menos planilha,',
      accent: 'mais aluno treinando.',
      items: [
        { title: 'Chamada pelo celular', text: 'O professor marca a presença na hora e o aluno também pode fazer o check-in por QR ou localização.' },
        { title: 'Mensalidade que cai sozinha', text: 'O aluno paga por Pix ou cartão, recebe o lembrete antes de vencer e você não cobra pelo WhatsApp.' },
        { title: 'App do aluno', text: 'Treino do dia, carga da última vez, sequência de treino, conquistas e ranking da academia.' },
        { title: 'Técnicas em 3D', text: 'No jiu-jitsu, o aluno revê a posição animada em 3D e gira para ver de qualquer ângulo.' },
        { title: 'Quem está sumindo', text: 'Veja quem parou de aparecer e fale com o aluno antes que ele cancele.' },
        { title: 'Várias modalidades', text: 'Jiu com musculação, natação com funcional, personal com nutrição. Cada aluno vê só o que treina.' },
      ],
    },
    app: {
      eyebrow: 'Seu aluno no celular',
      title: 'Um app que o aluno',
      accent: 'abre por vontade própria.',
      sub: 'Telas reais do sistema, uma para cada tipo de academia.',
      screens: [
        { niche: 'Jiu-jitsu', label: 'Técnica em 3D', caption: 'A passagem da aula animada em 3D: o aluno pausa, muda a velocidade e gira a cena.', alt: 'App do aluno de jiu-jitsu com uma passagem animada em 3D' },
        { niche: 'Personal', label: 'Treinos do personal', caption: 'Os treinos que a personal montou, com o que está em andamento no topo.', alt: 'App do aluno de personal com o treino em andamento' },
        { niche: 'Lutas', label: 'Conquistas', caption: 'Pontos do mês, presenças e as insígnias que o aluno ganhou treinando.', alt: 'App do aluno de lutas com pontos, presenças e insígnias' },
        { niche: 'Musculação', label: 'Treino do dia', caption: 'O próximo treino, montado pela professora, a um toque de começar.', alt: 'App do aluno de musculação com o próximo treino' },
        { niche: 'Nutrição', label: 'Diário do dia', caption: 'As calorias do dia, quanto ainda falta e os macronutrientes.', alt: 'App do paciente de nutrição com as calorias do dia' },
        { niche: 'Natação', label: 'Números da natação', caption: 'Distância, treinos e ritmo por 100 m das últimas 12 semanas.', alt: 'App do aluno de natação com distância, treinos e ritmo' },
      ],
    },
    finance: {
      eyebrow: 'Para o dono',
      title: 'A gestão financeira',
      accent: 'sem planilha paralela.',
      sub: 'Recebimentos, contas a pagar e o resultado do mês no mesmo lugar em que você faz a chamada.',
      points: ['Recebimentos do mês e quem está em atraso', 'Contas a pagar com lembrete', 'Resultado do mês e ponto de equilíbrio em alunos', 'Exportação para o contador'],
      altNumbers: 'Tela de números da academia no painel do Treino Aliado',
      altReceipts: 'Tela de recebimentos do mês no painel do Treino Aliado',
    },
    proof: {
      eyebrow: 'Quem já usa',
      title: 'Em uso numa academia de jiu-jitsu de verdade.',
      quote: PT_QUOTE,
      attribution: 'José, Gold Lions Jiu-Jitsu, Santa Rita do Sapucaí (MG)',
      builtBy: 'O Treino Aliado é desenvolvido e mantido pela WB Digital Solutions. Quem implanta, treina a sua equipe e dá suporte é a mesma pessoa que escreve o código.',
    },
    cta: {
      title: 'Quer ver rodando',
      accent: 'na sua academia?',
      sub: 'A gente mostra o sistema, entende o seu negócio e passa o valor. O valor depende do tamanho da operação.',
      ctaSite: 'Abrir treinoaliado.com.br',
      ctaWhats: 'Chamar no WhatsApp',
      note: 'Sem compromisso. Resposta direta, sem robô.',
    },
    navHint: 'sistema para academias',
    homeCard: {
      eyebrow: 'Produto WB',
      title: 'Treino Aliado,',
      accent: 'o sistema para a sua academia.',
      text: 'Chamada pelo celular, app do aluno com técnicas em 3D, mensalidade por Pix ou cartão e as contas do mês. Feito pela WB.',
      cta: 'Conhecer o Treino Aliado',
      chips: ['Chamada', 'App do aluno', 'Mensalidade', 'Financeiro'],
      siteNote: '',
    },
    whatsappMessage: 'Olá! Vi o Treino Aliado no site da WB e quero conhecer para a minha academia.',
  },
  en: {
    metaTitle: 'Treino Aliado: gym and personal trainer software | WB Digital Solutions',
    metaDescription:
      'Treino Aliado is WB\'s software for jiu-jitsu, martial arts and fitness academies and personal trainers: mobile roll call, student app, workouts and monthly fees by Pix or card.',
    back: '← Back to the site',
    hero: {
      eyebrow: 'A WB Digital Solutions product',
      title: 'The ally of your academy,',
      accent: 'from the mat to the till.',
      sub: 'Roll call on your phone, workouts in the student app, monthly fees that collect themselves and the month\'s accounts on one screen. Built by the people who write the code and support you up close.',
      ctaSite: 'Visit the product site (in Portuguese)',
      ctaWhats: 'Talk to WB',
      urlLabel: 'Visit (site in Portuguese)',
    },
    ribbon: ['Jiu-jitsu', 'Personal training', 'Muay thai', 'Judo', 'Karate', 'Boxing', 'Gym', 'Functional', 'Nutrition', 'Swimming'],
    features: {
      eyebrow: 'What the system does',
      title: 'Less spreadsheet,',
      accent: 'more students training.',
      items: [
        { title: 'Roll call on your phone', text: 'The instructor marks attendance on the spot, and students can also check in by QR code or location.' },
        { title: 'Fees that collect themselves', text: 'Students pay by Pix or card, get a reminder before the due date, and you stop chasing payments on WhatsApp.' },
        { title: 'Student app', text: 'Today\'s workout, last session\'s load, training streak, achievements and the academy ranking.' },
        { title: 'Techniques in 3D', text: 'In jiu-jitsu, students replay the position animated in 3D and rotate it to see every angle.' },
        { title: 'Who is fading away', text: 'See who stopped showing up and reach out before they cancel.' },
        { title: 'Several modalities', text: 'Jiu-jitsu with gym, swimming with functional, personal training with nutrition. Each student sees only what they train.' },
      ],
    },
    app: {
      eyebrow: 'Your student on their phone',
      title: 'An app students open',
      accent: 'because they want to.',
      sub: 'Real screens of the system, one for each kind of academy.',
      screens: [
        { niche: 'Jiu-jitsu', label: '3D technique', caption: 'The pass from class animated in 3D: the student pauses, changes speed and rotates the scene.', alt: 'Jiu-jitsu student app showing a pass animated in 3D' },
        { niche: 'Personal', label: 'Trainer workouts', caption: 'The workouts the trainer built, with the one in progress on top.', alt: 'Personal training student app with the workout in progress' },
        { niche: 'Martial arts', label: 'Achievements', caption: 'Points for the month, attendance and the badges earned by training.', alt: 'Martial arts student app with points, attendance and badges' },
        { niche: 'Gym', label: 'Workout of the day', caption: 'The next workout, built by the instructor, one tap from starting.', alt: 'Gym student app with the next workout' },
        { niche: 'Nutrition', label: 'Daily diary', caption: 'The day\'s calories, how many are left and the macronutrients.', alt: 'Nutrition patient app with the day\'s calories' },
        { niche: 'Swimming', label: 'Swim numbers', caption: 'Distance, sessions and pace per 100 m over the last 12 weeks.', alt: 'Swimming student app with distance, sessions and pace' },
      ],
    },
    finance: {
      eyebrow: 'For the owner',
      title: 'Financial management',
      accent: 'with no side spreadsheet.',
      sub: 'Receipts, bills to pay and the month\'s result in the same place where you take roll call.',
      points: ['The month\'s receipts and who is overdue', 'Bills to pay with reminders', 'Monthly result and break-even in students', 'Export for your accountant'],
      altNumbers: 'Academy numbers screen in the Treino Aliado dashboard',
      altReceipts: 'Monthly receipts screen in the Treino Aliado dashboard',
    },
    proof: {
      eyebrow: 'Who already uses it',
      title: 'In use at a real jiu-jitsu academy.',
      quote: PT_QUOTE,
      attribution: 'José, Gold Lions Jiu-Jitsu, Santa Rita do Sapucaí (MG), Brazil. Testimonial in the original Portuguese.',
      builtBy: 'Treino Aliado is built and maintained by WB Digital Solutions. The person who onboards you, trains your team and gives support is the same one who writes the code.',
    },
    cta: {
      title: 'Want to see it running',
      accent: 'in your academy?',
      sub: 'We show you the system, understand your business and share the price. The price depends on the size of the operation.',
      ctaSite: 'Open treinoaliado.com.br (in Portuguese)',
      ctaWhats: 'Chat on WhatsApp',
      note: 'No commitment. Straight answers, no bots.',
    },
    navHint: 'gym management software',
    homeCard: {
      eyebrow: 'A WB product',
      title: 'Treino Aliado,',
      accent: 'the software for your academy.',
      text: 'Roll call on your phone, a student app with 3D techniques, monthly fees by Pix or card and the month\'s accounts. Built by WB.',
      cta: 'Discover Treino Aliado',
      chips: ['Roll call', 'Student app', 'Monthly fees', 'Finances'],
      siteNote: '(in Portuguese)',
    },
    whatsappMessage: 'Hello! I saw Treino Aliado on the WB site and I would like to learn more for my academy.',
  },
  es: {
    metaTitle: 'Treino Aliado: sistema para gimnasio y personal | WB Digital Solutions',
    metaDescription:
      'Treino Aliado es el sistema de WB para academias de jiu-jitsu, artes marciales y fitness y para personal trainers: lista por celular, app del alumno, entrenos y cuotas por Pix o tarjeta.',
    back: '← Volver al sitio',
    hero: {
      eyebrow: 'Un producto de WB Digital Solutions',
      title: 'El aliado de tu academia,',
      accent: 'del tatami a la caja.',
      sub: 'Lista de asistencia en el celular, entrenos en la app del alumno, cuotas que se cobran solas y las cuentas del mes en una sola pantalla. Hecho por quienes escriben el código y te atienden de cerca.',
      ctaSite: 'Conocer el sitio del producto (en portugués)',
      ctaWhats: 'Hablar con WB',
      urlLabel: 'Visita (sitio en portugués)',
    },
    ribbon: ['Jiu-jitsu', 'Personal', 'Muay thai', 'Judo', 'Karate', 'Boxeo', 'Musculación', 'Funcional', 'Nutrición', 'Natación'],
    features: {
      eyebrow: 'Qué hace el sistema',
      title: 'Menos planilla,',
      accent: 'más alumnos entrenando.',
      items: [
        { title: 'Lista por celular', text: 'El profesor marca la asistencia al instante y el alumno también puede hacer el check-in por QR o ubicación.' },
        { title: 'Cuota que se cobra sola', text: 'El alumno paga por Pix o tarjeta, recibe el recordatorio antes del vencimiento y tú dejas de cobrar por WhatsApp.' },
        { title: 'App del alumno', text: 'Entreno del día, carga de la última vez, racha de entrenos, logros y ranking de la academia.' },
        { title: 'Técnicas en 3D', text: 'En jiu-jitsu, el alumno revé la posición animada en 3D y la gira para verla desde cualquier ángulo.' },
        { title: 'Quién está desapareciendo', text: 'Mira quién dejó de venir y habla con el alumno antes de que cancele.' },
        { title: 'Varias modalidades', text: 'Jiu con musculación, natación con funcional, personal con nutrición. Cada alumno ve solo lo que entrena.' },
      ],
    },
    app: {
      eyebrow: 'Tu alumno en el celular',
      title: 'Una app que el alumno',
      accent: 'abre porque quiere.',
      sub: 'Pantallas reales del sistema, una para cada tipo de academia.',
      screens: [
        { niche: 'Jiu-jitsu', label: 'Técnica en 3D', caption: 'La pasada de la clase animada en 3D: el alumno pausa, cambia la velocidad y gira la escena.', alt: 'App del alumno de jiu-jitsu con una pasada animada en 3D' },
        { niche: 'Personal', label: 'Entrenos del personal', caption: 'Los entrenos que armó el personal, con el que está en curso arriba.', alt: 'App del alumno de personal con el entreno en curso' },
        { niche: 'Artes marciales', label: 'Logros', caption: 'Puntos del mes, asistencias y las insignias ganadas entrenando.', alt: 'App del alumno de artes marciales con puntos, asistencias e insignias' },
        { niche: 'Musculación', label: 'Entreno del día', caption: 'El próximo entreno, armado por el profesor, a un toque de empezar.', alt: 'App del alumno de musculación con el próximo entreno' },
        { niche: 'Nutrición', label: 'Diario del día', caption: 'Las calorías del día, cuánto falta y los macronutrientes.', alt: 'App del paciente de nutrición con las calorías del día' },
        { niche: 'Natación', label: 'Números de natación', caption: 'Distancia, entrenos y ritmo por 100 m de las últimas 12 semanas.', alt: 'App del alumno de natación con distancia, entrenos y ritmo' },
      ],
    },
    finance: {
      eyebrow: 'Para el dueño',
      title: 'La gestión financiera',
      accent: 'sin planilla paralela.',
      sub: 'Cobros, cuentas por pagar y el resultado del mes en el mismo lugar donde pasas la lista.',
      points: ['Cobros del mes y quién está atrasado', 'Cuentas por pagar con recordatorio', 'Resultado del mes y punto de equilibrio en alumnos', 'Exportación para el contador'],
      altNumbers: 'Pantalla de números de la academia en el panel de Treino Aliado',
      altReceipts: 'Pantalla de cobros del mes en el panel de Treino Aliado',
    },
    proof: {
      eyebrow: 'Quién ya lo usa',
      title: 'En uso en una academia de jiu-jitsu real.',
      quote: PT_QUOTE,
      attribution: 'José, Gold Lions Jiu-Jitsu, Santa Rita do Sapucaí (MG), Brasil. Testimonio en portugués original.',
      builtBy: 'Treino Aliado es desarrollado y mantenido por WB Digital Solutions. Quien te implanta, capacita a tu equipo y da soporte es la misma persona que escribe el código.',
    },
    cta: {
      title: '¿Quieres verlo funcionando',
      accent: 'en tu academia?',
      sub: 'Te mostramos el sistema, entendemos tu negocio y te pasamos el valor. El valor depende del tamaño de la operación.',
      ctaSite: 'Abrir treinoaliado.com.br (en portugués)',
      ctaWhats: 'Escribir por WhatsApp',
      note: 'Sin compromiso. Respuesta directa, sin robots.',
    },
    navHint: 'sistema para academias',
    homeCard: {
      eyebrow: 'Producto WB',
      title: 'Treino Aliado,',
      accent: 'el sistema para tu academia.',
      text: 'Lista por celular, app del alumno con técnicas en 3D, cuotas por Pix o tarjeta y las cuentas del mes. Hecho por WB.',
      cta: 'Conocer Treino Aliado',
      chips: ['Asistencia', 'App del alumno', 'Cuotas', 'Finanzas'],
      siteNote: '(en portugués)',
    },
    whatsappMessage: '¡Hola! Vi Treino Aliado en el sitio de WB y quiero conocerlo para mi academia.',
  },
  it: {
    metaTitle: 'Treino Aliado: gestionale per palestra e personal | WB Digital Solutions',
    metaDescription:
      'Treino Aliado è il gestionale di WB per accademie di jiu-jitsu, arti marziali e fitness e per personal trainer: presenze da cellulare, app dell\'allievo, schede e quote con Pix o carta.',
    back: '← Torna al sito',
    hero: {
      eyebrow: 'Un prodotto WB Digital Solutions',
      title: 'L\'alleato della tua accademia,',
      accent: 'dal tatami alla cassa.',
      sub: 'Presenze dal cellulare, schede nell\'app dell\'allievo, quote che si incassano da sole e i conti del mese in una sola schermata. Fatto da chi scrive il codice e ti segue da vicino.',
      ctaSite: 'Scopri il sito del prodotto (in portoghese)',
      ctaWhats: 'Parla con WB',
      urlLabel: 'Vai su (sito in portoghese)',
    },
    ribbon: ['Jiu-jitsu', 'Personal', 'Muay thai', 'Judo', 'Karate', 'Boxe', 'Palestra', 'Funzionale', 'Nutrizione', 'Nuoto'],
    features: {
      eyebrow: 'Cosa fa il sistema',
      title: 'Meno fogli di calcolo,',
      accent: 'più allievi che si allenano.',
      items: [
        { title: 'Presenze dal cellulare', text: 'L\'istruttore segna la presenza al momento e l\'allievo può anche fare il check-in con QR o posizione.' },
        { title: 'Quota che si incassa da sola', text: 'L\'allievo paga con Pix o carta, riceve il promemoria prima della scadenza e tu smetti di sollecitare su WhatsApp.' },
        { title: 'App dell\'allievo', text: 'Scheda del giorno, carico dell\'ultima volta, serie di allenamenti, traguardi e classifica dell\'accademia.' },
        { title: 'Tecniche in 3D', text: 'Nel jiu-jitsu l\'allievo rivede la posizione animata in 3D e la ruota per vederla da ogni angolo.' },
        { title: 'Chi sta sparendo', text: 'Vedi chi ha smesso di venire e contattalo prima che disdica.' },
        { title: 'Più discipline', text: 'Jiu con palestra, nuoto con funzionale, personal con nutrizione. Ogni allievo vede solo ciò che pratica.' },
      ],
    },
    app: {
      eyebrow: 'Il tuo allievo sul cellulare',
      title: 'Un\'app che l\'allievo',
      accent: 'apre perché vuole.',
      sub: 'Schermate reali del sistema, una per ogni tipo di accademia.',
      screens: [
        { niche: 'Jiu-jitsu', label: 'Tecnica in 3D', caption: 'Il passaggio della lezione animato in 3D: l\'allievo mette in pausa, cambia velocità e ruota la scena.', alt: 'App dell\'allievo di jiu-jitsu con un passaggio animato in 3D' },
        { niche: 'Personal', label: 'Schede del personal', caption: 'Le schede create dal personal, con quella in corso in alto.', alt: 'App dell\'allievo di personal con la scheda in corso' },
        { niche: 'Arti marziali', label: 'Traguardi', caption: 'Punti del mese, presenze e i badge guadagnati allenandosi.', alt: 'App dell\'allievo di arti marziali con punti, presenze e badge' },
        { niche: 'Palestra', label: 'Scheda del giorno', caption: 'Il prossimo allenamento, creato dall\'istruttore, a un tocco dall\'inizio.', alt: 'App dell\'allievo di palestra con il prossimo allenamento' },
        { niche: 'Nutrizione', label: 'Diario del giorno', caption: 'Le calorie del giorno, quante ne mancano e i macronutrienti.', alt: 'App del paziente di nutrizione con le calorie del giorno' },
        { niche: 'Nuoto', label: 'Numeri del nuoto', caption: 'Distanza, allenamenti e ritmo ogni 100 m delle ultime 12 settimane.', alt: 'App dell\'allievo di nuoto con distanza, allenamenti e ritmo' },
      ],
    },
    finance: {
      eyebrow: 'Per il titolare',
      title: 'La gestione finanziaria',
      accent: 'senza fogli paralleli.',
      sub: 'Incassi, spese da pagare e il risultato del mese nello stesso posto in cui fai l\'appello.',
      points: ['Incassi del mese e chi è in ritardo', 'Spese da pagare con promemoria', 'Risultato del mese e punto di pareggio in allievi', 'Esportazione per il commercialista'],
      altNumbers: 'Schermata dei numeri dell\'accademia nel pannello di Treino Aliado',
      altReceipts: 'Schermata degli incassi del mese nel pannello di Treino Aliado',
    },
    proof: {
      eyebrow: 'Chi lo usa già',
      title: 'In uso in una vera accademia di jiu-jitsu.',
      quote: PT_QUOTE,
      attribution: 'José, Gold Lions Jiu-Jitsu, Santa Rita do Sapucaí (MG), Brasile. Testimonianza in portoghese originale.',
      builtBy: 'Treino Aliado è sviluppato e mantenuto da WB Digital Solutions. Chi ti avvia, forma il tuo team e dà supporto è la stessa persona che scrive il codice.',
    },
    cta: {
      title: 'Vuoi vederlo in funzione',
      accent: 'nella tua accademia?',
      sub: 'Ti mostriamo il sistema, capiamo la tua attività e ti diamo il prezzo. Il prezzo dipende dalle dimensioni dell\'attività.',
      ctaSite: 'Apri treinoaliado.com.br (in portoghese)',
      ctaWhats: 'Scrivi su WhatsApp',
      note: 'Senza impegno. Risposte dirette, niente bot.',
    },
    navHint: 'gestionale per palestre',
    homeCard: {
      eyebrow: 'Prodotto WB',
      title: 'Treino Aliado,',
      accent: 'il gestionale per la tua accademia.',
      text: 'Presenze dal cellulare, app dell\'allievo con tecniche in 3D, quote con Pix o carta e i conti del mese. Fatto da WB.',
      cta: 'Scopri Treino Aliado',
      chips: ['Presenze', 'App dell\'allievo', 'Quote', 'Finanze'],
      siteNote: '(in portoghese)',
    },
    whatsappMessage: 'Ciao! Ho visto Treino Aliado sul sito di WB e vorrei conoscerlo per la mia accademia.',
  },
};
