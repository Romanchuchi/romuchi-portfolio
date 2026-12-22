# Portfolio Personal Serverless en AWS (`romuchi.cat`)

Portfolio técnico de **Román Muñoz Soto** desplegado en **AWS** con **Terraform (Infrastructure as Code)**, diseñado para operar prácticamente a **coste cero** dentro del **AWS Free Tier / Always Free** y documentado como proyecto *open source* para que cualquiera pueda replicarlo.

🌐 **Web en producción:** [https://romuchi.cat](https://romuchi.cat)

---

## Arquitectura

```text
                        ┌──────────────────────────┐
                        │  Route 53 + ACM (TLS 1.2) │
                        │  (us-east-1 para CloudFront)
                        └─────────────┬────────────┘
                                      │ DNS + HTTPS
┌────────────────┐   HTTPS    ┌───────▼───────────────┐    OAC (SigV4)    ┌──────────────────────┐
│   Visitante    ├───────────►│  Amazon CloudFront     ├──────────────────►│  Amazon S3 (Privado) │
│  (Navegador)   │            │  Edge CDN (PriceClass_100)                 │  eu-north-1 · SSE-S3 │
└────────────────┘            └───────┬───────────────┘                   └──────────────────────┘
                                      │ /api/visits (CachingDisabled)
                              ┌───────▼───────────────┐     AWS SDK       ┌──────────────────────┐
                              │  AWS Lambda + Func URL ├─────────────────►│   Amazon DynamoDB    │
                              │  Python 3.12 · ARM64   │   (ADD visits)   │   1 RCU / 1 WCU      │
                              └───────────────────────┘                   └──────────────────────┘

  Gobernanza y FinOps:  [Terraform (infra/*.tf)]  ·  [AWS Budgets ($1.00 USD/mes + alertas)]
```

### Decisiones técnicas clave
- **Bucket S3 privado (`Block Public Access`):** nadie puede acceder directamente al bucket; solo CloudFront lee los archivos mediante **Origin Access Control (OAC)** con firma `SigV4` y cifrado `SSE-S3` (`AES256`).
- **Sin API Gateway adicional:** el contador de visitas usa una **Lambda Function URL** enrutada por CloudFront bajo la ruta `/api/visits` (política `CachingDisabled`), evitando costes extra y problemas de CORS al servirse todo bajo el mismo dominio.
- **Base de datos Always Free:** tabla DynamoDB en modo `PROVISIONED` (`1 RCU / 1 WCU`) usando operaciones atómicas `ADD` para evitar condiciones de carrera.
- **Multi-región controlada:** recursos principales en `eu-north-1` (Estocolmo) y certificado SSL/TLS en `us-east-1` (requisito de CloudFront) mediante alias de proveedor en Terraform.
- **Control de costes (FinOps):** presupuesto mensual en **AWS Budgets** de `$1.00 USD` con alertas al `80%` real y `100%` previsto.

---

## Estructura del repositorio

```text
romuchi-portfolio/
├── infra/
│   ├── versions.tf                  # Versión de Terraform y proveedor AWS (~> 5.0)
│   ├── providers.tf                 # Proveedor principal (eu-north-1) + alias us-east-1
│   ├── variables.tf                 # Variables configurables del proyecto
│   ├── terraform.tfvars.example     # Plantilla pública de variables (copiar a terraform.tfvars)
│   ├── s3.tf                        # Bucket privado, cifrado SSE-S3 y política OAC
│   ├── cloudfront.tf                # Distribución CDN, OAC, comportamiento /api/visits y error 404
│   ├── acm.tf                       # Certificado SSL/TLS (opcional si usas dominio propio)
│   ├── budgets.tf                   # Presupuesto mensual y alertas de gasto en AWS Budgets
│   ├── visitor_counter.tf           # DynamoDB, IAM Role mínimo privilegio, Lambda y Function URL
│   ├── outputs.tf                   # Salidas (URLs, ID de distribución, tabla DynamoDB)
│   ├── iam-policy-reference.json    # Plantilla de permisos IAM de referencia para despliegue
│   └── lambda/
│       ├── visitor_counter.py       # Código Python 3.12 del contador (GET / POST)
│       └── visitor_counter.zip      # Paquete listo para desplegar en Lambda
├── site/
│   ├── index.html                   # Web principal (ES / CA / EN, diagrama interactivo, certs)
│   ├── styles.css                   # Diseño minimalista con modo claro y oscuro
│   ├── app.js                       # Traducciones, selector de tema, inspector SVG y contador
│   └── 404.html                     # Página de error personalizada multi-idioma
├── .gitignore                       # Excluye .tfstate, .tfvars personales, .terraform/ y claves
├── LICENSE                          # Licencia MIT
└── README.md
```

---

## Cómo replicar este proyecto en tu cuenta AWS

### Requisitos previos
- [Terraform](https://developer.hashicorp.com/terraform/downloads) `>= 1.5.0`
- [AWS CLI v2](https://aws.amazon.com/cli/) configurado (`aws configure --profile <tu-perfil>`)
- Una cuenta AWS (compatible con **AWS Free Tier**)

### 1. Clonar el repositorio y preparar variables
```bash
git clone https://github.com/Romanchuchi/romuchi-portfolio.git
cd romuchi-portfolio/infra
cp terraform.tfvars.example terraform.tfvars
```
Edita `infra/terraform.tfvars` con tus datos (este archivo está ignorado por `.gitignore` para no subir tu correo o configuración local):
```hcl
aws_region           = "eu-north-1"
aws_profile          = "default"
project_name         = "mi-portfolio-aws"   # Debe ser único globalmente para S3
domain_name          = ""                   # Déjalo vacío para usar el dominio *.cloudfront.net
include_www          = false
attach_custom_domain = false
budget_limit_usd     = "1.0"
budget_alert_email   = "tu-email@ejemplo.com"
```

### 2. Desplegar la infraestructura con Terraform
```bash
terraform init
terraform plan
terraform apply
```
*(Si usas un dominio propio en `domain_name`, primero deja `attach_custom_domain = false`, crea los registros CNAME que muestra el output `acm_validation_records` en tu DNS, y cuando el certificado ACM pase a `ISSUED`, cambia `attach_custom_domain = true` y vuelve a ejecutar `terraform apply`.)*

### 3. Subir la web a S3 e invalidar CloudFront
Obtén los nombres generados por Terraform (`terraform output`) y ejecuta desde la raíz del proyecto:
```bash
aws s3 sync site s3://<TU_S3_BUCKET_NAME> --delete --profile <tu-perfil>
aws cloudfront create-invalidation --distribution-id <TU_CLOUDFRONT_ID> --paths "/*" --profile <tu-perfil>
```

---

## Evolución del proyecto (Changelog)

- **v1.0 — Base estática serverless:** S3 privado (`eu-north-1`), CloudFront con OAC, ACM (`us-east-1`), Route 53, AWS Budgets (`$1.00 USD/mes`) y web estática HTML/CSS minimalista.
- **v1.1 — Diagrama interactivo y contador de visitas:** Diagrama SVG interactivo de la arquitectura AWS en la propia web + backend serverless con AWS Lambda (Python 3.12 ARM64) + Function URL + Amazon DynamoDB (`1 RCU / 1 WCU`).
- **v1.2 — Multi-idioma (ES / CA / EN), Certificaciones y Modo Oscuro:** Traducción completa al castellano, catalán e inglés, sección de certificaciones (AWS CCP y próximo objetivo SAA-C03), marco para foto de perfil, modo oscuro y paleta **Paper White / Ink Black / Cornflower Blue**.
- **v1.3 — Open Source & Documentación:** Sanitización de variables/plantillas IAM, `.gitignore` estricto para proteger `.tfstate` y `.tfvars`, licencia MIT y `README.md` reproducible.
- **v1.4 — Logos institucionales y contacto directo:** Logos oficiales de AWS Certifications, ESERP Business School, Institut TIC de Barcelona e Institut Viladomat en `site/assets/logos/` y menú rápido de contacto por email (Gmail Web + `mailto:` + copiar).
- **v1.5 — Navegación por pestañas, LinkedIn/GitHub y ajuste de contraste oscuro:** Reorganización en 5 pestañas principales (`Sobre mí`, `Proyectos`, `Trayectoria`, `Certificaciones`, `Infraestructura`), botones de LinkedIn y GitHub, y mejora de contraste de tarjetas y logos en modo oscuro.
- **v1.6 — Single-page scroll, Better Life, logo propio y Cisco Python 1:** Página continua con scroll-spy en las 5 pestañas, nuevo logo SVG (`romuchi-logo.svg`) como favicon y avatar, sección de hobbies en *Sobre mí*, proyecto [Better Life](https://github.com/Romanchuchi/Better-Life-Infraestructure) con esquema de arquitectura Docker en EC2, objetivo *Cisco Networking Academy — Fundamentos de Python 1*, y contador de visitas + enlace al repositorio movidos a *Infraestructura*.
- **v1.7 — Línea temporal de proyectos, Ollama RAG, Roadmap 2027 y distinción visual botones/etiquetas:** Organización cronológica en `#proyectos` añadiendo [proyecto-ollama-RAG](https://github.com/Romanchuchi/proyecto-ollama-RAG) con su flujo RAG y bloque preparado para 2027, diferenciación de color entre botones pulsables y etiquetas estáticas, y adaptación `ASIR` (ES) / `ASIX` (CA) / `ASIR/ASIX` (EN).
- **v1.8 — Refinamiento del Design System y accesibilidad WCAG:** Nuevo escalonado tonal en modo oscuro (`#07090e` → `#111622` → `#182030`), botón de GitHub ligero en pizarra neutra, contraste AA/AAA en botones primarios (`#050505` sobre `#548cff`) y enlaces (`--accent-ink`), altura unificada de botones (`40px`) con highlight `inset` y `:focus-visible`, y separación mejorada para `.tag` y `code`.

---

## Seguridad y privacidad del repositorio
- **Nunca** se incluyen archivos `.tfstate`, `.tfvars` personales ni credenciales AWS.
- Las políticas IAM de ejemplo usan marcadores (`<AWS_ACCOUNT_ID>`, `<PROJECT_NAME>`) para no exponer identificadores de cuenta en el historial público.

---

## Licencia
Este proyecto está publicado bajo la licencia [MIT](LICENSE). Puedes usar, adaptar y desplegar la infraestructura libremente.
