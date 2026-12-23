/* ==========================================================================
   CONFIGURACIÓN DE ACCESO (Edita aquí tu usuario y contraseña)
   - IMPORTANTE: Usa una clave exclusiva para MedVault (nunca una personal).
   - Para desactivar el login en el futuro, cambia REQUIRE_LOGIN a false.
   ========================================================================== */
const ACCESS_CONFIG = {
  REQUIRE_LOGIN: true,
  USER: "medvault",
  PASS: "medicina2026"
};

const AUTH_SESSION_KEY = "medvault_auth_ok_v1";

/* ==========================================================================
   MedVault — Motor Clínico (Sin dependencias externas)
   Lee automáticamente temas/catalogo.json y archivos .md en GitHub Pages/Vercel,
   con respaldo integrado si se abre localmente sin servidor.
   ========================================================================== */

const SPECIALTIES = {
  "pediatria": {
    name: "Pediatría",
    desc: "Lactantes, escolares, dosis por peso y urgencias pediátricas.",
    color: "var(--spec-pediatria)",
    bg: "rgba(13, 148, 136, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="5.2" r="2.1"/><path d="M4.2 14.4l.7-4A2.5 2.5 0 0 1 7.4 8.2h.2a2.5 2.5 0 0 1 2.3 1.5l2.1 4.1"/><path d="M6 11.6V20M9 11.6V20M6 15.4h3"/><circle cx="17" cy="11.2" r="1.7"/><path d="M12 13.8l2.2 1.2h3.4a2 2 0 0 1 1.9 1.4l.6 2.2"/><path d="M15.4 15v5M18.2 15v5M15.4 17.6h2.8"/></svg>'
  },
  "neonatologia": {
    name: "Neonatología",
    desc: "Líquidos basales, hipoglicemia, electrolitos y manejo del recién nacido.",
    color: "#D97706",
    bg: "rgba(217, 119, 6, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5.8" r="2.6"/><path d="M8.6 9.4C7.3 10.5 6.8 12.5 7.2 15.2c.5 3.2 2.2 5.8 4.8 5.8s4.3-2.6 4.8-5.8c.4-2.7-.1-4.7-1.4-5.8"/><path d="M7.5 11.4c2.4 2.2 5.3 3.8 8.7 4.7"/><path d="M16.5 11.4c-1.4 1.3-2.9 2.3-4.5 3.1"/><path d="M16.2 16.1c-2.2 2-5.1 3-8.2 3.1"/></svg>'
  },
  "ginecologia": {
    name: "Ginecología",
    desc: "Obstetricia de alto riesgo, emergencias y salud femenina.",
    color: "var(--spec-ginecologia)",
    bg: "rgba(190, 18, 60, 0.11)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 13c-1.1-1.1-1.2-3-.1-4.1 1.1-1.1 2.9-1 4.4.1 1.3.9 2.9 1.4 4.5 1.4s3.2-.5 4.5-1.4c1.5-1.1 3.3-1.2 4.4-.1 1.1 1.1 1 3-.1 4.1"/><path d="M8.5 9.2c2-1.3 5-1.3 7 0"/><path d="M6.8 9.8c1.1 1.8 1.5 4.2 2.4 6.4.4 1 .7 2 .8 3.3h4c.1-1.3.4-2.3.8-3.3.9-2.2 1.3-4.6 2.4-6.4"/><path d="M4.9 12.5c-.4-.7-.2-1.5.4-2 .6-.4 1.5-.3 2.2.3M19.1 12.5c.4-.7.2-1.5-.4-2-.6-.4-1.5-.3-2.2.3"/></svg>'
  },
  "medicina-interna": {
    name: "Medicina Interna",
    desc: "Patología del adulto, escalas de severidad y manejo hospitalario.",
    color: "var(--spec-medicina)",
    bg: "rgba(29, 78, 216, 0.11)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 3.5H6a2 2 0 0 0-2 2v3a5 5 0 0 0 10 0v-3a2 2 0 0 0-2-2h-1.5"/><path d="M9 13.5V16a4.5 4.5 0 0 0 9 0v-1.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="18" cy="12" r="0.7" fill="currentColor" stroke="none"/></svg>'
  },
  "farmacologia": {
    name: "Farmacología",
    desc: "Mecanismos, espectros, posología y efectos adversos clave.",
    color: "var(--spec-farmacologia)",
    bg: "rgba(109, 40, 217, 0.11)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 20.5 20.5 10.5a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>'
  }
};

const FALLBACK_TOPICS = [
  {
    "id": "otitis-media-aguda",
    "title": "Otitis Media Aguda (OMA)",
    "specialty": "pediatria",
    "summary": "Criterios otoscópicos AAP, signos de alarma de mastoiditis y esquema antibiótico pediátrico con dosis.",
    "tags": [
      "ORL Pediátrica",
      "Antibióticos",
      "Urgencias"
    ],
    "updated": "2026-12-21",
    "file": "temas/pediatria/otitis-media-aguda.md",
    "content": "## Definición y Epidemiología\n\nLa **Otitis Media Aguda (OMA)** es la inflamación aguda del oído medio acompañada de efusión (líquido retrotimpánico) y signos o síntomas de infección aguda. Es una de las principales causas de consulta pediátrica y prescripción antibiótica en menores de 5 años, con un pico de incidencia entre los **6 y 24 meses de edad**.\n\n## Etiología\n\nLos patógenos bacterianos más frecuentes suelen colonizar la nasofaringe tras una infección respiratoria alta viral (VSR, rinovirus, influenza):\n\n- **Streptococcus pneumoniae** (30–40%): sigue siendo el agente clásico más virulento y con menor resolución espontánea.\n- **Haemophilus influenzae no tipificable** (25–35%): frecuentemente asociado al *síndrome otitis-conjuntivitis*; alta producción de betalactamasas.\n- **Moraxella catarrhalis** (10–15%): casi el 100% produce betalactamasas, pero tiene alta tasa de resolución espontánea.\n\n## Cuadro Clínico\n\n- **Otalgia aguda** (en lactantes se manifiesta como irritabilidad intensa, llanto inconsolable, rechazo al alimento o llevarse la mano al oído).\n- **Fiebre** (habitualmente > 38 °C, aunque puede estar ausente).\n- **Otorrea aguda** (si existe perforación espontánea de la membrana timpánica, lo que suele aliviar el dolor súbitamente).\n- Antecedente de cuadro catarral de vías aéreas superiores en los 3–5 días previos.\n\n> [!ALARMA]\n> **Signos de Alarma (Derivar a Urgencias):**\n> - Sospecha de **mastoiditis aguda** (eritema, edema retroauricular y desplazamiento del pabellón auricular hacia adelante y abajo).\n> - Rigidez de nuca, somnolencia marcada o signos meníngeos.\n> - Parálisis facial periférica o vértigo intenso (laberintitis).\n> - Lactante menor de 3 meses con fiebre o mal estado general.\n\n## Diagnóstico\n\nEl diagnóstico es **clínico mediante otoscopia** (idealmente neumática). Según los criterios de la Academia Americana de Pediatría (AAP), se confirma con:\n\n1. **Abombamiento moderado a severo** de la membrana timpánica (signo con mayor valor predictivo positivo), O\n2. **Otorrea de inicio agudo** no debida a otitis externa, O\n3. **Abombamiento leve** con inicio reciente (< 48 h) de otalgia intensa o eritema marcado de la membrana timpánica.\n\n> [!PERLA]\n> **Perla Clínica:** El eritema aislado de la membrana timpánica **no diagnostica OMA** (puede verse simplemente por el llanto del niño o fiebre). Busca siempre **abombamiento y pérdida del reflejo luminoso**.\n\n## Tratamiento\n\n### 1. Analgesia (Siempre de primera línea)\nEl control del dolor es prioritario independientemente del uso de antibióticos:\n- **Ibuprofeno:** 10 mg/kg/dosis cada 6–8 h VO (mayores de 6 meses).\n- **Paracetamol:** 10–15 mg/kg/dosis cada 6 h VO.\n\n### 2. Antibioticoterapia vs. Observación (48–72 h)\nSe indica antibiótico inmediato en: menores de 6 meses, enfermedad grave (otalgia severa > 48 h o fiebre ≥ 39 °C), otorrea o OMA bilateral en menores de 2 años.\n\n| Escenario Clínico | Fármaco de Elección | Dosis Pediátrica | Duración |\n| :--- | :--- | :--- | :--- |\n| **Primera línea (sin factores de riesgo)** | **Amoxicilina** | 80–90 mg/kg/día VO c/12 h | 10 días (< 2 años o grave)<br>5–7 días (≥ 2 años leve) |\n| **Antibiótico últimos 30 días, conjuntivitis purulenta o falla a 48–72 h** | **Amoxicilina / Ác. Clavulánico** | 90 mg/kg/día (de amoxicilina) VO c/12 h (proporción 14:1 o 7:1) | 10 días |\n| **Alergia a penicilina (NO anafiláctica)** | **Cefdinir / Cefuroxima** | Cefuroxima: 30 mg/kg/día VO c/12 h | 7–10 días |\n| **Alergia grave (anafilaxia) o intolerancia oral** | **Azitromicina** o **Ceftriaxona** | Ceftriaxona: 50 mg/kg/día IM/IV (1–3 dosis) | 3 días (Ceftriaxona) |\n\n## Seguimiento\n\nReevaluar en **48 a 72 horas** si los síntomas empeoran o no mejoran. La persistencia de líquido en el oído medio (otitis media con efusión) puede durar semanas tras resolver la infección y no requiere nuevos antibióticos si el niño está asintomático."
  },
  {
    "id": "amoxicilina-clavulanico",
    "title": "Amoxicilina / Ácido Clavulánico",
    "specialty": "farmacologia",
    "summary": "Mecanismo de acción, espectro antimicrobiano, dosis altas pediátricas y contraindicaciones clave.",
    "tags": [
      "Betalactámicos",
      "Antimicrobianos",
      "Dosis"
    ],
    "updated": "2026-12-21",
    "file": "temas/farmacologia/amoxicilina-clavulanico.md",
    "content": "## Clasificación y Mecanismo de Acción\n\nCombinación de una **aminopenicilina semisintética** (*amoxicilina*) con un **inhibidor suicida de betalactamasas** (*ácido clavulánico*).\n\n- **Amoxicilina:** Inhibe la síntesis de la pared celular bacteriana al unirse a las proteínas fijadoras de penicilina (PBP), provocando lisis osmótica (**efecto bactericida**).\n- **Ácido clavulánico:** Se une de forma irreversible a las enzimas betalactamasas (especialmente las de *H. influenzae*, *M. catarrhalis*, *S. aureus* meticilino-sensible y anaerobios), protegiendo a la amoxicilina de su degradación.\n\n## Espectro Antimicrobiano\n\n- **Gram positivos:** *Streptococcus pneumoniae*, *S. pyogenes*, *Enterococcus faecalis*, *Staphylococcus aureus* sensible a meticilina (MSSA).\n- **Gram negativos:** *Haemophilus influenzae*, *Moraxella catarrhalis*, *E. coli* y *Klebsiella* comunitarias no BLEE.\n- **Anaerobios:** *Bacteroides spp.*, *Peptostreptococcus*, flora mixta oral (ideal en mordeduras y abscesos odontogénicos).\n\n> [!PERLA]\n> **Perla Clínica:** El ácido clavulánico **NO aumenta la actividad frente a *S. pneumoniae* resistente a penicilina** (cuya resistencia se debe a alteración de las PBP, no a betalactamasas). Para cubrir neumococo resistente en OMA o sinusitis, lo que funciona es subir la dosis de amoxicilina a **80–90 mg/kg/día**.\n\n## Indicaciones Principales\n\n1. **Otitis Media Aguda** con falla terapéutica, uso reciente de betalactámicos o síndrome otitis-conjuntivitis.\n2. **Rinosinusitis bacteriana aguda** en niños y adultos con factores de riesgo.\n3. **Mordeduras de animales o humanos** (profilaxis y tratamiento de primera línea).\n4. **Infecciones odontogénicas** y celulitis faciales.\n5. **Exacerbación de EPOC** y **Neumonía Adquirida en la Comunidad** en pacientes con comorbilidades (asociado a macrólido o doxiciclina).\n\n## Posología y Presentaciones\n\n| Población / Indicación | Dosis Recomendada | Intervalo | Notas Clave |\n| :--- | :--- | :--- | :--- |\n| **Pediatría (dosis estándar)** | 45 mg/kg/día (base amoxicilina) | Cada 12 h | Usar formulaciones 7:1 (400/57 mg) |\n| **Pediatría (dosis alta: OMA / NAC)** | **80–90 mg/kg/día** (base amoxicilina) | Cada 12 h | **Máximo ácido clavulánico: 10 mg/kg/día** para evitar diarrea severa |\n| **Adultos (infección moderada)** | 875 / 125 mg VO | Cada 12 h | Tomar al inicio de las comidas |\n| **Adultos (dosis alta / neumococo)** | 2000 / 125 mg (liberación prolongada) | Cada 12 h | 5–7 días en NAC / sinusitis |\n\n## Efectos Adversos y Contraindicaciones\n\n- **Gastrointestinales (los más frecuentes):** Diarrea, náuseas y dolor abdominal (causados principalmente por el ácido clavulánico). Administrar **junto con alimentos** mejora la tolerancia y la absorción del clavulanato.\n- **Reacciones cutáneas:** Rash maculopapular (muy frecuente si se administra por error en mononucleosis infecciosa por VEB).\n- **Hepatotoxicidad:** Colestasis o hepatitis colestásica (rara, suele aparecer semanas después del tratamiento en adultos mayores).\n\n> [!ALARMA]\n> **Contraindicaciones Absolutas:**\n> - Antecedente de **anafilaxia**, angioedema o síndrome de Stevens-Johnson por penicilinas.\n> - Historia previa de **ictericia colestásica o disfunción hepática** asociada a amoxicilina/clavulánico."
  },
  {
    "id": "preeclampsia",
    "title": "Preeclampsia y Crisis Hipertensiva",
    "specialty": "ginecologia",
    "summary": "Criterios diagnósticos y de severidad ACOG, esquema de sulfato de magnesio y manejo de crisis hipertensiva.",
    "tags": [
      "Obstetricia",
      "Emergencias",
      "HTA"
    ],
    "updated": "2026-12-21",
    "file": "temas/ginecologia/preeclampsia.md",
    "content": "## Definición y Criterios Diagnósticos\n\nLa **Preeclampsia** es un trastorno hipertensivo del embarazo que aparece después de las **20 semanas de gestación** (o en el posparto) en una mujer previamente normotensa.\n\nSe diagnostica con **Hipertensión Arterial** (PAS ≥ 140 mmHg y/o PAD ≥ 90 mmHg en dos tomas separadas por al menos 4 horas) **MÁS** uno de los siguientes:\n\n- **Proteinuria significativa:** ≥ 300 mg en orina de 24 horas, relación proteína/creatinina ≥ 0.3 mg/dL, o tira reactiva ≥ 2+.\n- **En ausencia de proteinuria**, hipertensión de nueva aparición con cualquiera de los **criterios de severidad** (daño a órgano blanco).\n\n## Criterios de Severidad\n\n| Sistema / Órgano | Criterio de Severidad (ACOG) |\n| :--- | :--- |\n| **Presión Arterial** | PAS ≥ **160 mmHg** o PAD ≥ **110 mmHg** (confirmada en minutos para iniciar terapia rápida) |\n| **Hematológico** | Trombocitopenia (**plaquetas < 100,000 /µL**) |\n| **Hepático** | Transaminasas (AST/ALT) ≥ **2 veces** el límite superior normal, o dolor severo persistente en CSD/epigastrio |\n| **Renal** | Creatinina sérica > **1.1 mg/dL** o duplicación de la creatinina basal |\n| **Pulmonar** | **Edema agudo de pulmón** |\n| **Neurológico / Visual** | Cefalea intensa refractaria a analgésicos, escotomas, fotopsias o visión borrosa |\n\n> [!ALARMA]\n> **Signos de Alarma (Emergencia Obstétrica):**\n> - Cefalea en casco/occipital que no cede, fosfenos, acúfenos o hiperreflexia con clonus (inminencia de **Eclampsia**).\n> - Dolor en epigastrio o hipocondrio derecho (signo de Chaussier — sospechar **Síndrome HELLP** o hematoma subcapsular hepático).\n> - Sangrado vaginal con hipertonía uterina (desprendimiento prematuro de placenta).\n\n## Manejo Farmacológico\n\n### 1. Prevención de Eclampsia (Sulfato de Magnesio)\nIndicado en toda paciente con **preeclampsia con criterios de severidad** (Esquema de Zuspan IV):\n- **Dosis de impregnación:** 4 g IV diluidos, pasar en 20 minutos.\n- **Dosis de mantenimiento:** 1 g/hora IV en infusión continua hasta **24 horas posparto**.\n- **Vigilancia clínica obligatoria:** Reflejo rotuliano presente, frecuencia respiratoria > 12–16 rpm y diuresis ≥ 30 mL/hora.\n- **Antídoto en intoxicación:** **Gluconato de calcio al 10%** (1 g = 10 mL IV lento en 3–5 minutos).\n\n### 2. Antihipertensivos en Crisis (PA ≥ 160/110 mmHg)\nObjetivo: reducir la PA de forma controlada a **140–150 / 90–100 mmHg** en los primeros 30–60 minutos.\n\n| Fármaco | Dosis Inicial | Repetición / Dosis Máxima | Precaución Clave |\n| :--- | :--- | :--- | :--- |\n| **Labetalol IV** | 20 mg IV en 2 min | 40 mg → 80 mg → 80 mg c/10 min (Máx. 300 mg) | Evitar en asma bronquial o bradicardia |\n| **Nifedipino VO** | 10 mg VO (NO sublingual) | Repetir 10–20 mg c/20 min (Máx. 50–60 mg) | Puede causar cefalea y taquicardia refleja |\n| **Hidralazina IV** | 5 mg IV lento | 5–10 mg c/20 min (Máx. 20–30 mg) | Mayor riesgo de hipotensión materna |\n\n> [!PERLA]\n> **Perla Clínica:** El **único tratamiento definitivo** de la preeclampsia es la finalización del embarazo (alumbramiento de la placenta). En preeclampsia **sin** criterios de severidad se finaliza a las **37 semanas**; **con** criterios de severidad a las **34 semanas** (o antes si hay inestabilidad materna o fetal).\n\n## Prevención en Pacientes de Alto Riesgo\n\n- **Ácido Acetilsalicílico (Aspirina):** 81–150 mg VO cada noche, iniciando entre las **12 y 16 semanas** hasta las 36 semanas en pacientes con factores de alto riesgo (preeclampsia previa, HTA crónica, diabetes, nefropatía, LES, embarazo múltiple)."
  },
  {
    "id": "neumonia-nac",
    "title": "Neumonía Adquirida en la Comunidad (NAC)",
    "specialty": "medicina-interna",
    "summary": "Estratificación con CURB-65, criterios de UCI y esquemas empíricos ambulatorios y hospitalarios.",
    "tags": [
      "Neumología",
      "Infectología",
      "CURB-65"
    ],
    "updated": "2026-12-21",
    "file": "temas/medicina-interna/neumonia-nac.md",
    "content": "## Definición y Etiología\n\nLa **Neumonía Adquirida en la Comunidad (NAC)** es una infección aguda del parénquima pulmonar adquirida fuera del ámbito hospitalario (o en las primeras 48 horas de ingreso).\n\n- **Típicos:** *Streptococcus pneumoniae* (agente más frecuente en todos los grupos), *Haemophilus influenzae*, *Staphylococcus aureus* (posinfluenza).\n- **Atípicos:** *Mycoplasma pneumoniae*, *Chlamydophila pneumoniae*, *Legionella pneumophila* (cuadros más graves, hiponatremia y diarrea).\n- **Virus:** Influenza, SARS-CoV-2, VSR.\n\n## Diagnóstico\n\nCombina clínica compatible (fiebre, tos productiva o seca, disnea, dolor pleurítico, crepitantes o síndrome de condensación) **MÁS** un **infiltrado pulmonar nuevo** en la radiografía de tórax (estándar de oro) o ecografía pulmonar.\n\n## Estratificación de Riesgo: Escala CURB-65\n\nAsigna **1 punto** por cada criterio presente para decidir el sitio de manejo:\n\n| Letra | Criterio Clínico / Laboratorio | Puntos |\n| :--- | :--- | :---: |\n| **C** | **Confusión** mental de nueva aparición | 1 |\n| **U** | **Urea** > 42 mg/dL (o BUN > 19 mg/dL) | 1 |\n| **R** | **Respiración:** Frecuencia respiratoria ≥ 30 rpm | 1 |\n| **B** | **Blood pressure:** PAS < 90 mmHg o PAD ≤ 60 mmHg | 1 |\n| **65** | Edad ≥ **65 años** | 1 |\n\n- **0–1 puntos:** Manejo **ambulatorio** (mortalidad < 3%).\n- **2 puntos:** Considerar **hospitalización** en sala general o vigilancia estrecha.\n- **≥ 3 puntos:** **Hospitalización** y valorar ingreso a **UCI** (especialmente con 4–5 puntos).\n\n> [!ALARMA]\n> **Criterios Mayores de UCI (IDSA/ATS — basta 1 criterio):**\n> - **Choque séptico** con necesidad de vasopresores.\n> - **Insuficiencia respiratoria** que requiera ventilación mecánica invasiva.\n\n## Tratamiento Empírico (Guías IDSA/ATS)\n\n| Escenario Clínico | Esquema de Primera Línea | Alternativa |\n| :--- | :--- | :--- |\n| **Ambulatorio SANO** (sin comorbilidades ni ATB en 3 meses) | **Amoxicilina** 1 g VO c/8 h<br>*(o Doxiciclina 100 mg VO c/12 h)* | Macrólido (Azitromicina 500 mg día 1, luego 250 mg/día) si resistencia local < 25% |\n| **Ambulatorio con COMORBILIDADES** (EPOC, DM, IC, IRC, hepatopatía) | **Amoxicilina/Clavulánico** 875/125 mg c/12 h **+** **Azitromicina** o **Doxiciclina** | Fluoroquinolona respiratoria en monoterapia (**Levofloxacino** 750 mg/día VO) |\n| **Hospitalizado (Sala General)** | **Ceftriaxona** 1–2 g IV c/24 h **+** **Azitromicina** 500 mg IV/VO c/24 h | **Levofloxacino** 750 mg IV/VO c/24 h en monoterapia |\n| **Hospitalizado en UCI** | **Ceftriaxona** 2 g IV c/24 h **+** **Azitromicina** o **Levofloxacino** | Añadir cobertura para MRSA (Vancomicina/Linezolid) o *Pseudomonas* (Piperacilina-tazobactam / Cefepime) solo si hay factores de riesgo |\n\n> [!PERLA]\n> **Perla Clínica:** La duración estándar del tratamiento en NAC no complicada es de **5 días**, siempre que el paciente esté afebril al menos 48 horas y clínicamente estable. No es necesario repetir la radiografía de tórax al alta si la evolución clínica es favorable."
  }
];

const DRAFTS_KEY = "medvault_local_drafts_v1";
const THEME_KEY = "medvault_theme_v1";

const state = {
  topics: [],
  activeFilter: "all",
  searchQuery: "",
  currentTopicId: null,
  editingTopicId: null,
  loadedFromFiles: false
};

/* ---------- Safe Storage Helpers ---------- */
function getLocalDrafts() {
  try {
    return JSON.parse(localStorage.getItem(DRAFTS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveLocalDrafts(drafts) {
  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch {}
}

/* ---------- Markdown Parser (Zero Dependencies) ---------- */
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "tema";
}

function formatInline(text) {
  let s = escapeHtml(text);
  // Allow safe <br> inside table cells
  s = s.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s;
}

function parseMarkdown(md) {
  const lines = (md || "").replace(/\r\n/g, "\n").split("\n");
  let html = "";
  const toc = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Headings
    const h2 = trimmed.match(/^##\s+(.+)/);
    if (h2) {
      const title = h2[1].trim();
      const id = "sec-" + slugify(title) + "-" + toc.length;
      toc.push({ id, title });
      html += `<h2 id="${id}">${formatInline(title)}</h2>`;
      i++;
      continue;
    }

    const h3 = trimmed.match(/^###\s+(.+)/);
    if (h3) {
      html += `<h3>${formatInline(h3[1].trim())}</h3>`;
      i++;
      continue;
    }

    // Callout / Blockquote
    if (trimmed.startsWith(">")) {
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      let type = "pearl";
      if (bqLines[0] && bqLines[0].includes("[!ALARMA]")) {
        type = "alarm";
        bqLines.shift();
      } else if (bqLines[0] && bqLines[0].includes("[!PERLA]")) {
        type = "pearl";
        bqLines.shift();
      }
      const inner = parseCalloutInner(bqLines);
      html += `<div class="callout callout-${type}">${inner}</div>`;
      continue;
    }

    // Table
    if (trimmed.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().match(/^\|?[\s:\-|]+\|$/)) {
      const headerCells = splitTableRow(trimmed);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i].trim()));
        i++;
      }
      let tHtml = `<div class="table-wrap"><table><thead><tr>`;
      headerCells.forEach(c => { tHtml += `<th>${formatInline(c)}</th>`; });
      tHtml += `</tr></thead><tbody>`;
      rows.forEach(r => {
        tHtml += `<tr>`;
        headerCells.forEach((_, idx) => {
          tHtml += `<td>${formatInline(r[idx] || "")}</td>`;
        });
        tHtml += `</tr>`;
      });
      tHtml += `</tbody></table></div>`;
      html += tHtml;
      continue;
    }

    // Unordered list
    if (trimmed.match(/^[-*]\s+/)) {
      html += "<ul>";
      while (i < lines.length && lines[i].trim().match(/^[-*]\s+/)) {
        const item = lines[i].trim().replace(/^[-*]\s+/, "");
        html += `<li>${formatInline(item)}</li>`;
        i++;
      }
      html += "</ul>";
      continue;
    }

    // Ordered list
    if (trimmed.match(/^\d+\.\s+/)) {
      html += "<ol>";
      while (i < lines.length && lines[i].trim().match(/^\d+\.\s+/)) {
        const item = lines[i].trim().replace(/^\d+\.\s+/, "");
        html += `<li>${formatInline(item)}</li>`;
        i++;
      }
      html += "</ol>";
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().match(/^[-*]\s+/) &&
      !lines[i].trim().match(/^\d+\.\s+/)
    ) {
      para.push(lines[i].trim());
      i++;
    }
    html += `<p>${formatInline(para.join(" "))}</p>`;
  }

  return { html, toc };
}

function splitTableRow(row) {
  return row.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
}

function parseCalloutInner(bqLines) {
  let out = "";
  let inList = false;
  bqLines.forEach(l => {
    const t = l.trim();
    if (!t) return;
    if (t.match(/^[-*]\s+/)) {
      if (!inList) { out += "<ul>"; inList = true; }
      out += `<li>${formatInline(t.replace(/^[-*]\s+/, ""))}</li>`;
    } else {
      if (inList) { out += "</ul>"; inList = false; }
      out += `<p>${formatInline(t)}</p>`;
    }
  });
  if (inList) out += "</ul>";
  return out;
}

/* ---------- Data Loading (Live .md files + Local Drafts) ---------- */
async function loadAllTopics() {
  let baseTopics = [];
  try {
    const res = await fetch("temas/catalogo.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Catalogo no disponible");
    const catalog = await res.json();
    const fetched = await Promise.all(
      catalog.map(async item => {
        try {
          const mdRes = await fetch(item.file, { cache: "no-store" });
          const content = mdRes.ok ? await mdRes.text() : "";
          return { ...item, content, isDraft: false };
        } catch {
          const fb = FALLBACK_TOPICS.find(t => t.id === item.id);
          return { ...item, content: fb ? fb.content : "", isDraft: false };
        }
      })
    );
    baseTopics = fetched;
    state.loadedFromFiles = true;
  } catch {
    baseTopics = FALLBACK_TOPICS.map(t => ({ ...t, isDraft: false }));
    state.loadedFromFiles = false;
  }

  // Merge local drafts from browser
  const drafts = getLocalDrafts();
  const mergedMap = new Map();
  baseTopics.forEach(t => mergedMap.set(t.id, t));
  Object.values(drafts).forEach(d => {
    mergedMap.set(d.id, { ...d, isDraft: true });
  });

  state.topics = Array.from(mergedMap.values());
  updateStorageBadge();
}

function updateStorageBadge() {
  const badge = document.getElementById("storageBadge");
  if (!badge) return;
  badge.textContent = state.loadedFromFiles
    ? "Conectado a archivos .md"
    : "Modo vista local integrada";
}

/* ---------- Theme Management ---------- */
function initTheme() {
  let saved = "light";
  try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch {}
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
  const icon = theme === "dark" ? "☀" : "☾";
  const label = theme === "dark" ? "Modo claro" : "Modo oscuro";
  ["themeIcon", "authThemeIcon"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = icon;
  });
  ["themeLabel", "authThemeLabel"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = label;
  });
}

/* ---------- Views & Navigation ---------- */
function showView(viewId) {
  ["homeView", "readerView", "editorView"].forEach(id => {
    document.getElementById(id).classList.toggle("active", id === viewId);
  });
  document.getElementById("navHomeBtn").classList.toggle("active", viewId === "homeView");
  closeMobileSidebar();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderSidebar() {
  const nav = document.getElementById("sidebarNav");
  const q = (document.getElementById("sidebarSearch").value || "").toLowerCase().trim();
  nav.innerHTML = "";

  Object.entries(SPECIALTIES).forEach(([key, spec]) => {
    const items = state.topics.filter(t => {
      if (t.specialty !== key) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        (t.tags || []).some(tag => tag.toLowerCase().includes(q))
      );
    });

    const group = document.createElement("div");
    group.className = "nav-group";

    const header = document.createElement("div");
    header.className = "nav-group-title";
    header.innerHTML = `<span><span class="nav-dot" style="background:${spec.color}"></span>${spec.name}</span><span>${items.length}</span>`;
    group.appendChild(header);

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.style.cssText = "padding:4px 14px;font-size:0.8rem;color:var(--text-soft);";
      empty.textContent = q ? "Sin coincidencias" : "Sin temas aún";
      group.appendChild(empty);
    } else {
      items.forEach(t => {
        const btn = document.createElement("button");
        btn.className = "nav-item" + (state.currentTopicId === t.id && document.getElementById("readerView").classList.contains("active") ? " active" : "");
        btn.textContent = t.title;
        btn.addEventListener("click", () => openTopic(t.id));
        group.appendChild(btn);
      });
    }

    nav.appendChild(group);
  });
}

function renderHome() {
  document.getElementById("totalTopicsBadge").textContent = `${state.topics.length} temas`;

  // Specialty cards
  const specGrid = document.getElementById("specialtyGrid");
  specGrid.innerHTML = "";
  Object.entries(SPECIALTIES).forEach(([key, spec]) => {
    const count = state.topics.filter(t => t.specialty === key).length;
    const card = document.createElement("button");
    card.className = "spec-card";
    card.style.borderTopColor = spec.color;
    card.innerHTML = `
      <div class="spec-card-top">
        <span class="spec-icon" style="background:${spec.bg};color:${spec.color}">${spec.icon}</span>
        <span class="count-pill" style="background:${spec.bg};color:${spec.color}">${count} ${count === 1 ? "tema" : "temas"}</span>
      </div>
      <h3>${spec.name}</h3>
      <p>${spec.desc}</p>
    `;
    card.addEventListener("click", () => {
      state.activeFilter = key;
      renderFilterPills();
      renderTopicsGrid();
      document.getElementById("topicsGrid").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    specGrid.appendChild(card);
  });

  renderFilterPills();
  renderTopicsGrid();
}

function renderFilterPills() {
  const container = document.getElementById("filterPills");
  container.innerHTML = "";
  const allBtn = document.createElement("button");
  allBtn.className = "filter-pill" + (state.activeFilter === "all" ? " active" : "");
  allBtn.textContent = "Todas";
  allBtn.addEventListener("click", () => {
    state.activeFilter = "all";
    renderFilterPills();
    renderTopicsGrid();
  });
  container.appendChild(allBtn);

  Object.entries(SPECIALTIES).forEach(([key, spec]) => {
    const btn = document.createElement("button");
    btn.className = "filter-pill" + (state.activeFilter === key ? " active" : "");
    btn.textContent = spec.name;
    btn.addEventListener("click", () => {
      state.activeFilter = key;
      renderFilterPills();
      renderTopicsGrid();
    });
    container.appendChild(btn);
  });
}

function renderTopicsGrid() {
  const grid = document.getElementById("topicsGrid");
  grid.innerHTML = "";
  const q = state.searchQuery.toLowerCase().trim();

  const filtered = state.topics.filter(t => {
    const matchSpec = state.activeFilter === "all" || t.specialty === state.activeFilter;
    if (!matchSpec) return false;
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      (t.summary || "").toLowerCase().includes(q) ||
      (t.content || "").toLowerCase().includes(q) ||
      (t.tags || []).some(tag => tag.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No se encontraron temas con ese filtro. Prueba otra palabra o crea un tema nuevo.</div>`;
    return;
  }

  filtered.forEach(t => {
    const spec = SPECIALTIES[t.specialty] || SPECIALTIES["pediatria"];
    const card = document.createElement("article");
    card.className = "topic-card";
    card.innerHTML = `
      <span class="spec-badge" style="background:${spec.bg};color:${spec.color}">${spec.name}</span>
      <h3>${escapeHtml(t.title)}</h3>
      <p>${escapeHtml(t.summary || "Abrir ficha clínica completa.")}</p>
      <div class="tag-row">
        ${(t.tags || []).map(tag => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("")}
      </div>
    `;
    card.addEventListener("click", () => openTopic(t.id));
    grid.appendChild(card);
  });
}

function openHome() {
  state.currentTopicId = null;
  document.getElementById("topbarBreadcrumb").innerHTML = `<strong>MedVault</strong> / Inicio`;
  showView("homeView");
  renderHome();
  renderSidebar();
  if (location.hash) history.replaceState(null, "", location.pathname);
}

function openTopic(id) {
  const topic = state.topics.find(t => t.id === id);
  if (!topic) return openHome();

  state.currentTopicId = id;
  const spec = SPECIALTIES[topic.specialty] || SPECIALTIES["pediatria"];
  document.getElementById("topbarBreadcrumb").innerHTML = `${spec.name} / <strong>${escapeHtml(topic.title)}</strong>`;

  const badge = document.getElementById("articleSpecialtyBadge");
  badge.textContent = spec.name;
  badge.style.background = spec.bg;
  badge.style.color = spec.color;

  document.getElementById("articleUpdated").textContent = topic.updated ? `Actualizado: ${topic.updated}` : "";
  document.getElementById("articleTitle").textContent = topic.title;
  document.getElementById("articleSummary").textContent = topic.summary || "";
  document.getElementById("draftIndicator").classList.toggle("hidden", !topic.isDraft);

  const tagsEl = document.getElementById("articleTags");
  tagsEl.innerHTML = (topic.tags || []).map(tag => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("");

  const parsed = parseMarkdown(topic.content);
  document.getElementById("articleContent").innerHTML = parsed.html;

  const tocList = document.getElementById("tocList");
  tocList.innerHTML = "";
  parsed.toc.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + item.id;
    a.textContent = item.title;
    li.appendChild(a);
    tocList.appendChild(li);
  });

  showView("readerView");
  renderSidebar();
  location.hash = "tema/" + id;
}

/* ---------- Editor ---------- */
const CLINICAL_TEMPLATE = `## Definición y Epidemiología

Breve definición clínica y datos epidemiológicos clave.

## Etiología

- **Agente principal:** Descripción breve.
- **Otros agentes:** Descripción breve.

## Cuadro Clínico

- Síntoma cardinal 1.
- Síntoma cardinal 2.

> [!ALARMA]
> **Signos de Alarma:**
> - Signo crítico 1 que requiere derivación inmediata.
> - Signo crítico 2.

## Diagnóstico

Criterios clínicos, escalas y exámenes complementarios clave.

> [!PERLA]
> **Perla Clínica:** Dato fundamental que siempre debes recordar en la guardia.

## Tratamiento

| Escenario | Fármaco | Dosis | Duración |
| :--- | :--- | :--- | :--- |
| **Primera línea** | Fármaco A | Dosis exacta | 7 días |
| **Alternativa** | Fármaco B | Dosis exacta | 7 días |
`;

function openEditor(topicId = null) {
  state.editingTopicId = topicId;
  const existing = topicId ? state.topics.find(t => t.id === topicId) : null;

  document.getElementById("editorHeading").textContent = existing ? "Editar Tema" : "Nuevo Tema Clínico";
  document.getElementById("edTitle").value = existing ? existing.title : "";
  document.getElementById("edSpecialty").value = existing ? existing.specialty : "pediatria";
  document.getElementById("edTags").value = existing ? (existing.tags || []).join(", ") : "";
  document.getElementById("edSummary").value = existing ? (existing.summary || "") : "";
  document.getElementById("edBody").value = existing ? existing.content : CLINICAL_TEMPLATE;

  document.getElementById("topbarBreadcrumb").innerHTML = `<strong>Editor</strong> / ${existing ? escapeHtml(existing.title) : "Nuevo tema"}`;
  showView("editorView");
  updateEditorPreview();
}

function updateEditorPreview() {
  const body = document.getElementById("edBody").value;
  document.getElementById("edPreview").innerHTML = parseMarkdown(body).html;
  const title = document.getElementById("edTitle").value.trim() || "mi-tema";
  const spec = document.getElementById("edSpecialty").value;
  document.getElementById("hintFilePath").textContent = `temas/${spec}/${slugify(title)}.md`;
}

function buildTopicFromEditor() {
  const title = document.getElementById("edTitle").value.trim();
  if (!title) {
    showToast("Escribe un título para el tema primero.");
    return null;
  }
  const specialty = document.getElementById("edSpecialty").value;
  const id = state.editingTopicId || slugify(title);
  const summary = document.getElementById("edSummary").value.trim();
  const tags = document.getElementById("edTags").value
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  const content = document.getElementById("edBody").value.trim();
  const today = new Date().toISOString().slice(0, 10);

  return {
    id,
    title,
    specialty,
    summary,
    tags,
    updated: today,
    file: `temas/${specialty}/${id}.md`,
    content,
    isDraft: true
  };
}

function applyToolbarAction(action) {
  const ta = document.getElementById("edBody");
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const sel = ta.value.slice(start, end);
  let replacement = "";

  switch (action) {
    case "h2":
      replacement = `\n## ${sel || "Título de Sección"}\n`;
      break;
    case "h3":
      replacement = `\n### ${sel || "Subtítulo"}\n`;
      break;
    case "bold":
      replacement = `**${sel || "texto en negrita"}**`;
      break;
    case "italic":
      replacement = `*${sel || "texto en cursiva"}*`;
      break;
    case "list":
      replacement = `\n- ${sel || "Elemento 1"}\n- Elemento 2\n`;
      break;
    case "numlist":
      replacement = `\n1. ${sel || "Paso 1"}\n2. Paso 2\n`;
      break;
    case "table":
      replacement = `\n| Fármaco | Dosis | Observaciones |\n| :--- | :--- | :--- |\n| **Ejemplo** | 500 mg c/8 h | Nota clínica |\n`;
      break;
    case "alarma":
      replacement = `\n> [!ALARMA]\n> **Signos de Alarma:**\n> - ${sel || "Describe el signo de alarma aquí."}\n`;
      break;
    case "perla":
      replacement = `\n> [!PERLA]\n> **Perla Clínica:** ${sel || "Dato clave para recordar rápido."}\n`;
      break;
    case "template":
      if (ta.value.trim() && !confirm("¿Insertar la plantilla clínica al final del texto actual?")) return;
      replacement = (ta.value.trim() ? "\n\n" : "") + CLINICAL_TEMPLATE;
      break;
  }

  ta.setRangeText(replacement, start, end, "end");
  ta.focus();
  updateEditorPreview();
}

function triggerDownload(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function saveDraftToMemory() {
  const topic = buildTopicFromEditor();
  if (!topic) return null;

  const idx = state.topics.findIndex(t => t.id === topic.id);
  if (idx >= 0) state.topics[idx] = topic;
  else state.topics.push(topic);

  const drafts = getLocalDrafts();
  drafts[topic.id] = topic;
  saveLocalDrafts(drafts);

  return topic;
}

/* ---------- Mobile Sidebar & Toast ---------- */
function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("open");
}

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("open");
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

/* ---------- Event Wiring ---------- */
function wireEvents() {
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme");
    applyTheme(curr === "dark" ? "light" : "dark");
  });

  document.getElementById("brandBtn").addEventListener("click", openHome);
  document.getElementById("navHomeBtn").addEventListener("click", openHome);
  document.getElementById("backHomeBtn").addEventListener("click", openHome);
  document.getElementById("newTopicBtn").addEventListener("click", () => openEditor(null));
  document.getElementById("editCurrentTopicBtn").addEventListener("click", () => openEditor(state.currentTopicId));

  document.getElementById("openSidebarBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("sidebarSearch").addEventListener("input", renderSidebar);
  document.getElementById("homeSearchInput").addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderTopicsGrid();
  });

  // Editor events
  ["edBody", "edTitle", "edSpecialty"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateEditorPreview);
    document.getElementById(id).addEventListener("change", updateEditorPreview);
  });

  document.querySelectorAll(".toolbar button[data-action]").forEach(btn => {
    btn.addEventListener("click", () => applyToolbarAction(btn.dataset.action));
  });

  document.getElementById("cancelEditorBtn").addEventListener("click", () => {
    if (state.editingTopicId) openTopic(state.editingTopicId);
    else openHome();
  });

  document.getElementById("saveLocalBtn").addEventListener("click", () => {
    const topic = saveDraftToMemory();
    if (!topic) return;
    showToast("Borrador guardado en este navegador.");
    openTopic(topic.id);
  });

  document.getElementById("downloadMdBtn").addEventListener("click", () => {
    const topic = saveDraftToMemory();
    if (!topic) return;
    triggerDownload(`${topic.id}.md`, topic.content + "\n", "text/markdown;charset=utf-8");
    showToast(`Descargado ${topic.id}.md — súbelo a temas/${topic.specialty}/`);
  });

  document.getElementById("downloadCatalogBtn").addEventListener("click", () => {
    const topic = saveDraftToMemory();
    if (!topic) return;
    const cleanCatalog = state.topics.map(t => ({
      id: t.id,
      title: t.title,
      specialty: t.specialty,
      summary: t.summary || "",
      tags: t.tags || [],
      updated: t.updated || new Date().toISOString().slice(0, 10),
      file: t.file || `temas/${t.specialty}/${t.id}.md`
    }));
    triggerDownload("catalogo.json", JSON.stringify(cleanCatalog, null, 2) + "\n", "application/json;charset=utf-8");
    showToast("Descargado catalogo.json — reemplaza temas/catalogo.json en GitHub.");
  });

  window.addEventListener("hashchange", () => {
    const match = location.hash.match(/^#tema\/(.+)$/);
    if (match) openTopic(match[1]);
    else if (!location.hash) openHome();
  });
}

/* ---------- Auth & Boot ---------- */
let appBooted = false;

function isAuthenticated() {
  if (!ACCESS_CONFIG.REQUIRE_LOGIN) return true;
  try {
    return (
      sessionStorage.getItem(AUTH_SESSION_KEY) === "1" ||
      localStorage.getItem(AUTH_SESSION_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function setAuthenticated(remember) {
  try {
    sessionStorage.setItem(AUTH_SESSION_KEY, "1");
    if (remember) localStorage.setItem(AUTH_SESSION_KEY, "1");
    else localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {}
}

function logoutSession() {
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {}
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("authGate").classList.remove("hidden");
  document.getElementById("authPass").value = "";
  document.getElementById("authError").classList.add("hidden");
  document.getElementById("authUser").focus();
}

async function enterApp() {
  document.getElementById("authGate").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");

  if (!ACCESS_CONFIG.REQUIRE_LOGIN) {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) logoutBtn.classList.add("hidden");
  }

  if (!appBooted) {
    wireEvents();
    appBooted = true;
  }

  await loadAllTopics();
  renderSidebar();

  const match = location.hash.match(/^#tema\/(.+)$/);
  if (match && state.topics.some(t => t.id === match[1])) {
    openTopic(match[1]);
  } else {
    openHome();
  }
}

function wireAuthEvents() {
  const authThemeBtn = document.getElementById("authThemeBtn");
  if (authThemeBtn) {
    authThemeBtn.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme");
      applyTheme(curr === "dark" ? "light" : "dark");
    });
  }

  const togglePassBtn = document.getElementById("togglePassBtn");
  const passInput = document.getElementById("authPass");
  if (togglePassBtn && passInput) {
    togglePassBtn.addEventListener("click", () => {
      const showing = passInput.type === "text";
      passInput.type = showing ? "password" : "text";
      togglePassBtn.textContent = showing ? "👁" : "🙈";
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutSession);
  }

  const form = document.getElementById("authForm");
  const errBox = document.getElementById("authError");
  const card = document.getElementById("authCard");

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const userVal = document.getElementById("authUser").value.trim();
    const passVal = document.getElementById("authPass").value;
    const remember = document.getElementById("authRemember").checked;

    if (userVal === ACCESS_CONFIG.USER && passVal === ACCESS_CONFIG.PASS) {
      errBox.classList.add("hidden");
      setAuthenticated(remember);
      await enterApp();
    } else {
      errBox.classList.remove("hidden");
      card.classList.remove("auth-shake");
      void card.offsetWidth;
      card.classList.add("auth-shake");
      document.getElementById("authPass").select();
    }
  });
}

async function init() {
  initTheme();
  wireAuthEvents();

  if (isAuthenticated()) {
    await enterApp();
  } else {
    document.getElementById("authGate").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
    const u = document.getElementById("authUser");
    if (u) u.focus();
  }
}

document.addEventListener("DOMContentLoaded", init);
