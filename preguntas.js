const preguntas = [
// --- GEOGRAFÍA (ACTUALIZADO) ---
  {
    pregunta: "Es la disciplina que tiene por objeto de estudio la interacción entre elementos físicos y humanos dentro de un espacio o territorio determinado a lo largo del tiempo.",
    opciones: ["Economía", "Historia", "Ecología", "Geografía"],
    respuestaCorrecta: 3,
    retroalimentacion: "La geografía moderna no solo describe la Tierra, sino que analiza cómo la naturaleza y la sociedad se influyen mutuamente en un espacio dado."
  },
  {
    pregunta: "La Geografía es la ciencia que estudia las interrelaciones entre los factores:",
    opciones: ["físicos, bióticos y humanos.", "sociales, culturales y nacionales.", "físicos, culturales y sociales.", "económicos, políticos y naturales."],
    respuestaCorrecta: 0,
    retroalimentacion: "Estudia la conexión entre lo inerte (físico), lo vivo (biótico) y la actividad del hombre (humano)."
  },
  {
    pregunta: "De acuerdo al principio geográfico de la causalidad, la separación que sufre por año la Península de Baja California del continente producto de la falla de San Andrés es ejemplo de un:",
    opciones: ["Hecho geográfico", "Ambiente", "Territorio", "Fenómeno geográfico"],
    respuestaCorrecta: 0,
    retroalimentacion: "Se considera un 'hecho' porque ocurre de forma tan lenta que para la escala de tiempo humana parece permanente."
  },
  {
    pregunta: "Rama de la Geografía que estudia el relieve, el clima, el agua y la vegetación:",
    opciones: ["Geofísica", "Geomorfología", "Geodesia", "Geografía física"],
    respuestaCorrecta: 3,
    retroalimentacion: "La geografía física se enfoca exclusivamente en los elementos naturales del entorno."
  },
  {
    pregunta: "Si en el Huso Horario 105° W es miércoles a las 13:00 horas, ¿qué día y hora son en el Huso 150° E?",
    opciones: ["Jueves 6:00 horas", "Miércoles 18:00 horas", "Jueves 18:00 horas", "Miércoles 6:00 horas"],
    respuestaCorrecta: 0,
    retroalimentacion: "Al viajar hacia el este se suman horas; al cruzar la línea internacional de cambio de fecha, el día avanza a jueves."
  },
  {
    pregunta: "En el hemisferio norte, los vientos y corrientes marinas se desvían hacia:",
    opciones: ["La izquierda", "La derecha", "El norte", "El sur"],
    respuestaCorrecta: 1,
    retroalimentacion: "Debido al efecto Coriolis, los fluidos se desvían a la derecha en el norte y a la izquierda en el sur."
  },
  {
    pregunta: "¿Qué placas son las principales responsables de provocar sismos en el sur y centro de México?",
    opciones: ["Norteamericana y Cocos", "Euroasiatica y Africana", "Caribe y Norteamericana", "Pacifico y Nazca"],
    respuestaCorrecta: 0,
    retroalimentacion: "La placa de Cocos subduce (se mete debajo) de la placa Norteamericana frente a las costas de Guerrero y Oaxaca."
  },
  {
    pregunta: "Dentro del conjunto de placas tectónicas, la más activa en términos sísmicos y volcánicos es la:",
    opciones: ["Placa de Nazca", "Placa de Cocos", "Placa del Pacífico", "Placa Euroasiática"],
    respuestaCorrecta: 2,
    retroalimentacion: "Esta placa conforma el 'Cinturón de Fuego del Pacífico', la zona de mayor actividad del mundo."
  },
  {
    pregunta: "¿Qué actividades se desarrollan prioritariamente en las mesetas?",
    opciones: ["Agricultura intensiva y alta densidad", "Ganadería intensiva y mediana densidad", "Ganadería extensiva y mediana densidad", "Agricultura extensiva y alta densidad"],
    respuestaCorrecta: 2,
    retroalimentacion: "Debido a la altitud, las mesetas suelen ser más aptas para la ganadería de libre pastoreo (extensiva)."
  },
  {
    pregunta: "Identifica los sistemas montañosos en el orden: I Norteamérica, II Europa central, III Frontera Europa/Asia, IV Sur de Asia.",
    opciones: ["I Rocosas - II Alpes - III Cáucaso - IV Himalaya", "I Sierra madre - II Cárpatos - III Urales - IV Zagros", "I Altiplanicie - II Balcanes - III Himalaya - IV Apeninos", "I Sierra Nevada - II Apeninos - III Zagros - IV Escudo Canadiense"],
    respuestaCorrecta: 0,
    retroalimentacion: "Corresponde a la ubicación global de las grandes cordilleras continentales."
  },
  {
    pregunta: "Sistema montañoso que separa Europa de Asia:",
    opciones: ["Escandinavos", "Cárpatos", "Cáucaso", "Urales"],
    respuestaCorrecta: 3,
    retroalimentacion: "Los Montes Urales son la frontera natural tradicional que divide a Rusia en su parte europea y su parte asiática."
  },
  {
    pregunta: "Fase del ciclo hidrológico mediante el cual se provee de agua dulce a las superficies continentales:",
    opciones: ["Sublimación", "Filtración", "Precipitación", "Condensación"],
    respuestaCorrecta: 2,
    retroalimentacion: "A través de la lluvia, nieve o granizo, el agua regresa de la atmósfera a la tierra firme."
  },
  {
    pregunta: "La mayor cantidad de agua potable para consumo humano proviene de:",
    opciones: ["Aguas continentales", "Aguas subterráneas", "Aguas residuales", "Aguas marítimas"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los acuíferos y pozos son la fuente principal de abastecimiento directo para la mayoría de las poblaciones humanas."
  },
  {
    pregunta: "La zona industrializada más importante en Europa se encuentra en la llanura del río:",
    opciones: ["Sena", "Támesis", "Rin", "Nilo"],
    respuestaCorrecta: 2,
    retroalimentacion: "El río Rin es el eje comercial y logístico más importante de Europa occidental, atravesando zonas industriales clave."
  },
  {
    pregunta: "La producción de uvas y aceitunas es característica del clima:",
    opciones: ["Templado con lluvias todo el año", "Templado con lluvias en invierno", "Templado con lluvias en verano", "Templado con lluvias escasas"],
    respuestaCorrecta: 1,
    retroalimentacion: "Este es el clima Mediterráneo, cuyas condiciones de veranos secos y calurosos son ideales para la vid y el olivo."
  },
  {
    pregunta: "¿A qué se le llama canícula?",
    opciones: ["Al celo de los animales", "A una enfermedad del ganado", "A la temporada de más calor posterior al solsticio de verano", "A cuarenta días de fuertes corrientes de aire"],
    respuestaCorrecta: 2,
    retroalimentacion: "Se refiere al periodo de calor extremo y disminución de lluvias que ocurre a mitad del verano."
  },
  {
    pregunta: "La renovación del oxígeno de la atmósfera está siendo afectada por la contaminación del mar, ya que provoca la mortandad masiva de:",
    opciones: ["Algas", "Foraminíferos", "Bacterias", "Moluscos"],
    respuestaCorrecta: 0,
    retroalimentacion: "Las algas marinas y el fitoplancton producen más del 50% del oxígeno del planeta."
  },
  {
    pregunta: "¿Cuál es el efecto socioeconómico de la migración para los países emisores?",
    opciones: ["Reducción de población masculina e ingreso de remesas", "Desarrollo de valores locales", "Intercambio cultural intenso", "Aumento de zonas conurbadas"],
    respuestaCorrecta: 0,
    retroalimentacion: "Los hombres jóvenes suelen emigrar buscando trabajo, enviando remesas que son fundamentales para sus familias."
  },
  {
    pregunta: "La doctrina económica aplicada por los países desarrollados actualmente es el:",
    opciones: ["Newmanismo", "Neoliberalismo", "Liberalismo clásico", "Socialismo occidental"],
    respuestaCorrecta: 1,
    retroalimentacion: "El neoliberalismo es el modelo económico dominante promovido por potencias y organismos internacionales."
  },
  {
    pregunta: "El tipo de industria que se ubica en la zona fronteriza del norte de México es la:",
    opciones: ["metalúrgica", "maquiladora", "petroquímica", "metalmecánica"],
    respuestaCorrecta: 1,
    retroalimentacion: "Las maquiladoras aprovechan la cercanía con EE. UU. para ensamblar insumos y reexportar los productos."
  },
  {
    pregunta: "La existencia de aeropuertos internacionales en el sureste de México se relaciona con las actividades:",
    opciones: ["industrial y pesquera", "agrícola y turística", "turística y de negocios", "petrolera y ganadera"],
    respuestaCorrecta: 2,
    retroalimentacion: "El sureste, especialmente destinos como Cancún, requiere gran conectividad aérea para el flujo masivo de turistas."
  },
  {
    pregunta: "La industria más importante en la ciudad de Monterrey es la:",
    opciones: ["Textil", "siderurgia", "petroquímica", "farmacéutica"],
    respuestaCorrecta: 1,
    retroalimentacion: "Monterrey es históricamente conocida por sus grandes fundidoras de hierro y acero."
  },
  {
    pregunta: "Señala una característica actual de la economía mexicana:",
    opciones: ["Orientación hacia la exportación", "Alta concentración de tecnología", "Procesos intensivos agrícolas", "Distribución regional equitativa"],
    respuestaCorrecta: 0,
    retroalimentacion: "Tras el T-MEC, México enfocó su motor económico en vender manufacturas al exterior, principalmente a EE. UU."
  },
  {
    pregunta: "¿Cuál es el punto más alto de México?",
    opciones: ["Popocatépetl", "Iztaccíhuatl", "Citlaltépetl (Pico de Orizaba)", "Nevado de Toluca"],
    respuestaCorrecta: 2,
    retroalimentacion: "Con más de 5,600 metros de altura, el Pico de Orizaba es el volcán y la montaña más alta del país."
  }
];