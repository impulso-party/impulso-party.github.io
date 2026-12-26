// Los tests de "¿Y vos quién sos?".
// Orden de las respuestas y de los resultados: 0 rojo (bruto), 1 azul (llorón), 2 verde (chanta), 3 amarillo (muerto).
// Los nuevos se escriben corto: q = [pregunta, [respuesta, chicana] x4], r = [nombre, remate, [dato, valor] x3] x4.
// Los que no tienen inglés se muestran solo en español. Para sumar uno, copiá un bloque entero y cambiale el id.
const TESTS = [
  { id: 'jugando', es: ['Jugando', 'JUGANDO SOY'], en: ['Playing', 'WHEN I PLAY, I AM'], preguntas: [
  { es: ['Te quedaste sin silla. ¿Qué hacés?', ['Siento de prepo a alguien en el piso', 'Tu psicólogo pidió aumento.'], ['Digo que la música paró mal', 'La música también está en tu contra, claro.'], ['Yo ya estaba sentado desde ayer', 'Caradura nivel profesional.'], ['¿Había que sentarse?', 'Había que sentarse, sí. Eso era todo.']],
    en: ['You have no chair left. What do you do?', ['Seat someone on the floor by force', 'Your therapist asked for a raise.'], ['Say the music stopped wrong', 'Sure, even the music is against you.'], ['I have been sitting since yesterday', 'Shameless, at a professional level.'], ['We had to sit down?', 'Yes. That was the whole game.']] },
  { es: ['Tenés una bomba en la mano.', ['Se la doy al más bueno', 'Al más bueno. Qué basurita.'], ['¿Por qué siempre a mí?', 'Porque da gusto escucharte.'], ['"Tomá, te guardé un alfajor"', 'Y el otro te creyó. Dos tristezas.'], ['Le soplo a ver si se apaga', 'No era un cumpleaños.']],
    en: ['You are holding a bomb.', ['Give it to the nicest one', 'The nicest one. You little monster.'], ['Why is it always me?', 'Because hearing you whine is lovely.'], ['"Here, I saved you a cookie"', 'And they believed you. Two sad stories.'], ['Blow on it to put it out', 'It was not a birthday.']] },
  { es: ['Perdiste diez seguidas. ¿Qué decís?', ['Nada. Desenchufo la compu', 'Ganó el enchufe.'], ['El joystick anda mal', 'Los cuatro joysticks. Qué casualidad.'], ['Eran amistosos', 'Avisaste después del décimo.'], ['¿Diez? Pensé que iba ganando', 'Mirabas al muñeco equivocado.']],
    en: ['You lost ten in a row. What do you say?', ['Nothing. I unplug the computer', 'The plug won.'], ['My gamepad is broken', 'All four of them. What are the odds.'], ['Those were friendlies', 'You mentioned it after the tenth.'], ['Ten? I thought I was winning', 'You were watching the wrong guy.']] },
  { es: ['Tu mejor amigo cuelga del borde. Te pide ayuda.', ['Le piso la mano', 'Y sonriendo. Te vimos.'], ['Que se arregle, él empezó', 'Llevás la cuenta desde 2014.'], ['Le doy la mano… y lo suelto', 'Eso no se le hace ni a un ex.'], ['Me caigo con él', 'Compañero hasta para dar lástima.']],
    en: ['Your best friend is hanging from the edge. They ask for help.', ['Step on their hand', 'And you were smiling. We saw it.'], ['Serves them right, they started it', 'You have kept score since 2014.'], ['Give them my hand… and let go', 'You would not do that to an ex.'], ['Fall with them', 'A true friend, even in disgrace.']] },
  { es: ['Hay que elegir equipos.', ['Elijo al más grandote', 'El plan completo: ser dos brutos.'], ['Siempre me toca con el peor', '¿Y si el peor sos vos?'], ['Armo yo, tranquilos', 'Nadie quedó tranquilo.'], ['Espero a que me elijan', 'Seguí esperando.']],
    en: ['Time to pick teams.', ['Pick the biggest one', 'The whole plan: two brutes.'], ['I always get the worst one', 'What if the worst one is you?'], ['Relax, I will make the teams', 'Nobody relaxed.'], ['Wait to be picked', 'Keep waiting.']] },
  { es: ['Ganaste una. ¡Una! ¿Cómo festejás?', ['Le grito en la cara al segundo', 'El segundo tenía ocho años.'], ['"¿Vieron? Cuando no me roban…"', 'Hasta ganando llorás.'], ['No pregunten cómo', 'Preguntamos. Fue horrible.'], ['Pido que alguien saque una foto', 'No va a volver a pasar.']],
    en: ['You won one. One! How do you celebrate?', ['Yell in the runner-up’s face', 'The runner-up was eight years old.'], ['"See? When nobody robs me…"', 'You even whine when you win.'], ['Do not ask how', 'We asked. It was awful.'], ['Ask someone to take a picture', 'It will not happen again.']] },
  { es: ['Te toca patear el penal.', ['Le apunto a la cabeza al arquero', 'Era al arco. Al ARCO.'], ['El pasto está mal cortado', 'Es un videojuego.'], ['Pateo antes de que esté listo', 'Y lo festejaste de rodillas.'], ['La tiro a la tribuna', 'Un señor se la llevó de recuerdo.']],
    en: ['You are taking the penalty.', ['Aim at the keeper’s head', 'The goal. You aim at the GOAL.'], ['The grass is badly cut', 'It is a video game.'], ['Shoot before the keeper is ready', 'And you celebrated on your knees.'], ['Kick it into the stands', 'Someone took it home as a souvenir.']] },
  { es: ['¿Por qué te siguen invitando?', ['Porque les da miedo no invitarme', 'Es la primera verdad que decís.'], ['Eso quisiera saber yo', 'Y ellos también.'], ['Porque la casa es mía', 'Y el joystick bueno también, casualmente.'], ['Porque les subo la autoestima', 'Sos un servicio a la comunidad.']],
    en: ['Why do they keep inviting you?', ['They are scared not to', 'The first honest thing you have said.'], ['That is what I would like to know', 'So would they.'], ['Because it is my house', 'And the good gamepad is yours too, funnily enough.'], ['I am good for their self-esteem', 'You are a community service.']] },
], personajes: [
  { c: '#d92e40',
    es: ['El bruto del grupo', ['Tu estrategia es empujar. Tu plan B, empujar más fuerte. No hay plan C porque no sabés qué viene después de la B.', 'Tenés la delicadeza de un lavarropas cayendo por la escalera.', 'Una vez jugaste al ajedrez y hubo heridos.'], [['Fuerza', '100 %'], ['Cerebro', 'en reparación'], ['Joysticks rotos', '14']]],
    en: ['The group’s brute', ['Your strategy is shoving. Plan B is shoving harder. There is no plan C because you do not know what comes after B.', 'You are as gentle as a washing machine falling down the stairs.', 'You played chess once and people got hurt.'], [['Strength', '100%'], ['Brain', 'under repair'], ['Broken gamepads', '14']]] },
  { c: '#2a66d9',
    es: ['El llorón oficial', ['Nunca perdiste: te robaron, había viento, el piso patinaba y te miraron feo.', 'Si las excusas dieran puntos, serías campeón del mundo.', 'Tus amigos juegan con auriculares. No es por el sonido del juego.'], [['Partidas perdidas', '0, según vos'], ['Excusas por minuto', '9'], ['Pañuelos', 'agotados']]],
    en: ['The official crybaby', ['You have never lost: you were robbed, it was windy, the floor was slippery and someone looked at you funny.', 'If excuses gave points, you would be world champion.', 'Your friends play with headphones on. It is not for the game audio.'], [['Games lost', '0, says you'], ['Excuses per minute', '9'], ['Tissues', 'sold out']]] },
  { c: '#1f9a4c',
    es: ['El chanta con título', ['Hacés trampa hasta jugando solo. Y te enojás cuando te descubrís.', 'Contás los puntos en voz baja y siempre te sobran tres.', 'Hiciste trampa en este test. No sabemos cómo, pero la hiciste.'], [['Partidas limpias', 'ninguna'], ['Cara de inocente', '100 %'], ['Amigos que te creen', 'tu vieja']]],
    en: ['The certified cheat', ['You cheat even when you play alone. Then you get mad when you catch yourself.', 'You count the points quietly and always end up with three extra.', 'You cheated on this quiz. We do not know how, but you did.'], [['Clean games', 'none'], ['Innocent face', '100%'], ['People who believe you', 'your mom']]] },
  { c: '#6d43c9',
    es: ['El muerto de siempre', ['El tutorial te ganó. Dos veces.', 'Perdiste contra la computadora en Fácil. La computadora estaba apagada.', 'Todo grupo necesita a alguien que haga quedar bien a los demás. Gracias por tu servicio.'], [['Partidas ganadas', '1 (fue un error)'], ['Segundos con vida', '4'], ['Dignidad', 'no encontrada']]],
    en: ['The eternal loser', ['The tutorial beat you. Twice.', 'You lost to the computer on Easy. The computer was off.', 'Every group needs someone who makes the rest look good. Thank you for your service.'], [['Games won', '1 (by mistake)'], ['Seconds alive', '4'], ['Dignity', 'not found']]] },
] },
  corto('whatsapp', 'En el grupo de WhatsApp', 'EN WHATSAPP SOY', [
    ['Alguien escribe "hola".', ['Mando 14 stickers seguidos', 'El teléfono de todos pidió auxilio.'], ['"Ah, ahora aparecen"', 'Un hola te costó tres días de bronca.'], ['Pregunto quién se suma, sin decir a qué', 'Es una mudanza. Siempre es una mudanza.'], ['Lo leo el jueves', 'Era domingo.']],
    ['Hay 87 mensajes sin leer.', ['Contesto el primero, de hace tres horas', 'Ya se habían peleado y amigado.'], ['Nadie me nombró, ¿no?', 'Buscaste tu nombre. Lo sabemos.'], ['"Resúmanme", y no leo el resumen', 'Alguien escribió tres párrafos para vos.'], ['Pongo un pulgar', 'Habían dicho que se separaban.']],
    ['Mandás un audio.', ['Gritando, desde la moto', 'Se escuchó todo menos lo que dijiste.'], ['Once minutos. Con pausas', 'Tenía más temporadas que una serie.'], ['"Después les cuento bien"', 'Nunca contaste nada bien.'], ['Se mandó solo, desde el bolsillo', 'Fue tu mejor audio.']],
    ['Se organiza una juntada.', ['Pongo día, hora y lugar yo', 'Nadie votó, pero ganaste.'], ['El sábado no puedo. El viernes tampoco', 'El problema es el calendario, seguro.'], ['"Yo llevo el hielo"', 'Seis años llevando hielo. Nunca llevaste el hielo.'], ['Llegué. Era ayer', 'Te guardamos el hielo.']],
    ['Te sacan del grupo.', ['Armo otro grupo y los meto a todos', 'Secuestro digital.'], ['Pongo un estado misterioso', '"Algunos se sacan la careta." Vos incluido.'], ['Imposible, soy administrador', 'Diste un golpe de estado en 2019.'], ['Me enteré ahora, con esta pregunta', 'Perdón. Fue en marzo.']],
  ], [
    ['El ametralladora de stickers', 'Tu dedo no tiene freno y tu grupo no tiene paz.', ['Stickers por hora', '340'], ['Mensajes útiles', '0'], ['Gente que te silenció', 'toda']],
    ['El ofendido en línea', 'Clavás un visto con más odio que un juicio.', ['Indirectas', '58'], ['Estados tristes', 'diarios'], ['Audio más corto', '7 minutos']],
    ['El que trae el hielo', 'Prometés asado, ponés hielo y te llevás la carne que sobró.', ['Excusas guardadas', '212'], ['Plata que debés', 'sí'], ['Hielo', 'derretido']],
    ['El fantasma del grupo', 'Tu último mensaje fue "feliz 2021". Lo mandaste en marzo.', ['Mensajes leídos', '3'], ['Juntadas perdidas', 'todas'], ['¿Seguís vivo?', 'no contestó']]]),
  corto('futbol', 'En el fútbol 5', 'EN EL FÚTBOL 5 SOY', [
    ['Te la pasan redonda, solo frente al arco.', ['Le pego con el alma', 'Rompiste una luz del estacionamiento.'], ['Me la tiró mal', 'Te la dejó en el pie, con moño.'], ['Me tiro. ¡Penal!', 'Estabas solo. SOLO.'], ['¿Para qué lado pateamos?', 'Iban cuarenta minutos.']],
    ['Te hacen un caño.', ['Lo bajo antes de que termine', 'Y encima lo ayudaste a caerse.'], ['Me duele la rodilla', 'Apareció justo con el caño. Misterio.'], ['"¡Falta mía, sigan, sigan!"', 'El caño quedó. En la memoria de todos.'], ['Aplaudo', 'Al menos uno disfrutó.']],
    ['Toca ir al arco.', ['Salgo a trabar con la cara', 'Mejoró la cara.'], ['Fui el partido pasado', 'Fuiste en 2017.'], ['Digo "un gol cada uno" y me hago hacer uno', 'Doce segundos. Récord del torneo.'], ['Voy yo, total', 'Cuatro a cero antes del saque.']],
    ['Quedan cinco minutos.', ['Meto más pierna', '¿Más? Ya quedan tres jugadores.'], ['El árbitro es un desastre', 'No hay árbitro.'], ['"Gol gana", ahora que tengo la pelota', 'Perdían 9 a 2.'], ['Pido cambio', 'Entraste hace dos minutos.']],
    ['Hay que pagar la cancha.', ['Pago, pero quiero revancha', 'El otro equipo ya se mudó de barrio.'], ['Pago menos, jugué lesionado', 'Era un calambre. De la entrada en calor.'], ['"Te transfiero después"', 'Después es un lugar muy lejano.'], ['Me olvidé la billetera. Y las zapatillas', 'Jugaste en ojotas. Se notó.']],
  ], [
    ['El que pega de atrás', 'No marcás jugadores: marcás tobillos.', ['Goles', '1 (en contra)'], ['Patadas', 'perdimos la cuenta'], ['Pelota', 'nunca la vio']],
    ['El lesionado con labia', 'Tenés más dolores que toques.', ['Rodilla buena', 'ninguna'], ['Quejas por minuto', '6'], ['Kilómetros', '0,3']],
    ['El que se tira solo', 'El viento te hizo tres penales.', ['Penales pedidos', '19'], ['Penales reales', '0'], ['Cancha pagada', 'nunca']],
    ['El cono de entrenamiento', 'Los cinco minutos que saliste, el equipo jugó mejor. Con uno menos.', ['Toques', '2 (sin querer)'], ['Aire', 'se terminó'], ['Lo eligieron', 'último']]]),
  corto('asado', 'En el asado', 'EN EL ASADO SOY', [
    ['Hay que prender el fuego.', ['Medio litro de alcohol y a rezar', 'Se prendió. También la ligustrina.'], ['Esa leña está húmeda', 'Es carbón.'], ['Dirijo desde la reposera', 'Ni soplaste.'], ['Prendí la parte de la bolsa', 'La bolsa quedó a punto.']],
    ['La carne tarda.', ['Subo todo el fuego', 'Carbón por fuera, vaca viva por dentro.'], ['Yo dije que arrancáramos a las once', 'Llegaste a la una.'], ['Pruebo un choricito. Otro. Otro', 'Había ocho. Había.'], ['Ya comí pan, estoy lleno', 'Un kilo de pan. Con mayonesa.']],
    ['¿Qué llevaste?', ['Un hacha', 'Nadie preguntó para qué. Dio miedo.'], ['Llevé ensalada y nadie la tocó', 'Era lechuga con pasas de uva.'], ['Mi presencia', 'Gracias. Se come poco.'], ['Las brasas. ¿No era eso?', 'Las llevaste apagadas.']],
    ['Piden un aplauso para el asador.', ['Aplaudo golpeando la mesa', 'Se cayó el vino. Los tres.'], ['Estaba un poquito seco', 'Repetiste cuatro veces.'], ['Me levanto y saludo', 'No cocinaste vos.'], ['Aplaudo. ¿A quién?', 'Al señor que tenés al lado desde el mediodía.']],
    ['Hora de lavar los platos.', ['Los lavo. Se rompen seis', 'Nunca más te lo pidieron. Genio sin querer.'], ['Siempre lavo yo', 'Lavaste un vaso. El tuyo.'], ['Justo me llaman por teléfono', 'Hablabas con la pantalla apagada.'], ['Me quedé dormido en la reposera', 'Te dejamos ahí. Llovió.']],
  ], [
    ['El incendiario', 'Los bomberos te mandan saludos para las fiestas.', ['Cejas', 'ninguna'], ['Punto de la carne', 'meteorito'], ['Vecinos amigos', '0']],
    ['El crítico de la parrilla', 'Nunca prendiste un fuego, pero todos te salieron mejor.', ['Asados hechos', '0'], ['Opiniones', '1.400'], ['Porciones', '5']],
    ['El ladrón de choripanes', 'Llegás tarde, comés primero y te vas antes de los platos.', ['Aporte', 'una servilleta'], ['Chorizos', '6'], ['Platos lavados', 'jamás']],
    ['El dormido en la reposera', 'Te despertaste para el postre. Del asado siguiente.', ['Pan comido', '1 kilo'], ['Carne comida', 'no llegó'], ['Insolación', 'sí']]]),
  corto('plata', 'A la hora de pagar', 'CUANDO HAY QUE PAGAR SOY', [
    ['Llega la cuenta.', ['Peleo por pagar. Peleo de verdad', 'El mozo pidió licencia.'], ['Yo comí menos que todos', 'Sacaste la calculadora antes que el postre.'], ['Justo voy al baño', 'Cuarenta minutos. Te extrañamos.'], ['Pago. Con la tarjeta vencida', 'Venció con tu última idea buena.']],
    ['Un amigo te debe plata.', ['Voy a la casa', 'Te debía doscientos pesos.'], ['Se lo recuerdo todos los días, dolido', 'Ya te pagó. En agosto.'], ['Yo le debo más a él', 'Shhh. Que no lea esto.'], ['¿Me debe?', 'Te deben todos. Todos lo saben.']],
    ['Hay una oferta 3 por 2.', ['Me llevo treinta', 'Treinta desodorantes. Y aun así.'], ['Seguro es una trampa', 'Compraste igual. Y lloraste igual.'], ['Los revendo en el grupo', 'Más caros que en el kiosco.'], ['Pagué tres y me llevé dos', 'Se escuchó reír al cajero.']],
    ['¿Tenés ahorros?', ['Los gasté enojado', 'Un cuatriciclo. No tenés patio.'], ['Con esta economía…', 'Lo dijiste con el segundo café caro en la mano.'], ['Sí, pero digo que no', 'Ahora ya lo sabemos.'], ['Tengo un frasco con monedas', 'De un país que ya no existe.']],
    ['Regalo de cumpleaños entre todos.', ['Elijo yo y punto', 'Le compraste algo que querías vos.'], ['Para el mío no juntaron nada', 'Te dimos una bicicleta.'], ['Firmo la tarjeta y no pongo', 'La firma más grande de todas.'], ['Puse dos veces', 'Pusiste también lo del que firmó grande.']],
  ], [
    ['El que paga a las piñas', 'Invitás con tanta fuerza que da miedo decir que no.', ['Mesas rotas', '3'], ['Generosidad', 'violenta'], ['Sueldo', 'duró dos días']],
    ['El de la calculadora', 'Dividiste una empanada por peso.', ['Centavos perdonados', '0'], ['Amigos', 'en cuotas'], ['Propina', '"está incluida"']],
    ['La rata con carisma', 'Tenés un cocodrilo en el bolsillo y encima te cae bien.', ['Deuda total', 'no me acuerdo'], ['Baños visitados', '97'], ['Billetera', 'de adorno']],
    ['El cajero automático humano', 'Prestás plata como si fuera un abrazo. Tampoco vuelve.', ['Te deben', 'una moto'], ['Cobraste', 'un alfajor'], ['Aprendiste', 'nada']]]),
  corto('amor', 'En el amor', 'EN EL AMOR SOY', [
    ['Te gusta alguien.', ['Se lo digo a los gritos', 'Se lo dijiste a toda la cuadra.'], ['Seguro no me da bola', 'Ni te conoce. Todavía.'], ['Le digo que soy productor musical', 'Tenés una flauta dulce de la primaria.'], ['Le pongo un "me gusta" a una foto de 2016', 'A las cuatro de la mañana.']],
    ['Primera cita.', ['Pido lo más picante para impresionar', 'Lloraste. No de amor.'], ['Hablo de mi ex', 'Dos horas. Con fotos.'], ['Llego en un auto prestado', 'El dueño iba atrás.'], ['Fui al bar equivocado', 'Cenaste con un contingente de jubilados. Bien igual.']],
    ['Te clavan el visto.', ['Llamo. Ocho veces', 'Estaba en el dentista.'], ['Escribo un poema y lo publico', 'Rimaste "corazón" con "corazón".'], ['Yo se lo clavé primero', 'Contestaste en cuatro segundos.'], ['Pienso que se quedó sin batería', 'Hace tres semanas.']],
    ['Tu ex sube una foto feliz.', ['Rompo algo', 'Era tu teléfono. Buen plan.'], ['Pongo canciones tristes', 'Los vecinos también lo están superando.'], ['Subo una foto con mi prima', 'La etiquetaste. Dice "prima".'], ['Le doy "me gusta" sin querer', 'Y lo sacaste. Y se lo volviste a dar.']],
    ['Aniversario.', ['Organizo algo enorme', 'Había un pony. Nadie quería un pony.'], ['¿Se va a acordar? Seguro que no', 'Se acordó. Te enojaste igual.'], ['Flores del jardín del vecino', 'Con la maceta y todo.'], ['¿Aniversario de qué?', 'Buena suerte. De verdad.']],
  ], [
    ['El Romeo a los empujones', 'Tu forma de decir "te quiero" necesita casco.', ['Serenatas', '4 (una denuncia)'], ['Sutileza', 'no vino'], ['Ponys', '1']],
    ['El poeta del despecho', 'Llorás por gente con la que ni saliste.', ['Canciones tristes', '9 horas'], ['Ex mencionados', 'todos'], ['Almohada', 'inundada']],
    ['El versero profesional', 'Si te creciera la nariz, darías sombra.', ['Profesiones inventadas', '11'], ['Edad real', 'depende'], ['Auto propio', 'pronto']],
    ['El soltero de fábrica', 'Te tiraron onda en 2018. Te estás enterando ahora.', ['Señales captadas', '0'], ['Señales enviadas', 'eran alergia'], ['Citas', 'con el médico']]]),
  corto('laburo', 'En el laburo', 'EN EL LABURO SOY', [
    ['Lunes, ocho de la mañana.', ['Entro pateando la puerta', 'Era automática.'], ['Me duele algo', 'El lunes. Te duele el lunes.'], ['Marco y me vuelvo a dormir', 'Roncaste en la reunión. Con la cámara prendida.'], ['Me puse la remera al revés', 'Y el pantalón de otro.']],
    ['La impresora no anda.', ['La arreglo de una piña', 'Ahora no anda el edificio.'], ['A mí siempre me pasa', 'Le caés mal hasta a la impresora.'], ['"Yo ni la toqué"', 'Tenías tinta en la cara.'], ['Imprimí 400 hojas en blanco', 'Pediste disculpas. Impresas.']],
    ['Aparece el jefe.', ['Le digo lo que pienso', 'Buscás trabajo en tres, dos…'], ['Le cuento mi semana', 'El jefe se hizo el que atendía el teléfono.'], ['Abro una planilla cualquiera', 'Era la lista del súper.'], ['Lo saludo con un beso, por los nervios', 'Dos besos. Eran dos.']],
    ['Te comieron el tupper.', ['Interrogo a todos, de a uno', 'Con una lámpara en la cara.'], ['Mando un mail a toda la empresa', 'Asunto: "Decepción".'], ['Fui yo. Era de otro', 'Y pediste la receta.'], ['Me lo olvidé en casa', 'Acusaste a tres personas.']],
    ['Te piden quedarte después de hora.', ['Me quedo, pero rompo algo', 'Rompiste dos cosas. Compromiso total.'], ['Justo hoy, que es el cumpleaños de mi gato', 'Tu gato cumple cada quince días.'], ['Digo que sí y me voy', 'Dejaste la campera en la silla. Crack.'], ['Me quedé encerrado', 'Te encontró la de limpieza. El martes.']],
  ], [
    ['El topadora de oficina', 'Resolvés problemas creando problemas más grandes.', ['Impresoras', '−4'], ['Puertas', '−2'], ['Ascenso', 'por las escaleras']],
    ['El licenciado en licencias', 'Tu certificado médico tiene certificado médico.', ['Días trabajados', '11'], ['Abuelas fallecidas', '6'], ['Gatos', 'de cumpleaños']],
    ['El vendehumo del mes', 'Hacés que trabajás tan bien que ya es un trabajo.', ['Planillas abiertas', '30'], ['Planillas usadas', '0'], ['Culpable', 'el otro turno']],
    ['El becario eterno', 'Hace ocho años que estás "aprendiendo el sistema".', ['Clave', 'olvidada'], ['Hojas gastadas', '400'], ['Tupper', 'en casa']]]),
  corto('vacaciones', 'De vacaciones', 'DE VACACIONES SOY', [
    ['Hay que armar el bolso.', ['Meto todo a presión y me siento arriba', 'Explotó en la ruta.'], ['Llevo remedios por las dudas', 'Dos valijas de dudas.'], ['Uso las cosas de los demás', 'El cepillo de dientes no, por favor.'], ['Llevé el bolso del gimnasio', 'Una toalla y una banana de abril.']],
    ['Se pierden en la ruta.', ['Doblo igual, yo no pregunto', 'Feliz Uruguay.'], ['Yo dije que era para el otro lado', 'Lo dijiste a la vuelta.'], ['"Es un atajo"', 'Hay vacas adentro del auto.'], ['Yo iba con el mapa', 'Al revés. Y era de otro país.']],
    ['Llegan a la playa.', ['Corro al agua empujando gente', 'Una era una abuela. Nadó bien.'], ['Hay viento, hay arena, hay gente', 'Es una playa.'], ['Uso la sombrilla de otra familia', 'Ya te dicen "tío".'], ['Me dormí sin protector', 'Sos medio salmón.']],
    ['Reparten las camas.', ['Me tiro en la grande', 'Había alguien.'], ['A mí me toca el catre, como siempre', 'Pediste el catre para poder quejarte.'], ['Tengo la espalda delicada', 'Ayer hacías la vertical.'], ['Dormí en el auto', 'Sin querer. Con la bocina.']],
    ['Último día.', ['Quiero hacer todo lo que falta', 'Seis excursiones y una fractura.'], ['Al final no descansé nada', 'Dormiste catorce horas por día.'], ['Me llevo las toallas de recuerdo', 'Y el control remoto. ¿Para qué?'], ['Perdí el micro', 'Te quedaste a vivir. Felicitaciones.']],
  ], [
    ['El turista topadora', 'Donde vos veraneás, después declaran emergencia.', ['Abuelas empujadas', '1'], ['Mapas consultados', '0'], ['Reposeras', 'en juicio']],
    ['El que extraña la casa', 'Pagaste para quejarte con vista al mar.', ['Quejas por ola', '2'], ['Remedios', '2 valijas'], ['Fotos sonriendo', 'ninguna']],
    ['El colado con sombrilla ajena', 'Volviste con más cosas de las que llevaste.', ['Toallas', '9 (de hotel)'], ['Gasto total', 'un helado'], ['Familias adoptivas', '3']],
    ['El salmón a la parrilla', 'Fuiste blanco, volviste con cáscara.', ['Protector', 'en el bolso'], ['Color', 'semáforo'], ['Micro de vuelta', 'se fue']]]),
  corto('zombies', 'En un apocalipsis zombie', 'EN EL APOCALIPSIS SOY', [
    ['Aparece el primer zombie.', ['Le doy una piña', 'Te quedó la mano adentro.'], ['Justo hoy, que tenía turno', 'El dentista también es zombie.'], ['Señalo a mi amigo', 'Tenía nombre. Se llamaba Carlitos.'], ['Le pregunto la hora', 'Te contestó "aaargh". Dijiste gracias.']],
    ['Buscás un arma.', ['Una heladera', 'Tirar heladeras no es un plan.'], ['Todas las buenas ya las agarraron', 'Tenés una espada al lado.'], ['La de otro, mientras duerme', 'Y le dejaste una cuchara.'], ['Un paraguas', 'Abierto. Adentro. Encima mala suerte.']],
    ['Queda una sola lata de comida.', ['La abro con los dientes', 'Quedaron la lata y dos dientes.'], ['No me gustan las arvejas', 'Es el fin del mundo, su majestad.'], ['"Yo no tengo hambre"', 'Tenés tres latas en la campera.'], ['Se me cayó', 'Al pozo. Con el abrelatas.']],
    ['Hay que cruzar la calle en silencio.', ['Cruzo gritando', 'Vinieron de tres provincias.'], ['Me aprieta la zapatilla', 'Lo dijiste. En voz alta. Tres veces.'], ['Mando primero al nuevo', 'El nuevo duró un semáforo.'], ['Me suena el teléfono', 'Era tu mamá. Atendiste.']],
    ['Encuentran un refugio.', ['Tiro la puerta abajo', 'Era la puerta que nos iba a proteger.'], ['¿No hay uno con ventana?', 'Dejaste una reseña. Dos estrellas.'], ['Digo que es mío y cobro entrada', 'Expensas en el apocalipsis. Increíble.'], ['Dejé abierto', 'Buenas noches a todos.']],
  ], [
    ['El que pelea con el zombie', 'Los zombies buscan cerebros. A vos te dejaron pasar.', ['Duraste', '3 días'], ['Heladeras tiradas', '2'], ['Cerebro', 'a salvo, no hay']],
    ['El que se queja del refugio', 'Te mordieron y pediste hablar con el encargado.', ['Duraste', '5 días'], ['Reseñas', '12'], ['Te aguantaron', '2']],
    ['El que entrega al amigo', 'Sobreviviste. Solo, rico y sin nadie que te hable.', ['Duraste', '20 años'], ['Amigos entregados', '7'], ['Culpa', 'no figura']],
    ['El primer mordido', 'En la película, salís antes del título.', ['Duraste', '40 segundos'], ['Puertas cerradas', '0'], ['Buen zombie', 'tampoco']]]),
];
function corto(id, nombre, foto, q, r) {
  const col = ['#d92e40', '#2a66d9', '#1f9a4c', '#6d43c9'];
  return { id, es: [nombre, foto], preguntas: q.map(x => ({ es: x })), personajes: r.map(([n, d, ...datos], i) => ({ c: col[i], es: [n, [d], datos] })) };
}
