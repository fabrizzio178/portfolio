import type { LocalizedString } from '../i18n';
import tpiImg from '../assets/tpiImg.jpg';
import consolaSer from '../assets/devops/consola-ssh.webp';
import pdfGen from '../assets/devops/pdf-generado.webp';
import contadorReq from '../assets/devops/contador-requests.webp';
import flujo from '../assets/devops/flujo.webp';
import novaChecks from '../assets/fintech-nova/pipeline-controles.webp';
import novaDeploy from '../assets/fintech-nova/pipeline-despliegue.webp';
import novaIncident from '../assets/fintech-nova/incidente.webp';
import novaPanel from '../assets/fintech-nova/panel.webp';
import novaArchitectureEs from '../assets/fintech-nova/architecture-es.svg';
import novaArchitectureEn from '../assets/fintech-nova/architecture-en.svg';
import adminPanel from '../assets/picadito/admin-panel.webp';
import mp from '../assets/picadito/mercadopago.webp';
import reservaPicadito from '../assets/picadito/reserva.webp';
import screenPic from '../assets/picadito/screen.webp';
import agentInline from '../assets/pr-agent/01-inline-comment.webp';
import agentPausedRun from '../assets/pr-agent/03-paused-run.webp';
import agentApprove from '../assets/pr-agent/04-approve-dialog.webp';
import agentSummary from '../assets/pr-agent/05-review-summary.webp';
import agentArchitectureEs from '../assets/pr-agent/architecture-es.svg';
import agentArchitectureEn from '../assets/pr-agent/architecture-en.svg';
import moodleChat from '../assets/mcp-moodle/chat.webp';
import moodleArchitectureEs from '../assets/mcp-moodle/architecture-es.svg';
import moodleArchitectureEn from '../assets/mcp-moodle/architecture-en.svg';

export type Shot = {
  src: string;
  caption: LocalizedString;
  // Takes the full width of the gallery.
  wide?: boolean;
};

export type Project = {
  id: string;
  title: LocalizedString;
  shortDescription: LocalizedString;
  // Problem and solution may contain blank lines; they render as paragraphs.
  problem: LocalizedString;
  solution: LocalizedString;
  technologies: (string | LocalizedString)[];
  links: { url: string; label: LocalizedString }[];
  // Set when the code exists but cannot be linked.
  privateRepo?: boolean;
  videoUrl?: string;
  // The first one is also the cover in the project list.
  images: Shot[];
  // A diagram with text in it is provided once per language.
  architecture?: LocalizedString;
  // Says what the diagram shows, for people who can’t see it.
  architectureAlt?: LocalizedString;
};

export const projects: Project[] = [
  {
    id: 'pr-review-agent',
    title: {
      es: 'PR Review Agent',
      en: 'PR Review Agent',
    },
    shortDescription: {
      es: 'Varios agentes de IA revisan cada pull request para que una clave expuesta o una inyección SQL se frenen antes de llegar a producción. Si encuentran algo grave, la revisión no se publica hasta que una persona la apruebe.',
      en: 'Several AI agents review every pull request so an exposed key or an SQL injection is caught before it reaches production. If they find something serious, the review isn’t posted until a person approves it.',
    },
    problem: {
      es: "Una clave que queda en el código o una consulta inyectable que pasa la revisión pueden terminar en una filtración de datos. Son errores mecánicos, pero encontrarlos a mano le lleva tiempo al equipo y es fácil que se escapen.\n\nQuería un revisor que no gastara de más en cambios chicos, que nunca hiciera pasar una falla propia por una revisión limpia y que dejara en manos de una persona lo que se publica cuando el hallazgo es grave.",
      en: "A key left in the code or an injectable query that gets past review can end in a data leak. They are mechanical mistakes, but finding them by hand takes the team time and they are easy to miss.\n\nI wanted a reviewer that doesn't overspend on small changes, never passes off its own failure as a clean review, and leaves it to a person to decide what gets published when a finding is serious.",
    },
    solution: {
      es: "Corre dentro de GitHub Actions, así que no hay un servidor que mantener. Un supervisor mira qué archivos cambiaron y llama solo a los revisores que hacen falta. Si el cambio es de documentación, no llama a ninguno.\n\nLos revisores son tres y trabajan en paralelo: análisis estático con ruff, que no usa IA, uno de seguridad y uno de arquitectura. Los de seguridad y arquitectura validan la respuesta del modelo contra un esquema. Si uno falla o se queda sin cuota, la revisión sale marcada como incompleta.\n\nCuando un hallazgo es grave, el grafo de LangGraph se pausa y guarda su estado, y en el pull request aparece solo un aviso. Si alguien aprueba, otro job sigue desde ahí sin volver a llamar al modelo.\n\nTiene 122 tests que corren sin red. También armé un conjunto de errores plantados para medir cuántos encuentra cada agente. En la primera corrida encontró los nueve, pero a veces marcaba uno que no existía, y por eso ajusté el prompt.\n\nCualquier repositorio lo puede usar como workflow reutilizable. Después lo adapté a GitLab para el trabajo final de DevOps, con un verificador que intenta refutar cada hallazgo y un modo que investiga pipelines caídos. Esos cambios están en la rama reportes-ci.",
      en: "It runs inside GitHub Actions, so there is no server to maintain. A supervisor looks at which files changed and calls only the reviewers it needs. If the change is documentation, it calls none.\n\nThere are three reviewers and they work in parallel: static analysis with ruff, which uses no AI, one for security and one for architecture. The security and architecture agents validate the model’s output against a schema. If one fails or runs out of quota, the review is marked as incomplete.\n\nWhen a finding is serious, the LangGraph graph pauses and saves its state, and the pull request only shows a notice. If someone approves, another job picks up from there without calling the model again.\n\nIt has 122 tests that run with no network. I also put together a set of planted mistakes to measure how many each agent finds. On the first run it found all nine, but it sometimes flagged one that wasn't there, so I adjusted the prompt.\n\nAny repository can use it as a reusable workflow. Later I adapted it to GitLab for the DevOps final project, with a verifier that tries to refute each finding and a mode that investigates failed pipelines. Those changes are in the reportes-ci branch.",
    },
    technologies: [
      { es: 'Agentes de IA', en: 'AI agents' },
      'Python',
      'LangGraph',
      'GitHub Actions',
      'Pydantic',
      'SQLite',
      'GitHub REST API',
      'Ruff',
      'Pytest',
      'LLM Evals',
    ],
    links: [
      {
        url: 'https://github.com/fabrizzio178/PR-agents-reviewer',
        label: {
          es: 'Ver el código',
          en: 'See the code',
        },
      },
      {
        url: 'https://github.com/fabrizzio178/PR-agents-reviewer/pull/1',
        label: {
          es: 'Ver una revisión real',
          en: 'See a real review',
        },
      },
    ],
    images: [
      {
        src: agentInline,
        caption: {
          es: 'El agente comenta la línea exacta donde quedó escrita una clave.',
          en: 'The agent comments on the exact line where a key was left in the code.',
        },
      },
      {
        src: agentSummary,
        caption: {
          es: 'La revisión que lee quien aprueba. Acá un agente se quedó sin cuota y quedó avisado como revisión incompleta.',
          en: 'The review the approver reads. Here one agent ran out of quota, and it is reported as an incomplete review.',
        },
      },
      {
        src: agentPausedRun,
        caption: {
          es: 'La ejecución queda en pausa entre dos jobs de GitHub Actions.',
          en: 'The run stays paused between two GitHub Actions jobs.',
        },
      },
      {
        src: agentApprove,
        caption: {
          es: 'La aprobación se da desde la interfaz de GitHub.',
          en: 'Approval happens in the GitHub interface.',
        },
      },
    ],
    architecture: { es: agentArchitectureEs, en: agentArchitectureEn },
    architectureAlt: {
      es: "Un supervisor reparte la revisión entre tres revisores. Los hallazgos graves esperan la aprobación de una persona antes de publicarse.",
      en: "A supervisor splits the review between three reviewers. Serious findings wait for a person’s approval before being posted.",
    },
  },
  {
    id: 'fintech-nova',
    title: {
      es: 'FinTech Nova',
      en: 'FinTech Nova',
    },
    shortDescription: {
      es: "El pipeline de GitLab de una fintech ficticia con cinco APIs. Revisa cada cambio, lo prueba en un entorno aparte y lo lleva a AWS con dos aprobaciones. Si algo falla, vuelve a la versión anterior.",
      en: "The GitLab pipeline of a fictional fintech with five APIs. It checks every change, tries it in a separate environment and takes it to AWS after two approvals. If something fails, it goes back to the previous version.",
    },
    problem: {
      es: 'FinTech Nova fue el trabajo final de DevOps en la UTN, y lo hicimos entre cuatro. Son cinco APIs, cada una en un lenguaje distinto (Python, Node, Java, Go y .NET), con un frontend en React y una base MariaDB.\n\nEn la primera entrega, desplegar dependía de correr un script desde la computadora de uno de nosotros. Las vulnerabilidades se revisaban a mano y no había una forma automática de volver a la versión anterior.',
      en: 'FinTech Nova was our DevOps final project at UTN, built by a team of four. It has five APIs, each in a different language (Python, Node, Java, Go and .NET), with a React frontend and a MariaDB database.\n\nIn the first version, deploying meant running a script from one of our computers. Vulnerabilities were checked by hand and there was no automatic way to go back to the previous version.',
    },
    solution: {
      es: 'Cada cambio pasa por 25 controles en paralelo: linters, búsqueda de secretos, análisis estático, dependencias, Dockerfiles, Terraform y 173 tests. Sumados llevan unas tres horas y en paralelo terminan en unos nueve minutos.\n\nSi todo pasa, el pipeline construye las imágenes, las escanea y las despliega en un entorno de prueba. Ahí corre 13 verificaciones por HTTPS y, si alguna falla, vuelve a la versión anterior. Lo probamos forzando fallas. Producción corre en AWS: Terraform crea el servidor, las reglas de red y las alarmas, y hacen falta dos aprobaciones manuales para llegar.\n\nLos dos agentes de IA salen de mi PR Review Agent, que adapté a GitLab. El primero revisa los merge requests hacia main. Le agregué un verificador que recibe cada hallazgo con la consigna contraria: intentar refutarlo usando solo el diff. Lo refutado no se publica, pero queda listado con el motivo.\n\nEl segundo entra cuando falla el pipeline de main. Lee los logs y los últimos commits, plantea hipótesis, busca evidencia en contra de cada una y abre un issue con un plan.\n\nEn su primer incidente real encontró bien qué había fallado, pero le echó la culpa a un commit equivocado: la causa era un parche de seguridad publicado ese mismo día. Por eso los agentes solo leen y recomiendan. La decisión queda en una persona.',
      en: "Every change goes through 25 checks in parallel: linters, secret scanning, static analysis, dependencies, Dockerfiles, Terraform and 173 tests. Added up they take about three hours; in parallel they finish in about nine minutes.\n\nIf everything passes, the pipeline builds the images, scans them and deploys them to a test environment. There it runs 13 checks over HTTPS and, if any fails, it goes back to the previous version. We tested that by forcing failures. Production runs on AWS: Terraform creates the server, the network rules and the alarms, and getting there takes two manual approvals.\n\nBoth AI agents come from my PR Review Agent, which I adapted to GitLab. The first one reviews merge requests into main. I added a verifier that gets each finding with the opposite task: try to refute it using only the diff. Refuted findings aren't published, but they stay listed with the reason.\n\nThe second one steps in when the main pipeline fails. It reads the logs and the latest commits, proposes hypotheses, looks for evidence against each one and opens an issue with a plan.\n\nIn its first real incident it correctly found what had failed, but blamed the wrong commit: the cause was a security patch released that same day. That is why the agents only read and recommend. The decision stays with a person.",
    },
    technologies: [
      'GitLab CI',
      'Docker Compose',
      'Terraform',
      'AWS EC2',
      'CloudWatch',
      'Trivy',
      'Semgrep',
      'Gitleaks',
      'Checkov',
      'LangGraph',
      'Python',
      'NGINX',
      'MariaDB',
    ],
    links: [
      {
        url: 'https://github.com/fabrizzio178/PR-agents-reviewer/tree/reportes-ci',
        label: {
          es: 'Ver el código de los agentes',
          en: 'See the agents’ code',
        },
      },
    ],
    images: [
      {
        src: novaPanel,
        caption: {
          es: 'El panel de la aplicación, con datos de prueba de las cinco APIs.',
          en: 'The application dashboard, with test data from the five APIs.',
        },
      },
      {
        src: novaIncident,
        caption: {
          es: 'El issue que abrió el agente en su primer incidente real. Acertó el síntoma y se equivocó de commit.',
          en: 'The issue the agent opened in its first real incident. It got the symptom right and the commit wrong.',
        },
      },
      {
        src: novaChecks,
        wide: true,
        caption: {
          es: 'Los controles de calidad, seguridad y tests, antes de construir las imágenes.',
          en: 'The quality, security and test checks, before building the images.',
        },
      },
      {
        src: novaDeploy,
        wide: true,
        caption: {
          es: 'Del registro de imágenes a producción. Los jobs de rollback y el agente de incidentes solo corren si algo falla.',
          en: 'From the image registry to production. The rollback jobs and the incident agent only run if something fails.',
        },
      },
    ],
    architecture: { es: novaArchitectureEs, en: novaArchitectureEn },
    architectureAlt: {
      es: "Cada cambio pasa por 25 controles, la construcción de imágenes, un entorno de prueba con 13 verificaciones y dos aprobaciones manuales antes de llegar a producción. Si una verificación falla, vuelve la versión anterior.",
      en: "Each change goes through 25 checks, the image build, a test environment with 13 checks and two manual approvals before production. If a check fails, the previous version comes back.",
    },
  },
  {
    id: 'mcp-moodle',
    title: {
      es: 'MCP Moodle',
      en: 'MCP Moodle',
    },
    shortDescription: {
      es: 'Conecta un asistente de IA con el aula virtual de la facultad, para preguntarle qué vence esta semana en vez de revisar curso por curso.',
      en: 'Connects an AI assistant to my university’s virtual classroom, to ask what is due this week instead of checking course by course.',
    },
    problem: {
      es: 'Para enterarme de una entrega nueva tenía que abrir el aula virtual todos los días y revisar curso por curso. Es una tarea repetitiva y fácil de olvidar, y la información está repartida entre tareas, calendario, foros, notas y notificaciones. El enunciado real de un trabajo práctico suele estar dentro de un PDF.\n\nUn asistente de IA podría responder "¿qué vence esta semana?" en segundos, pero no tiene forma de llegar a esos datos. Y darle a un modelo acceso a una cuenta universitaria plantea una pregunta obvia: ¿qué puede hacer ahí adentro?',
      en: 'To find out about a new assignment I had to open the virtual classroom every day and check course by course. It is repetitive and easy to forget, and the information is spread across assignments, the calendar, forums, grades and notifications. The actual statement of an assignment usually lives inside a PDF.\n\nAn AI assistant could answer "what is due this week?" in seconds, but it has no way to reach that data. And giving a model access to a university account raises an obvious question: what is it allowed to do there?',
    },
    solution: {
      es: 'Construí un servidor MCP con el SDK oficial (FastMCP) que expone Moodle como 13 tools: tareas pendientes, estado de entrega, próximos vencimientos, notas con feedback, cuestionarios e intentos, contenido de los cursos, avisos y notificaciones sin leer. Corre en local por stdio y se conecta a clientes MCP como Claude Desktop y Claude Code.\n\nEl diseño es por capas: un único MoodleClient es el único código que habla HTTP con la API REST de Moodle, y cada tool solo orquesta llamadas y le da forma al resultado para el modelo. Una tool descarga un archivo del curso (PDF o Word) y devuelve su texto, así el asistente lee el enunciado completo y no solo el nombre del archivo.\n\nCasi todo es de solo lectura. La única tool que escribe sirve para elegir un grupo o un turno de examen, y el modelo tiene la indicación de usarla solo si se lo pido. Dejé afuera la entrega automática de tareas por integridad académica. Un archivo de configuración define qué cursos puede ver.\n\nEl servidor no incluye ningún modelo propio: el modelo del cliente interpreta la pregunta y elige la tool, así que cambiar de modelo nunca toca el servidor.\n\nLo combino con una tarea programada: todos los días un agente consulta el aula a través del MCP y me avisa qué cambió (entregas nuevas, vencimientos, contenido publicado). Ya no entro al aula solo para revisar.',
      en: "I built an MCP server with the official SDK (FastMCP) that exposes Moodle as 13 tools: pending assignments, submission status, upcoming deadlines, grades with feedback, quizzes and attempts, course content, announcements and unread notifications. It runs locally over stdio and plugs into MCP clients such as Claude Desktop and Claude Code.\n\nThe design is layered: a single MoodleClient is the only code that speaks HTTP with Moodle's REST API, and each tool only orchestrates calls and shapes the result for the model. One tool downloads a course file (PDF or Word) and returns its text, so the assistant reads the full statement and not just the file name.\n\nAlmost everything is read-only. The one tool that writes is for choosing a group or an exam slot, and the model is told to use it only when I ask. I left out automatic assignment submission for academic integrity. A config file sets which courses it can see.\n\nThe server ships no model of its own: the client's model interprets the question and picks the tool, so changing models never touches the server.\n\nI pair it with a scheduled task: every day an agent queries the classroom through the MCP and tells me what changed (new assignments, deadlines, published content). I no longer open the classroom just to check.",
    },
    technologies: [
      'Python',
      'MCP (Model Context Protocol)',
      'FastMCP',
      'Moodle REST API',
      'httpx',
      'pypdf',
      'python-docx',
      'GitHub Actions',
    ],
    links: [],
    privateRepo: true,
    images: [
      {
        src: moodleChat,
        caption: {
          es: 'Claude usando las tools del servidor para responder qué tareas vencieron.',
          en: 'Claude using the server’s tools to answer which assignments are overdue.',
        },
      },
    ],
    architecture: { es: moodleArchitectureEs, en: moodleArchitectureEn },
    architectureAlt: {
      es: "El asistente de IA habla con el servidor MCP, y el servidor consulta la API de Moodle con el token de la cuenta.",
      en: "The AI assistant talks to the MCP server, and the server queries the Moodle API with the account’s token.",
    },
  },
  {
    id: 'devops',
    title: {
      es: 'Un servidor en casa con CI/CD',
      en: 'A home server with CI/CD',
    },
    shortDescription: {
      es: 'Convertí una PC vieja en un servidor que despliega cada cambio de un backend en Java, sin abrir puertos en el router.',
      en: 'I turned an old PC into a server that deploys every change to a Java backend, without opening ports on the router.',
    },
    problem: {
      es: "Tenía un backend de microservicios en Java que había que desplegar en una máquina propia, y usé una PC vieja que tenía en casa. Cada vez que subía algo nuevo me conectaba por SSH y hacía todo a mano.\n\nQuería que GitHub desplegara solo, pero sin abrir puertos en el router. Además, las descargas de Maven y Docker se cortaban todo el tiempo con el error bad_record_mac, así que muchas veces el despliegue ni terminaba.",
      en: "I had a Java microservices backend that needed to run on my own machine, and I used an old PC I had at home. Every time I pushed something new I connected over SSH and did it all by hand.\n\nI wanted GitHub to deploy it on its own, but without opening ports on the router. On top of that, Maven and Docker downloads kept dying with a bad_record_mac error, so the deploy often didn't even finish.",
    },
    solution: {
      es: "Instalé Ubuntu en la máquina y le puse un runner de GitHub Actions. El runner sale a buscar los cambios, así que no hace falta abrir ningún puerto.\n\nEl problema de las descargas era la fragmentación de paquetes sobre Wi-Fi. Se arregló bajando el MTU de la red de Docker.\n\nAntes de desplegar corren los tests unitarios, con JUnit 5, Mockito y AssertJ. Después, Prometheus y Grafana muestran cómo responden los endpoints. Ahí también comprobé que el límite de pedidos funcionara.\n\nLos servicios se comunican por SQS, guardan los PDF en S3 y avisan por SES. Esos tres servicios de AWS están emulados con LocalStack en el mismo servidor.",
      en: "I installed Ubuntu on the machine and set up a GitHub Actions runner on it. The runner goes out to fetch changes, so no port has to be opened.\n\nThe download problem was packet fragmentation over Wi-Fi. Lowering the MTU of the Docker network fixed it.\n\nUnit tests run before each deploy, with JUnit 5, Mockito and AssertJ. Afterwards, Prometheus and Grafana show how the endpoints respond. That is also where I checked that the rate limit worked.\n\nThe services talk over SQS, store the PDFs in S3 and send notices through SES. Those three AWS services are emulated with LocalStack on the same server.",
    },
    technologies: [
      'Java 21',
      'GitHub Actions',
      'Ubuntu Server',
      'LocalStack (SQS, S3, SES)',
      'Docker',
      'Bash',
      'Prometheus',
      'Grafana',
      'JUnit 5',
      'Mockito',
      'Maven',
    ],
    links: [
      {
        url: 'https://github.com/fabrizzio178/awsTry',
        label: {
          es: 'Ver el código',
          en: 'See the code',
        },
      },
    ],
    images: [
      {
        src: consolaSer,
        caption: {
          es: 'El servidor por SSH, con los contenedores corriendo.',
          en: 'The server over SSH, with its containers running.',
        },
      },
      {
        src: flujo,
        caption: {
          es: 'El recorrido de un pedido, desde el gateway hasta el PDF.',
          en: 'The path of a request, from the gateway to the PDF.',
        },
      },
      {
        src: pdfGen,
        caption: {
          es: 'Un PDF generado por el backend.',
          en: 'A PDF generated by the backend.',
        },
      },
      {
        src: contadorReq,
        caption: {
          es: 'Los pedidos rechazados en Grafana, cuando el límite de tráfico empieza a actuar.',
          en: 'Rejected requests in Grafana, once the rate limit kicks in.',
        },
      },
    ],
  },
  {
    id: 'picadito',
    title: {
      es: 'Picadito',
      en: 'Picadito',
    },
    shortDescription: {
      es: 'Reservas de canchas de fútbol con disponibilidad en tiempo real y seña por Mercado Pago.',
      en: 'Football pitch bookings with real-time availability and a deposit through Mercado Pago.',
    },
    problem: {
      es: "Para reservar una cancha hay que escribirle por WhatsApp a cada complejo y esperar que contesten. Del otro lado, el dueño anota los turnos en una agenda y, si no cobra seña, pierde plata cuando alguien no aparece.",
      en: "To book a pitch you message each venue on WhatsApp and wait for a reply. On the other side, the owner writes bookings in a paper diary and, without a deposit, loses money when someone doesn't show up.",
    },
    solution: {
      es: "En Picadito el jugador ve los horarios libres, elige uno y paga una seña del 10% por Mercado Pago. Un webhook confirma el pago y la reserva aparece en el panel del dueño.\n\nEl backend es una API REST con roles de administrador y de cliente, protegida con JWT.",
      en: "In Picadito the player sees the free slots, picks one and pays a 10% deposit through Mercado Pago. A webhook confirms the payment and the booking shows up in the owner's dashboard.\n\nThe backend is a REST API with admin and customer roles, protected with JWT.",
    },
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'Sequelize ORM',
      'SQLite',
      'MercadoPago Webhooks',
      'JWT Auth',
      'React',
      'Mantine UI',
    ],
    links: [
      {
        url: 'https://github.com/fabrizzio178/Picadito',
        label: {
          es: 'Ver el código',
          en: 'See the code',
        },
      },
    ],
    videoUrl: 'https://www.youtube.com/watch?v=5tLhdEfLaFE',
    images: [
      {
        src: screenPic,
        caption: {
          es: 'La página de inicio.',
          en: 'The home page.',
        },
      },
      {
        src: reservaPicadito,
        caption: {
          es: 'La reserva, con los horarios libres.',
          en: 'The booking screen, with the free slots.',
        },
      },
      {
        src: mp,
        caption: {
          es: 'El pago de la seña en Mercado Pago.',
          en: 'Paying the deposit on Mercado Pago.',
        },
      },
      {
        src: adminPanel,
        caption: {
          es: 'El panel de quien administra el complejo.',
          en: 'The dashboard for whoever runs the venue.',
        },
      },
    ],
  },
  {
    id: 'tpi-backend',
    title: {
      es: 'Microservicios de transporte',
      en: 'Transport microservices',
    },
    shortDescription: {
      es: 'Un backend en Java para pedir y seguir traslados, con Keycloak y un API Gateway. Trabajo de la facultad, de a dos.',
      en: 'A Java backend to request and track transport, with Keycloak and an API Gateway. University project, in a team of two.',
    },
    problem: {
      es: "Fue el trabajo integrador de Backend de Aplicaciones, en la UTN: un backend de microservicios para gestionar usuarios, solicitudes de transporte y sus estados.\n\nTenía que calcular distancias y tiempos con la API de Google Maps, manejar roles y permisos con Keycloak y correr entero en Docker.",
      en: "This was the final project for the Backend Applications course at UTN: a microservices backend to manage users, transport requests and their states.\n\nIt had to work out distances and times with the Google Maps API, handle roles and permissions with Keycloak, and run entirely in Docker.",
    },
    solution: {
      es: "Lo hicimos de a dos. Separamos contenedores, tarifas, transporte y usuarios en servicios de Spring Boot, detrás de un gateway que valida los tokens de Keycloak.\n\nLos servicios se consultan entre sí por REST y comparten una base PostgreSQL. Es más simple, pero los deja acoplados por los datos.",
      en: "There were two of us. We split containers, rates, transport and users into Spring Boot services, behind a gateway that validates Keycloak tokens.\n\nThe services call each other over REST and share one PostgreSQL database. It is simpler, but it couples them through the data.",
    },
    technologies: [
      'Java 21',
      'Spring Boot 3',
      'Spring Cloud Gateway',
      'RestClient',
      'Keycloak IAM',
      'Docker Compose',
      'PostgreSQL',
      'OpenAPI/Swagger',
      'Google Distance Matrix API',
    ],
    links: [
      {
        url: 'https://github.com/fabrizzio178/tp-backendDeApps',
        label: {
          es: 'Ver el código',
          en: 'See the code',
        },
      },
    ],
    images: [
      {
        src: tpiImg,
        caption: {
          es: 'Los contenedores del sistema, en un diagrama C4.',
          en: 'The system’s containers, in a C4 diagram.',
        },
      },
    ],
  },
];
