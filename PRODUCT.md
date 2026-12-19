# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: reclutadores, equipos de RR.HH. y hiring managers que evalúan a Marcos Rezk para un puesto en relación de dependencia, tanto en Uruguay como en remoto para empresas de LATAM y EE.UU. Llegan desde LinkedIn, una postulación o el CV, con poco tiempo, y filtran rápido: rol y stack, experiencia real, disponibilidad, modalidad, zona horaria e inglés. Después deciden si contactan o descargan el CV.

Secundario: personas y pequeños negocios que buscan una web o una app. No se atienden en esta página: la oferta de servicios, con sus precios y condiciones, vive en otro sitio (https://marcosdev.mrezk84.workers.dev/), que este enlaza desde el pie y Contacto.

Terciario: perfiles técnicos (tech leads) que, en una segunda instancia, revisan los casos de proyecto y los diagramas de arquitectura. El perfil de GitHub queda enlazado en el header y el pie, pero la página no lista repositorios: los públicos son ejercicios de curso y restaban frente a los casos reales.

Esta página no vende servicios: no publica precios, paquetes ni condiciones de cobro, y su formulario es solo para puestos.

## Product Purpose

Portfolio de una sola página que presenta a Marcos Rezk como Full Stack Developer disponible de inmediato. El éxito es que un reclutador responda sus preguntas de filtro en los primeros segundos y pase a contactarlo (formulario, email, WhatsApp, LinkedIn) o a descargar el CV.


## Positioning

17 años de trayectoria en tecnología dentro de SONDA Uruguay (Coordinación y Gestión de Proyectos 2009–2018, Supervisor de Mesa de Ayuda en el proyecto ANCAP 2018–2022) y desarrollo full stack desde mayo de 2022. Viene "del otro lado de la mesa de soporte": entiende la operación, el usuario intensivo y lo que pasa cuando un sistema falla. Lo prueba la experiencia en sistemas de misión crítica (Ministerio del Interior, Centro de Emergencias 911, SEMM). El mensaje se reposicionó (PR #5) para no encasillarlo en el sector público.

## Operating Context

- Se lee en el teléfono (desde LinkedIn) y en escritorio (durante la revisión de una postulación).
- Acompaña al CV en PDF (`public/Marcos_Rezk_CV.pdf`, versión 2026), que se descarga desde el header, el menú móvil, el hero, el contacto y el pie. El sitio y el CV deben decir lo mismo: si cambia uno, se revisa el otro. El CV es solo para reclutadores y no incluye servicios, a propósito. Desde 2026-12-19 el PDF es `CV_MR.pdf` (1 página): incluye localidad y teléfono, que la página no muestra; fue decisión de Marcos publicarlo así.
- Mercado: Uruguay y remoto (UTC−3, con horario compartido con LATAM y EE.UU.). El contenido está en español.

## Capabilities and Constraints

- Sitio estático en Astro 7 + Tailwind CSS 4, con fuentes alojadas en el propio sitio (`@fontsource`). No usa Google Fonts.
- Deploy dual: GitHub Pages (`/presentacion_page`, sitio real: https://mrezk84.github.io/presentacion_page/) y Vercel (`/`). Las rutas de assets dependen de `basePath`.
- Formulario de contacto activo vía Formspree (ID público `xdengrob`, con override `VITE_FORMSPREE_ENDPOINT`). Si no hay ID, cae a `mailto:`.
- Los proyectos incluyen diagramas de arquitectura (`ProjectDiagram.astro`).
- Modo oscuro, skip link, sitemap y JSON-LD.
- Flujo de trabajo: los cambios entran por PR a `main`, y el workflow publica en GitHub Pages.
- Voz: voseo rioplatense (confirmado). Hay versión en inglés en `/en/` para empresas de EE.UU. y remoto; mismos hechos, sin agregar ninguno. El CV en PDF sigue siendo solo en español (el `CV_EN.pdf` del Escritorio publica la localidad y otro titular, así que no se usa hasta que Marcos lo apruebe).

## Evidence on Hand

Confirmado como real y defendible en entrevista:
- Centro de Emergencias 911: la indexación de SQL Server, medida en producción, bajó el tiempo de respuesta de 8 a 5 segundos. Esta cifra reemplaza al antiguo "40%", que no debe volver a usarse (ya corregido en el CV 2026).
- SIEV (extracción de videos para Fiscalía y Policía): en producción en 3 meses, con .NET y React, para 100 usuarios.
- Integraciones WCF, SOAP y REST en el 911 y SEMM: un 70% menos de incidentes críticos.
- IA generativa (GitHub Copilot, ChatGPT, Claude Code): al menos un 30% más rápido en entregas e incidencias.
- Mesa de ayuda del proyecto ANCAP: equipo de 13 técnicos, reducción del 25% en los tiempos de resolución y de al menos un 30% en la recurrencia de tickets críticos.
- Coordinación y Gestión de Proyectos (2009–2018): proyectos de infraestructura a nivel nacional para 3 clientes públicos y privados.
- Proyectos nombrables públicamente: Sistema de Denuncias (Ministerio del Interior, 2024), Centro de Emergencias 911 (Ministerio del Interior, 2023), Gestión de Eventos SEMM (2023). También SIEV (Fiscalía y Policía).
- Disponible para incorporarse de inmediato. Su etapa en SONDA como desarrollador terminó en julio de 2026.
- Modalidad: remoto, híbrido o presencial.
- Respuesta a contactos en menos de 24 h hábiles.
- Formación: Analista Programador, Universidad ORT Uruguay (2020–2024, con títulos intermedios de Programador Orientado a Objetos y Programador Web; título en `public/titulo.png`); Analista en Tecnologías de la Información, ORT (2011–2019); Desarrollo Mobile Android, Instituto BIOS (2015); Técnico en Hardware y Software, IAC Computación (2003).
- Stack principal (decidido por Marcos el 2026-12-01): React, TypeScript, C# .NET, ASP.NET Core y SQL Server, más Java, Spring Boot y Angular. La experiencia laboral confirmada es en .NET y React; Java, Spring Boot y Angular están respaldados por formación certificada, así que no se les atribuyen proyectos ni años de uso profesional. Go sigue "en aprendizaje".
- Certificaciones: Especialización Java FullStack Developer, 3 cursos (Coursera · Board Infinity, 1 dic. 2026, coursera.org/verify/specialization/YCO0RKJ589U2; `public/coursera-YCO0RKJ589U2.pdf`). Sus cursos: Fundamentals of Java Programming (15 nov. 2026, coursera.org/verify/84Y1YQKIM0R7; `public/coursera-84Y1YQKIM0R7.pdf`), Frontend for Java Full Stack Development (1 dic. 2026, coursera.org/verify/WE5DFXLDD7UP; `public/coursera-WE5DFXLDD7UP.pdf`) y Data Structures & Backend with Java (20 nov. 2026, coursera.org/verify/1LSRLQI0P4ID; `public/coursera-1LSRLQI0P4ID.pdf`).
- Otras certificaciones: Claude Code: Guía completa para desarrolladores de software (Udemy, oct. 2026, 19 h; `public/UC-cd21aeee-….pdf`); Agile Frameworks: Scrum & Kanban (Udemy, 2024; `public/UC-12a8ec05-….pdf`). El CV menciona además certificaciones en IA Generativa y JavaScript, sin emisor ni copia: no se publican hasta tener esos datos.
- Idiomas: español nativo; inglés con lectura técnica fluida y conversación básica-intermedia (Alianza Cultural Uruguay-Estados Unidos).
- Proyectos propios: Arcade Vault (Next.js + Supabase, en vivo en arcade-valut.vercel.app), API de pagos segura (ASP.NET Core 8) y asistente RAG sobre PDFs (prueba de concepto).
- Foto de perfil: `src/assets/perfil.jpg`.

Servicios: decididos y publicados en https://marcosdev.mrezk84.workers.dev/ (precios, paquetes, condiciones de pago y formulario propio). Esta página solo los enlaza; si cambian allá, no hay nada que sincronizar acá.

Ausencias que no se deben inventar:
- No hay testimonios reales.
- No hay clientes ni cifras más allá de los listados arriba.

## Product Principles

1. **Las preguntas de filtro, respondidas arriba.** Rol, stack, disponibilidad, modalidad, zona horaria y contacto se ven sin hacer scroll.
2. **La trayectoria es el diferencial.** Los 17 años en operación y soporte se presentan como un activo, no como un preámbulo de "dev desde 2022".
3. **Solo hechos medidos.** Cada cifra tiene que poder sostenerse en una entrevista. Se prefieren las medidas reales (segundos, personas) a los porcentajes redondos.
4. **Primero, quien contrata.** Todo en la página apunta al puesto. Quien busca una web o una app tiene un enlace discreto al otro sitio, nunca un bloque de oferta.
5. **El CV y el contacto nunca están a más de un clic.**

## Accessibility & Inclusion

Mantener navegación por teclado, skip link, foco visible, modo oscuro y respeto de `prefers-reduced-motion`. No se estableció un estándar formal más allá de eso.
