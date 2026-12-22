(() => {
  "use strict";

  const STORAGE_LANG_KEY = "romuchi-lang";
  const STORAGE_THEME_KEY = "romuchi-theme";
  const SESSION_VISIT_KEY = "romuchi-visited";
  const VISITS_ENDPOINT = "/api/visits";
  const EMAIL = "romanmunozsoto@gmail.com";

  const TRANSLATIONS = {
    es: {
      meta: {
        title: "Román Muñoz Soto — Sistemas, Redes & Cloud AWS",
        description:
          "Portfolio de Román Muñoz Soto, Técnico de Sistemas e Infraestructura IT (ASIR), AWS Certified Cloud Practitioner y estudiante de Especialización en Cloud Computing."
      },
      nav: {
        about: "Sobre mí",
        projects: "Proyectos",
        career: "Trayectoria",
        certs: "Certificaciones",
        infra: "Infraestructura"
      },
      theme: {
        toDark: "Cambiar a modo oscuro",
        toLight: "Cambiar a modo claro"
      },
      visitor: {
        label: "Visitas",
        liveTitle: "Contador en tiempo real (AWS Lambda + DynamoDB)",
        offlineTitle: "Contador serverless (/api/visits) pendiente de despliegue en AWS"
      },
      hero: {
        badge: "AWS Certified Cloud Practitioner · Barcelona",
        subtitle: "Técnico de Sistemas e Infraestructura IT · Cloud Computing",
        lead:
          "Técnico en Administración de Sistemas Informáticos en Red (ASIR) con sólida base en administración de sistemas, redes y seguridad, actualmente cursando el Curso de Especialización en Cloud Computing. Cuento con 7 meses de experiencia en entorno corporativo dando soporte a más de 200 usuarios y administrando infraestructura Windows y Linux.",
        ctaContact: "Contactar por email",
        ctaArch: "Explorar diagrama AWS",
        avatarHint: "Espacio para foto de perfil"
      },
      metrics: {
        expValue: "7 meses",
        expLabel: "Soporte IT corporativo (200+ usuarios)",
        certLabel: "Objetivo siguiente: Solutions Architect",
        costValue: "~$0 / mes",
        costLabel: "Portfolio serverless con Terraform"
      },
      arch: {
        sectionTitle: "Arquitectura en vivo (AWS)",
        sectionSub: "Cómo funciona esta web paso a paso",
        repoBtn: "Repo Terraform en GitHub",
        legendStatic: "Web estática (HTTPS / OAC)",
        legendApi: "Contador de visitas (/api/visits)",
        hint: "Haz clic en cualquier bloque para ver el detalle",
        pillVisitor: "Visitante"
      },
      node: {
        visitor: { shortTitle: "Visitante", shortSub: "Navegador HTTPS" },
        s3: { shortSub: "Bucket privado · SSE-S3" },
        dynamodb: { shortSub: "1 RCU/WCU · Visitas" },
        terraform: { shortSub: "Infraestructura versionada (infra/*.tf)" },
        budgets: { shortSub: "Límite $1.00 USD/mes + alertas" }
      },
      certs: {
        sectionTitle: "Certificaciones",
        sectionSub: "Acreditaciones oficiales y próximos objetivos",
        statusActive: "Obtenida",
        statusNext: "Próximo objetivo",
        ccpMeta: "Amazon Web Services (AWS) · Noviembre 2026",
        ccpDesc:
          "Validación de conocimientos fundamentales de la nube AWS: arquitectura global, seguridad y cumplimiento, servicios principales, precios y soporte.",
        ccpVerify: "Insignia / enlace de verificación Credly listo para vincular",
        saaMeta: "Amazon Web Services (AWS) · En preparación (SAA-C03)",
        saaDesc:
          "Diseño de arquitecturas resilientes, seguras, de alto rendimiento y optimizadas en costes sobre AWS (VPC, EC2, S3, RDS, IAM y serverless).",
        pyTitle: "Cisco Networking Academy — Fundamentos de Python 1",
        pyMeta: "Cisco Networking Academy · En preparación",
        pyDesc:
          "Fundamentos de programación en Python aplicados a automatización, scripting de sistemas, estructuras de datos y resolución algorítmica de problemas."
      },
      betterLife: {
        client: "Cliente"
      },
      rag: {
        uiSub: "Consulta normalizada",
        embedSub: "Vectorización local",
        dbSub: "Top 3 chunks (5 .txt)",
        llmSub: "Respuesta con contexto"
      },
      projects: {
        sectionTitle: "Proyectos",
        sectionSub: "Línea temporal de proyectos reales en la nube y sistemas",
        date2027: "2027 · Próximamente",
        y2027Title: "Nuevos proyectos Cloud & Automatización (2027)",
        y2027Meta: "Roadmap 2027",
        y2027Intro:
          "Espacio reservado para los próximos proyectos que desarrollaré durante la Especialización en Cloud Computing y la preparación de AWS Solutions Architect – Associate (arquitecturas multi-tier, CI/CD y automatización).",
        dateP1: "Diciembre 2026 · Actual",
        dateP2: "Enero – Mayo 2026",
        dateP3: "Abril 2026",
        viewDiagramBtn: "Ver diagrama de arquitectura",
        viewRepoBtn: "Ver código en GitHub",
        p1Title: "Portfolio estático serverless + contador en AWS (esta web)",
        p1Meta: "IaC · Always Free / Coste mínimo",
        p1Intro:
          "Infraestructura diseñada para operar prácticamente a coste cero utilizando la capa gratuita de AWS y desplegada mediante Infrastructure as Code con Terraform.",
        p1Li1:
          "<strong>Almacenamiento privado:</strong> Amazon S3 en <code>eu-north-1</code> (Estocolmo) con bloqueo total de acceso público y cifrado SSE-S3.",
        p1Li2:
          "<strong>Distribución y seguridad:</strong> Amazon CloudFront (<code>PriceClass_100</code>) conectado a S3 mediante Origin Access Control (OAC) y redirección obligatoria a HTTPS.",
        p1Li3:
          "<strong>Contador de visitas serverless:</strong> Endpoint <code>/api/visits</code> enrutado por CloudFront hacia AWS Lambda (Python 3.12 ARM64) y Amazon DynamoDB (<code>1 RCU / 1 WCU</code>).",
        p1Li4:
          "<strong>TLS, DNS y FinOps:</strong> Certificado ACM en <code>us-east-1</code>, validación DNS en Route 53 y presupuesto mensual de $1.00 USD en AWS Budgets.",
        p2Title: "Better Life — Infraestructura Docker en AWS EC2",
        p2Meta: "ASIR · Docker Compose · Nginx + SSL",
        p2Intro:
          "Proyecto colaborativo en el que me encargué de diseñar, dockerizar y asegurar toda la infraestructura de despliegue sobre una instancia AWS EC2 con IP Elástica y dominio DuckDNS.",
        p2Li1:
          "<strong>Proxy Inverso y TLS:</strong> Contenedor <code>nginx:alpine</code> como única puerta de entrada (80/443), terminación SSL con <strong>Let's Encrypt (Certbot)</strong> y redirección forzosa a HTTPS.",
        p2Li2:
          "<strong>Segmentación de red:</strong> Dos redes Docker aisladas (<code>frontend_net</code> y <code>backend_net</code>) para que PostgreSQL y pgAdmin no queden expuestos al exterior.",
        p2Li3:
          "<strong>Pila de microservicios:</strong> Frontend estático en Nginx, backend en <strong>Django + Gunicorn</strong> con exportación de estáticos (<code>collectstatic</code>) y persistencia en <strong>PostgreSQL 15</strong>.",
        p3Title: "Roman-eStore — Soporte Inteligente con IA (RAG local)",
        p3Meta: "Python · Ollama · ChromaDB · Gradio",
        p3Intro:
          "Sistema de Generación Aumentada por Recuperación (RAG) 100% local para atención al cliente de una tienda tecnológica, evitando alucinaciones al responder exclusivamente desde su base de conocimiento.",
        p3Li1:
          "<strong>Indexación y chunking:</strong> Lectura de 5 archivos en <code>knowledge-base/</code> (FAQs, envíos, garantías, identidad y catálogo) vectorizados con <code>nomic-embed-text</code>.",
        p3Li2:
          "<strong>Recuperación semántica:</strong> Almacenamiento persistente en <strong>ChromaDB</strong> (<code>roman_estore_db</code>) recuperando los 3 fragmentos más relevantes por consulta.",
        p3Li3:
          "<strong>Control de alucinaciones:</strong> Generación mediante <strong>Llama 3.2</strong> en Ollama validada con pruebas de lógica de envíos, identidad corporativa y rechazo de productos inexistentes."
      },
      hobbies: {
        sectionTitle: "Más allá del teclado",
        runTitle: "Running y rutina semanal",
        runDesc:
          "Salir a correr es una parte importante de mi semana y mi rutina: me ayuda a despejar la mente, mantener la constancia y desconectar después de jornadas técnicas.",
        freeTitle: "Amigos y videojuegos",
        freeDesc:
          "En mi tiempo libre disfruto saliendo con mis amigos y jugando a videojuegos que me reten, especialmente aquellos que requieren estrategia, reflejos y trabajo en equipo."
      },
      career: {
        sectionSub: "Experiencia profesional y formación académica"
      },
      exp: {
        sectionTitle: "Experiencia laboral",
        role: "Técnico IT en Prácticas",
        dates: "Octubre 2025 – Abril 2026 · 7 meses",
        li1: "Soporte técnico presencial y remoto (helpdesk) a más de 200 usuarios.",
        li2: "Instalación, configuración y mantenimiento de equipos (PC, impresoras y periféricos).",
        li3: "Administración de usuarios y políticas de grupo (GPO) en Active Directory.",
        li4: "Gestión de incidencias mediante sistema de ticketing (priorización y resolución).",
        li5: "Apoyo en la administración de servidores Windows Server."
      },
      edu: {
        sectionTitle: "Formación académica",
        cloudTitle: "Especialización en Cloud Computing",
        cloudMeta: "Institut TIC de Barcelona · Septiembre 2026 – Actualidad",
        asixTitle: "CFGS Administración de Sistemas Informáticos en Red (ASIR)",
        bachTitle: "Bachillerato Tecnológico"
      },
      skills: {
        sectionTitle: "Habilidades técnicas",
        cloud:
          "EC2, S3, IAM, VPC, RDS, CloudFront, Lambda, DynamoDB, ACM, modelo de responsabilidad compartida, alta disponibilidad y control de costes.",
        sysTitle: "Sistemas y Directorio Activo",
        sys: "Windows Server, Linux (Ubuntu, Debian), Active Directory, GPO y gestión de usuarios.",
        netTitle: "Redes y Seguridad",
        net: "TCP/IP, VLAN, routing, switching, DNS, DHCP, firewalls y hardening básico.",
        virtTitle: "Contenedores y Virtualización",
        virt: "Docker, Docker Compose, despliegue de servicios, VMware y VirtualBox.",
        devTitle: "Scripting y Bases de Datos",
        dev: "Bash, Python, PowerShell, Terraform y SQL (MySQL, PostgreSQL).",
        opsTitle: "Soporte y Operación",
        ops: "Ticketing, soporte presencial y remoto e ITIL (nivel básico)."
      },
      langs: {
        sectionTitle: "Idiomas",
        esName: "Español",
        caName: "Catalán",
        enName: "Inglés",
        native: "· Nativo"
      },
      contact: {
        sectionTitle: "Contacto",
        text:
          '¿Hablamos sobre sistemas, infraestructura o cloud? Puedes escribirme directamente a <a href="mailto:romanmunozsoto@gmail.com">romanmunozsoto@gmail.com</a>.',
        sendBtn: "Enviar email",
        copyBtn: "Copiar email",
        copiedBtn: "¡Copiado!"
      },
      emailModal: {
        title: "Contactar por email",
        subtitle: "Elige cómo prefieres enviarme un mensaje a romanmunozsoto@gmail.com:",
        gmailBtn: "Abrir en Gmail Web",
        appBtn: "Abrir app de correo"
      },
      footer: {
        hosted: "Alojado en AWS (S3 + CloudFront + Lambda + DynamoDB)"
      }
    },
    ca: {
      meta: {
        title: "Román Muñoz Soto — Sistemes, Xarxes & Cloud AWS",
        description:
          "Portfolio de Román Muñoz Soto, Tècnic de Sistemes i Infraestructura IT (ASIX), AWS Certified Cloud Practitioner i estudiant d'Especialització en Cloud Computing."
      },
      nav: {
        about: "Sobre mi",
        projects: "Projectes",
        career: "Trajectòria",
        certs: "Certificacions",
        infra: "Infraestructura"
      },
      theme: {
        toDark: "Canviar a mode fosc",
        toLight: "Canviar a mode clar"
      },
      visitor: {
        label: "Visites",
        liveTitle: "Comptador en temps real (AWS Lambda + DynamoDB)",
        offlineTitle: "Comptador serverless (/api/visits) pendent de desplegament a AWS"
      },
      hero: {
        badge: "AWS Certified Cloud Practitioner · Barcelona",
        subtitle: "Tècnic de Sistemes i Infraestructura IT · Cloud Computing",
        lead:
          "Tècnic en Administració de Sistemes Informàtics en Xarxa (ASIX) amb sòlida base en administració de sistemes, xarxes i seguretat, actualment cursant el Curs d'Especialització en Cloud Computing. Compto amb 7 mesos d'experiència en entorn corporatiu donant suport a més de 200 usuaris i administrant infraestructura Windows i Linux.",
        ctaContact: "Contactar per correu",
        ctaArch: "Explorar diagrama AWS",
        avatarHint: "Espai per a foto de perfil"
      },
      metrics: {
        expValue: "7 mesos",
        expLabel: "Suport IT corporatiu (200+ usuaris)",
        certLabel: "Següent objectiu: Solutions Architect",
        costValue: "~0 $ / mes",
        costLabel: "Portfolio serverless amb Terraform"
      },
      arch: {
        sectionTitle: "Arquitectura en viu (AWS)",
        sectionSub: "Com funciona aquesta web pas a pas",
        repoBtn: "Repo Terraform a GitHub",
        legendStatic: "Web estàtica (HTTPS / OAC)",
        legendApi: "Comptador de visites (/api/visits)",
        hint: "Fes clic a qualsevol bloc per veure'n el detall",
        pillVisitor: "Visitant"
      },
      node: {
        visitor: { shortTitle: "Visitant", shortSub: "Navegador HTTPS" },
        s3: { shortSub: "Bucket privat · SSE-S3" },
        dynamodb: { shortSub: "1 RCU/WCU · Visites" },
        terraform: { shortSub: "Infraestructura versionada (infra/*.tf)" },
        budgets: { shortSub: "Límit 1,00 USD/mes + alertes" }
      },
      certs: {
        sectionTitle: "Certificacions",
        sectionSub: "Acreditacions oficials i pròxims objectius",
        statusActive: "Obtinguda",
        statusNext: "Pròxim objectiu",
        ccpMeta: "Amazon Web Services (AWS) · Novembre 2026",
        ccpDesc:
          "Validació de coneixements fonamentals del núvol AWS: arquitectura global, seguretat i compliment, serveis principals, preus i suport.",
        ccpVerify: "Insígnia / enllaç de verificació Credly llest per vincular",
        saaMeta: "Amazon Web Services (AWS) · En preparació (SAA-C03)",
        saaDesc:
          "Disseny d'arquitectures resilients, segures, d'alt rendiment i optimitzades en costos sobre AWS (VPC, EC2, S3, RDS, IAM i serverless).",
        pyTitle: "Cisco Networking Academy — Fonaments de Python 1",
        pyMeta: "Cisco Networking Academy · En preparació",
        pyDesc:
          "Fonaments de programació en Python aplicats a automatització, scripting de sistemes, estructures de dades i resolució algorísmica de problemes."
      },
      betterLife: {
        client: "Client"
      },
      rag: {
        uiSub: "Consulta normalitzada",
        embedSub: "Vectorització local",
        dbSub: "Top 3 fragments (5 .txt)",
        llmSub: "Resposta amb context"
      },
      projects: {
        sectionTitle: "Projectes",
        sectionSub: "Línia temporal de projectes reals al núvol i sistemes",
        date2027: "2027 · Properament",
        y2027Title: "Nous projectes Cloud & Automatització (2027)",
        y2027Meta: "Roadmap 2027",
        y2027Intro:
          "Espai reservat per als pròxims projectes que desenvoluparé durant l'Especialització en Cloud Computing i la preparació d'AWS Solutions Architect – Associate (arquitectures multi-tier, CI/CD i automatització).",
        dateP1: "Desembre 2026 · Actual",
        dateP2: "Gener – Maig 2026",
        dateP3: "Abril 2026",
        viewDiagramBtn: "Veure diagrama d'arquitectura",
        viewRepoBtn: "Veure codi a GitHub",
        p1Title: "Portfolio estàtic serverless + comptador a AWS (aquesta web)",
        p1Meta: "IaC · Always Free / Cost mínim",
        p1Intro:
          "Infraestructura dissenyada per operar pràcticament a cost zero utilitzant la capa gratuïta d'AWS i desplegada mitjançant Infrastructure as Code amb Terraform.",
        p1Li1:
          "<strong>Emmagatzematge privat:</strong> Amazon S3 a <code>eu-north-1</code> (Estocolm) amb bloqueig total d'accés públic i xifratge SSE-S3.",
        p1Li2:
          "<strong>Distribució i seguretat:</strong> Amazon CloudFront (<code>PriceClass_100</code>) connectat a S3 mitjançant Origin Access Control (OAC) i redirecció obligatòria a HTTPS.",
        p1Li3:
          "<strong>Comptador de visites serverless:</strong> Endpoint <code>/api/visits</code> enrutat per CloudFront cap a AWS Lambda (Python 3.12 ARM64) i Amazon DynamoDB (<code>1 RCU / 1 WCU</code>).",
        p1Li4:
          "<strong>TLS, DNS i FinOps:</strong> Certificat ACM a <code>us-east-1</code>, validació DNS a Route 53 i pressupost mensual d'1,00 USD a AWS Budgets.",
        p2Title: "Better Life — Infraestructura Docker a AWS EC2",
        p2Meta: "ASIX · Docker Compose · Nginx + SSL",
        p2Intro:
          "Projecte col·laboratiu on em vaig encarregar de dissenyar, dockeritzar i assegurar tota la infraestructura de desplegament sobre una instància AWS EC2 amb IP Elàstica i domini DuckDNS.",
        p2Li1:
          "<strong>Proxy Invers i TLS:</strong> Contenidor <code>nginx:alpine</code> com a única porta d'entrada (80/443), terminació SSL amb <strong>Let's Encrypt (Certbot)</strong> i redirecció forçosa a HTTPS.",
        p2Li2:
          "<strong>Segmentació de xarxa:</strong> Dues xarxes Docker aïllades (<code>frontend_net</code> i <code>backend_net</code>) perquè PostgreSQL i pgAdmin no quedin exposats a l'exterior.",
        p2Li3:
          "<strong>Pila de microserveis:</strong> Frontend estàtic en Nginx, backend en <strong>Django + Gunicorn</strong> amb exportació d'estàtics (<code>collectstatic</code>) i persistència a <strong>PostgreSQL 15</strong>.",
        p3Title: "Roman-eStore — Suport Intel·ligent amb IA (RAG local)",
        p3Meta: "Python · Ollama · ChromaDB · Gradio",
        p3Intro:
          "Sistema de Generació Augmentada per Recuperació (RAG) 100% local per a atenció al client d'una botiga tecnològica, evitant al·lucinacions en respondre exclusivament des de la seva base de coneixement.",
        p3Li1:
          "<strong>Indexació i chunking:</strong> Lectura de 5 fitxers a <code>knowledge-base/</code> (FAQs, enviaments, garanties, identitat i catàleg) vectoritzats amb <code>nomic-embed-text</code>.",
        p3Li2:
          "<strong>Recuperació semàntica:</strong> Emmagatzematge persistent a <strong>ChromaDB</strong> (<code>roman_estore_db</code>) recuperant els 3 fragments més rellevants per consulta.",
        p3Li3:
          "<strong>Control d'al·lucinacions:</strong> Generació mitjançant <strong>Llama 3.2</strong> a Ollama validada amb proves de lògica d'enviaments, identitat corporativa i rebuig de productes inexistents."
      },
      hobbies: {
        sectionTitle: "Més enllà del teclat",
        runTitle: "Running i rutina setmanal",
        runDesc:
          "Sortir a córrer és una part important de la meva setmana i rutina: m'ajuda a aclarir la ment, mantenir la constància i desconnectar després de jornades tècniques.",
        freeTitle: "Amics i videojocs",
        freeDesc:
          "En el meu temps lliure gaudeixo sortint amb els meus amics i jugant a videojocs que em suposin un repte, especialment aquells que requereixen estratègia, reflexos i treball en equip."
      },
      career: {
        sectionSub: "Experiència professional i formació acadèmica"
      },
      exp: {
        sectionTitle: "Experiència laboral",
        role: "Tècnic IT en Pràctiques",
        dates: "Octubre 2025 – Abril 2026 · 7 mesos",
        li1: "Suport tècnic presencial i remot (helpdesk) a més de 200 usuaris.",
        li2: "Instal·lació, configuració i manteniment d'equips (PC, impressores i perifèrics).",
        li3: "Administració d'usuaris i polítiques de grup (GPO) a Active Directory.",
        li4: "Gestió d'incidències mitjançant sistema de ticketing (priorització i resolució).",
        li5: "Suport en l'administració de servidors Windows Server."
      },
      edu: {
        sectionTitle: "Formació acadèmica",
        cloudTitle: "Especialització en Cloud Computing",
        cloudMeta: "Institut TIC de Barcelona · Setembre 2026 – Actualitat",
        asixTitle: "CFGS Administració de Sistemes Informàtics en Xarxa (ASIX)",
        bachTitle: "Batxillerat Tecnològic"
      },
      skills: {
        sectionTitle: "Habilitats tècniques",
        cloud:
          "EC2, S3, IAM, VPC, RDS, CloudFront, Lambda, DynamoDB, ACM, model de responsabilitat compartida, alta disponibilitat i control de costos.",
        sysTitle: "Sistemes i Directori Actiu",
        sys: "Windows Server, Linux (Ubuntu, Debian), Active Directory, GPO i gestió d'usuaris.",
        netTitle: "Xarxes i Seguretat",
        net: "TCP/IP, VLAN, routing, switching, DNS, DHCP, tallafocs i hardening bàsic.",
        virtTitle: "Contenidors i Virtualització",
        virt: "Docker, Docker Compose, desplegament de serveis, VMware i VirtualBox.",
        devTitle: "Scripting i Bases de Dades",
        dev: "Bash, Python, PowerShell, Terraform i SQL (MySQL, PostgreSQL).",
        opsTitle: "Suport i Operació",
        ops: "Ticketing, suport presencial i remot i ITIL (nivell bàsic)."
      },
      langs: {
        sectionTitle: "Idiomes",
        esName: "Castellà",
        caName: "Català",
        enName: "Anglès",
        native: "· Natiu"
      },
      contact: {
        sectionTitle: "Contacte",
        text:
          'Parlem sobre sistemes, infraestructura o cloud? Pots escriure\'m directament a <a href="mailto:romanmunozsoto@gmail.com">romanmunozsoto@gmail.com</a>.',
        sendBtn: "Enviar correu",
        copyBtn: "Copiar correu",
        copiedBtn: "Copiat!"
      },
      emailModal: {
        title: "Contactar per correu",
        subtitle: "Tria com prefereixes enviar-me un missatge a romanmunozsoto@gmail.com:",
        gmailBtn: "Obrir a Gmail Web",
        appBtn: "Obrir app de correu"
      },
      footer: {
        hosted: "Allotjat a AWS (S3 + CloudFront + Lambda + DynamoDB)"
      }
    },
    en: {
      meta: {
        title: "Román Muñoz Soto — Systems, Networking & AWS Cloud",
        description:
          "Portfolio of Román Muñoz Soto, IT Systems & Infrastructure Technician (ASIR/ASIX), AWS Certified Cloud Practitioner, and Cloud Computing Specialization student."
      },
      nav: {
        about: "About me",
        projects: "Projects",
        career: "Career",
        certs: "Certifications",
        infra: "Infrastructure"
      },
      theme: {
        toDark: "Switch to dark mode",
        toLight: "Switch to light mode"
      },
      visitor: {
        label: "Visits",
        liveTitle: "Live counter (AWS Lambda + DynamoDB)",
        offlineTitle: "Serverless counter (/api/visits) pending AWS deployment"
      },
      hero: {
        badge: "AWS Certified Cloud Practitioner · Barcelona",
        subtitle: "IT Systems & Infrastructure Technician · Cloud Computing",
        lead:
          "Network & Computer Systems Administration Technician (ASIR/ASIX) with a strong foundation in systems administration, networking, and security, currently completing a Specialization in Cloud Computing. I have 7 months of corporate experience supporting 200+ users and administering Windows and Linux infrastructure.",
        ctaContact: "Send an email",
        ctaArch: "Explore AWS diagram",
        avatarHint: "Profile photo placeholder"
      },
      metrics: {
        expValue: "7 months",
        expLabel: "Corporate IT support (200+ users)",
        certLabel: "Next target: Solutions Architect",
        costValue: "~$0 / mo",
        costLabel: "Serverless portfolio via Terraform"
      },
      arch: {
        sectionTitle: "Live Architecture (AWS)",
        sectionSub: "How this website works step by step",
        repoBtn: "Terraform Repo on GitHub",
        legendStatic: "Static site (HTTPS / OAC)",
        legendApi: "Visitor counter (/api/visits)",
        hint: "Click any block to inspect details",
        pillVisitor: "Visitor"
      },
      node: {
        visitor: { shortTitle: "Visitor", shortSub: "HTTPS Browser" },
        s3: { shortSub: "Private bucket · SSE-S3" },
        dynamodb: { shortSub: "1 RCU/WCU · Visits" },
        terraform: { shortSub: "Versioned IaC (infra/*.tf)" },
        budgets: { shortSub: "$1.00 USD/mo cap + alerts" }
      },
      certs: {
        sectionTitle: "Certifications",
        sectionSub: "Official credentials and upcoming targets",
        statusActive: "Earned",
        statusNext: "Next target",
        ccpMeta: "Amazon Web Services (AWS) · November 2026",
        ccpDesc:
          "Validation of foundational AWS Cloud knowledge: global infrastructure, security & compliance, core services, pricing, and support.",
        ccpVerify: "Credly verification badge / link ready to attach",
        saaMeta: "Amazon Web Services (AWS) · In progress (SAA-C03)",
        saaDesc:
          "Designing resilient, secure, high-performing, and cost-optimized architectures on AWS (VPC, EC2, S3, RDS, IAM, and serverless).",
        pyTitle: "Cisco Networking Academy — Python Essentials 1",
        pyMeta: "Cisco Networking Academy · In progress",
        pyDesc:
          "Foundational Python programming skills applied to automation, systems scripting, data structures, and algorithmic problem-solving."
      },
      betterLife: {
        client: "Client"
      },
      rag: {
        uiSub: "Normalized query",
        embedSub: "Local vectorization",
        dbSub: "Top 3 chunks (5 .txt)",
        llmSub: "Context-grounded reply"
      },
      projects: {
        sectionTitle: "Projects",
        sectionSub: "Timeline of real cloud & systems projects",
        date2027: "2027 · Coming soon",
        y2027Title: "Upcoming Cloud & Automation Projects (2027)",
        y2027Meta: "2027 Roadmap",
        y2027Intro:
          "Reserved space for upcoming projects I will build during my Cloud Computing Specialization and AWS Solutions Architect – Associate preparation (multi-tier architectures, CI/CD, and automation).",
        dateP1: "December 2026 · Current",
        dateP2: "January – May 2026",
        dateP3: "April 2026",
        viewDiagramBtn: "View architecture diagram",
        viewRepoBtn: "View code on GitHub",
        p1Title: "Serverless Static Portfolio + Visitor Counter on AWS (this site)",
        p1Meta: "IaC · Always Free / Minimal cost",
        p1Intro:
          "Infrastructure engineered to run at virtually zero cost within the AWS Free Tier and provisioned through Infrastructure as Code with Terraform.",
        p1Li1:
          "<strong>Private storage:</strong> Amazon S3 in <code>eu-north-1</code> (Stockholm) with Block Public Access enabled and SSE-S3 encryption.",
        p1Li2:
          "<strong>Edge delivery & security:</strong> Amazon CloudFront (<code>PriceClass_100</code>) connected to S3 via Origin Access Control (OAC) with mandatory HTTP-to-HTTPS redirect.",
        p1Li3:
          "<strong>Serverless visitor counter:</strong> <code>/api/visits</code> endpoint routed through CloudFront to AWS Lambda (Python 3.12 ARM64) and Amazon DynamoDB (<code>1 RCU / 1 WCU</code>).",
        p1Li4:
          "<strong>TLS, DNS & FinOps:</strong> ACM certificate in <code>us-east-1</code>, Route 53 DNS validation, and a $1.00 USD monthly alert in AWS Budgets.",
        p2Title: "Better Life — Docker Infrastructure on AWS EC2",
        p2Meta: "ASIR/ASIX · Docker Compose · Nginx + SSL",
        p2Intro:
          "Collaborative project where I designed, containerized, and secured the full deployment infrastructure on an AWS EC2 instance with an Elastic IP and DuckDNS domain.",
        p2Li1:
          "<strong>Reverse Proxy & TLS:</strong> <code>nginx:alpine</code> container as the sole entry point (80/443), SSL termination via <strong>Let's Encrypt (Certbot)</strong>, and forced HTTPS redirect.",
        p2Li2:
          "<strong>Network segmentation:</strong> Two isolated Docker networks (<code>frontend_net</code> and <code>backend_net</code>) keeping PostgreSQL and pgAdmin unexposed to the public internet.",
        p2Li3:
          "<strong>Microservices stack:</strong> Static Nginx frontend, <strong>Django + Gunicorn</strong> backend with static export (<code>collectstatic</code>), and persistent <strong>PostgreSQL 15</strong>.",
        p3Title: "Roman-eStore — Local AI Support Assistant (RAG)",
        p3Meta: "Python · Ollama · ChromaDB · Gradio",
        p3Intro:
          "100% local Retrieval-Augmented Generation (RAG) customer support system for a tech store, preventing hallucinations by answering strictly from its knowledge base.",
        p3Li1:
          "<strong>Indexing & chunking:</strong> Parsed 5 <code>knowledge-base/</code> files (FAQs, shipping, warranties, company info, and catalog) vectorized with <code>nomic-embed-text</code>.",
        p3Li2:
          "<strong>Semantic retrieval:</strong> Persistent <strong>ChromaDB</strong> vector store (<code>roman_estore_db</code>) fetching the top 3 most relevant chunks per query.",
        p3Li3:
          "<strong>Hallucination guardrails:</strong> Local <strong>Llama 3.2</strong> generation via Ollama validated against shipping logic, brand identity, and out-of-catalog rejection tests."
      },
      hobbies: {
        sectionTitle: "Beyond the keyboard",
        runTitle: "Running & weekly routine",
        runDesc:
          "Going for runs is an important part of my week and routine—it helps me clear my head, stay consistent, and recharge after technical work.",
        freeTitle: "Friends & video games",
        freeDesc:
          "In my free time I enjoy hanging out with friends and playing challenging video games, especially ones that reward strategy, reflexes, and teamwork."
      },
      career: {
        sectionSub: "Work experience and academic background"
      },
      exp: {
        sectionTitle: "Work Experience",
        role: "IT Support Intern",
        dates: "October 2025 – April 2026 · 7 months",
        li1: "On-site and remote technical support (helpdesk) for more than 200 users.",
        li2: "Hardware installation, configuration, and maintenance (PCs, printers, and peripherals).",
        li3: "User account administration and Group Policy Objects (GPO) in Active Directory.",
        li4: "Incident tracking, prioritization, and resolution through a ticketing system.",
        li5: "Assisted in administering Windows Server environments."
      },
      edu: {
        sectionTitle: "Education",
        cloudTitle: "Specialization in Cloud Computing",
        cloudMeta: "Institut TIC de Barcelona · September 2026 – Present",
        asixTitle: "Higher National Diploma in Networked Systems Administration (ASIR/ASIX)",
        bachTitle: "Technological Baccalaureate"
      },
      skills: {
        sectionTitle: "Technical Skills",
        cloud:
          "EC2, S3, IAM, VPC, RDS, CloudFront, Lambda, DynamoDB, ACM, shared responsibility model, high availability, and cost optimization.",
        sysTitle: "Systems & Active Directory",
        sys: "Windows Server, Linux (Ubuntu, Debian), Active Directory, GPO, and user management.",
        netTitle: "Networking & Security",
        net: "TCP/IP, VLANs, routing, switching, DNS, DHCP, firewalls, and basic hardening.",
        virtTitle: "Containers & Virtualization",
        virt: "Docker, Docker Compose, service deployment, VMware, and VirtualBox.",
        devTitle: "Scripting & Databases",
        dev: "Bash, Python, PowerShell, Terraform, and SQL (MySQL, PostgreSQL).",
        opsTitle: "Support & Operations",
        ops: "Ticketing, on-site and remote support, and ITIL (foundational)."
      },
      langs: {
        sectionTitle: "Languages",
        esName: "Spanish",
        caName: "Catalan",
        enName: "English",
        native: "· Native"
      },
      contact: {
        sectionTitle: "Contact",
        text:
          'Want to talk about systems, infrastructure, or cloud? You can reach me directly at <a href="mailto:romanmunozsoto@gmail.com">romanmunozsoto@gmail.com</a>.',
        sendBtn: "Send email",
        copyBtn: "Copy email",
        copiedBtn: "Copied!"
      },
      emailModal: {
        title: "Contact via email",
        subtitle: "Choose how you prefer to message romanmunozsoto@gmail.com:",
        gmailBtn: "Open in Gmail Web",
        appBtn: "Open default mail app"
      },
      footer: {
        hosted: "Hosted on AWS (S3 + CloudFront + Lambda + DynamoDB)"
      }
    }
  };

  const ARCH_NODES = {
    visitor: {
      es: {
        title: "Visitante (Navegador Web)",
        region: "HTTPS · TLS 1.2+",
        desc: "Cuando abres romuchi.cat, tu navegador resuelve el DNS y solicita la web por HTTPS. Al cargar la página, una petición ligera envía un POST a /api/visits (una vez por sesión) para actualizar y leer el contador.",
        security: "Seguridad: Redirección forzada de HTTP a HTTPS",
        cost: "Impacto: Cero estado en cliente salvo sesión local"
      },
      ca: {
        title: "Visitant (Navegador Web)",
        region: "HTTPS · TLS 1.2+",
        desc: "Quan obres romuchi.cat, el navegador resol el DNS i sol·licita la web per HTTPS. En carregar la pàgina, una petició lleugera envia un POST a /api/visits (un cop per sessió) per actualitzar i llegir el comptador.",
        security: "Seguretat: Redirecció forçada d'HTTP a HTTPS",
        cost: "Impacte: Zero estat al client tret de la sessió local"
      },
      en: {
        title: "Visitor (Web Browser)",
        region: "HTTPS · TLS 1.2+",
        desc: "When you open romuchi.cat, your browser resolves DNS and requests the page over HTTPS. Once loaded, a lightweight request sends a POST to /api/visits (once per session) to increment and fetch the live counter.",
        security: "Security: Enforced HTTP-to-HTTPS redirect",
        cost: "Impact: Stateless client aside from sessionStorage"
      }
    },
    dns: {
      es: {
        title: "Amazon Route 53 + AWS Certificate Manager (ACM)",
        region: "us-east-1 (ACM) · Global DNS",
        desc: "Route 53 resuelve romuchi.cat mediante un registro Alias A hacia la distribución de CloudFront. ACM emite y renueva automáticamente el certificado SSL/TLS público validado por DNS.",
        security: "Seguridad: TLSv1.2_2021 · Validación DNS por CNAME",
        cost: "Coste: Certificados ACM públicos gratuitos"
      },
      ca: {
        title: "Amazon Route 53 + AWS Certificate Manager (ACM)",
        region: "us-east-1 (ACM) · DNS Global",
        desc: "Route 53 resol romuchi.cat mitjançant un registre Àlies A cap a la distribució de CloudFront. ACM emet i renova automàticament el certificat SSL/TLS públic validat per DNS.",
        security: "Seguretat: TLSv1.2_2021 · Validació DNS per CNAME",
        cost: "Cost: Certificats ACM públics gratuïts"
      },
      en: {
        title: "Amazon Route 53 + AWS Certificate Manager (ACM)",
        region: "us-east-1 (ACM) · Global DNS",
        desc: "Route 53 resolves romuchi.cat using an Alias A record pointing to the CloudFront distribution. ACM issues and auto-renews the DNS-validated public SSL/TLS certificate.",
        security: "Security: TLSv1.2_2021 · CNAME DNS validation",
        cost: "Cost: Public ACM certificates are free"
      }
    },
    cloudfront: {
      es: {
        title: "Amazon CloudFront (CDN Edge)",
        region: "Global Edge · PriceClass_100",
        desc: "Actúa como punto de entrada único. Sirve los archivos estáticos cacheados desde S3 (/) con baja latencia en Europa/Norteamérica y enruta sin caché las peticiones dinámicas de /api/visits hacia AWS Lambda.",
        security: "Seguridad: Origin Access Control (OAC SigV4) hacia S3",
        cost: "Coste: 1 TB y 10M peticiones/mes en Always Free Tier"
      },
      ca: {
        title: "Amazon CloudFront (CDN Edge)",
        region: "Global Edge · PriceClass_100",
        desc: "Actua com a punt d'entrada únic. Serveix els fitxers estàtics en memòria cau des d'S3 (/) amb baixa latència a Europa/Amèrica del Nord i encamina sense cau les peticions dinàmiques de /api/visits cap a AWS Lambda.",
        security: "Seguretat: Origin Access Control (OAC SigV4) cap a S3",
        cost: "Cost: 1 TB i 10M peticions/mes a l'Always Free Tier"
      },
      en: {
        title: "Amazon CloudFront (Edge CDN)",
        region: "Global Edge · PriceClass_100",
        desc: "Acts as the single entry point. Serves cached static files from S3 (/) with low latency across Europe/North America and routes uncached /api/visits requests to AWS Lambda.",
        security: "Security: Origin Access Control (OAC SigV4) to S3",
        cost: "Cost: 1 TB & 10M requests/month in Always Free Tier"
      }
    },
    s3: {
      es: {
        title: "Amazon S3 (Almacenamiento Estático)",
        region: "eu-north-1 (Estocolmo)",
        desc: "Almacena index.html, styles.css, app.js y 404.html. El bucket es completamente privado: nadie en internet puede acceder directamente a su URL; solo CloudFront tiene permiso de lectura.",
        security: "Seguridad: Block Public Access activo · Cifrado SSE-S3 (AES256)",
        cost: "Coste: Centavos / Free Tier (solo unos KB de archivos)"
      },
      ca: {
        title: "Amazon S3 (Emmagatzematge Estàtic)",
        region: "eu-north-1 (Estocolm)",
        desc: "Emmagatzema index.html, styles.css, app.js i 404.html. El bucket és completament privat: ningú a internet pot accedir directament a la seva URL; només CloudFront té permís de lectura.",
        security: "Seguretat: Block Public Access actiu · Xifratge SSE-S3 (AES256)",
        cost: "Cost: Cèntims / Free Tier (només uns KB de fitxers)"
      },
      en: {
        title: "Amazon S3 (Static Hosting Storage)",
        region: "eu-north-1 (Stockholm)",
        desc: "Stores index.html, styles.css, app.js, and 404.html. The bucket is strictly private—nobody on the internet can access its URL directly; only CloudFront is granted read access.",
        security: "Security: Block Public Access ON · SSE-S3 (AES256)",
        cost: "Cost: Pennies / Free Tier (only a few KB stored)"
      }
    },
    lambda: {
      es: {
        title: "AWS Lambda + Function URL",
        region: "eu-north-1 · Python 3.12 (ARM64)",
        desc: "Función serverless sin API Gateway adicional. Recibe POST /api/visits para incrementar atómicamente el contador en DynamoDB o GET /api/visits para consultar el valor actual sin incrementarlo.",
        security: "Seguridad: Rol de ejecución acotado solo a GetItem/UpdateItem en esta tabla",
        cost: "Coste: 1M peticiones/mes en Always Free Tier (sin coste de API GW)"
      },
      ca: {
        title: "AWS Lambda + Function URL",
        region: "eu-north-1 · Python 3.12 (ARM64)",
        desc: "Funció serverless sense API Gateway addicional. Rep POST /api/visits per incrementar atòmicament el comptador a DynamoDB o GET /api/visits per consultar el valor actual sense incrementar-lo.",
        security: "Seguretat: Rol d'execució acotat només a GetItem/UpdateItem en aquesta taula",
        cost: "Cost: 1M peticions/mes a l'Always Free Tier (sense cost d'API GW)"
      },
      en: {
        title: "AWS Lambda + Function URL",
        region: "eu-north-1 · Python 3.12 (ARM64)",
        desc: "Serverless function without needing an extra API Gateway. Handles POST /api/visits to atomically increment the DynamoDB counter, or GET /api/visits to read the current value without incrementing.",
        security: "Security: Execution role scoped strictly to GetItem/UpdateItem on this table",
        cost: "Cost: 1M requests/month Always Free (zero API Gateway fee)"
      }
    },
    dynamodb: {
      es: {
        title: "Amazon DynamoDB",
        region: "eu-north-1 · Provisioned (1 RCU / 1 WCU)",
        desc: "Base de datos NoSQL que guarda el registro único del contador de visitas mediante operaciones atómicas ADD, evitando condiciones de carrera entre visitantes concurrentes.",
        security: "Seguridad: Acceso privado vía AWS SDK con mínimo privilegio",
        cost: "Coste: 25 RCU/WCU y 25 GB gratis para siempre (Always Free)"
      },
      ca: {
        title: "Amazon DynamoDB",
        region: "eu-north-1 · Provisioned (1 RCU / 1 WCU)",
        desc: "Base de dades NoSQL que desa el registre únic del comptador de visites mitjançant operacions atòmiques ADD, evitant condicions de cursa entre visitants concurrents.",
        security: "Seguretat: Accés privat via AWS SDK amb mínim privilegi",
        cost: "Cost: 25 RCU/WCU i 25 GB gratuïts per sempre (Always Free)"
      },
      en: {
        title: "Amazon DynamoDB",
        region: "eu-north-1 · Provisioned (1 RCU / 1 WCU)",
        desc: "NoSQL database storing the single visitor counter item using atomic ADD operations, preventing race conditions when multiple visitors load the page at once.",
        security: "Security: Private least-privilege AWS SDK access only",
        cost: "Cost: 25 RCU/WCU & 25 GB included in Always Free Tier"
      }
    },
    terraform: {
      es: {
        title: "Terraform (Infrastructure as Code)",
        region: "infra/*.tf · Estado reproducible",
        desc: "Toda la infraestructura (S3, CloudFront, OAC, ACM, Budgets, Lambda y DynamoDB) está definida de forma declarativa en Terraform para poder auditarla y recrearla sin errores manuales.",
        security: "Seguridad: Proveedores separados para eu-north-1 y us-east-1",
        cost: "Impacto: Facilita destruir o ajustar recursos al instante"
      },
      ca: {
        title: "Terraform (Infrastructure as Code)",
        region: "infra/*.tf · Estat reproduïble",
        desc: "Tota la infraestructura (S3, CloudFront, OAC, ACM, Budgets, Lambda i DynamoDB) està definida de manera declarativa amb Terraform per poder auditar-la i recrear-la sense errors manuals.",
        security: "Seguretat: Proveïdors separats per a eu-north-1 i us-east-1",
        cost: "Impacte: Facilita destruir o ajustar recursos a l'instant"
      },
      en: {
        title: "Terraform (Infrastructure as Code)",
        region: "infra/*.tf · Reproducible state",
        desc: "The entire stack (S3, CloudFront, OAC, ACM, Budgets, Lambda, and DynamoDB) is declaratively defined in Terraform so it can be audited and reproduced without manual console drift.",
        security: "Security: Dedicated AWS providers for eu-north-1 and us-east-1",
        cost: "Impact: Easy to inspect, modify, or tear down cleanly"
      }
    },
    budgets: {
      es: {
        title: "AWS Budgets (Control FinOps)",
        region: "Límite: $1.00 USD / mes",
        desc: "Presupuesto mensual configurado con alertas automáticas por correo electrónico al alcanzar el 80% del gasto real o el 100% del gasto previsto, garantizando cero sorpresas en la factura.",
        security: "Gobernanza: Monitorización continua del gasto de la cuenta",
        cost: "Coste: Los primeros 2 presupuestos de coste son gratuitos"
      },
      ca: {
        title: "AWS Budgets (Control FinOps)",
        region: "Límit: 1,00 USD / mes",
        desc: "Pressupost mensual configurat amb alertes automàtiques per correu electrònic en assolir el 80% de la despesa real o el 100% de la despesa prevista, garantint zero sorpreses a la factura.",
        security: "Governança: Monitorització contínua de la despesa del compte",
        cost: "Cost: Els primers 2 pressupostos de cost són gratuïts"
      },
      en: {
        title: "AWS Budgets (FinOps Guardrail)",
        region: "Cap: $1.00 USD / month",
        desc: "Monthly cost budget configured with automated email alerts at 80% actual spend and 100% forecasted spend, ensuring zero surprise bills.",
        security: "Governance: Continuous account-level spend monitoring",
        cost: "Cost: First 2 cost budgets are free in AWS"
      }
    }
  };

  let currentLang = "es";
  let currentNode = "cloudfront";
  let visitorOnline = false;
  let lastVisitCount = null;

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "es" || saved === "ca" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage restrictions
    }
    const navLang = (navigator.language || "es").toLowerCase();
    if (navLang.startsWith("ca")) return "ca";
    if (navLang.startsWith("en")) return "en";
    return "es";
  }

  function updateThemeButton() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const label = isDark ? TRANSLATIONS[currentLang].theme.toLight : TRANSLATIONS[currentLang].theme.toDark;
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch (_) {
      // Ignore storage restrictions
    }
    updateThemeButton();
  }

  function renderInspector() {
    const data = ARCH_NODES[currentNode]?.[currentLang];
    if (!data) return;

    document.getElementById("inspector-title").textContent = data.title;
    document.getElementById("inspector-region").textContent = data.region;
    document.getElementById("inspector-desc").textContent = data.desc;
    document.getElementById("inspector-security").textContent = data.security;
    document.getElementById("inspector-cost").textContent = data.cost;
  }

  function selectArchNode(nodeId) {
    if (!ARCH_NODES[nodeId]) return;
    currentNode = nodeId;

    document.querySelectorAll(".arch-node").forEach((el) => {
      el.classList.toggle("active", el.dataset.node === nodeId);
    });
    document.querySelectorAll(".arch-pill").forEach((el) => {
      const isActive = el.dataset.node === nodeId;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-selected", String(isActive));
    });

    renderInspector();
  }

  function formatVisitCount(n) {
    const locale = currentLang === "en" ? "en-US" : currentLang === "ca" ? "ca-ES" : "es-ES";
    return n.toLocaleString(locale);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" || lang === "ca" ? lang : "es";
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNested(dict, el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = getNested(dict, el.dataset.i18nHtml);
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll("[data-svg-i18n]").forEach((el) => {
      const val = getNested(dict, el.getAttribute("data-svg-i18n"));
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const visitorPill = document.getElementById("visitor-pill");
    if (visitorPill) {
      visitorPill.title = visitorOnline ? dict.visitor.liveTitle : dict.visitor.offlineTitle;
    }
    const countEl = document.getElementById("visitor-count");
    if (countEl && typeof lastVisitCount === "number") {
      countEl.textContent = formatVisitCount(lastVisitCount);
    }

    updateThemeButton();
    renderInspector();

    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  async function initVisitorCounter() {
    const countEl = document.getElementById("visitor-count");
    const dotEl = document.getElementById("visitor-dot");
    const pillEl = document.getElementById("visitor-pill");
    if (!countEl || !dotEl || !pillEl) return;

    if (window.location.protocol === "file:") {
      pillEl.title = TRANSLATIONS[currentLang].visitor.offlineTitle;
      return;
    }

    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem(SESSION_VISIT_KEY) === "1";
    } catch (_) {
      alreadyCounted = false;
    }

    try {
      const response = await fetch(VISITS_ENDPOINT, {
        method: alreadyCounted ? "GET" : "POST",
        headers: { Accept: "application/json" }
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) throw new Error("Non-JSON response");

      const data = await response.json();
      if (typeof data.visits !== "number") throw new Error("Invalid payload");

      visitorOnline = true;
      lastVisitCount = data.visits;
      dotEl.classList.add("live");
      countEl.textContent = formatVisitCount(data.visits);
      pillEl.title = TRANSLATIONS[currentLang].visitor.liveTitle;

      if (!alreadyCounted) {
        try {
          sessionStorage.setItem(SESSION_VISIT_KEY, "1");
        } catch (_) {
          // Ignore storage restrictions
        }
      }
    } catch (_) {
      visitorOnline = false;
      countEl.textContent = "—";
      pillEl.title = TRANSLATIONS[currentLang].visitor.offlineTitle;
    }
  }

  function setActiveSectionLink(sectionId) {
    document.querySelectorAll("[data-section-link]").forEach((el) => {
      el.classList.toggle("active", el.dataset.sectionLink === sectionId);
    });
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll(".main-section[id]");
    if (!sections.length) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveSectionLink(visible[0].target.id);
          }
        },
        { rootMargin: "-20% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  function initControls() {
    document.querySelectorAll("[data-section-link]").forEach((link) => {
      link.addEventListener("click", () => {
        setActiveSectionLink(link.dataset.sectionLink);
        const mobileNav = document.getElementById("mobile-nav");
        const menuToggle = document.getElementById("menu-toggle");
        if (mobileNav && menuToggle) {
          mobileNav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }

    document.querySelectorAll(".arch-node, .arch-pill").forEach((el) => {
      el.addEventListener("click", () => selectArchNode(el.dataset.node));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectArchNode(el.dataset.node);
        }
      });
    });

    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const handleCopyEmail = async (btn) => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        btn.textContent = TRANSLATIONS[currentLang].contact.copiedBtn;
        setTimeout(() => {
          btn.textContent = TRANSLATIONS[currentLang].contact.copyBtn;
        }, 1800);
      } catch (_) {
        window.location.href = `mailto:${EMAIL}`;
      }
    };

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => handleCopyEmail(copyBtn));
    }

    const emailModal = document.getElementById("email-modal");
    const emailModalClose = document.getElementById("email-modal-close");
    const modalCopyBtn = document.getElementById("modal-copy-email-btn");

    const openEmailModal = () => {
      if (!emailModal) return;
      emailModal.hidden = false;
    };

    const closeEmailModal = () => {
      if (!emailModal) return;
      emailModal.hidden = true;
    };

    document.querySelectorAll(".email-trigger").forEach((btn) => {
      btn.addEventListener("click", openEmailModal);
    });

    if (emailModalClose) {
      emailModalClose.addEventListener("click", closeEmailModal);
    }

    if (emailModal) {
      emailModal.addEventListener("click", (e) => {
        if (e.target === emailModal) closeEmailModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && emailModal && !emailModal.hidden) {
        closeEmailModal();
      }
    });

    if (modalCopyBtn) {
      modalCopyBtn.addEventListener("click", () => handleCopyEmail(modalCopyBtn));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initControls();
    initScrollSpy();
    applyLanguage(detectInitialLang());
    selectArchNode("cloudfront");
    initVisitorCounter();
  });
})();
