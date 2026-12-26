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
import adminPanel from '../assets/picadito/admin-panel.webp';
import mp from '../assets/picadito/mercadopago.webp';
import reservaPicadito from '../assets/picadito/reserva.webp';
import screenPic from '../assets/picadito/screen.webp';
import agentInline from '../assets/pr-agent/01-inline-comment.webp';
import agentPending from '../assets/pr-agent/02-pending-comment.webp';
import agentPausedRun from '../assets/pr-agent/03-paused-run.webp';
import agentApprove from '../assets/pr-agent/04-approve-dialog.webp';
import agentSummary from '../assets/pr-agent/05-review-summary.webp';
import agentInlineRuff from '../assets/pr-agent/06-inline-ruff-and-llm.webp';
import agentArchitectureEs from '../assets/pr-agent/architecture-es.svg';
import agentArchitectureEn from '../assets/pr-agent/architecture-en.svg';
import moodleChat from '../assets/mcp-moodle/chat.webp';
import moodleArchitectureEs from '../assets/mcp-moodle/architecture-es.svg';
import moodleArchitectureEn from '../assets/mcp-moodle/architecture-en.svg';

export type Shot = {
  src: string;
  caption: LocalizedString;
};

export type Project = {
  id: string;
  title: LocalizedString;
  shortDescription: LocalizedString;
  // Problem and solution may contain blank lines; they render as paragraphs.
  problem: LocalizedString;
  solution: LocalizedString;
  technologies: string[];
  links: { url: string; label: LocalizedString }[];
  // Set when the code exists but cannot be linked.
  privateRepo?: boolean;
  videoUrl?: string;
  // The first one is also the cover in the project list.
  images: Shot[];
  // A diagram with text in it is provided once per language.
  architecture?: LocalizedString;
};

export const projects: Project[] = [
  {
    id: 'pr-review-agent',
    title: {
      es: 'PR Review Agent',
      en: 'PR Review Agent',
    },
    shortDescription: {
      es: 'Un revisor de pull requests con varios agentes que corre en GitHub Actions. Si encuentra algo grave, espera a que una persona apruebe antes de publicarlo.',
      en: 'A multi-agent pull request reviewer that runs in GitHub Actions. If it finds something serious, it waits for a person to approve before publishing.',
    },
    problem: {
      es: 'Los revisores humanos llegan tarde a un pull request y gastan su atención en lo mecánico: un secreto hardcodeado, una consulta inyectable, una excepción silenciada.\n\nLa mayoría de los bots de "AI code review" son un único prompt. No distinguen un cambio de documentación de uno de autenticación, publican lo que diga el modelo y, cuando el modelo falla, responden "todo bien".\n\nQuería un revisor cuyo costo y ruido fueran proporcionales al cambio, que nunca reportara un fallo como una revisión limpia y que dejara a un humano el control de lo que se publica cuando el hallazgo es grave.',
      en: 'Human reviewers reach a pull request late and spend their attention on mechanical issues: a hardcoded secret, an injectable query, a swallowed exception.\n\nMost "AI code review" bots are a single prompt. They cannot tell a documentation change from an authentication change, they publish whatever the model says, and when the model fails they answer "looks good".\n\nI wanted a reviewer whose cost and noise are proportional to the change, that never reports a failure as a clean review, and that keeps a human in control of what gets posted when the finding is serious.',
    },
    solution: {
      es: 'Construí un grafo de estados con LangGraph que corre como job efímero de GitHub Actions, sin servidor que mantener. Un supervisor activa solo los revisores que el diff necesita: un cambio de documentación no llama a ninguno, un Dockerfile llama a seguridad pero no a arquitectura.\n\nTres revisores corren en paralelo y escriben al mismo estado mediante un reducer: análisis estático con ruff (sin LLM), un agente de seguridad y uno de código/arquitectura. Los agentes LLM devuelven salida validada contra un schema, así que una respuesta mal formada o una cuota agotada se publica como "revisión incompleta" y no como un falso "sin problemas".\n\nLos hallazgos de severidad alta llaman a interrupt(): el PR solo ve un aviso de "esperando aprobación", el checkpoint de SQLite se guarda como artifact y un segundo job, protegido por un GitHub Environment, reanuda el mismo thread cuando un maintainer aprueba. No se vuelve a enviar nada al modelo.\n\nLa arquitectura es hexagonal, por eso el grafo completo corre en tests contra puertos en memoria: 122 tests sin red, incluida la reanudación desde SQLite en otro proceso. Una suite de evals offline mide recall y falsos positivos por agente; su primera corrida detectó los 9 defectos plantados y destapó un falso positivo intermitente que me llevó a ajustar el prompt. Se distribuye como workflow reutilizable que cualquier repositorio puede llamar, configurable por repo con un archivo .pr-review.yml.\n\nLo desarrollé con Spec-Driven Development: un SPEC con el qué y el porqué, una Constitution con las reglas innegociables y un plan de tareas verificables, todo escrito antes que el código.\n\nDespués lo adapté a GitLab para el trabajo final de DevOps. Ahí sumé un verificador que intenta refutar cada hallazgo antes de publicarlo y un modo que investiga pipelines caídos. Esos cambios están en la rama reportes-ci.',
      en: 'I built a LangGraph state graph that runs as an ephemeral GitHub Actions job, with no server to host. A supervisor activates only the reviewers the diff needs: a docs-only change calls none, a Dockerfile calls security but not architecture.\n\nThree reviewers run in parallel and write to the same state through a reducer: static analysis with ruff (no LLM), a security agent and a code/architecture agent. The LLM agents return output validated against a schema, so a malformed reply or an exhausted quota is published as an "incomplete review" instead of a false "no issues".\n\nHigh-severity findings call interrupt(): the PR only sees a "waiting for approval" notice, the SQLite checkpoint is saved as an artifact, and a second job, gated by a protected GitHub Environment, resumes the same thread once a maintainer approves. Nothing is re-sent to the model.\n\nThe architecture is hexagonal, so the full graph runs in tests against in-memory ports: 122 tests with no network, including resuming from SQLite in a separate process. An offline eval suite measures recall and false positives per agent; its first run caught all 9 planted defects and exposed an intermittent false positive that led me to tighten the prompt. It ships as a reusable workflow that any repository can call, configured per repo with a .pr-review.yml file.\n\nI built it with Spec-Driven Development: a SPEC stating what and why, a Constitution with the non-negotiable rules and a plan of verifiable tasks, all written before the code.\n\nLater I adapted it to GitLab for the DevOps final project. There I added a verifier that tries to refute each finding before publishing it, and a mode that investigates failed pipelines. Those changes are in the reportes-ci branch.',
    },
    technologies: [
      'Python',
      'LangGraph',
      'Gemini API',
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
        src: agentPending,
        caption: {
          es: 'Antes de la aprobación, el pull request solo muestra un aviso de espera.',
          en: 'Before approval, the pull request only shows a waiting notice.',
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
      {
        src: agentSummary,
        caption: {
          es: 'La revisión completa que lee quien aprueba. En esta corrida un agente se quedó sin cuota, y el informe lo dice.',
          en: 'The full review the approver reads. In this run one agent ran out of quota, and the report says so.',
        },
      },
      {
        src: agentInlineRuff,
        caption: {
          es: 'Los hallazgos de ruff y del agente de seguridad, cada uno con su origen.',
          en: 'Findings from ruff and the security agent, each with its source.',
        },
      },
    ],
    architecture: { es: agentArchitectureEs, en: agentArchitectureEn },
  },
  {
    id: 'fintech-nova',
    title: {
      es: 'FinTech Nova',
      en: 'FinTech Nova',
    },
    shortDescription: {
      es: 'El pipeline de GitLab de una fintech ficticia con cinco APIs. Si un despliegue falla, vuelve atrás sin que nadie intervenga, y dos agentes de IA revisan cambios e investigan fallas.',
      en: 'The GitLab pipeline of a fictional fintech with five APIs. If a deploy fails it rolls back with no one stepping in, and two AI agents review changes and investigate failures.',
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
        src: novaDeploy,
        caption: {
          es: 'Del registro de imágenes a producción. Los jobs de rollback y el agente de incidentes solo corren si algo falla.',
          en: 'From the image registry to production. The rollback jobs and the incident agent only run if something fails.',
        },
      },
      {
        src: novaChecks,
        caption: {
          es: 'Los controles de calidad, seguridad y tests, antes de construir las imágenes.',
          en: 'The quality, security and test checks, before building the images.',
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
        src: novaPanel,
        caption: {
          es: 'El panel de la aplicación, con datos de prueba de las cinco APIs.',
          en: 'The application dashboard, with test data from the five APIs.',
        },
      },
    ],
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
      es: 'Construí un servidor MCP con el SDK oficial (FastMCP) que expone Moodle como 13 tools: tareas pendientes, estado de entrega, próximos vencimientos, notas con feedback, cuestionarios e intentos, contenido de los cursos, avisos y notificaciones sin leer. Corre en local por stdio y se conecta a clientes MCP como Claude Desktop y Claude Code.\n\nEl diseño es por capas: un único MoodleClient es el único código que habla HTTP con la API REST de Moodle, y cada tool solo orquesta llamadas y le da forma al resultado para el modelo. Una tool descarga un archivo del curso (PDF o Word) y devuelve su texto, así el asistente lee el enunciado completo y no solo el nombre del archivo.\n\nEs de solo lectura por diseño. La entrega automática de tareas quedó deliberadamente afuera por integridad académica. La única tool de escritura, elegir un grupo o un turno de examen, está documentada para que el modelo la use solo cuando el usuario lo pide explícitamente. Una allowlist y una blocklist en un archivo de configuración deciden qué cursos son visibles.\n\nEl servidor no incluye ningún modelo propio: el modelo del cliente interpreta la pregunta y elige la tool, así que cambiar de modelo nunca toca el servidor.\n\nLo combino con una tarea programada: todos los días un agente consulta el aula a través del MCP y me avisa qué cambió (entregas nuevas, vencimientos, contenido publicado). Ya no entro al aula solo para revisar.',
      en: "I built an MCP server with the official SDK (FastMCP) that exposes Moodle as 13 tools: pending assignments, submission status, upcoming deadlines, grades with feedback, quizzes and attempts, course content, announcements and unread notifications. It runs locally over stdio and plugs into MCP clients such as Claude Desktop and Claude Code.\n\nThe design is layered: a single MoodleClient is the only code that speaks HTTP with Moodle's REST API, and each tool only orchestrates calls and shapes the result for the model. One tool downloads a course file (PDF or Word) and returns its text, so the assistant reads the full statement and not just the file name.\n\nIt is read-only by design. Automatic assignment submission is deliberately left out for academic integrity. The single write tool, choosing a group or an exam slot, is documented so the model uses it only when the user asks for it explicitly. An allowlist and blocklist in a config file decide which courses are visible at all.\n\nThe server ships no model of its own: the client's model interprets the question and picks the tool, so changing models never touches the server.\n\nI pair it with a scheduled task: every day an agent queries the classroom through the MCP and tells me what changed (new assignments, deadlines, published content). I no longer open the classroom just to check.",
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
      es: 'El proyecto era una arquitectura de microservicios orientada a eventos que debía desplegarse en una máquina on-premise: mi propio servidor casero. Cada vez que subía algo nuevo, tenía que conectarme por SSH y hacer todo a mano.\n\nSeguridad y acceso: necesitaba desplegar automáticamente desde GitHub sin exponer el servidor a internet, es decir, sin abrir puertos en el router.\n\nInestabilidad de red: la conexión de casa fragmentaba paquetes y provocaba fallos constantes (bad_record_mac) al descargar dependencias de Maven y capas de Docker. Desplegar era, en la práctica, imposible.',
      en: 'The project was an event-driven microservices architecture that had to be deployed on an on-premise machine: my own home server. Every time I pushed something new, I had to connect over SSH and do everything by hand.\n\nSecurity and access: I needed to deploy automatically from GitHub without exposing the server to the internet, meaning no open ports on the router.\n\nNetwork instability: the home connection fragmented packets, causing constant failures (bad_record_mac) while downloading Maven dependencies and Docker layers. Deploying was effectively impossible.',
    },
    solution: {
      es: 'Diseñé un pipeline de CI/CD tolerante a fallos y convertí la máquina de casa en un servidor con Ubuntu.\n\nAutomatización segura: un self-hosted runner de GitHub Actions en el servidor usa long polling sobre conexiones salientes, así recibe los cambios del repositorio sin puertos de entrada ni VPN.\n\nResiliencia de red: diagnostiqué los fallos de transmisión de paquetes y los resolví bajando el MTU de la red Docker a 1300/1400 bytes, lo que eliminó la fragmentación sobre Wi-Fi.\n\nTesting y monitoreo: el pipeline tiene una etapa obligatoria de tests unitarios con JUnit 5, Mockito y AssertJ, y Prometheus con Grafana vigilan los endpoints después de cada despliegue. También los usé para verificar el rate limiting.\n\nMensajería: los servicios se comunican por SQS, guardan los PDF en S3 y notifican por SES. Esos tres servicios de AWS están emulados con LocalStack en el mismo servidor.',
      en: 'I designed a fault-tolerant CI/CD pipeline and turned the home machine into an Ubuntu server.\n\nSecure automation: a GitHub Actions self-hosted runner on the server uses long polling over outbound connections, so it picks up changes from the repository with no inbound ports and no VPN.\n\nNetwork resilience: I diagnosed the packet-transmission failures and fixed them by lowering the Docker network MTU to 1300/1400 bytes, which stopped the fragmentation over Wi-Fi.\n\nTesting and monitoring: the pipeline has a mandatory unit-test stage with JUnit 5, Mockito and AssertJ, and Prometheus with Grafana watch the endpoints after each deploy. I also used them to verify rate limiting.\n\nMessaging: the services talk over SQS, store the PDFs in S3 and notify through SES. Those three AWS services are emulated with LocalStack on the same server.',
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
      es: '¿Alguna vez quisiste reservar una cancha y tuviste que mandar mensajes a tres lugares distintos? La mayoría de los complejos deportivos siguen gestionando sus turnos con agenda de papel y WhatsApp.\n\nPara el jugador, es frustrante esperar a que el dueño conteste si tiene lugar. Para el dueño, es un caos gestionar señas, cancelaciones y huecos libres a mano mientras atiende el buffet.\n\nY sin seña, los jugadores suelen ausentarse, lo que significa ingresos perdidos.',
      en: "Have you ever wanted to book a field and had to message three different places? Most sports complexes still manage their slots with a paper agenda and WhatsApp.\n\nFor the player, it's frustrating to wait for the owner to reply about availability. For the owner, it's chaos to manage deposits, cancellations and empty slots by hand while running the snack bar.\n\nAnd without a deposit, players often don't show up, which means lost revenue.",
    },
    solution: {
      es: 'Creé Picadito para eliminar esa fricción: el jugador ve la disponibilidad en tiempo real, reserva y listo. El dueño sigue las reservas a medida que entran mientras se ocupa de todo lo demás.\n\nImplementé webhooks para la conciliación automática de pagos, sin intervención humana, y un sistema de señas que exige pagar el 10% de la reserva por adelantado para reducir el ausentismo.\n\nEl backend es una API REST con roles de administrador y de cliente, protegida con JWT.',
      en: "I created Picadito to remove that friction: the player sees real-time availability, books, and that's it. The owner follows bookings as they come in while taking care of everything else.\n\nI implemented webhooks for automatic payment reconciliation, with no human intervention, and a deposit system that requires paying 10% of the booking up front to reduce no-shows.\n\nThe backend is a REST API with admin and customer roles, protected with JWT.",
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
      es: 'Como Trabajo Práctico Integrador de la materia Backend de Aplicaciones en UTN FRC, debíamos diseñar un sistema capaz de mover muchas piezas a la vez sin desordenarse: un backend de microservicios que gestionara usuarios, solicitudes de transporte y sus estados, con una arquitectura que pudiera crecer sin romperse.\n\nAdemás había que integrar la API Distance Matrix de Google Maps para calcular distancias y tiempos estimados, asegurar el acceso mediante Keycloak con roles y permisos, y enrutar el tráfico entre servicios a través de un API Gateway.\n\nTodo debía vivir en Docker, contenedor por contenedor, para garantizar un entorno reproducible y fácil de desplegar.',
      en: "As the integrative project for the Backend Applications course at UTN FRC, we had to design a system able to move many pieces at once without losing order: a microservices backend managing users, transport requests and their states, with an architecture that could grow without breaking.\n\nIt also had to integrate Google Maps' Distance Matrix API to calculate distances and estimated times, secure access through Keycloak with roles and permissions, and route traffic between services through an API Gateway.\n\nEverything had to live in Docker, container by container, for a reproducible and easily deployable environment.",
    },
    solution: {
      es: 'Con mi compañero implementamos una arquitectura de microservicios que divide las responsabilidades en servicios independientes, lo que facilita escalar y mantener el sistema.\n\nCada microservicio se encarga de una función, como la gestión de usuarios, las solicitudes o el transporte, de modo que un cambio en uno no se propaga al resto.',
      en: 'My partner and I implemented a microservices architecture that splits responsibilities into independent services, which makes it easier to scale and maintain.\n\nEach microservice handles one function, such as user management, requests or transport, so a change in one does not ripple through the rest.',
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
