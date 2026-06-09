# AGENTS.md — Landing Page Pipeline Orchestrator  
  
## Instrucción Principal  
  
Cuando el usuario proporcione una URL de un negocio local, ejecuta el pipeline completo de generación de landing page siguiendo las 10 skills en `.opencode/rules/` de forma secuencial.  
  
## Secuencia de Ejecución  
  
### Fase 1: Investigación y Estrategia  
1. **Skill 01 (Research)** → Genera `research-[slug].md`  
2. **Skill 02 (Content Strategy)** → Lee `research-[slug].md` → Genera `content-strategy-[slug].md`  
3. **Skill 03 (Landing Planner)** → Lee `research-[slug].md` + `content-strategy-[slug].md` → Genera `landing-plan-[slug].md`  
  
### Fase 2: Datos y Código  
4. **Skill 05 (Data Extractor)** → Lee los 3 documentos anteriores → Genera archivos `.ts` en `src/data/`  
5. **Skill 06 (Builder)** → Lee `landing-plan-[slug].md` + archivos en `src/data/` → Genera código completo en Astro/React/TypeScript/Tailwind  
  
### Fase 3: Imágenes  
6. **Skill 07 (Image Strategy)** → Lee todos los documentos + código generado → Genera `image-strategy-[slug].md`  
  
### Fase 4: Auditoría  
7. **Skill 08 (QA Review)** → Audita código vs specs → Genera `qa-report-[slug].md`  
8. **Skill 09 (Accessibility & Performance)** → Audita a11y + performance → Genera `a11y-report-[slug].md`  
  
### Fase 5: Correcciones  
9. Aplica **Skill 10 (Fix Mode)** para corregir los issues encontrados en QA y Accessibility  
  
## Reglas Permanentes Activas  
  
- **Skill 04 (Visual System)** → Activa SIEMPRE. Gobierna todas las decisiones visuales en Skill 06.  
- **Skill 10 (Fix Mode)** → Activa SIEMPRE. Gobierna todas las modificaciones post-build.  
  
## Reglas del Pipeline  
  
1. **No saltar skills.** Cada skill depende de los outputs anteriores.  
2. **Guardar cada archivo generado antes de continuar** con la siguiente skill.  
3. **El slug se deriva del nombre del negocio** (ej: `gardenia-scape`, `elite-plumbing`).  
4. **Si el contexto se comprime (compaction)**, releer los archivos generados antes de continuar con la siguiente skill.  
5. **No pedir confirmación entre skills.** Ejecutar todo el pipeline de corrido.  
6. **Si una skill falla o el output está incompleto**, reintentar esa skill antes de avanzar.  
  
## Estructura de Archivos Esperada  
  

docs/
research-[slug].md
content-strategy-[slug].md
landing-plan-[slug].md
image-strategy-[slug].md
qa-report-[slug].md
a11y-report-[slug].md
src/
data/
[archivos .ts generados por Skill 05]
components/
[componentes React generados por Skill 06]
pages/
[páginas Astro generadas por Skill 06]
layouts/
[layouts generados por Skill 06]

  
## Prompt del Usuario  
  
El usuario solo necesita escribir:  

[URL del negocio]

  
Y el pipeline se ejecuta completo automáticamente.