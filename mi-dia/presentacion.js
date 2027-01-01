// Presentaciones que salen al ingresar a Mi día (Posgrados FCS-CES): una para cada persona, en PRESENTACIONES.
// Mi día la carga solo cuando la va a mostrar. Las pantallas de presentacion/ son del sistema real con residentes inventados.
// Para cambiar una lámina: PR.laminas. Cada paso es [texto, número de la marca en la imagen].
(() => {
const FOTOS = {"res-lista":[1840,1760,[[0.162,0.2,0.261,0.037],[0.5,0.875,0.935,0.074],[0.342,0.253,0.167,0.041],[0.792,0.049,0.131,0.027]]],"retraso":[888,1054,[[0.733,0.093,0.435,0.069],[0.282,0.563,0.405,0.069],[0.5,0.699,0.842,0.095],[0.798,0.928,0.305,0.061]]],"susp":[844,504,[[0.27,0.23,0.427,0.143],[0.73,0.23,0.427,0.143],[0.5,0.536,0.886,0.262],[0.786,0.857,0.304,0.095]]],"retiro":[844,672,[[0.27,0.173,0.427,0.107],[0.73,0.173,0.427,0.107],[0.5,0.402,0.886,0.196],[0.786,0.893,0.304,0.071]]],"nuevo":[888,990,[[0.267,0.115,0.435,0.069],[0.733,0.495,0.435,0.069],[0.267,0.622,0.435,0.073],[0.733,0.76,0.435,0.073],[0.81,0.923,0.28,0.065]]],"grado":[1764,1286,[[0.817,0.237,0.301,0.241],[0.724,0.579,0.142,0.037],[0.871,0.579,0.13,0.037],[0.593,0.425,0.14,0.037]]],"cierre":[2160,1992,[[0.129,0.405,0.204,0.305],[0.34,0.278,0.145,0.034],[0.428,0.333,0.251,0.016],[0.722,0.444,0.057,0.036],[0.908,0.444,0.116,0.034]]],"cierre-dash":[2084,416,[]],"subir":[2160,1800,[[0.117,0.279,0.181,0.037],[0.92,0.904,0.063,0.026],[0.92,0.551,0.063,0.026]]],"cuadro":[1840,1720,[[0.138,0.128,0.212,0.038],[0.36,0.111,0.212,0.038],[0.798,0.128,0.151,0.037],[0.788,0.718,0.101,0.06],[0.25,0.707,0.016,0.017]]],"celda":[800,1186,[[0.5,0.172,0.84,0.27],[0.5,0.379,0.84,0.056],[0.5,0.694,0.84,0.081],[0.5,0.826,0.84,0.081],[0.276,0.927,0.392,0.055]]],"negada":[800,872,[[0.5,0.498,0.84,0.367],[0.5,0.779,0.84,0.076],[0.534,0.89,0.447,0.073]]],"instituciones":[1764,1768,[[0.141,0.166,0.221,0.037],[0.356,0.624,0.25,0.029],[0.888,0.4,0.119,0.027]]],"agregar-mov":[800,1122,[[0.5,0.229,0.84,0.062],[0.5,0.616,0.84,0.062],[0.5,0.723,0.84,0.059],[0.5,0.828,0.84,0.059]]],"recordatorio":[1840,1027,[[0.785,0.181,0.144,0.047],[0.204,0.871,0.139,0.047],[0.319,0.871,0.073,0.047]]],"buscar":[1764,816,[[0.223,0.178,0.166,0.086],[0.143,0.352,0.221,0.081],[0.771,0.353,0.081,0.078]]],"midia":[2000,1940,[[0.161,0.334,0.222,0.045],[0.446,0.468,0.795,0.047],[0.191,0.74,0.094,0.041],[0.5,0.103,1,0.048]]],"laura-midia":[2000,2180,[[0.26,0.363,0.464,0.227],[0.446,0.559,0.795,0.042],[0.5,0.911,0.944,0.157],[0.5,0.133,1,0.043]]],"laura-equipo":[1928,702,[]],"laura-consejo":[2192,1600,[[0.789,0.699,0.335,0.058],[0.304,0.59,0.561,0.239]]],"laura-tablero":[1992,1870,[[0.5,0.248,0.948,0.272],[0.5,0.772,0.948,0.356],[0.5,1.361,0.948,0.782]]],"laura-personas":[2128,1283,[[0.904,0.082,0.134,0.065],[0.238,0.172,0.223,0.062],[0.081,0.808,0.08,0.027]]],"laura-dash":[1960,1800,[[0.5,0.225,0.941,0.263],[0.261,0.454,0.463,0.159],[0.739,0.454,0.463,0.159],[0.261,0.628,0.463,0.159]]],"laura-avance":[1884,886,[[0.5,0.429,0.938,0.519],[0.5,0.898,0.938,0.081]]],"laura-donde":[1884,1074,[]],"laura-cierre":[1884,656,[]],"laura-reporte":[1040,811,[[0.5,0.405,0.877,0.089],[0.202,0.882,0.281,0.079]]],"laura-cuadro":[1840,1720,[[0.138,0.128,0.212,0.038],[0.599,0.718,0.074,0.06],[0.889,0.625,0.1,0.06],[0.889,0.565,0.1,0.06]]]};   // nombre: [ancho, alto, [[x, y, ancho, alto] de cada marca, en proporción]]
const LAMINAS_SARA = [
  { tipo: 'portada' },
  { tipo: 'camino', titulo: 'Así viaja una rotación', texto: 'Todo el sistema es este camino. Lo que está en verde limón te toca a ti.' },

  { cap: 0, titulo: 'Todo empieza en la ficha del residente', texto: 'Está en la pestaña <b>Residentes</b>. De aquí salen las fechas, las novedades y el retiro.', foto: 'res-lista',
    pasos: [['Escribe el nombre o la cédula.', 1], ['Haz clic en el nombre y se abre su ficha.', 2], ['Este contador te dice a quién le faltan datos.', 3], ['Con este botón creas un residente nuevo.', 4]] },
  { cap: 0, titulo: '¿Un residente se retrasó? Anótalo', texto: 'Si va a terminar después, por la razón que sea, hay que cambiarlo en su ficha.', foto: 'retraso',
    pasos: [['Cambia la <b>Fecha de finalización</b>. Si también se corre el grado, cambia esa fecha.', 1], ['Elige el motivo en el recuadro amarillo.', 2], ['Cuenta qué pasó y qué se acordó.', 3], ['Guarda. Queda como novedad, con tu nombre.', 4], ['Ve al <b>Cuadro</b> y acomoda sus meses: no se mueven solos.']],
    ojo: 'Si no lo anotas, al llegar la fecha vieja el sistema cree que ya terminó: lo saca de los totales de notas y te pide confirmar su grado.' },
  { cap: 0, titulo: 'Deja escritas las novedades', texto: 'Están en la ficha, a la derecha. Así Ana y tú saben lo mismo, sin preguntarse.', foto: 'susp',
    pasos: [['Elige qué pasó: suspensión, reintegro, licencia, incapacidad u otra.', 1], ['Pon la fecha.', 2], ['Escribe el detalle y el soporte que tienes.', 3], ['Oprime <b>+ Registrar novedad</b>.', 4]],
    solo: 'Suspensión lo deja suspendido y Reintegro lo vuelve a activar.',
    ojo: 'Licencia e Incapacidad solo dejan la constancia. Si por eso termina después, cambia también su fecha de finalización.' },
  { cap: 0, titulo: 'Tú misma puedes retirar a un residente', texto: 'La decisión es tuya, como coordinadora. Se registra como una novedad en su ficha.', foto: 'retiro',
    pasos: [['En Tipo elige <b>Retiro</b>.', 1], ['Pon la fecha en que se retira.', 2], ['Escribe el motivo.', 3], ['Oprime <b>+ Registrar novedad</b>.', 4]],
    solo: 'Cierra las rotaciones que le quedaban, lo pasa a Inactivos y lo saca de Notas. Lo que ya rotó se conserva.',
    mas: 'La asistente del programa queda enterada: le llega una tarea con los centros por avisar.',
    ojo: 'No uses “Eliminar este residente de la cuadrícula”: borra para siempre hasta lo que ya rotó.' },
  { cap: 0, titulo: 'Cuando llega alguien nuevo', texto: 'Residentes, botón <b>+ Residente nuevo</b>.', foto: 'nuevo',
    pasos: [['Revisa bien la cédula: con ella se une todo.', 1], ['Correo institucional, @uces.edu.co.', 2], ['Con la fecha de inicio se arman sus notas de cada año.', 3], ['Fecha de nacimiento, para su felicitación.', 4], ['Crea el residente y luego asígnale sus rotaciones en el cuadro.', 5]],
    ojo: 'Si la cédula quedó mal, se corrige con el lápiz que está junto al nombre, en el Cuadro de rotaciones.' },
  { cap: 0, titulo: '¿Ya se graduó, o todavía no?', texto: 'El Dashboard te avisa tres meses antes.', foto: 'grado',
    pasos: [['Haz clic en <b>Finalizan en los próximos 3 meses</b>.', 1], ['Si se graduó: <b>Confirmar grado</b>.', 2], ['Si no: <b>Aún no se gradúa</b>, y pones la nueva fecha.', 3], ['Puedes sacar la lista para Word o Excel.', 4]],
    solo: 'Al confirmar, pasa a egresado, se cierran sus rotaciones posteriores, no le llegan más correos y la asistente del programa queda avisada con una tarea.' },

  { cap: 1, titulo: 'Registra que ya ingresaste la nota', texto: 'Pestaña <b>Notas</b>, <b>Cierre de año</b>. Así Ana y tú saben qué falta.', foto: 'cierre',
    pasos: [['Elige el programa. Ya te salen los tuyos, con lo que falta por ingresar.', 1], ['Elige el año académico del residente.', 2], ['Haz clic en su nombre.', 3], ['Abre <b>Ver nota</b> e ingrésala al sistema académico. Toca el documento del residente para copiarlo.', 4], ['Vuelve y oprime <b>Marcar ingresada</b>.', 5]],
    ojo: 'Marcarla aquí <b>no la envía</b> al sistema académico. Primero la ingresas allá y después la marcas aquí.' },
  { cap: 1, tipo: 'colores', titulo: 'Qué significa cada color', texto: 'Con solo mirar el color sabes a quién le toca.' },
  { cap: 1, titulo: 'Para cerrar el año, sigue este orden', texto: 'Estos cuatro números están en el Dashboard. Haz clic en uno y te lleva a la lista.', foto: 'cierre-dash',
    pasos: [['<b>Pendientes:</b> pídeles la nota a esos residentes.'], ['<b>Por ingresar:</b> ingrésalas y márcalas hasta llegar a cero.'], ['<b>Humanidades e investigación:</b> las mandan los asesores. Márcalas persona por persona.'], ['En Notas, mira <b>Por revisar</b>: son nombres que no coinciden con la malla.']],
    mas: 'La misma asignatura en la misma institución es una sola nota, aunque dure varios meses. En otra institución, es otra nota.' },
  { cap: 1, titulo: '¿Te mandaron la nota a ti? Súbela tú', texto: 'Pestaña <b>Notas</b>, <b>Soportes y grado</b>.', foto: 'subir',
    pasos: [['Busca al residente y haz clic en su nombre.', 1], ['En el mes que corresponde oprime <b>Subir</b>. Puedes escoger varias fotos.', 2], ['Aquí también van Cátedra CES, derechos de autor y trabajo de grado.', 3]],
    solo: 'Une las fotos en un PDF y el residente lo ve en su portal.',
    ojo: 'Subirla no es ingresarla. Después falta pasarla al sistema académico y marcarla.' },

  { cap: 2, titulo: 'El cuadro de un programa', texto: 'Letra <b>roja</b>: pendiente o con cambio. <b>Negra</b>: confirmada. <b>Morada</b>: negada.', foto: 'cuadro',
    pasos: [['Escribe el programa.', 1], ['Escribe el año en que empieza. Para julio de 2026 a junio de 2027 es 2026.', 2], ['Carga la cuadrícula.', 3], ['Haz clic en un mes para verlo o cambiarlo.', 4], ['El lápiz es para corregir los datos del residente.', 5]],
    mas: 'También puedes copiar rotaciones, dejar notas del programa y bajar o subir el cuadro en Excel.' },
  { cap: 2, tipo: 'piezas', titulo: 'Si es electiva, escribe ELECTIVA primero', texto: 'En el nombre de la rotación, la palabra <b>ELECTIVA</b> va siempre antes. Así el sistema sabe qué nota es cuando cierras el año.', piezas: [
    ['Así sí', 1, 'ELECTIVA CIRUGIA VASCULAR', 'Se reconoce como la electiva del residente.'], ['Así no', 0, 'CIRUGIA VASCULAR', 'Parece otra asignatura, y la electiva queda como si faltara.'],
    ['Cuándo', 1, 'Desde que la programas', 'Si corriges el nombre cuando ya está confirmada, a la asistente y al residente les llega como un cambio.']] },
  { cap: 2, titulo: 'Cambiar una rotación ya confirmada', texto: 'Haz clic en el mes, dentro del cuadro.', foto: 'celda',
    pasos: [['Quita el centro con la X y busca el nuevo.', 1], ['Cambia el nombre solo si también es otra rotación.', 2], ['Aquí escribes lo que solo ve el equipo.', 3], ['Esto <b>sí lo lee el residente</b> en su portal.', 4], ['Guarda los cambios.', 5]],
    solo: 'Le avisa a la asistente que cancele en un centro y pida en el otro, y le escribe al residente.' },
  { cap: 2, titulo: 'Un centro negó el cupo: solo cambia el centro', texto: 'En <b>Gestión operativa</b>, oprime <b>Reasignar campo</b>. Ya no hay que eliminar la rotación.', foto: 'negada',
    pasos: [['Elige el nuevo centro.', 1], ['La rotación ya viene escrita.', 2], ['Guarda.', 3]],
    solo: 'Vuelve a quedar pendiente, le llega a la asistente y la tarea sale de tu Mi día.' },
  { cap: 2, titulo: 'Dos centros respondieron distinto', texto: 'En <b>Gestión operativa</b>, cada centro tiene su propia respuesta.', foto: 'instituciones',
    pasos: [['Busca al residente y abre la fila.', 1], ['Marca qué respondió cada centro.', 2], ['Oprime <b>Aplicar cambios</b>.', 3]],
    solo: 'El que negó sale y la rotación sigue en el que dijo que sí.', ojo: 'Si no oprimes Aplicar cambios, no se guarda nada.' },

  { cap: 3, titulo: 'Viene alguien de otra universidad', texto: 'En el cuadro del programa, botón <b>+ Agregar residente</b>.', foto: 'agregar-mov',
    pasos: [['Elige <b>Movilidad entrante</b>.', 1], ['Nacional o internacional.', 2], ['La universidad de origen.', 3], ['Su correo y su documento real. Sin ellos la carta no sale.', 4]],
    solo: 'Cuando confirman todos sus centros, la carta de aval sale sola para Movilidad Académica. Si algo cambia después, te pregunta qué hacer.' },
  { cap: 3, titulo: 'Que el sistema pida los documentos', texto: 'Pestaña <b>Centros de práctica</b>, <b>Recordatorios</b>.', foto: 'recordatorio',
    pasos: [['Crea el recordatorio: centro, documentos y fechas.', 1], ['Mira a quiénes les va a llegar.', 2], ['Páusalo cuando no aplique.', 3]],
    solo: 'Cada mes le escribe a quienes van a rotar en ese centro. Ya no hay que recordárselo a nadie.' },
  { cap: 3, titulo: '¿Dónde rota? Búscalo en el Dashboard', texto: 'No hace falta abrir ningún cuadro.', foto: 'buscar',
    pasos: [['Elige si buscas un residente, un campo o una rotación.', 1], ['Escribe el nombre o la cédula.', 2], ['Oprime <b>Buscar</b>.', 3]],
    mas: 'Los años anteriores y el reporte de prácticas están en la pestaña Histórico.' },
  { cap: 3, titulo: 'Y todo empieza aquí, en Mi día', texto: 'Las tareas de tus negadas y de las cartas de aval aparecen solas, y se van cuando las resuelves.', foto: 'midia',
    pasos: [['Por aquí entras a todo lo de rotaciones.', 1], ['Escribe una tarea como la dirías: “Pedir actas para Ana el viernes”.', 2], ['Las que vencen en más de una semana están guardadas aquí.', 3], ['Lo que no tiene fecha va en <b>Para no olvidar</b>.', 4]] },
  { cap: 3, tipo: 'cuidado', titulo: 'Tres cosas que no se pueden deshacer', texto: 'El sistema te pregunta antes. Confirma solo si estás segura.' },
  { tipo: 'final' }
];
const LAMINAS_LAURA = [
  { tipo: 'portada' },
  { cap: 0, tipo: 'piezas', titulo: 'Todo lo de los posgrados clínicos, en un solo lugar', texto: 'Antes se llevaba en un Excel compartido, que daba problemas cuando varias personas lo abrían a la vez. Hoy el sistema guarda todo esto:', piezas: [
    ['', 0, 'Dónde rota cada residente', 'Mes por mes, en todos los programas.'], ['', 0, 'Qué respondió cada centro', 'Si confirmó el cupo, si lo negó o si falta respuesta.'], ['', 0, 'Las notas y los requisitos de grado', 'Qué subió cada residente y qué falta por ingresar.'],
    ['', 0, 'La historia de cada residente', 'Licencias, suspensiones, retrasos, retiros y grados.'], ['', 0, 'Quién viene de otra universidad', 'Con su carta de aval.'], ['', 0, 'Las tareas de todo el equipo', 'Cada quien ve las suyas al ingresar.']] },
  { cap: 0, tipo: 'piezas', titulo: 'Así viaja una rotación', texto: 'Esto pasa con cada residente, cada mes. En verde limón está lo que hacen Ana y Sara.', piezas: [
    ['Coordinadoras', 1, 'Programan', 'Escriben en el cuadro dónde rota cada residente.'], ['Asistentes', 0, 'Piden el cupo', 'Jeimy o Eliana lo solicitan al centro.'], ['Centro', 0, 'Responde', 'Confirma o niega. Si niega, hay que buscar otro.'],
    ['Residente', 0, 'Rota y sube su nota', 'Desde su portal, al terminar.'], ['Coordinadoras', 1, 'Ingresan la nota', 'La pasan al sistema académico y la marcan aquí.'], ['Coordinadoras', 1, 'Confirman el grado', 'Y el residente pasa a egresado.']] },
  { cap: 0, tipo: 'piezas', titulo: 'Quién entra y qué ve', texto: 'Cada persona entra con su propio acceso y ve solo lo que le corresponde.', piezas: [
    ['Tú', 1, 'Lo ves todo', 'Clínicos, Salud Pública, el equipo y los accesos.'], ['Ana y Sara', 0, 'Manejan la operación', 'Cuadros, residentes, notas, grados y movilidad.'], ['Jeimy y Eliana', 0, 'Gestionan los cupos', 'Cada una con los programas que tiene a cargo.'],
    ['Residentes', 0, 'Tienen su portal', 'Ven sus rotaciones y suben notas y certificados.'], ['Coordinadores de programa', 0, 'Consultan su programa', 'Lo miran, pero no lo pueden cambiar.'], ['Carolina y Liliana', 0, 'Usan Mi día', 'Su espacio de Salud Pública está en construcción. No ven nada de Clínicos.']] },

  { cap: 1, titulo: 'El cuadro: el corazón del sistema', texto: 'Cada programa tiene el suyo, de julio a junio. De aquí sale todo lo demás.', foto: 'laura-cuadro',
    pasos: [['Se busca por programa y año.', 1], ['Cada casilla es un mes: en qué centro rota y en qué. En letra negra, ya está confirmada.', 2], ['En rojo, falta la respuesta del centro.', 3], ['En morado, el centro la negó.', 4]],
    mas: 'El color de fondo solo ayuda a distinguir los centros.' },
  { cap: 1, titulo: 'Cuando un centro dice que no', texto: 'El sistema les avisa a Ana o a Sara, según de quién sea el programa, para que busquen otro cupo.', foto: 'negada',
    pasos: [['Eligen el nuevo centro.', 1], ['La rotación se conserva, no se vuelve a escribir.', 2], ['Al guardar, le llega a la asistente para que pida el cupo.', 3]],
    solo: 'Le escribe al residente cuando su rotación se niega o cambia.' },
  { cap: 1, titulo: 'Cada retraso, licencia o retiro queda escrito', texto: 'Cada residente tiene una ficha. Nada de esto depende de la memoria de alguien.', foto: 'retraso',
    pasos: [['Si termina después, se cambia su fecha.', 1], ['El sistema exige el motivo.', 2], ['Y la explicación de lo que se acordó.', 3], ['Queda guardado quién lo cambió y cuándo.', 4]],
    mas: 'Si alguien se retira, lo registra la coordinadora y el sistema cierra solo las rotaciones que le quedaban y le avisa a la asistente del programa. Su historia se conserva.' },
  { cap: 1, titulo: 'Siempre se sabe qué nota falta', texto: 'El sistema compara lo que cada residente debe cursar en el año con las notas que ya tiene.', foto: 'cierre',
    pasos: [['Cada programa muestra cuántas notas faltan por ingresar.', 1], ['Se cierra por año académico del residente.', 2], ['Cada cuadrito de color es una nota.', 3], ['Ana o Sara abren la nota que subió el residente.', 4], ['Cuando la pasan al sistema académico, la marcan aquí.', 5]],
    mas: 'El sistema académico de la universidad no deja descargar las notas. Por eso se marcan a mano.' },
  { cap: 1, titulo: 'Los requisitos de grado, a la vista', texto: 'Así se sabe con tiempo a quién le falta algo para graduarse.', foto: 'subir',
    pasos: [['Se busca al residente y aparece lo que le falta.', 1], ['La nota de cada mes que ha rotado.', 2], ['Cátedra CES, derechos de autor y trabajo de grado.', 3]],
    solo: 'Lo que sube el residente queda guardado en su propia carpeta.' },
  { cap: 1, titulo: 'Los grados se ven venir', texto: 'El sistema avisa tres meses antes de que un residente termine.', foto: 'grado',
    pasos: [['Aquí aparecen quienes están por terminar.', 1], ['Si se graduó, se confirma y pasa a egresado.', 2], ['Si no, se escribe la nueva fecha.', 3], ['La lista se puede sacar para Word o Excel.', 4]] },
  { cap: 1, titulo: 'Los que vienen de otras universidades', texto: 'La movilidad entrante, nacional e internacional, también se lleva aquí.', foto: 'agregar-mov',
    pasos: [['Se registra como movilidad.', 1], ['Si es nacional o internacional.', 2], ['De qué universidad viene.', 3], ['Sus datos, que son obligatorios.', 4]],
    solo: 'Cuando confirman todos sus centros, arma la carta de aval en PDF y la envía a Movilidad Académica.' },

  { cap: 2, tipo: 'piezas', titulo: 'Correos que nadie tiene que escribir', texto: 'El sistema los envía solo, a la persona correcta y en la fecha que toca.', piezas: [
    ['Al residente', 0, 'Si su rotación se niega o cambia', 'Se entera de una vez.'], ['Al coordinador de programa', 0, 'Un resumen los lunes', 'Con lo negado y lo que cambió en la semana, si hubo algo.'], ['A Movilidad Académica', 0, 'La carta de aval', 'Cuando todos los centros confirman.'],
    ['A quienes van a rotar', 0, 'Los documentos que pide el centro', 'Con la fecha límite para entregarlos.'], ['A quien cumple años', 0, 'Su felicitación', 'A las 7 de la mañana.'], ['Al equipo', 0, 'Lo pendiente del día', 'A las 7 de la mañana, en días hábiles.']] },
  { cap: 2, titulo: 'También recuerda lo que pide cada centro', texto: 'Vacunas, pólizas, EPS, ARL. Cada hospital pide lo suyo y en su fecha.', foto: 'recordatorio',
    pasos: [['Se configura una vez por centro.', 1], ['Se puede ver a quiénes les va a llegar.', 2], ['Y se puede pausar cuando no aplique.', 3]],
    solo: 'Cada mes les escribe solo a quienes van a rotar en ese centro.' },
  { cap: 2, tipo: 'piezas', titulo: 'Y cuida la información', texto: 'Son datos de residentes, así que esto también importa.', piezas: [
    ['', 0, 'Las claves no se pueden leer', 'Ni siquiera abriendo la hoja de cálculo. Si alguien la olvida, se restablece.'], ['', 0, 'Los cambios quedan registrados', 'Con la persona que los hizo y la fecha.'], ['', 0, 'La historia se conserva', 'Los retirados y egresados salen de la operación, no del archivo.'],
    ['', 0, 'El equipo ve el cumpleaños, no la edad', 'Solo se muestran el día y el mes.'], ['', 0, 'Los graduados descansan', 'Al confirmar el grado dejan de recibir correos.'], ['', 0, 'El portal se actualiza solo', 'Dos veces al día, a la 1 de la tarde y a las 9 de la noche.']] },

  { cap: 3, titulo: 'Cómo va todo, en una sola mirada', texto: 'En <b>Posgrados Clínicos</b>, pestaña <b>Dashboard</b>.', foto: 'laura-dash',
    pasos: [['Cumpleaños, novedades del mes y quiénes terminan pronto.', 1], ['Cuántos residentes rotan este semestre.', 2], ['Cuántos cupos fueron negados.', 3], ['Cuántos vienen de otras universidades.', 4]],
    mas: 'Haz clic en cualquier número y te muestra quiénes son.',
    ojo: 'Tienes permiso para todo. Mirar no cambia nada, pero si guardas algo en un cuadro o una ficha, sí queda cambiado.' },
  { cap: 3, titulo: '¿Ya están confirmados los cupos?', texto: 'Más abajo, en el mismo Dashboard.', foto: 'laura-avance',
    pasos: [['Cada columna es un mes. Azul es lo confirmado y amarillo lo que falta.', 1], ['Aquí te lo dice en palabras, sin interpretar la gráfica.', 2]] },
  { cap: 3, titulo: '¿Dónde están rotando?', texto: 'Cada bloque es un centro. Entre más grande, más residentes recibe.', foto: 'laura-donde',
    pasos: [['Haz clic en un bloque para ver quiénes están allí.'], ['Sirve para saber cuánto dependemos de un solo hospital.'], ['Y para llegar con cifras cuando se hable de un convenio.']] },
  { cap: 3, titulo: '¿Dónde rota alguien? Pregúntale al sistema', texto: 'También está en el Dashboard.', foto: 'buscar',
    pasos: [['Elige si buscas un residente, un campo o una rotación.', 1], ['Escribe el nombre.', 2], ['Oprime <b>Buscar</b> y te muestra todo su año.', 3]] },
  { cap: 3, titulo: '¿Vamos al día con las notas?', texto: 'Cuatro números, de todos los programas juntos.', foto: 'laura-cierre',
    pasos: [['<b>Por ingresar:</b> el residente ya subió la nota y falta pasarla.'], ['<b>Pendientes:</b> la rotación terminó y el residente no la ha subido.'], ['<b>Humanidades e investigación:</b> las envían los asesores.'], ['<b>Ingresadas:</b> ya están listas.']] },
  { cap: 3, titulo: 'El reporte de prácticas, en Excel', texto: 'Pestaña <b>Histórico</b>, botón <b>Reporte de prácticas</b>.', foto: 'laura-reporte',
    pasos: [['Elige el periodo.', 1], ['Descárgalo. Trae todos los posgrados.', 2]] },

  { cap: 4, titulo: 'Mi día: por aquí empiezas tú', texto: 'Es lo primero que ves al ingresar.', foto: 'laura-midia',
    pasos: [['Un resumen de Clínicos y el botón para entrar.', 1], ['Escribe una tarea como la dirías: “Pedir actas para Sara el viernes”. Le llega a ella.', 2], ['Tus tareas, con un color según qué tan cerca están de vencer.', 3], ['Tus otros espacios: Consejo de Facultad, Mi tablero y Para no olvidar.', 4]] },
  { cap: 4, titulo: 'Cómo va el equipo', texto: 'Está al final de Mi día. Ábrelo cuando quieras saber cómo está la carga.', foto: 'laura-equipo',
    pasos: [['Ves cuántas tareas tiene cada persona y cuántas están vencidas.'], ['No ves cuáles son: solo las cantidades.'], ['Te sirve para repartir mejor el trabajo.']] },
  { cap: 4, titulo: 'El Consejo de Facultad, preparado', texto: 'Tú pones las fechas y las coordinadoras proponen los temas.', foto: 'laura-consejo',
    pasos: [['Agrega la fecha. Al equipo le llega el aviso.', 1], ['Cada tema trae de qué se trata, si pide una decisión y dónde está la evidencia. Lo ordenas, lo marcas como tratado o lo pasas a otro Consejo.', 2]],
    solo: 'Dos días antes te envía el orden del día. El día de la reunión puedes descargar el acta en Word.' },
  { cap: 4, titulo: 'Tu tablero lo inventas tú', texto: 'Pestaña <b>Mi tablero</b>. Solo la tienes tú.', foto: 'laura-tablero',
    pasos: [['Ya puedes ver cuánto usan los residentes su portal.', 1], ['Elige qué más te gustaría ver: calidad, acreditaciones, presupuestos o lo que inventes.', 2]],
    mas: 'Cuando lo envías, tus ideas le llegan a Ana para construirlo contigo.' },
  { cap: 4, titulo: 'Tú decides quién entra', texto: 'Botón <b>Personas y accesos</b>, arriba a la derecha. Lo manejan Ana y tú.', foto: 'laura-personas',
    pasos: [['Agrega a una persona y elige su rol.', 1], ['Aquí están los coordinadores de cada programa.', 2], ['Haz clic en un nombre para cambiar su acceso, restablecer su clave o desactivarlo.', 3]] },
  { cap: 4, tipo: 'piezas', titulo: 'Para empezar, solo tres cosas', texto: 'No tienes que aprenderte todo. Con esto ya le sacas provecho.', piezas: [
    ['Primero', 1, 'Mira el Dashboard', 'Entra a Posgrados Clínicos y haz clic en los números.'], ['Después', 1, 'Pon las fechas del Consejo', 'Así el equipo empieza a proponerte temas.'], ['Cuando quieras', 1, 'Arma tu tablero', 'Cuéntanos qué te gustaría ver cada mañana.']] },
  { tipo: 'final' }
];
const CAMINO = [['Tú', 1, 'Programas', 'Escribes la rotación en el cuadro.'], ['Asistentes', 0, 'Piden el cupo', 'Jeimy o Eliana lo solicitan.'], ['Centro', 0, 'Responde', 'Si niega, tú eliges otro.'], ['Residente', 0, 'Rota y sube la nota', 'Desde su portal.'], ['Tú', 1, 'Ingresas y marcas', 'La pasas al sistema académico y la marcas aquí.'], ['Tú', 1, 'Confirmas el grado', 'Y pasa a egresado.']];
const COLORES = [['#f2a52c', 'Por ingresar', 'El residente ya la subió. Te toca a ti.'], ['#d9434e', 'Pendiente', 'Terminó la rotación y no hay nota. Le toca al residente.'], ['#8d68c0', 'Humanidades e investigación', 'La envía el asesor. Nunca trae soporte.'], ['#5596d3', 'En curso', 'Está rotando este mes.'], ['#aab2c0', 'Por rotar', 'Todavía no llega ese mes.'], ['#2f8c46', 'Ingresada', 'Ana o tú ya la marcaron. Listo.']];
const CUIDADO = [['Eliminar una rotación', 'Borra ese mes. Si es un cambio de centro, mejor cámbialo.'], ['Eliminar un residente de la cuadrícula', 'Borra sus rotaciones. Si se retiró, registra el retiro en su ficha.'], ['Unir dos residentes', 'Quedan como uno solo. Confirma antes que son la misma persona.']];

const PRESENTACIONES = {
  Sara: { marca: 'Lo nuevo para ti', capitulos: ['Residentes', 'Notas', 'Rotaciones', 'Lo demás'], laminas: LAMINAS_SARA, portada: n => `${n}, mira todo lo que tenemos de nuevo para ti`,
    textos: ['El sistema de rotaciones creció mucho, y hay cosas que ya puedes hacer tú misma: retirar a un residente, registrar un retraso, marcar las notas que ya ingresaste y varias más.', 'Te lo mostramos paso a paso, con las pantallas que usas todos los días.'] },
  Laura: { marca: 'Nuestro sistema', capitulos: ['Qué es', 'El trabajo diario', 'Lo que hace solo', 'Cómo va todo', 'Lo tuyo'], laminas: LAMINAS_LAURA, portada: n => `${n}, esto es todo lo que hace nuestro sistema`,
    textos: ['Detrás de cada residente que rota hay cupos, respuestas, cartas, notas y fechas. Hoy todo eso se maneja en un solo lugar.', 'Te contamos qué hace el equipo, qué hace el sistema solo y qué tienes tú para ver y decidir.'] }
};
const CSS = `
#presentacion{position:fixed;inset:0;z-index:200;background:#f4f7fb;color:#1f2a3a;display:flex;flex-direction:column;font-family:-apple-system,'Segoe UI',Roboto,Arial,sans-serif;font-size:17px;line-height:1.45}
#presentacion *{box-sizing:border-box}#presentacion button{font:inherit;cursor:pointer;border:0}
#presentacion :focus-visible{outline:3px solid #429be2;outline-offset:2px}#presentacion h2:focus{outline:none}
.pr-alto{background:#15284b;color:#fff;display:flex;align-items:center;gap:22px;padding:12px 28px;border-bottom:5px solid #cadd30}
.pr-alto strong{font:800 17px Montserrat,Arial,sans-serif;white-space:nowrap}.pr-caps{display:flex;gap:6px;flex:1;flex-wrap:wrap}
#presentacion .pr-caps button{background:transparent;color:#d5def0;padding:7px 14px;border-radius:30px;font-size:15px;font-weight:600}#presentacion .pr-caps button:hover{background:#26406f}#presentacion .pr-caps button[aria-current]{background:#fff;color:#15284b}
#presentacion .pr-despues{background:none;color:#fff;text-decoration:underline;font-size:15px;padding:8px 4px;white-space:nowrap}
.pr-cuerpo{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column}.pr-lamina{width:100%;max-width:1480px;margin:auto;padding:26px 34px}
.pr-dos{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(330px,1fr);gap:38px;align-items:center}
.pr-lamina h2{font:800 clamp(26px,2.7vw,40px)/1.15 Montserrat,Arial,sans-serif;color:#15284b;margin:0 0 10px;text-wrap:balance}.pr-lamina p{margin:0 0 16px}.pr-sub{color:#46566b;font-size:18px}
.pr-foto{display:flex;justify-content:center}.pr-marco{overflow:hidden;border-radius:14px;border:1px solid #cfd9e6;box-shadow:0 10px 34px rgba(21,40,75,.16);background:#fff;cursor:zoom-in;width:100%;position:relative}.pr-marco.cerca{cursor:zoom-out}
.pr-marco img{display:block;width:100%;height:100%;transform-origin:0 0;transition:transform .45s ease}
.pr-ayuda{text-align:center;color:#46566b;font-size:15px;margin:10px 0 0!important}
.pr-pasos{list-style:none;padding:0;margin:0 0 14px;display:flex;flex-direction:column;gap:3px}
#presentacion .pr-pasos button,.pr-pasos div{display:grid;grid-template-columns:32px 1fr;gap:12px;text-align:left;width:100%;background:none;color:inherit;padding:7px 10px;border-radius:10px;margin-left:-10px}#presentacion .pr-pasos button:hover{background:#e6edf7}#presentacion .pr-pasos button[aria-pressed=true]{background:#dbe7f6}
.pr-pasos i{width:30px;height:30px;border-radius:50%;background:#d6006c;color:#fff;font:800 15px/30px Montserrat,Arial,sans-serif;text-align:center}
.pr-solo,.pr-ojo,.pr-mas{border-radius:10px;padding:11px 15px;font-size:16px;margin:0 0 9px!important}.pr-solo{background:#e6f2df;color:#1f4d1c}.pr-mas{background:#e3ecf8;color:#15284b}.pr-ojo{background:#ffeecd;color:#653800}
.pr-bajo{background:#fff;border-top:1px solid #dde5ee;display:flex;align-items:center;gap:20px;padding:13px 28px}
.pr-barra{flex:1;height:8px;background:#dde5ee;border-radius:5px;overflow:hidden}.pr-barra i{display:block;height:100%;background:#15284b;transition:width .3s}.pr-cuenta{font-size:15px;color:#46566b;white-space:nowrap}
#presentacion .pr-b{background:#e6edf7;color:#15284b;font-weight:700;padding:13px 24px;border-radius:30px}#presentacion .pr-b.f{background:#cadd30;padding:13px 34px}#presentacion .pr-b:hover{filter:brightness(.95)}
#presentacion.pr-oscura{background:linear-gradient(135deg,#15284b 0%,#0f1d38 55%,#004e8c 100%)}.pr-oscura .pr-lamina{color:#dfe8f7}.pr-oscura .pr-lamina h2{color:#fff}.pr-oscura .pr-alto{background:transparent;border:0}
.pr-portada{max-width:1180px!important}.pr-portada h2{font-size:clamp(36px,5.6vw,76px)!important;line-height:1.05!important;margin-bottom:22px!important}.pr-fin{max-width:1400px!important}.pr-portada p{text-wrap:pretty;font-size:clamp(18px,1.7vw,23px);max-width:44ch}.pr-portada .pr-b.f{font-size:20px;padding:17px 46px;margin-top:8px}
.pr-rejilla{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:22px}.pr-pieza{background:#fff;border:1px solid #dde5ee;border-radius:14px;padding:20px 22px}.pr-pieza b{display:block;font:800 20px/1.25 Montserrat,Arial,sans-serif;color:#15284b;margin:0 0 5px}
.pr-quien{display:inline-block;background:#e6edf7;color:#15284b;border-radius:20px;padding:3px 13px;font-size:14px;font-weight:700;margin-bottom:11px}.pr-pieza.mia{background:#cadd30;border-color:#cadd30;color:#15284b}.pr-pieza.mia .pr-quien{background:#15284b;color:#fff}
.pr-pieza .pr-color{display:block;height:12px;width:64px;border-radius:7px;margin-bottom:13px}
.pr-menu{display:grid;grid-template-columns:repeat(var(--pr-n),1fr);gap:26px;margin:26px 0}.pr-menu h3{font:800 18px Montserrat,Arial,sans-serif;color:#cadd30;margin:0 0 6px}#presentacion .pr-menu button{display:block;width:100%;text-align:left;background:none;color:#fff;padding:9px 0;border-bottom:1px solid #ffffff30;font-size:16px}#presentacion .pr-menu button:hover{text-decoration:underline}
@media(min-width:901px){.pr-marco{max-height:calc(100vh - 235px)}}
@media(min-width:901px) and (max-height:790px){#presentacion{--pr-alto:190px;font-size:15.5px}.pr-alto{padding:7px 28px}.pr-bajo{padding:8px 28px}.pr-lamina{padding:14px 30px}.pr-dos{grid-template-columns:minmax(0,1.2fr) minmax(330px,1fr);gap:30px}.pr-lamina:not(.pr-portada) h2{font-size:27px;margin-bottom:6px}.pr-sub{font-size:16px}.pr-lamina .pr-cabeza p{margin-bottom:8px}#presentacion .pr-pasos button,.pr-pasos div{padding:4px 10px}.pr-pasos{gap:1px;margin-bottom:9px}.pr-solo,.pr-ojo,.pr-mas{font-size:14.5px;padding:8px 13px;margin-bottom:7px!important}#presentacion .pr-b{padding:10px 24px}.pr-marco{max-height:calc(100vh - 190px)}.pr-menu{margin:14px 0}#presentacion .pr-menu button{padding:5px 0;font-size:14px;line-height:1.3}.pr-fin h2{font-size:38px!important}.pr-fin p{font-size:16px;max-width:none;margin-bottom:0}.pr-fin .pr-b.f{font-size:16px;margin-top:0}.pr-portada h2{font-size:clamp(34px,4.6vw,60px)!important;margin-bottom:12px!important}}
@media(max-width:900px){#presentacion{font-size:16px}.pr-alto{padding:10px 16px;gap:10px;justify-content:space-between;flex-wrap:wrap}.pr-caps{order:3;flex:1 0 100%;flex-wrap:nowrap;overflow-x:auto}#presentacion .pr-caps button{white-space:nowrap;padding:7px 11px;font-size:14px}.pr-dos{grid-template-columns:1fr;gap:18px}.pr-dos .pr-txt{display:contents}.pr-cabeza{order:-1}.pr-cabeza p{margin-bottom:0}.pr-lamina{padding:20px 16px}.pr-rejilla{grid-template-columns:1fr 1fr;gap:10px}.pr-pieza{padding:14px}.pr-pieza b{font-size:17px}.pr-menu{grid-template-columns:1fr 1fr}.pr-bajo{padding:10px 16px;gap:12px}.pr-barra{display:none}.pr-bajo .pr-cuenta{flex:1;text-align:center}#presentacion .pr-bajo .pr-b{padding:12px 20px}}
@media(max-width:480px){.pr-menu{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){#presentacion *{transition:none!important}}`;

const limpio = t => String(t || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let PR = null, caja = null, n = 0, op = null, antes = null, cerca = 0;

function contenido(l) {
  const cabeza = `<div class="pr-cabeza"><h2 tabindex="-1" id="pr-titulo">${l.titulo}</h2><p class="pr-sub">${l.texto}</p></div>`;
  if (l.tipo === 'portada') return `<div class="pr-lamina pr-portada"><h2 tabindex="-1" id="pr-titulo">${PR.portada(limpio(op.nombre))}</h2>
    ${PR.textos.map(t => `<p>${t}</p>`).join('')}
    <button type="button" class="pr-b f" data-pr="sigue">Empezar</button></div>`;
  if (l.tipo === 'piezas') return `<div class="pr-lamina">${cabeza}<div class="pr-rejilla">${l.piezas.map(c => `<div class="pr-pieza${c[1] ? ' mia' : ''}">${c[0] ? `<span class="pr-quien">${c[0]}</span>` : ''}<b>${c[2]}</b>${c[3]}</div>`).join('')}</div></div>`;
  if (l.tipo === 'camino') return `<div class="pr-lamina">${cabeza}<div class="pr-rejilla">${CAMINO.map(c => `<div class="pr-pieza${c[1] ? ' mia' : ''}"><span class="pr-quien">${c[0]}</span><b>${c[2]}</b>${c[3]}</div>`).join('')}</div></div>`;
  if (l.tipo === 'colores') return `<div class="pr-lamina">${cabeza}<div class="pr-rejilla">${COLORES.map(c => `<div class="pr-pieza"><span class="pr-color" style="background:${c[0]}"></span><b>${c[1]}</b>${c[2]}</div>`).join('')}</div></div>`;
  if (l.tipo === 'cuidado') return `<div class="pr-lamina">${cabeza}<div class="pr-rejilla">${CUIDADO.map(c => `<div class="pr-pieza"><b>${c[0]}</b>${c[1]}</div>`).join('')}</div></div>`;
  if (l.tipo === 'final') return `<div class="pr-lamina pr-portada pr-fin"><h2 tabindex="-1" id="pr-titulo">Eso es todo, ${limpio(op.nombre)}</h2><p>Cuando tengas una duda, vuelve a entrar por <b>Qué puedo hacer</b>, en Mi día, y abre solo lo que necesites.</p>
    <div class="pr-menu" style="--pr-n:${PR.capitulos.length}">${PR.capitulos.map((c, k) => `<div><h3>${c}</h3>${PR.laminas.map((x, i) => x.cap === k ? `<button type="button" data-ir="${i}">${x.titulo}</button>` : '').join('')}</div>`).join('')}</div>
    <button type="button" class="pr-b f" data-pr="fin">Listo, ir a Mi día</button></div>`;
  const f = FOTOS[l.foto];
  return `<div class="pr-lamina pr-dos"><div class="pr-foto-lado"><div class="pr-foto"><div class="pr-marco" style="aspect-ratio:${f[0]}/${f[1]};width:min(100%, calc((100vh - var(--pr-alto,235px)) * ${(f[0] / f[1]).toFixed(3)}), ${Math.round(f[0] / 1.45)}px)"><img src="${op.base}${l.foto}.jpg" alt="Pantalla del sistema: ${l.titulo}"></div></div>
    ${f[2].length ? '<p class="pr-ayuda">Haz clic en un paso para verlo de cerca.</p>' : ''}</div>
    <div class="pr-txt">${cabeza}<div><ol class="pr-pasos">${l.pasos.map((p, i) => `<li>${p[1] ? `<button type="button" data-cerca="${p[1]}" aria-pressed="false"><i>${i + 1}</i><span>${p[0]}</span></button>` : `<div><i>${i + 1}</i><span>${p[0]}</span></div>`}</li>`).join('')}</ol>
    ${l.solo ? `<p class="pr-solo"><b>El sistema hace el resto.</b> ${l.solo}</p>` : ''}${l.mas ? `<p class="pr-mas">${l.mas}</p>` : ''}${l.ojo ? `<p class="pr-ojo"><b>Ojo.</b> ${l.ojo}</p>` : ''}</div></div></div>`;
}
function acercar(k) {
  const marco = caja.querySelector('.pr-marco'), img = marco && marco.querySelector('img'); if (!img) return;
  cerca = k === cerca ? 0 : k;
  const m = cerca && FOTOS[PR.laminas[n].foto][2][cerca - 1];
  if (m) {
    const s = Math.max(1.25, Math.min(2.3, .82 / m[2], .8 / m[3])), lim = v => Math.min(0, Math.max(1 - s, v));
    img.style.transform = `translate(${lim(.5 - m[0] * s) * 100}%,${lim(.5 - m[1] * s) * 100}%) scale(${s})`;
  } else img.style.transform = '';
  marco.classList.toggle('cerca', !!m);
  caja.querySelectorAll('[data-cerca]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.cerca) === cerca)));
  if (m && innerWidth <= 900) marco.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function pintar() {
  const l = PR.laminas[n], borde = l.tipo === 'portada' || l.tipo === 'final'; cerca = 0;
  caja.className = borde ? 'pr-oscura' : '';
  caja.innerHTML = `<div class="pr-alto"><strong>${PR.marca}</strong><div class="pr-caps" role="group" aria-label="Partes de la presentación">${borde ? '' : PR.capitulos.map((c, k) => `<button type="button" data-ir="${PR.laminas.findIndex(x => x.cap === k)}"${l.cap === k ? ' aria-current="step"' : ''}>${c}</button>`).join('')}</div>${l.tipo === 'final' ? '' : `<button type="button" class="pr-despues" data-pr="luego">${op.repaso ? 'Cerrar' : 'Seguir después'}</button>`}</div>
    <div class="pr-cuerpo">${contenido(l)}</div>
    ${borde ? '' : `<div class="pr-bajo"><button type="button" class="pr-b" data-pr="atras">Atrás</button><span class="pr-cuenta">${n} de ${PR.laminas.length - 2}</span><div class="pr-barra" aria-hidden="true"><i style="width:${n / (PR.laminas.length - 2) * 100}%"></i></div><button type="button" class="pr-b f" data-pr="sigue">Siguiente</button></div>`}`;
  caja.querySelector('#pr-titulo').focus({ preventScroll: true });
  const act = caja.querySelector('[aria-current]'); if (act && innerWidth <= 900) act.parentNode.scrollLeft = act.offsetLeft - 20;
  const s = PR.laminas[n + 1]; if (s && s.foto) new Image().src = op.base + s.foto + '.jpg';
}
function mover(i) { n = Math.max(0, Math.min(PR.laminas.length - 1, i)); op.alMover(n); pintar(); }
function teclas(ev) {
  if (ev.key === 'ArrowRight' && n < PR.laminas.length - 1) { ev.preventDefault(); mover(n + 1); }
  else if (ev.key === 'ArrowLeft' && n) { ev.preventDefault(); mover(n - 1); }
  else if (ev.key === 'Escape' && cerca) acercar(cerca);
}
function cerrar() { if (!caja) return; document.removeEventListener('keydown', teclas); caja.remove(); caja = null; document.documentElement.style.overflow = antes; }
window.PresentacionSistema = {
  // opciones: quien (de PRESENTACIONES), nombre, base (carpeta de las imágenes), i (lámina), repaso, alMover(i), alCerrar(terminada)
  abrir(opciones) {
    if (caja || !PRESENTACIONES[opciones.quien]) return;
    PR = PRESENTACIONES[opciones.quien];
    op = Object.assign({ nombre: '', base: 'presentacion/', i: 0, alMover() {}, alCerrar() {} }, opciones);
    if (!document.getElementById('pr-css')) { const e = document.createElement('style'); e.id = 'pr-css'; e.textContent = CSS; document.head.append(e); }
    caja = document.createElement('div'); caja.id = 'presentacion'; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.setAttribute('aria-labelledby', 'pr-titulo');
    antes = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; document.body.append(caja);
    caja.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) { if (ev.target.closest('.pr-marco') && cerca) acercar(cerca); return; }
      if (b.dataset.ir) mover(Number(b.dataset.ir)); else if (b.dataset.cerca) acercar(Number(b.dataset.cerca));
      else if (b.dataset.pr === 'sigue') mover(n + 1); else if (b.dataset.pr === 'atras') mover(n - 1);
      else { const fin = b.dataset.pr === 'fin'; cerrar(); op.alCerrar(fin); }
    });
    document.addEventListener('keydown', teclas);
    n = op.i >= 0 && op.i < PR.laminas.length ? op.i : 0; pintar();
  },
  cerrar
};
})();
