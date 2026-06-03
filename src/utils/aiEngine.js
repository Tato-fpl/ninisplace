const CRISIS_KEYWORDS = [
  'suicidio', 'suicidarme', 'matarme', 'no quiero vivir', 'quitarme la vida',
  'hacerme daño', 'terminar con todo', 'ya no quiero estar', 'no vale la pena seguir',
  'mejor muerto', 'desaparecer para siempre',
]

const KEYWORD_GROUPS = {
  trabajo: ['laburo', 'trabajo', 'jefe', 'empresa', 'burnout', 'renunciar', 'sueldo',
    'reunión', 'reuniones', 'oficina', 'jornada', 'horas', 'empleado', 'cargo', 'ascenso', 'emprendimiento'],
  soledad: ['solo', 'soledad', 'amigos', 'aislado', 'nadie', 'no tengo a nadie',
    'sin amigos', 'silencio', 'encerrado'],
  duelo: ['muerte', 'murió', 'falleció', 'perdí', 'pérdida', 'duelo', 'papá murió',
    'mamá murió', 'abuelo', 'abuela', 'enterré', 'funeral', 'extraño a'],
  paternidad: ['hijo', 'hija', 'padre', 'papá', 'bebé', 'crianza', 'parto', 'paternidad',
    'guarda', 'visitas'],
  identidad: ['quién soy', 'para qué', 'sentido', 'propósito', 'me perdí', 'no me reconozco',
    'vacío existencial', 'mediana edad', 'cambiar todo', 'otra vida'],
  ludopatia: ['casino', 'tragamonedas', 'aposté', 'apuesta', 'ruleta', 'póker', 'bingo',
    'timba', 'ludopatía', 'ludópata', 'no puedo parar de jugar', 'perdí plata jugando',
    'deuda de juego', 'apuestas online', 'apuestas deportivas', 'bet', 'slots'],
  mujeres: ['novia', 'esposa', 'pareja', 'separación', 'separé', 'divorc', 'ex ',
    'ruptura', 'novio', 'esposo', 'casado', 'cita', 'conquistar', 'me dejó', 'me dejaron'],
  internet: ['internet', 'redes sociales', 'discord', 'tiktok', 'instagram', 'twitter',
    'reddit', 'foro', 'online', 'pantalla', 'celular', 'scrollear', 'notificaciones', 'likes'],
  cultura: ['libro', 'leer', 'lectura', 'película', 'cine', 'música', 'arte', 'teatro',
    'exposición', 'intelectual', 'cultura', 'filosof', 'podcast'],
  entretenimiento: ['serie', 'temporada', 'videojuego', 'netflix', 'streaming', 'maratón',
    'capítulo', 'gaming', 'twitch', 'youtube', 'post-serie', 'terminar una serie'],
  tecnologia: ['programar', 'código', 'software', 'startup', 'tech', 'sistemas',
    'developer', 'ingeniero de software', 'ia ', 'inteligencia artificial', 'algoritmo', 'it '],
}

const RESPONSES = {
  crisis: [
    '⚠️ Lo que estás describiendo me importa mucho. Por favor, llamá al **135** ahora — es gratuito, las 24hs, y están entrenados para estos momentos. No estás solo en esto.',
  ],
  trabajo: [
    'El laburo puede comerte si lo dejás. Lo que describís suena a que llegaste a un límite real — no es exageración. ¿Desde cuándo viene esto?',
    'El burnout no es debilidad, es lo que pasa cuando das demasiado por demasiado tiempo. ¿Cuándo fue la última vez que te tomaste un respiro de verdad, no un fin de semana, sino descanso de verdad?',
    'Esa angustia del domingo a la noche tiene nombre. El cuerpo te está diciendo algo antes que la cabeza. ¿Qué te hace seguir en ese laburo?',
    'Trabajar más de lo que podés dar durante mucho tiempo tiene un costo. ¿Estás durmiendo bien? ¿Podés desconectarte cuando estás fuera del trabajo?',
  ],
  soledad: [
    'La soledad duele diferente a todo. Es como un hambre que no se saca con comida. ¿Tenés algún espacio, aunque sea pequeño, donde conectás con alguien?',
    'Crecer así, haciéndonos los fuertes, nos dejó sin práctica de pedir ayuda o buscar compañía. Es algo que se puede aprender, aunque a los 30 o 40 cueste más. ¿Cuándo fue la última vez que te sentiste acompañado?',
    'Lo que describís es muy común en hombres de tu edad, pero que sea común no significa que esté bien o que tengas que bancártela. ¿Qué era diferente antes?',
    'Esa soledad cotidiana — tener con quién hablar del día — es una necesidad básica, no un capricho. ¿Qué pasó con los vínculos que tenías?',
  ],
  duelo: [
    'No hay forma "correcta" de transitar un duelo. Sea lo que sea que sentís, es válido. ¿Cuánto tiempo pasó?',
    'Perder a alguien te cambia. No volvés a ser el mismo, y eso no está mal — es parte del proceso. ¿Tenés espacios donde podés hablar de esto, o lo venís cargando solo?',
    'El duelo por el vínculo que nunca fue es de los más difíciles porque no tiene un ritual social. No hay velorio para eso. ¿Cómo lo venís llevando?',
    'A veces el duelo llega en momentos inesperados, meses o años después. El cuerpo y la mente tienen sus propios tiempos. ¿Algo lo disparó ahora?',
  ],
  paternidad: [
    'Ser padre es hermoso y agotador y confuso a la vez, y nadie te enseña cómo. ¿Qué parte de todo esto te pesa más ahora?',
    'Ese miedo que describís — de estarlo haciendo mal — suele ser señal de que lo estás haciendo bien. Los que no tienen miedo son los que no piensan. ¿Qué sería "hacerlo bien" para vos?',
    'La paternidad a distancia tiene un dolor muy específico que es difícil de explicar. ¿Cómo es la relación con tu hijo/a en los momentos que sí están?',
    'Nadie te prepara para ser padre. Te tirás al agua. ¿Tenés alguien con quien hablar de esto, otros padres, o lo procesás solo?',
  ],
  identidad: [
    'Cuestionarte quién sos no es una crisis, es parte de crecer — aunque duela igual. ¿Qué imagen de vos mismo ya no te representa?',
    'Esa pregunta de "qué quiero yo" suena simple y es de las más difíciles. ¿Qué sería una respuesta para vos? ¿Ya tenés algo de idea?',
    'No es tarde para cambiar. La pregunta es qué querés cambiar y para qué. A veces conviene empezar por una cosa, no por todo. ¿Hay algo concreto que querés diferente?',
    'Eso que describís — vivir una vida "correcta" sintiéndose extraño en ella — es más común de lo que parece en hombres a partir de los 35-40. No estás solo ahí. ¿Cuándo empezaste a sentirlo?',
  ],
  ludopatia: [
    'El juego es una trampa que se disfraza de solución y termina siendo el problema. ¿Desde cuándo viene esto?',
    'Eso que describís — el impulso que no podés frenar aunque querés — no es falta de voluntad. Es algo más profundo que eso. ¿Hay alguien en tu vida que sepa lo que está pasando?',
    'La ludopatía tiene tratamiento real y funciona. No es una debilidad moral, no se arregla "queriéndolo más". ¿Alguna vez hablaste con alguien sobre esto, un profesional?',
    'Las deudas y el secreto son lo que más pesa, ¿no? Cargás todo solo. ¿Qué es lo que más te preocupa ahora mismo, el juego en sí o las consecuencias?',
  ],
  mujeres: [
    'Una separación es un duelo aunque la hayas propuesto vos. El cuerpo no distingue. ¿Hace cuánto fue?',
    'Lo que perdiste no fue solo la pareja — también el futuro que imaginabas, la vida cotidiana, el proyecto. ¿Qué extrañás más?',
    'Las relaciones son complicadas y a veces duelen de formas que no se pueden explicar bien. ¿Qué es lo que más te pesa ahora?',
    'Hablar de esto no es fácil. ¿Qué necesitás en este momento — desahogarte, entender qué pasó, o algo más?',
  ],
  internet: [
    'El tiempo en internet puede ser escape, compañía o las dos cosas. ¿Qué creés que buscás cuando estás ahí?',
    'Tener más vida online que offline no es raro hoy. La pregunta interesante es: ¿qué te da internet que no encontrás afuera?',
    'Las pantallas pueden llenar algo real o tapar algo real. Ninguna de las dos es necesariamente mala. ¿Cómo te sentís después de pasar mucho tiempo conectado?',
  ],
  cultura: [
    'Eso de sentirse con "otro idioma" es una sensación bastante solitaria. ¿Siempre fue así o hubo un momento donde sí encontraste gente con quien conectar en eso?',
    'La cultura puede ser una ventana o una barrera según el contexto. ¿Qué es lo que más te gustaría poder compartir pero no podés?',
    'No es superioridad, es soledad de un tipo específico. ¿Buscaste espacios donde ese idioma en común exista — clubes de lectura, grupos, lo que sea?',
  ],
  entretenimiento: [
    'Esa tristeza cuando termina algo que te acompañó tiene sentido. Las series y los juegos crean vínculos reales aunque ficticios. ¿Qué era lo que más te enganchaba?',
    'Cuando el entretenimiento llena un hueco, el hueco no desaparece al apagar la pantalla. ¿Sabés qué puede haber abajo de eso?',
    'No suena ridículo. Esa "post-serie depression" es real — perdés compañía, rutina, un mundo en el que te metiste. ¿Cómo estás en general, más allá de la serie?',
  ],
  tecnologia: [
    'Tech puede darte todo lo material y dejarte vacío al mismo tiempo. ¿Cuándo fue la última vez que el trabajo te dio algo más que plata?',
    'Lo que describís — tener "todo" y sentir que falta algo — es una de las cosas más difíciles porque desde afuera parece que no tenés derecho a quejarte. ¿Qué sería lo que falta para vos?',
    'La trampa del "buen trabajo" es exactamente esa. ¿Hay algo que te gustaría estar haciendo que ahora no hacés?',
  ],
  default: [
    'Te escucho. No es poca cosa lo que estás cargando. ¿Querés contarme un poco más sobre lo que está pasando?',
    'Gracias por escribirlo. A veces ponerlo en palabras ya es un paso. ¿Desde cuándo viene esto?',
    'Eso que describís... suena pesado. ¿Cómo estás llevándolo en el día a día?',
    'No estás solo en esto, aunque ahora se sienta así. ¿Qué es lo que más te pesa en este momento?',
    'Lo que contás tiene sentido. No tenés que estar "en crisis" para merecer apoyo. ¿Qué necesitás ahora mismo?',
  ],
}

function detectCrisis(text) {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some(kw => lower.includes(kw))
}

function detectCategory(text) {
  const lower = text.toLowerCase()
  for (const [category, keywords] of Object.entries(KEYWORD_GROUPS)) {
    if (keywords.some(kw => lower.includes(kw))) {
      return category
    }
  }
  return null
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function getAIResponse(userMessage) {
  if (detectCrisis(userMessage)) {
    return RESPONSES.crisis[0]
  }

  const category = detectCategory(userMessage)
  if (category && RESPONSES[category]) {
    return pickRandom(RESPONSES[category])
  }

  return pickRandom(RESPONSES.default)
}

export const WELCOME_MESSAGE = `Hola. Estoy acá para escucharte.

Podés contarme lo que estás sintiendo, sin filtros. No soy psicólogo, pero me importa lo que te pasa y estoy para acompañarte.

Si en algún momento te sentís en crisis, llamá al **135** — es gratuito y las 24 horas.`
