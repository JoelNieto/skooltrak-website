export type Lang = 'es' | 'en';

interface Item {
  title: string;
  text: string;
}

export interface HomeCopy {
  description: string;
  hero: { title: string; text: string; demo: string; more: string; alt: string };
  screensNote?: string;
  notices: { title: string; text: string; points: string[]; alt: string };
  store: { title: string; text: string; items: Item[]; alt: string; pickupAlt: string };
  teachers: { title: string; text: string; items: Item[]; alt: string };
  families: { title: string; text: string; items: Item[]; alt: string };
  safety: { title: string; text: string; items: Item[] };
  features: {
    title: string;
    newLabel: string;
    groups: { title: string; items: { text: string; isNew?: boolean }[] }[];
  };
  start: { title: string; text: string; steps: Item[] };
  demo: { title: string; text: string; button: string; subject: string; trako: string };
  footer: { text: string; navLabel: string; signIn: string };
}

export const CONTACT_EMAIL = 'hola@skooltrak.com';

export const COPY: Record<Lang, HomeCopy> = {
  es: {
    description:
      'Skooltrak reúne los mensajes a las familias, las notas, los estados de cuenta y la tienda del colegio. Para colegios de Panamá, de preescolar a 12.° grado.',
    hero: {
      title: 'Mensajes, notas y cuentas del colegio en un solo lugar',
      text: 'Skooltrak reemplaza los grupos de WhatsApp, las circulares en papel y las hojas de cálculo. Está hecho en Panamá para colegios de preescolar a 12.° grado.',
      demo: 'Agendar una demo',
      more: 'Ver las funciones',
      alt: 'Inicio de la administración: la jornada de hoy, tres pendientes y los números del colegio.',
    },
    notices: {
      title: 'Sepa qué familias ya leyeron el aviso',
      text: 'Publique para un curso, un grupo, un nivel o todo el colegio y pida confirmación de lectura. Las familias confirman con un toque.',
      points: [
        'La lista muestra quién leyó, quién confirmó y a qué hora.',
        'Quienes no han confirmado reciben un recordatorio por correo.',
        'Usted decide en cada canal si las familias y los estudiantes pueden responder.',
      ],
      alt: 'Aviso sobre la gira al Biomuseo: 24 de 28 familias confirmaron la lectura y cuatro faltan por confirmar.',
    },
    store: {
      title: 'La tienda del colegio, ahora con pedidos, inventario y entregas',
      text: 'Cada colegio abre su propia tienda de uniformes, útiles y entradas, y la pausa cuando lo necesite. El equipo de la tienda ve cada pedido, de nuevo a entregado.',
      items: [
        {
          title: 'Para las familias',
          text: 'Compran para cada hijo y eligen entrega en el salón o retiro con código. El pedido puede cargarse a la cuenta familiar.',
        },
        {
          title: 'Para quien atiende',
          text: 'El colegio asigna encargados, sin darles acceso a lo demás. Ellos preparan pedidos, imprimen etiquetas y sacan la lista de entrega por salón.',
        },
        {
          title: 'Para el inventario',
          text: 'Las existencias se llevan por talla y vuelven solas si un pedido se cancela. Las entradas a eventos se venden con código digital.',
        },
      ],
      alt: 'Tablero de pedidos de la tienda con cuatro columnas: nuevos, preparando, listos para retirar y entregados hoy.',
      pickupAlt:
        'Pedido listo para retirar, con el código 4821 que la familia muestra en la tienda.',
    },
    teachers: {
      title: 'Las notas se escriben en una tabla y se publican cuando están listas',
      text: 'El nuevo libro de calificaciones calcula el promedio con los pesos de cada categoría. Las familias no ven los borradores.',
      items: [
        {
          title: 'Correcciones con historial',
          text: 'Cambiar una nota publicada pide un motivo, y el cambio queda guardado.',
        },
        {
          title: 'Aviso al consejero',
          text: 'Si una nota publicada queda por debajo del mínimo, el docente consejero se entera.',
        },
        {
          title: 'Asistencia por clase',
          text: 'Al guardar la lista, las familias reciben el aviso de ausencias y tardanzas.',
        },
      ],
      alt: 'Libro de calificaciones de Matemáticas 4.° B con cuatro estudiantes, tres notas publicadas y una prueba en borrador.',
    },
    families: {
      title: 'Un estado de cuenta por familia, con todos los hijos',
      text: 'Matrícula, mensualidades y compras de la tienda aparecen juntas, separadas por hijo. El colegio registra transferencias, ACH y Yappy, y cada pago genera su recibo.',
      items: [
        {
          title: 'Un inicio para todos los hijos',
          text: 'Tareas, notas, asistencia y avisos pendientes de cada uno, aunque estén en grados distintos.',
        },
        {
          title: 'Mensajes a quien corresponde',
          text: 'Escriben a los docentes de sus hijos o al personal de la escuela, que asigna cada consulta y la marca como resuelta.',
        },
        {
          title: 'Datos al día',
          text: 'Piden cambios de dirección, contactos de emergencia o salud, y la administración los aprueba.',
        },
      ],
      alt: 'Estado de cuenta de la familia Castillo Pérez con cargos de dos hijos y un pedido de la tienda.',
    },
    safety: {
      title: 'Ningún estudiante recibe mensajes privados',
      text: 'Estas reglas son parte de Skooltrak. No dependen de que alguien las active.',
      items: [
        {
          title: 'Los canales tienen un adulto a cargo',
          text: 'Solo la administración y los docentes crean canales, y pueden leer todo lo que se escribe en ellos.',
        },
        {
          title: 'Los mensajes directos son entre adultos',
          text: 'Conversan el colegio y los acudientes. Cualquiera de los dos puede reportar una conversación.',
        },
        {
          title: 'La ficha de salud es restringida',
          text: 'El docente ve las alertas para el aula, como una alergia al maní. El expediente completo requiere un permiso aparte.',
        },
        {
          title: 'La familia autoriza el uso de la foto',
          text: 'El consentimiento de imagen queda registrado en el perfil de cada estudiante.',
        },
      ],
    },
    features: {
      title: 'Todo lo que incluye',
      newLabel: 'Nuevo',
      groups: [
        {
          title: 'Comunicación',
          items: [
            { text: 'Canales por colegio, nivel, grupo y curso' },
            { text: 'Confirmación de lectura' },
            { text: 'Mensajes directos con las familias' },
            { text: 'Buzón del personal', isNew: true },
            { text: 'Horario de atención de cada docente' },
          ],
        },
        {
          title: 'Clases y notas',
          items: [
            { text: 'Planes de estudio, grupos y horarios' },
            { text: 'Página de cada curso' },
            { text: 'Tareas, entregas y pruebas en línea' },
            { text: 'Preguntas dentro de cada tarea' },
            { text: 'Libro de calificaciones', isNew: true },
            { text: 'Asistencia, hábitos y aptitudes' },
          ],
        },
        {
          title: 'Estudiantes y docentes',
          items: [
            { text: 'Perfil del estudiante', isNew: true },
            { text: 'Salud y contactos de emergencia' },
            { text: 'Perfil del docente' },
            { text: 'Fotos oficiales y consentimiento' },
            { text: 'Importación desde archivos CSV' },
          ],
        },
        {
          title: 'Cobros y tienda',
          items: [
            { text: 'Cuenta familiar', isNew: true },
            { text: 'Cargos por plan, grupo o estudiante' },
            { text: 'Registro de ACH, transferencias y Yappy' },
            { text: 'Tienda con inventario por talla', isNew: true },
            { text: 'Entradas digitales para eventos', isNew: true },
          ],
        },
      ],
    },
    start: {
      title: 'Cómo empezamos',
      text: 'La factura es para el colegio. Las familias no pagan por usar Skooltrak.',
      steps: [
        {
          title: 'Configuramos el colegio con usted',
          text: 'Niveles, planes de estudio, asignaturas, grupos, y el logo y los colores del colegio.',
        },
        {
          title: 'Cargamos sus listas',
          text: 'Estudiantes, docentes y acudientes entran desde un archivo CSV. Usted revisa los errores antes de guardar.',
        },
        {
          title: 'Cada persona recibe su invitación',
          text: 'Al entrar ya tiene sus cursos, sus hijos y sus canales. Los niños de preescolar no necesitan cuenta.',
        },
      ],
    },
    demo: {
      title: 'Véalo con los grados y grupos de su colegio',
      text: 'La demo dura 30 minutos. Escríbanos el nombre del colegio y qué le gustaría resolver primero.',
      button: 'Agendar una demo',
      subject: 'Demo de Skooltrak',
      trako: 'Él es Trako, nuestro gato solo. Aquí nunca corre solo.',
    },
    footer: {
      text: 'Gestión escolar y comunicación con las familias. Hecho en Panamá.',
      navLabel: 'Pie de página',
      signIn: 'Iniciar sesión',
    },
  },
  en: {
    description:
      'Skooltrak brings together family messages, grades, account statements and the school store. For schools in Panama, preschool to 12th grade.',
    hero: {
      title: 'School messages, grades and accounts in one place',
      text: 'Skooltrak replaces the WhatsApp groups, paper notices and spreadsheets. It is made in Panama for schools from preschool to 12th grade.',
      demo: 'Book a demo',
      more: 'See the features',
      alt: 'The administrator’s home: today’s classes, three things to do and the school’s numbers.',
    },
    screensNote: 'Product screens are shown in Spanish, the language of the app.',
    notices: {
      title: 'Know which families have read the notice',
      text: 'Post to a course, a group, a level or the whole school and ask for a read confirmation. Families confirm with one tap.',
      points: [
        'The list shows who read it, who confirmed and when.',
        'Anyone who has not confirmed gets an email reminder.',
        'You decide, channel by channel, whether families and students can reply.',
      ],
      alt: 'A notice about a trip to the Biomuseo: 24 of 28 families confirmed reading it and four have yet to confirm.',
    },
    store: {
      title: 'The school store, now with orders, stock and delivery',
      text: 'Each school opens its own store for uniforms, supplies and tickets, and pauses it when needed. The store team follows every order from new to delivered.',
      items: [
        {
          title: 'For families',
          text: 'They buy for each child and choose classroom delivery or pickup with a code. The order can go on the family account.',
        },
        {
          title: 'For the store team',
          text: 'The school assigns store managers without opening up anything else. They prepare orders, print labels and get a delivery list per classroom.',
        },
        {
          title: 'For stock',
          text: 'Stock is counted by size and goes back automatically when an order is cancelled. Event tickets are sold as digital codes.',
        },
      ],
      alt: 'Store orders board with four columns: new, preparing, ready for pickup and delivered today.',
      pickupAlt: 'An order ready for pickup, with the code 4821 the family shows at the store.',
    },
    teachers: {
      title: 'Type grades into a table, publish them when they are ready',
      text: 'The new gradebook works out the average using the weight of each category. Families never see drafts.',
      items: [
        {
          title: 'Corrections keep a history',
          text: 'Changing a published grade asks for a reason, and the change is saved.',
        },
        {
          title: 'Homeroom teachers are told',
          text: 'If a published grade falls below the pass mark, the homeroom teacher gets an alert.',
        },
        {
          title: 'Attendance by class',
          text: 'When the list is saved, families are notified of absences and late arrivals.',
        },
      ],
      alt: 'Gradebook for Math 4B with four students, three published grades and one quiz in draft.',
    },
    families: {
      title: 'One statement per family, covering every child',
      text: 'Enrollment, tuition and store purchases appear together, split by child. The school records bank transfers, ACH and Yappy, and every payment gets a receipt.',
      items: [
        {
          title: 'One home for all their children',
          text: 'Homework, grades, attendance and pending notices for each child, even in different grades.',
        },
        {
          title: 'Messages reach the right person',
          text: 'They write to their children’s teachers or to the school office, which assigns each question and marks it resolved.',
        },
        {
          title: 'Details stay current',
          text: 'They request changes to an address, emergency contacts or health information, and the school approves them.',
        },
      ],
      alt: 'Account statement for the Castillo Pérez family with charges for two children and a store order.',
    },
    safety: {
      title: 'No student ever gets a private message',
      text: 'These rules are part of Skooltrak. Nobody has to remember to switch them on.',
      items: [
        {
          title: 'Every channel has an adult in charge',
          text: 'Only administrators and teachers create channels, and they can read everything written in them.',
        },
        {
          title: 'Direct messages are between adults',
          text: 'They connect the school and guardians. Either side can report a conversation.',
        },
        {
          title: 'Health records are restricted',
          text: 'Teachers see classroom alerts, such as a peanut allergy. The full record needs a separate permission.',
        },
        {
          title: 'Families authorize photo use',
          text: 'Image consent is recorded on each student’s profile.',
        },
      ],
    },
    features: {
      title: 'Everything included',
      newLabel: 'New',
      groups: [
        {
          title: 'Communication',
          items: [
            { text: 'Channels by school, level, group and course' },
            { text: 'Read confirmations' },
            { text: 'Direct messages with families' },
            { text: 'Shared inbox for the school office', isNew: true },
            { text: 'Office hours for each teacher' },
          ],
        },
        {
          title: 'Classes and grades',
          items: [
            { text: 'Study plans, groups and timetables' },
            { text: 'A page for each course' },
            { text: 'Assignments, hand-ins and online quizzes' },
            { text: 'Questions inside each assignment' },
            { text: 'Gradebook', isNew: true },
            { text: 'Attendance, habits and aptitudes' },
          ],
        },
        {
          title: 'Students and teachers',
          items: [
            { text: 'Student profile', isNew: true },
            { text: 'Health and emergency contacts' },
            { text: 'Teacher profile' },
            { text: 'Official photos and consent' },
            { text: 'Import from CSV files' },
          ],
        },
        {
          title: 'Billing and store',
          items: [
            { text: 'Family account', isNew: true },
            { text: 'Charges by plan, group or student' },
            { text: 'Records of ACH, transfers and Yappy' },
            { text: 'Store with stock by size', isNew: true },
            { text: 'Digital event tickets', isNew: true },
          ],
        },
      ],
    },
    start: {
      title: 'How we get started',
      text: 'We bill the school. Families do not pay to use Skooltrak.',
      steps: [
        {
          title: 'We set up the school with you',
          text: 'Levels, study plans, subjects, groups, and your school’s logo and colors.',
        },
        {
          title: 'We load your lists',
          text: 'Students, teachers and guardians come in from a CSV file. You review any errors before saving.',
        },
        {
          title: 'Each person gets an invitation',
          text: 'Their courses, children and channels are there when they sign in. Preschoolers do not need an account.',
        },
      ],
    },
    demo: {
      title: 'See it with your school’s own grades and groups',
      text: 'The demo takes 30 minutes. Write to us with the name of your school and what you would like to fix first.',
      button: 'Book a demo',
      subject: 'Skooltrak demo',
      trako: 'Meet Trako, our coatí. In Panama they call him gato solo, but he never runs alone.',
    },
    footer: {
      text: 'School management and family communication. Made in Panama.',
      navLabel: 'Footer',
      signIn: 'Sign in',
    },
  },
};
