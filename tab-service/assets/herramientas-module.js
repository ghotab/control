const HER_STORAGE_BUCKET = "herramientas-evidencias"
const HER_STORAGE_DRAFT_KEY = "tab_service_draft_herramientas_v1"
const herramientasMemoria = {
  solicitudFoto: null,
  audBorradores: null,
}

function herramientasLeerBorradores() {
  try {
    if (typeof sessionStorage === "undefined") return {}
    const raw = sessionStorage.getItem(HER_STORAGE_DRAFT_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function herramientasGuardarBorradorClave(clave, valor) {
  try {
    if (typeof sessionStorage === "undefined") return
    const actual = herramientasLeerBorradores()
    if (valor === undefined || valor === null) {
      delete actual[clave]
    } else {
      actual[clave] = valor
    }
    sessionStorage.setItem(HER_STORAGE_DRAFT_KEY, JSON.stringify(actual))
  } catch { }
}

function herramientasLimpiarBorradorSolicitar() {
  herramientasLiberarFoto(herramientasMemoria.solicitudFoto)
  herramientasMemoria.solicitudFoto = null
  herramientasGuardarBorradorClave("solicitar", null)
  herramientasGuardarBorradorClave("modalSolicitarAbierto", false)
}

function herramientasLimpiarBorradorFicha() {
  herramientasGuardarBorradorClave("ficha", null)
  herramientasGuardarBorradorClave("modalFichaInv", { abierto: false, item: null })
}

function herramientasLimpiarBorradorRevision() {
  herramientasGuardarBorradorClave("revision", null)
  herramientasGuardarBorradorClave("modalRevision", null)
}

function herramientasLimpiarBorradorDespacho() {
  herramientasGuardarBorradorClave("despacho", null)
  herramientasGuardarBorradorClave("modalDespacho", null)
}

const HER_CATEGORIAS = ["Eléctrica", "Manual", "Juego/Kit", "Seguridad"]
const HER_TIPOS_CONTROL = [
  { value: "SERIADO", label: "SERIADO — Control individual por número de serie" },
  { value: "KIT", label: "KIT — Juego / maletín con conteo de piezas" },
  { value: "GRANEL", label: "GRANEL — Herramienta manual o equipo por cantidad" },
]
const HER_ESTATUS_INVENTARIO = ["Activo", "Dañado", "Extraviado", "Baja"]
const HER_ESTADOS_KIT = ["Completo", "Incompleto"]
const HER_MOTIVOS_SOLICITUD = [
  "No tiene / Dotación",
  "Daño / Falla",
  "Extravío",
  "Kit incompleto",
  "Otro",
]
const HER_MOTIVOS_CON_AFECTADA = ["Daño / Falla", "Extravío", "Kit incompleto"]
const HER_MOTIVOS_FOTO_OBLIGATORIA = ["Daño / Falla", "Kit incompleto"]

const HER_ESTATUS_FLUJO = [
  "Pendiente por Confirmar",
  "Pendiente por Autorizar",
  "En Proceso",
  "En ruta al solicitante",
  "Entregado e Inventariado",
  "Rechazada",
]

const HER_RESOLUCIONES_ANTERIOR = [
  "No aplica",
  "Baja por desgaste",
  "Paso a cobro",
  "En reparación",
]

const HER_ESTATUS_AUDITORIA = ["OK", "Incompleto", "Dañado", "Faltante"]

function herramientasInyectarEstilos() {
  if (typeof document === "undefined") return
  let style = document.getElementById("herramientas-module-styles")
  if (!style) {
    style = document.createElement("style")
    style.id = "herramientas-module-styles"
    document.head.appendChild(style)
  }
  style.textContent = `
    .her-page {
      display: flex;
      flex-direction: column;
      gap: 1.35rem;
      padding: 0.35rem 0 2.75rem 0;
      color: var(--color-text);
    }
    .her-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem 1.5rem;
    }
    .her-header-info {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      min-width: 240px;
      flex: 1 1 320px;
    }
    .her-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
    }
    .her-title {
      font-family: var(--font-display);
      font-size: 1.375rem;
      font-weight: 700;
      line-height: 1.25;
      color: var(--color-text);
      margin: 0;
    }
    .her-subtitle {
      font-size: 0.9rem;
      line-height: 1.5;
      color: var(--color-text-muted);
      margin: 0;
    }
    .her-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
    }
    .her-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      min-height: 2.6rem;
      padding: 0.58rem 1.05rem;
      border-radius: 0.65rem;
      font-size: 0.86rem;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
      border: 1px solid var(--color-border);
      background: var(--color-card);
      color: var(--color-text);
    }
    .her-btn:hover:not(:disabled) {
      background: #f1f4f8;
      border-color: #cfd5df;
    }
    .her-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }
    .her-btn-sm {
      min-height: 2.05rem;
      padding: 0.35rem 0.72rem;
      font-size: 0.78rem;
      border-radius: 0.52rem;
    }
    .her-btn-primary {
      background: var(--color-teal);
      border-color: var(--color-teal);
      color: #ffffff;
      padding: 0.62rem 1.2rem;
      box-shadow: 0 3px 10px rgba(15, 158, 142, 0.22);
    }
    .her-btn-primary:hover:not(:disabled) {
      background: #0c8779;
      border-color: #0c8779;
    }
    .her-btn-navy {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: #ffffff;
    }
    .her-btn-navy:hover:not(:disabled) {
      background: var(--color-navy-light);
      border-color: var(--color-navy-light);
    }
    .her-btn-danger {
      background: var(--color-danger-bg);
      border-color: rgba(214, 59, 59, 0.35);
      color: #991b1b;
    }
    .her-btn-danger:hover:not(:disabled) {
      background: #fee2e2;
      border-color: var(--color-danger);
    }
    .her-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
    }
    .her-segmented {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 0.3rem;
      padding: 0.3rem;
      border-radius: 0.75rem;
      background: #e8ecf2;
    }
    .her-tab-btn {
      padding: 0.55rem 1.1rem;
      border-radius: 0.55rem;
      font-size: 0.86rem;
      font-weight: 600;
      line-height: 1.25;
      color: #4b5563;
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
    }
    .her-tab-btn:hover {
      color: var(--color-text);
    }
    .her-tab-btn.is-active {
      background: var(--color-navy);
      color: #ffffff;
      box-shadow: 0 1px 3px rgba(11, 18, 32, 0.18);
    }
    .her-badge-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.35rem;
      height: 1.35rem;
      padding: 0 0.38rem;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 700;
      background: #d97706;
      color: #ffffff;
    }
    .her-card {
      background: var(--color-card);
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
      padding: 1.25rem 1.4rem;
      box-shadow: 0 1px 3px rgba(11, 18, 32, 0.04);
    }
    .her-filtros-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
      gap: 1rem 1.1rem;
    }
    .her-field {
      display: flex;
      flex-direction: column;
      gap: 0.42rem;
      min-width: 0;
    }
    .her-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: #374151;
      line-height: 1.3;
    }
    .her-hint {
      font-size: 0.76rem;
      color: var(--color-text-muted);
      line-height: 1.45;
      margin: 0;
    }
    .her-input,
    .her-select,
    .her-textarea {
      width: 100%;
      min-height: 2.62rem;
      padding: 0.58rem 0.88rem;
      border-radius: 0.6rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
      font-size: 0.875rem;
      line-height: 1.4;
      color: var(--color-text);
      outline: none;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .her-textarea {
      min-height: 4.3rem;
      padding: 0.68rem 0.88rem;
      resize: vertical;
    }
    .her-input:focus,
    .her-select:focus,
    .her-textarea:focus {
      border-color: var(--color-teal);
      box-shadow: 0 0 0 3px rgba(15, 158, 142, 0.14);
    }
    .her-input[readonly],
    .her-select:disabled {
      background: #f5f7fa;
      color: var(--color-text);
    }
    .her-filter-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-top: 1.05rem;
      padding-top: 0.95rem;
      border-top: 1px solid var(--color-border);
    }
    .her-chip-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.55rem;
    }
    .her-filter-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.42rem;
      padding: 0.42rem 0.9rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      background: #f8fafc;
      color: #475569;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .her-filter-chip:hover {
      border-color: #cbd5e1;
      background: #f1f5f9;
    }
    .her-filter-chip.is-active {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: #ffffff;
    }
    .her-filter-chip.is-amber {
      background: var(--color-amber-bg);
      border-color: #f59e0b;
      color: #92400e;
    }
    .her-filter-chip.is-danger {
      background: var(--color-danger-bg);
      border-color: var(--color-danger);
      color: #991b1b;
    }
    .her-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.32rem;
      padding: 0.26rem 0.68rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.25;
      white-space: nowrap;
    }
    .her-banner {
      border-radius: 0.8rem;
      padding: 0.95rem 1.15rem;
      font-size: 0.85rem;
      line-height: 1.5;
      border: 1px solid var(--color-border);
      background: #f8fafc;
    }
    .her-banner-teal {
      background: var(--color-teal-bg);
      border-color: rgba(15, 158, 142, 0.35);
      color: #085c52;
    }
    .her-banner-amber {
      background: var(--color-amber-bg);
      border-color: rgba(217, 119, 6, 0.35);
      color: #92400e;
    }
    .her-banner-danger {
      background: var(--color-danger-bg);
      border-color: rgba(214, 59, 59, 0.35);
      color: #991b1b;
    }
    .her-banner-blue {
      background: #eff6ff;
      border-color: #bfdbfe;
      color: #1e40af;
    }
    .her-transit-box {
      background: linear-gradient(135deg, #f0fdfa 0%, #eff6ff 100%);
      border: 1.5px solid #0f9e8e;
      border-radius: 0.95rem;
      padding: 1.15rem 1.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.95rem;
      box-shadow: 0 6px 18px rgba(15, 158, 142, 0.09);
    }
    .her-transit-item {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 0.8rem;
      padding: 0.95rem 1.15rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.9rem 1.2rem;
    }
    .her-table-wrap {
      background: var(--color-card);
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
      overflow-x: auto;
      box-shadow: 0 1px 3px rgba(11, 18, 32, 0.04);
    }
    .her-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      min-width: 820px;
    }
    .her-table th {
      padding: 0.9rem 1.05rem;
      font-size: 0.74rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
      background: #f8fafc;
      border-bottom: 1px solid var(--color-border);
      white-space: nowrap;
    }
    .her-table td {
      padding: 0.92rem 1.05rem;
      font-size: 0.84rem;
      line-height: 1.42;
      border-bottom: 1px solid var(--color-border);
      vertical-align: top;
    }
    .her-table tbody tr:last-child td {
      border-bottom: none;
    }
    .her-table tbody tr:hover {
      background: #fafbfd;
    }
    .her-empty {
      padding: 2.6rem 1.5rem !important;
      text-align: center;
      color: var(--color-text-muted);
      font-size: 0.9rem;
    }
    .her-link-btn {
      background: transparent;
      border: none;
      padding: 0.15rem 0.25rem;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-teal);
      cursor: pointer;
      text-decoration: underline;
      text-underline-offset: 2px;
    }
    .her-link-btn:hover {
      color: #09695e;
    }
    .her-backdrop {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(11, 18, 32, 0.56);
      backdrop-filter: blur(2px);
    }
    .her-dialog {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 62;
      width: min(95vw, 44rem);
      max-height: 92vh;
      overflow-y: auto;
      background: var(--color-card);
      border-radius: 1rem;
      border: 1px solid var(--color-border);
      padding: 1.45rem 1.6rem;
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.38);
    }
    .her-dialog-lg {
      width: min(96vw, 52rem);
    }
    .her-modal-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: 0.85rem;
      border-bottom: 1px solid var(--color-border);
    }
    .her-modal-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 0.75rem;
      padding-top: 0.95rem;
      border-top: 1px solid var(--color-border);
    }
    .her-two-col {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.95rem;
    }
    @media (min-width: 580px) {
      .her-two-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    .her-three-col {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.95rem;
    }
    @media (min-width: 680px) {
      .her-three-col { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    .her-section-box {
      background: #f8fafc;
      border: 1px solid var(--color-border);
      border-radius: 0.82rem;
      padding: 1.05rem 1.2rem;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }
    .her-section-title {
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
      margin: 0;
    }
    .her-photo-box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.95rem;
      padding: 0.8rem;
      border-radius: 0.75rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
    }
    .her-photo-thumb {
      width: 96px;
      height: 74px;
      object-fit: cover;
      border-radius: 0.5rem;
      border: 1px solid var(--color-border);
      background: #0b1220;
    }
    .her-camera-label {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.55rem;
      padding: 0.75rem 1.15rem;
      border-radius: 0.7rem;
      border: 1.5px dashed #0f9e8e;
      background: #f0fdfa;
      color: #085c52;
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .her-camera-label:hover {
      background: #ccfbf1;
    }
    .her-legal-doc {
      background: #fffdf7;
      border: 1px solid #e2d9c5;
      border-radius: 0.8rem;
      padding: 1.1rem 1.25rem;
      font-size: 0.83rem;
      line-height: 1.58;
      color: #1f2937;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .her-sig-wrap {
      border: 2px dashed #94a3b8;
      border-radius: 0.8rem;
      background: #ffffff;
      overflow: hidden;
      position: relative;
    }
    .her-sig-canvas {
      width: 100%;
      height: 200px;
      display: block;
      touch-action: none;
      cursor: crosshair;
      background: #ffffff;
    }
    .her-audit-choices {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }
    .her-audit-btn {
      padding: 0.36rem 0.68rem;
      border-radius: 0.5rem;
      border: 1.5px solid var(--color-border);
      background: #ffffff;
      font-size: 0.76rem;
      font-weight: 600;
      color: #475569;
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .her-audit-btn.is-ok {
      border-color: var(--color-teal);
      background: var(--color-teal-bg);
      color: #085c52;
    }
    .her-audit-btn.is-incompleto {
      border-color: #f59e0b;
      background: var(--color-amber-bg);
      color: #92400e;
    }
    .her-audit-btn.is-danado {
      border-color: #ea580c;
      background: #ffedd5;
      color: #9a3412;
    }
    .her-audit-btn.is-faltante {
      border-color: var(--color-danger);
      background: var(--color-danger-bg);
      color: #991b1b;
    }
  `
}

function herramientasNormalizar(valor) {
  return String(valor ?? "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

function herramientasFormatearFecha(iso) {
  if (!iso) return "—"
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function herramientasTamanoKb(bytes) {
  return `${Math.max(1, Math.round(Number(bytes ?? 0) / 1024))} KB`
}

function herramientasPeriodoDefault() {
  const ahora = new Date()
  return `${ahora.getFullYear()}-12`
}

function herramientasInputLocalNow() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

// Compresión en cliente HTML5 Canvas (~800px máx., JPEG calidad ~0.5 -> ~40-70 KB)
async function herramientasComprimirImagen(archivo) {
  if (!archivo || !String(archivo.type || "").startsWith("image/")) {
    throw new Error("Selecciona un archivo de imagen válido.")
  }

  let fuente = null
  let tempUrl = null
  let anchoOrig = 0
  let altoOrig = 0

  try {
    if (typeof createImageBitmap === "function") {
      fuente = await createImageBitmap(archivo)
      anchoOrig = fuente.width
      altoOrig = fuente.height
    } else {
      tempUrl = URL.createObjectURL(archivo)
      fuente = await new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = () => reject(new Error("No se pudo decodificar la fotografía."))
        img.src = tempUrl
      })
      anchoOrig = fuente.naturalWidth || fuente.width
      altoOrig = fuente.naturalHeight || fuente.height
    }

    const maxLado = 800
    let ancho = anchoOrig
    let alto = altoOrig
    if (ancho > maxLado || alto > maxLado) {
      if (ancho >= alto) {
        alto = Math.max(1, Math.round((alto * maxLado) / ancho))
        ancho = maxLado
      } else {
        ancho = Math.max(1, Math.round((ancho * maxLado) / alto))
        alto = maxLado
      }
    }

    const canvas = document.createElement("canvas")
    canvas.width = ancho
    canvas.height = alto
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) throw new Error("El navegador no pudo inicializar el compresor gráfico.")

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, ancho, alto)
    ctx.drawImage(fuente, 0, 0, ancho, alto)

    if (fuente && typeof fuente.close === "function") {
      try { fuente.close() } catch { }
    }

    const codificar = (calidad) =>
      new Promise((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("No se pudo comprimir la fotografía."))),
          "image/jpeg",
          calidad
        )
      })

    let blob = await codificar(0.5)
    if (blob.size > 78 * 1024) {
      blob = await codificar(0.4)
    }

    canvas.width = 0
    canvas.height = 0

    const previewUrl = URL.createObjectURL(blob)
    const ahorroPct = archivo.size > blob.size
      ? Math.round(((archivo.size - blob.size) / archivo.size) * 100)
      : 0

    return {
      blob,
      previewUrl,
      bytesOriginal: archivo.size,
      bytesFinal: blob.size,
      ahorroPct,
      ancho,
      alto,
      rutaSubida: null,
    }
  } finally {
    if (tempUrl) {
      try { URL.revokeObjectURL(tempUrl) } catch { }
    }
  }
}

function herramientasLiberarFoto(fotoObj) {
  if (fotoObj?.previewUrl) {
    try { URL.revokeObjectURL(fotoObj.previewUrl) } catch { }
  }
}

function herramientasGenerarRutaStorage(carpeta, base, prefijo) {
  const ahora = new Date()
  const yyyy = ahora.getFullYear()
  const mm = String(ahora.getMonth() + 1).padStart(2, "0")
  const rand = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).slice(2, 10)
  const baseSegura = String(base || "BASE").replace(/[^A-Z0-9_-]/gi, "").toUpperCase() || "BASE"
  const prefSeguro = String(prefijo || "DOC").replace(/[^A-Z0-9_-]/gi, "").toUpperCase() || "DOC"
  return `${carpeta}/${baseSegura}/${yyyy}-${mm}/${prefSeguro}_${Date.now()}_${rand}.jpg`
}

async function herramientasSubirBlobStorage(blob, rutaDestino) {
  const { error } = await H.storage
    .from(HER_STORAGE_BUCKET)
    .upload(rutaDestino, blob, {
      contentType: "image/jpeg",
      cacheControl: "31536000",
      upsert: false,
    })
  if (error) {
    throw new Error(`No se pudo subir archivo a Storage (${error.message}). Verifica tu conexión e inténtalo de nuevo.`)
  }
  return rutaDestino
}

async function herramientasObtenerUrlFirmada(ruta) {
  if (!ruta) return null
  if (/^(https?:|blob:|data:)/i.test(ruta)) return ruta
  const { data, error } = await H.storage
    .from(HER_STORAGE_BUCKET)
    .createSignedUrl(ruta, 3600)
  if (error) throw error
  return data?.signedUrl || null
}

function herramientasEstiloEstatusInventario(estatus) {
  switch (estatus) {
    case "Activo":
      return { background: "var(--color-teal-bg)", color: "#085c52" }
    case "Dañado":
      return { background: "var(--color-amber-bg)", color: "#92400e" }
    case "Extraviado":
      return { background: "var(--color-danger-bg)", color: "#991b1b" }
    case "Baja":
      return { background: "#e5e7eb", color: "#374151" }
    default:
      return { background: "#f1f5f9", color: "#475569" }
  }
}

function herramientasEstiloEstatusFlujo(estatus) {
  switch (estatus) {
    case "Pendiente por Confirmar":
      return { background: "var(--color-amber-bg)", color: "#92400e" }
    case "Pendiente por Autorizar":
      return { background: "#ede9fe", color: "#5b21b6" }
    case "En Proceso":
      return { background: "#dbeafe", color: "#1d4ed8" }
    case "En ruta al solicitante":
      return { background: "#ccfbf1", color: "#0f766e" }
    case "Entregado e Inventariado":
      return { background: "var(--color-teal-bg)", color: "#085c52" }
    case "Rechazada":
      return { background: "var(--color-danger-bg)", color: "#991b1b" }
    default:
      return { background: "#f1f5f9", color: "#475569" }
  }
}

function herramientasDescribirMarcaModelo(marca, modelo) {
  const partes = [marca, modelo].map((x) => String(x ?? "").trim()).filter(Boolean)
  return partes.length > 0 ? partes.join(" · ") : ""
}

const HER_SERIES_COMODIN = new Set([
  "SN", "S/N", "S-N", "S.N.", "S.N", "SIN SERIE", "SINSERIE", "SIN NUMERO", "SIN NÚMERO",
  "ND", "N/D", "N-D", "NO DISPONIBLE",
  "NA", "N/A", "N-A", "NO APLICA", "NO TIENE", "NO VISIBLE", "SIN ETIQUETA",
  "ILEGIBLE", "BORRADO", "BORRADA",
  "GENERICO", "GENÉRICO", "GENERICA", "GENÉRICA",
  "PENDIENTE", "NINGUNO", "NINGUNA",
  "-", "--", "---", "X", "XX", "XXX",
])

function herramientasLimpiarSerie(valor) {
  const limpia = String(valor ?? "").trim().toUpperCase()
  if (!limpia) return null
  if (HER_SERIES_COMODIN.has(limpia) || /^0+$/.test(limpia)) return null
  return limpia
}

function herramientasTraducirErrorGuardado(err, serieCapturada) {
  const msg = String(err?.message || err || "")
  if (msg.includes("idx_tbl_inv_herr_serie_activa_unica") || err?.code === "23505") {
    const serieLimpia = herramientasLimpiarSerie(serieCapturada)
    if (serieLimpia) {
      return `El número de serie «${serieLimpia}» ya está registrado en otra herramienta activa. Verifica que no sea duplicado, o marca «Sin serie visible / Genérico» si no cuenta con serie única.`
    }
    return "Ya existe un registro activo con ese identificador único."
  }
  return msg || "No se pudo guardar el registro."
}

function HerramientasIconoCamara({ size = 16 }) {
  return (0, U.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      (0, U.jsx)("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
      (0, U.jsx)("circle", { cx: "12", cy: "13", r: "3" }),
    ],
  })
}

function HerramientasIconoPluma({ size = 16 }) {
  return (0, U.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      (0, U.jsx)("path", { d: "M12 20h9" }),
      (0, U.jsx)("path", { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" }),
    ],
  })
}

function HerramientasBloqueFoto({
  titulo,
  ayuda,
  obligatoria,
  foto,
  comprimiendo,
  onSeleccionar,
  onQuitar,
}) {
  return (0, U.jsxs)("div", {
    className: "her-section-box",
    children: [
      (0, U.jsxs)("div", {
        style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" },
        children: [
          (0, U.jsx)("span", { className: "her-label", children: titulo }),
          (0, U.jsx)("span", {
            className: "her-pill",
            style: foto?.blob
              ? { background: "var(--color-teal-bg)", color: "#085c52" }
              : obligatoria
                ? { background: "var(--color-amber-bg)", color: "#92400e" }
                : { background: "#e2e8f0", color: "#475569" },
            children: foto?.blob
              ? `Optimizada · ${herramientasTamanoKb(foto.bytesFinal)}`
              : obligatoria
                ? "Evidencia obligatoria"
                : "Opcional",
          }),
        ],
      }),
      ayuda && (0, U.jsx)("p", { className: "her-hint", children: ayuda }),
      comprimiendo
        ? (0, U.jsx)("div", {
          className: "her-banner her-banner-blue",
          children: "Comprimiendo imagen en tu dispositivo (~800px JPEG) para ahorrar datos móviles…",
        })
        : foto?.blob
          ? (0, U.jsxs)("div", {
            className: "her-photo-box",
            children: [
              (0, U.jsx)("img", { src: foto.previewUrl, alt: titulo, className: "her-photo-thumb" }),
              (0, U.jsxs)("div", {
                style: { flex: "1 1 180px", display: "flex", flexDirection: "column", gap: "0.3rem" },
                children: [
                  (0, U.jsx)("span", { style: { fontSize: "0.83rem", fontWeight: 700, color: "#085c52" }, children: "Fotografía lista" }),
                  (0, U.jsx)("span", {
                    className: "her-hint tabular",
                    children: `${foto.ancho}×${foto.alto}px · ${herramientasTamanoKb(foto.bytesFinal)}${foto.ahorroPct > 0 ? ` (${foto.ahorroPct}% menos datos)` : ""}`,
                  }),
                  (0, U.jsxs)("div", {
                    style: { display: "flex", gap: "0.8rem", marginTop: "0.2rem" },
                    children: [
                      (0, U.jsxs)("label", {
                        className: "her-link-btn",
                        children: [
                          "Reemplazar foto",
                          (0, U.jsx)("input", {
                            type: "file",
                            accept: "image/*",
                            capture: "environment",
                            style: { display: "none" },
                            onChange: (e) => {
                              const f = e.target.files?.[0]
                              e.target.value = ""
                              if (f) onSeleccionar(f)
                            },
                          }),
                        ],
                      }),
                      onQuitar && (0, U.jsx)("button", {
                        type: "button",
                        onClick: onQuitar,
                        className: "her-link-btn",
                        style: { color: "var(--color-danger)" },
                        children: "Quitar",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
          : (0, U.jsxs)("label", {
            className: "her-camera-label",
            children: [
              (0, U.jsx)(HerramientasIconoCamara, { size: 18 }),
              "Tomar o adjuntar fotografía",
              (0, U.jsx)("input", {
                type: "file",
                accept: "image/*",
                capture: "environment",
                style: { display: "none" },
                onChange: (e) => {
                  const f = e.target.files?.[0]
                  e.target.value = ""
                  if (f) onSeleccionar(f)
                },
              }),
            ],
          }),
    ],
  })
}

// Pad táctil de firma digital (dedo, stylus o mouse) exportable como JPEG comprimido (~12-20 KB)
function HerramientasPadFirma({ firmanteNombre, onCambioEstado, padRef }) {
  const canvasRef = S.useRef(null)
  const dibujandoRef = S.useRef(false)
  const ultimoPuntoRef = S.useRef({ x: 0, y: 0 })
  const trazosRef = S.useRef(0)

  const inicializarLienzo = S.useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = 640
    canvas.height = 240
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = "#cbd5e1"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(40, 192)
    ctx.lineTo(600, 192)
    ctx.stroke()
    ctx.fillStyle = "#94a3b8"
    ctx.font = "12px Inter, sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("Firma aquí con tu dedo o cursor sobre la línea", 320, 214)
    trazosRef.current = 0
    onCambioEstado?.(false)
  }, [onCambioEstado])

  S.useEffect(() => {
    inicializarLienzo()
  }, [inicializarLienzo])

  function obtenerCoordenadas(evento) {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const escalaX = canvas.width / rect.width
    const escalaY = canvas.height / rect.height
    return {
      x: (evento.clientX - rect.left) * escalaX,
      y: (evento.clientY - rect.top) * escalaY,
    }
  }

  function iniciarTrazo(e) {
    e.preventDefault()
    const canvas = canvasRef.current
    if (!canvas) return
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId) } catch { }
    }
    dibujandoRef.current = true
    const pt = obtenerCoordenadas(e)
    ultimoPuntoRef.current = pt
    const ctx = canvas.getContext("2d")
    ctx.strokeStyle = "#0b1220"
    ctx.lineWidth = 2.6
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(pt.x, pt.y)
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1)
    ctx.stroke()
    trazosRef.current += 1
    if (trazosRef.current >= 2) onCambioEstado?.(true)
  }

  function moverTrazo(e) {
    if (!dibujandoRef.current) return
    e.preventDefault()
    const canvas = canvasRef.current
    if (!canvas) return
    const pt = obtenerCoordenadas(e)
    const ctx = canvas.getContext("2d")
    ctx.strokeStyle = "#0b1220"
    ctx.lineWidth = 2.6
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(ultimoPuntoRef.current.x, ultimoPuntoRef.current.y)
    ctx.lineTo(pt.x, pt.y)
    ctx.stroke()
    ultimoPuntoRef.current = pt
    trazosRef.current += 1
    if (trazosRef.current >= 3) onCambioEstado?.(true)
  }

  function terminarTrazo(e) {
    if (!dibujandoRef.current) return
    dibujandoRef.current = false
    const canvas = canvasRef.current
    if (canvas?.releasePointerCapture) {
      try { canvas.releasePointerCapture(e.pointerId) } catch { }
    }
    if (trazosRef.current >= 2) onCambioEstado?.(true)
  }

  S.useImperativeHandle(padRef, () => ({
    limpiar: inicializarLienzo,
    exportarBlob: async () => {
      const canvas = canvasRef.current
      if (!canvas || trazosRef.current < 2) {
        throw new Error("Traza tu firma en el recuadro antes de confirmar.")
      }
      // Estampar sello de tiempo discreto en copia para preservar el lienzo
      const copia = document.createElement("canvas")
      copia.width = canvas.width
      copia.height = canvas.height
      const ctx = copia.getContext("2d", { alpha: false })
      ctx.drawImage(canvas, 0, 0)
      ctx.fillStyle = "#475569"
      ctx.font = "11px Inter, sans-serif"
      ctx.textAlign = "right"
      const sello = `${firmanteNombre || "Colaborador"} · ${herramientasFormatearFecha(new Date().toISOString())}`
      ctx.fillText(sello, copia.width - 14, 18)

      const blob = await new Promise((resolve, reject) => {
        copia.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("No se pudo generar la imagen de la firma."))),
          "image/jpeg",
          0.62
        )
      })
      copia.width = 0
      copia.height = 0
      return blob
    },
  }), [inicializarLienzo, firmanteNombre])

  return (0, U.jsxs)("div", {
    style: { display: "flex", flexDirection: "column", gap: "0.5rem" },
    children: [
      (0, U.jsxs)("div", {
        style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" },
        children: [
          (0, U.jsx)("span", { className: "her-label", children: "Firma autógrafa digital del responsable receptor" }),
          (0, U.jsx)("button", {
            type: "button",
            onClick: inicializarLienzo,
            className: "her-link-btn",
            children: "Limpiar recuadro",
          }),
        ],
      }),
      (0, U.jsx)("div", {
        className: "her-sig-wrap",
        children: (0, U.jsx)("canvas", {
          ref: canvasRef,
          className: "her-sig-canvas",
          onPointerDown: iniciarTrazo,
          onPointerMove: moverTrazo,
          onPointerUp: terminarTrazo,
          onPointerCancel: terminarTrazo,
        }),
      }),
    ],
  })
}

// Modal: Solicitar Herramienta
function HerramientasModalSolicitar({
  abierto,
  onCerrar,
  onCreada,
  usuario,
  esJefatura,
  basesAutorizadas,
  opcionesBases,
  catalogoActivo,
  inventario,
  modoDemoSinSesion,
}) {
  const baseDefault = String(usuario?.Base || basesAutorizadas?.[0] || "TOCC").trim().toUpperCase()
  const [baseSolicitante, setBaseSolicitante] = S.useState(baseDefault)
  const [motivo, setMotivo] = S.useState("No tiene / Dotación")
  const [herramientaAfectadaId, setHerramientaAfectadaId] = S.useState("")
  const [modoEspecial, setModoEspecial] = S.useState(false)
  const [busquedaCat, setBusquedaCat] = S.useState("")
  const [catalogoId, setCatalogoId] = S.useState("")
  const [herramientaSugerida, setHerramientaSugerida] = S.useState("")
  const [cantidad, setCantidad] = S.useState(1)
  const [descripcionMotivo, setDescripcionMotivo] = S.useState("")
  const [foto, setFoto] = S.useState(null)
  const [comprimiendo, setComprimiendo] = S.useState(false)
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  const fotoRef = S.useRef(null)
  const prevAbiertoSolRef = S.useRef(false)
  const hidratadoSolRef = S.useRef(false)
  S.useEffect(() => { fotoRef.current = foto }, [foto])

  S.useEffect(() => {
    const recienAbierto = abierto && !prevAbiertoSolRef.current
    prevAbiertoSolRef.current = abierto
    if (!abierto) {
      hidratadoSolRef.current = false
      return undefined
    }
    if (!recienAbierto) return undefined

    const borrador = herramientasLeerBorradores().solicitar
    if (borrador) {
      setBaseSolicitante(borrador.baseSolicitante || baseDefault)
      setMotivo(borrador.motivo || "No tiene / Dotación")
      setHerramientaAfectadaId(borrador.herramientaAfectadaId || "")
      setModoEspecial(Boolean(borrador.modoEspecial))
      setBusquedaCat(borrador.busquedaCat || "")
      setCatalogoId(borrador.catalogoId || "")
      setHerramientaSugerida(borrador.herramientaSugerida || "")
      setCantidad(borrador.cantidad || 1)
      setDescripcionMotivo(borrador.descripcionMotivo || "")
      setFoto(herramientasMemoria.solicitudFoto || null)
    } else {
      setBaseSolicitante(baseDefault)
      setMotivo("No tiene / Dotación")
      setHerramientaAfectadaId("")
      setModoEspecial(false)
      setBusquedaCat("")
      setCatalogoId("")
      setHerramientaSugerida("")
      setCantidad(1)
      setDescripcionMotivo("")
      setFoto(null)
    }
    setComprimiendo(false)
    setGuardando(false)
    setError("")
    hidratadoSolRef.current = true
    return undefined
  }, [abierto, baseDefault])

  S.useEffect(() => {
    if (!abierto || !hidratadoSolRef.current) return
    herramientasMemoria.solicitudFoto = foto
    herramientasGuardarBorradorClave("solicitar", {
      baseSolicitante,
      motivo,
      herramientaAfectadaId,
      modoEspecial,
      busquedaCat,
      catalogoId,
      herramientaSugerida,
      cantidad,
      descripcionMotivo,
    })
  }, [
    abierto,
    baseSolicitante,
    motivo,
    herramientaAfectadaId,
    modoEspecial,
    busquedaCat,
    catalogoId,
    herramientaSugerida,
    cantidad,
    descripcionMotivo,
    foto,
  ])

  const requiereAfectada = HER_MOTIVOS_CON_AFECTADA.includes(motivo)
  const requiereFoto = HER_MOTIVOS_FOTO_OBLIGATORIA.includes(motivo)

  const inventarioBase = S.useMemo(() => {
    return inventario.filter((i) => i.base_operativa === baseSolicitante && i.estatus !== "Baja")
  }, [inventario, baseSolicitante])

  const catalogoFiltrado = S.useMemo(() => {
    const q = herramientasNormalizar(busquedaCat)
    if (!q) return catalogoActivo
    return catalogoActivo.filter((c) => herramientasNormalizar(`${c.nombre} ${c.categoria} ${c.tipo_control}`).includes(q))
  }, [catalogoActivo, busquedaCat])

  const conceptoSeleccionado = S.useMemo(
    () => catalogoActivo.find((c) => c.id === catalogoId) || null,
    [catalogoActivo, catalogoId]
  )

  const nivel = herramientasNormalizar(usuario?.Nivel)
  const baseInfo = opcionesBases.find((b) => b.clave === baseSolicitante)
  const saltaCoordinador = ["coordinador", "jefe", "gerente"].includes(nivel) || baseInfo?.tiene_coordinador === false

  if (!abierto) return null

  async function manejarFoto(archivo) {
    setError("")
    setComprimiendo(true)
    try {
      const opt = await herramientasComprimirImagen(archivo)
      herramientasLiberarFoto(fotoRef.current)
      setFoto(opt)
    } catch (err) {
      setError(err?.message || "No se pudo comprimir la fotografía.")
    } finally {
      setComprimiendo(false)
    }
  }

  function elegirHerramientaAfectada(idInv) {
    setHerramientaAfectadaId(idInv)
    const item = inventarioBase.find((x) => x.id === idInv)
    if (item?.catalogo_id) {
      setModoEspecial(false)
      setCatalogoId(item.catalogo_id)
    }
  }

  async function guardarSolicitud(e) {
    e.preventDefault()
    setError("")

    if (requiereAfectada && !herramientaAfectadaId) {
      setError("Selecciona la herramienta existente de tu base que presenta el daño, extravío o faltante.")
      return
    }
    if (!modoEspecial && !catalogoId) {
      setError("Selecciona la herramienta que solicitas del catálogo.")
      return
    }
    if (modoEspecial && herramientaSugerida.trim().length < 3) {
      setError("Escribe el nombre descriptivo de la herramienta especial solicitada.")
      return
    }
    if (descripcionMotivo.trim().length < 5) {
      setError("Describe brevemente el detalle o justificación (mínimo 5 caracteres).")
      return
    }
    if (requiereFoto && !foto?.blob) {
      setError(`Para el motivo «${motivo}» es obligatorio adjuntar fotografía de evidencia.`)
      return
    }
    if (modoDemoSinSesion) {
      setError("Inicia sesión con tu clave de colaborador para registrar solicitudes reales en Supabase.")
      return
    }

    setGuardando(true)
    try {
      let rutaFoto = foto?.rutaSubida || null
      if (foto?.blob && !rutaFoto) {
        const ruta = herramientasGenerarRutaStorage("solicitudes", baseSolicitante, "EVIDENCIA")
        rutaFoto = await herramientasSubirBlobStorage(foto.blob, ruta)
        setFoto((prev) => (prev ? { ...prev, rutaSubida: rutaFoto } : prev))
      }

      const cantEnviar = !modoEspecial && conceptoSeleccionado && ["SERIADO", "KIT"].includes(conceptoSeleccionado.tipo_control)
        ? 1
        : Math.max(1, Number(cantidad) || 1)

      const { data, error: errRpc } = await H.rpc("fn_herramientas_crear_solicitud", {
        p_base_solicitante: baseSolicitante,
        p_catalogo_id: modoEspecial ? null : catalogoId,
        p_herramienta_sugerida: modoEspecial ? herramientaSugerida.trim() : null,
        p_cantidad: cantEnviar,
        p_motivo: motivo,
        p_herramienta_afectada_id: requiereAfectada ? herramientaAfectadaId : null,
        p_descripcion_motivo: descripcionMotivo.trim(),
        p_foto_evidencia_url: rutaFoto,
      })

      if (errRpc) throw errRpc
      onCreada(data)
    } catch (err) {
      setError(err?.message || "No se pudo guardar la solicitud.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "her-backdrop", onClick: () => !guardando && onCerrar() }),
      (0, U.jsxs)("form", {
        onSubmit: guardarSolicitud,
        className: "her-dialog",
        children: [
          (0, U.jsxs)("div", {
            className: "her-modal-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", { className: "her-title", style: { fontSize: "1.18rem" }, children: "Solicitar Herramienta" }),
                  (0, U.jsx)("p", { className: "her-hint", children: "La solicitud toma tu base operativa y se enruta automáticamente según tu rol." }),
                ],
              }),
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn her-btn-sm", children: "Cerrar" }),
            ],
          }),

          error && (0, U.jsx)("div", { className: "her-banner her-banner-danger", style: { fontWeight: 600 }, children: error }),

          (0, U.jsxs)("div", {
            className: "her-two-col",
            children: [
              (0, U.jsxs)("label", {
                className: "her-field",
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Base solicitante" }),
                  esJefatura || basesAutorizadas.length > 1
                    ? (0, U.jsx)("select", {
                      value: baseSolicitante,
                      onChange: (e) => {
                        setBaseSolicitante(e.target.value)
                        setHerramientaAfectadaId("")
                      },
                      className: "her-select",
                      children: (esJefatura ? opcionesBases : opcionesBases.filter((b) => basesAutorizadas.includes(b.clave))).map((b) =>
                        (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)
                      ),
                    })
                    : (0, U.jsx)("input", { type: "text", value: baseSolicitante, readOnly: true, className: "her-input tabular" }),
                ],
              }),
              (0, U.jsxs)("label", {
                className: "her-field",
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Motivo de la solicitud" }),
                  (0, U.jsx)("select", {
                    value: motivo,
                    onChange: (e) => setMotivo(e.target.value),
                    className: "her-select",
                    children: HER_MOTIVOS_SOLICITUD.map((m) => (0, U.jsx)("option", { value: m, children: m }, m)),
                  }),
                ],
              }),
            ],
          }),

          requiereAfectada && (0, U.jsxs)("div", {
            className: "her-section-box",
            children: [
              (0, U.jsx)("p", { className: "her-section-title", children: "Herramienta afectada en el inventario de tu base (Obligatorio)" }),
              inventarioBase.length === 0
                ? (0, U.jsx)("div", {
                  className: "her-banner her-banner-amber",
                  children: `No hay herramientas registradas aún en el inventario de ${baseSolicitante}. Si es una asignación inicial elige el motivo «No tiene / Dotación».`,
                })
                : (0, U.jsxs)("select", {
                  value: herramientaAfectadaId,
                  onChange: (e) => elegirHerramientaAfectada(e.target.value),
                  className: "her-select",
                  required: true,
                  children: [
                    (0, U.jsx)("option", { value: "", children: "Selecciona la herramienta afectada…" }),
                    ...inventarioBase.map((inv) => {
                      const cat = catalogoActivo.find((c) => c.id === inv.catalogo_id)
                      const mm = herramientasDescribirMarcaModelo(inv.marca, inv.modelo)
                      const sn = inv.numero_serie ? `S/N: ${inv.numero_serie}` : `Cant: ${inv.cantidad}`
                      return (0, U.jsx)(
                        "option",
                        { value: inv.id, children: `${cat?.nombre || "Herramienta"}${mm ? ` (${mm})` : ""} · ${sn} · [${inv.estatus}]` },
                        inv.id
                      )
                    }),
                  ],
                }),
            ],
          }),

          (0, U.jsxs)("div", {
            className: "her-section-box",
            children: [
              (0, U.jsxs)("div", {
                style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem", flexWrap: "wrap" },
                children: [
                  (0, U.jsx)("p", { className: "her-section-title", children: "Herramienta requerida" }),
                  (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => setModoEspecial((v) => !v),
                    className: "her-link-btn",
                    children: modoEspecial
                      ? "Elegir del catálogo estándar"
                      : "¿No aparece en la lista? Solicitar herramienta especial",
                  }),
                ],
              }),

              !modoEspecial
                ? (0, U.jsxs)(U.Fragment, {
                  children: [
                    (0, U.jsx)("input", {
                      type: "text",
                      value: busquedaCat,
                      onChange: (e) => setBusquedaCat(e.target.value),
                      placeholder: "Filtrar catálogo (ej. taladro, multímetro, kit, dados)…",
                      className: "her-input",
                    }),
                    (0, U.jsxs)("div", {
                      className: "her-two-col",
                      children: [
                        (0, U.jsxs)("label", {
                          className: "her-field",
                          children: [
                            (0, U.jsx)("span", { className: "her-label", children: "Concepto del catálogo" }),
                            (0, U.jsxs)("select", {
                              value: catalogoId,
                              onChange: (e) => setCatalogoId(e.target.value),
                              className: "her-select",
                              children: [
                                (0, U.jsx)("option", { value: "", children: "Selecciona concepto…" }),
                                ...catalogoFiltrado.map((c) => (0, U.jsx)(
                                  "option",
                                  {
                                    value: c.id,
                                    children: `${c.nombre} — ${c.categoria} (${c.tipo_control}${c.piezas_kit ? ` · ${c.piezas_kit} pzas` : ""})`,
                                  },
                                  c.id
                                )),
                              ],
                            }),
                          ],
                        }),
                        (0, U.jsxs)("label", {
                          className: "her-field",
                          children: [
                            (0, U.jsx)("span", { className: "her-label", children: "Cantidad" }),
                            (0, U.jsx)("input", {
                              type: "number",
                              min: 1,
                              max: 50,
                              value: conceptoSeleccionado && ["SERIADO", "KIT"].includes(conceptoSeleccionado.tipo_control) ? 1 : cantidad,
                              readOnly: Boolean(conceptoSeleccionado && ["SERIADO", "KIT"].includes(conceptoSeleccionado.tipo_control)),
                              onChange: (e) => setCantidad(Math.max(1, Number(e.target.value) || 1)),
                              className: "her-input tabular",
                            }),
                            conceptoSeleccionado && ["SERIADO", "KIT"].includes(conceptoSeleccionado.tipo_control) && (0, U.jsx)("span", {
                              className: "her-hint",
                              children: "Equipos seriados y kits se solicitan de 1 en 1 para control individual de responsiva.",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                })
                : (0, U.jsxs)("div", {
                  className: "her-two-col",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Nombre de herramienta especial solicitada" }),
                        (0, U.jsx)("input", {
                          type: "text",
                          value: herramientaSugerida,
                          onChange: (e) => setHerramientaSugerida(e.target.value),
                          placeholder: "Ej. Probador de baterías 24V",
                          className: "her-input",
                        }),
                        (0, U.jsx)("span", {
                          className: "her-hint",
                          children: "Al despachar, Jefatura definirá el concepto estandarizado, marca y modelo final.",
                        }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Cantidad" }),
                        (0, U.jsx)("input", {
                          type: "number",
                          min: 1,
                          max: 50,
                          value: cantidad,
                          onChange: (e) => setCantidad(Math.max(1, Number(e.target.value) || 1)),
                          className: "her-input tabular",
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),

          (0, U.jsxs)("label", {
            className: "her-field",
            children: [
              (0, U.jsx)("span", { className: "her-label", children: "Descripción detallada / justificación" }),
              (0, U.jsx)("textarea", {
                value: descripcionMotivo,
                onChange: (e) => setDescripcionMotivo(e.target.value),
                placeholder: requiereAfectada
                  ? "Detalla qué falla presenta, qué piezas faltan o cómo ocurrió el extravío…"
                  : "Indica para qué actividades operativas se requiere esta herramienta…",
                className: "her-textarea",
              }),
            ],
          }),

          (0, U.jsx)(HerramientasBloqueFoto, {
            titulo: "Fotografía de evidencia",
            ayuda: requiereFoto
              ? "Obligatoria en Daño / Falla y Kit incompleto. Se comprime automáticamente antes de subir."
              : "Puedes adjuntar una foto opcional como referencia.",
            obligatoria: requiereFoto,
            foto,
            comprimiendo,
            onSeleccionar: manejarFoto,
            onQuitar: () => {
              herramientasLiberarFoto(fotoRef.current)
              setFoto(null)
            },
          }),

          (0, U.jsx)("div", {
            className: "her-banner her-banner-blue",
            children: saltaCoordinador
              ? "Enrutamiento automático: Tu solicitud nacerá directamente en «Pendiente por Autorizar» para revisión de Jefatura."
              : "Enrutamiento automático: Tu solicitud nacerá en «Pendiente por Confirmar» para validación del Coordinador de tu base.",
          }),

          (0, U.jsxs)("div", {
            className: "her-modal-footer",
            children: [
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn", children: "Cancelar" }),
              (0, U.jsx)("button", {
                type: "submit",
                disabled: guardando || comprimiendo,
                className: "her-btn her-btn-primary",
                children: guardando ? "Registrando solicitud…" : "Enviar Solicitud",
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

// Modal: Validación por Coordinador O Dictamen de Autorización por Jefe
function HerramientasModalRevision({
  solicitud,
  modo, // "coordinador" | "jefe"
  catalogoMap,
  usuariosMap,
  inventarioMap,
  onCerrar,
  onActualizada,
}) {
  const [comentario, setComentario] = S.useState("")
  const [resolucionAnterior, setResolucionAnterior] = S.useState(solicitud?.resolucion_anterior || "No aplica")
  const [urlFoto, setUrlFoto] = S.useState(null)
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  const prevRevIdRef = S.useRef(null)
  const hidratadoRevRef = S.useRef(false)
  const revIdActual = solicitud?.id || null

  S.useEffect(() => {
    const recienAbierto = Boolean(revIdActual) && prevRevIdRef.current !== revIdActual
    prevRevIdRef.current = revIdActual
    if (!revIdActual) {
      hidratadoRevRef.current = false
      return
    }
    if (!recienAbierto) return

    const borrador = herramientasLeerBorradores().revision
    if (borrador && borrador.solicitudId === revIdActual) {
      setComentario(borrador.comentario ?? "")
      setResolucionAnterior(borrador.resolucionAnterior || "No aplica")
    } else {
      setComentario("")
      setResolucionAnterior(
        solicitud.resolucion_anterior && solicitud.resolucion_anterior !== "No aplica"
          ? solicitud.resolucion_anterior
          : solicitud.motivo === "Daño / Falla"
            ? "Baja por desgaste"
            : solicitud.motivo === "Extravío"
              ? "Paso a cobro"
              : "No aplica"
      )
    }
    setUrlFoto(null)
    setError("")
    if (solicitud.foto_evidencia_url) {
      herramientasObtenerUrlFirmada(solicitud.foto_evidencia_url)
        .then((u) => setUrlFoto(u))
        .catch(() => { })
    }
    hidratadoRevRef.current = true
  }, [revIdActual, solicitud])

  S.useEffect(() => {
    if (!revIdActual || !hidratadoRevRef.current) return
    herramientasGuardarBorradorClave("revision", {
      solicitudId: revIdActual,
      comentario,
      resolucionAnterior,
    })
  }, [revIdActual, comentario, resolucionAnterior])

  if (!solicitud) return null

  const cat = catalogoMap.get(solicitud.catalogo_id)
  const solicitante = usuariosMap.get(solicitud.solicitante_id)
  const afectada = solicitud.herramienta_afectada_id ? inventarioMap.get(solicitud.herramienta_afectada_id) : null

  async function ejecutarAccion(aprobar) {
    setError("")
    if (!aprobar && comentario.trim().length < 5) {
      setError("Escribe el motivo del rechazo (mínimo 5 caracteres).")
      return
    }
    setGuardando(true)
    try {
      const rpcName = modo === "coordinador"
        ? "fn_herramientas_validar_coordinador"
        : "fn_herramientas_dictaminar_jefe"
      const payload = modo === "coordinador"
        ? {
          p_solicitud_id: solicitud.id,
          p_aprobar: aprobar,
          p_comentario: comentario.trim() || null,
        }
        : {
          p_solicitud_id: solicitud.id,
          p_autorizar: aprobar,
          p_comentario_jefe: comentario.trim() || null,
          p_resolucion_anterior: resolucionAnterior,
        }

      const { data, error: err } = await H.rpc(rpcName, payload)
      if (err) throw err
      onActualizada(data)
    } catch (err) {
      setError(err?.message || "No se pudo procesar la solicitud.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "her-backdrop", onClick: () => !guardando && onCerrar() }),
      (0, U.jsxs)("div", {
        className: "her-dialog",
        children: [
          (0, U.jsxs)("div", {
            className: "her-modal-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", {
                    className: "her-title",
                    style: { fontSize: "1.15rem" },
                    children: modo === "coordinador"
                      ? `Confirmar Solicitud · ${solicitud.folio}`
                      : `Autorización de Jefatura · ${solicitud.folio}`,
                  }),
                  (0, U.jsx)("p", {
                    className: "her-hint",
                    children: `Base ${solicitud.base_solicitante} · Solicitó: ${solicitante?.Empleado || "Colaborador"} (${herramientasFormatearFecha(solicitud.created_at)})`,
                  }),
                ],
              }),
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn her-btn-sm", children: "Cerrar" }),
            ],
          }),

          error && (0, U.jsx)("div", { className: "her-banner her-banner-danger", style: { fontWeight: 600 }, children: error }),

          (0, U.jsxs)("div", {
            className: "her-section-box",
            children: [
              (0, U.jsxs)("p", {
                style: { margin: 0, fontWeight: 700, fontSize: "0.95rem" },
                children: [
                  cat?.nombre || solicitud.herramienta_sugerida || "Herramienta especial",
                  ` · Cant: ${solicitud.cantidad}`,
                ],
              }),
              (0, U.jsx)("p", { className: "her-hint", children: `Motivo: ${solicitud.motivo}` }),
              afectada && (0, U.jsx)("p", {
                className: "her-hint tabular",
                children: `Equipo previo afectado: ${herramientasDescribirMarcaModelo(afectada.marca, afectada.modelo) || "Sin marca"} · ${afectada.numero_serie ? `S/N ${afectada.numero_serie}` : `Estatus ${afectada.estatus}`}`,
              }),
              (0, U.jsx)("div", {
                style: { background: "#ffffff", padding: "0.7rem 0.9rem", borderRadius: "0.6rem", border: "1px solid var(--color-border)", fontSize: "0.84rem" },
                children: solicitud.descripcion_motivo,
              }),
              urlFoto && (0, U.jsxs)("div", {
                style: { display: "flex", flexDirection: "column", gap: "0.35rem" },
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Evidencia fotográfica adjunta:" }),
                  (0, U.jsx)("img", {
                    src: urlFoto,
                    alt: "Evidencia de solicitud",
                    style: { maxHeight: "240px", width: "100%", objectFit: "contain", borderRadius: "0.65rem", background: "#0b1220" },
                  }),
                ],
              }),
            ],
          }),

          modo === "jefe" && solicitud.herramienta_afectada_id && (0, U.jsxs)("label", {
            className: "her-field",
            children: [
              (0, U.jsx)("span", { className: "her-label", children: "Resolución preliminar sobre la herramienta anterior" }),
              (0, U.jsx)("select", {
                value: resolucionAnterior,
                onChange: (e) => setResolucionAnterior(e.target.value),
                className: "her-select",
                children: HER_RESOLUCIONES_ANTERIOR.map((r) => (0, U.jsx)("option", { value: r, children: r }, r)),
              }),
            ],
          }),

          (0, U.jsxs)("label", {
            className: "her-field",
            children: [
              (0, U.jsx)("span", {
                className: "her-label",
                children: modo === "coordinador"
                  ? "Observaciones del Coordinador (obligatorio en caso de rechazar)"
                  : "Comentarios de Jefatura (obligatorio en caso de rechazar)",
              }),
              (0, U.jsx)("textarea", {
                value: comentario,
                onChange: (e) => setComentario(e.target.value),
                placeholder: "Escribe cualquier indicación o el motivo de rechazo…",
                className: "her-textarea",
              }),
            ],
          }),

          (0, U.jsxs)("div", {
            className: "her-modal-footer",
            children: [
              (0, U.jsx)("button", {
                type: "button",
                disabled: guardando,
                onClick: () => ejecutarAccion(false),
                className: "her-btn her-btn-danger",
                children: "Rechazar Solicitud",
              }),
              (0, U.jsx)("button", {
                type: "button",
                disabled: guardando,
                onClick: () => ejecutarAccion(true),
                className: "her-btn her-btn-primary",
                children: modo === "coordinador"
                  ? "Confirmar y Pasar a Jefatura"
                  : "Autorizar (Pasar a En Proceso)",
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

// Modal: Despacho y Logística por Jefe (En Proceso -> En ruta al solicitante)
function HerramientasModalDespachoJefe({
  solicitud,
  alcanceGlobal,
  catalogoActivo,
  opcionesBases,
  onCatalogoCreado,
  onCerrar,
  onDespachada,
}) {
  const [catalogoEntregadoId, setCatalogoEntregadoId] = S.useState("")
  const [mostrarAltaRapidaCat, setMostrarAltaRapidaCat] = S.useState(false)
  const [nuevoCatNombre, setNuevoCatNombre] = S.useState("")
  const [nuevoCatCategoria, setNuevoCatCategoria] = S.useState("Eléctrica")
  const [nuevoCatControl, setNuevoCatControl] = S.useState("SERIADO")
  const [nuevoCatPiezas, setNuevoCatPiezas] = S.useState("")
  const [creandoCat, setCreandoCat] = S.useState(false)

  const [marcaAsignada, setMarcaAsignada] = S.useState("")
  const [modeloAsignado, setModeloAsignado] = S.useState("")
  const [serieAsignada, setSerieAsignada] = S.useState("")
  const [sinSerieDespacho, setSinSerieDespacho] = S.useState(false)
  const [resolucionAnterior, setResolucionAnterior] = S.useState("No aplica")
  const [origenEnvio, setOrigenEnvio] = S.useState("TOCC")
  const [destinoEnvio, setDestinoEnvio] = S.useState("")
  const [folioCartaPorte, setFolioCartaPorte] = S.useState("")
  const [horaSalida, setHoraSalida] = S.useState(herramientasInputLocalNow())
  const [horaLlegadaEstimada, setHoraLlegadaEstimada] = S.useState("")
  const [comentarioJefe, setComentarioJefe] = S.useState("")
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  const prevDespIdRef = S.useRef(null)
  const hidratadoDespRef = S.useRef(false)
  const despIdActual = solicitud?.id || null

  S.useEffect(() => {
    const recienAbierto = Boolean(despIdActual) && prevDespIdRef.current !== despIdActual
    prevDespIdRef.current = despIdActual
    if (!despIdActual) {
      hidratadoDespRef.current = false
      return
    }
    if (!recienAbierto) return

    const borrador = herramientasLeerBorradores().despacho
    if (borrador && borrador.solicitudId === despIdActual) {
      setCatalogoEntregadoId(borrador.catalogoEntregadoId ?? "")
      setMostrarAltaRapidaCat(Boolean(borrador.mostrarAltaRapidaCat))
      setNuevoCatNombre(borrador.nuevoCatNombre ?? "")
      setNuevoCatCategoria(borrador.nuevoCatCategoria || "Eléctrica")
      setNuevoCatControl(borrador.nuevoCatControl || "SERIADO")
      setNuevoCatPiezas(borrador.nuevoCatPiezas ?? "")
      setMarcaAsignada(borrador.marcaAsignada ?? "")
      setModeloAsignado(borrador.modeloAsignado ?? "")
      setSerieAsignada(borrador.serieAsignada ?? "")
      setSinSerieDespacho(Boolean(borrador.sinSerieDespacho))
      setResolucionAnterior(borrador.resolucionAnterior || "No aplica")
      setOrigenEnvio(borrador.origenEnvio || "TOCC")
      setDestinoEnvio(borrador.destinoEnvio || solicitud.base_solicitante || "")
      setFolioCartaPorte(borrador.folioCartaPorte ?? "")
      setHoraSalida(borrador.horaSalida || herramientasInputLocalNow())
      setHoraLlegadaEstimada(borrador.horaLlegadaEstimada ?? "")
      setComentarioJefe(borrador.comentarioJefe ?? "")
    } else {
      setCatalogoEntregadoId(solicitud.catalogo_entregado_id || solicitud.catalogo_id || "")
      setMostrarAltaRapidaCat(Boolean(alcanceGlobal && !solicitud.catalogo_entregado_id && !solicitud.catalogo_id))
      setNuevoCatNombre(solicitud.herramienta_sugerida || "")
      setNuevoCatCategoria("Eléctrica")
      setNuevoCatControl("SERIADO")
      setNuevoCatPiezas("")
      setMarcaAsignada(solicitud.marca_asignada || "")
      setModeloAsignado(solicitud.modelo_asignado || "")
      setSerieAsignada(solicitud.serie_asignada || "")
      setSinSerieDespacho(false)
      setResolucionAnterior(solicitud.resolucion_anterior || "No aplica")
      setOrigenEnvio(solicitud.origen_envio || "TOCC")
      setDestinoEnvio(solicitud.destino_envio || solicitud.base_solicitante || "")
      setFolioCartaPorte(solicitud.folio_carta_porte || "")
      setHoraSalida(herramientasInputLocalNow())
      setHoraLlegadaEstimada("")
      setComentarioJefe(solicitud.comentario_jefe || "")
    }
    setError("")
    hidratadoDespRef.current = true
  }, [despIdActual, solicitud, alcanceGlobal])

  S.useEffect(() => {
    if (!despIdActual || !hidratadoDespRef.current) return
    herramientasGuardarBorradorClave("despacho", {
      solicitudId: despIdActual,
      catalogoEntregadoId,
      mostrarAltaRapidaCat,
      nuevoCatNombre,
      nuevoCatCategoria,
      nuevoCatControl,
      nuevoCatPiezas,
      marcaAsignada,
      modeloAsignado,
      serieAsignada,
      sinSerieDespacho,
      resolucionAnterior,
      origenEnvio,
      destinoEnvio,
      folioCartaPorte,
      horaSalida,
      horaLlegadaEstimada,
      comentarioJefe,
    })
  }, [
    despIdActual,
    catalogoEntregadoId,
    mostrarAltaRapidaCat,
    nuevoCatNombre,
    nuevoCatCategoria,
    nuevoCatControl,
    nuevoCatPiezas,
    marcaAsignada,
    modeloAsignado,
    serieAsignada,
    sinSerieDespacho,
    resolucionAnterior,
    origenEnvio,
    destinoEnvio,
    folioCartaPorte,
    horaSalida,
    horaLlegadaEstimada,
    comentarioJefe,
  ])

  if (!solicitud) return null

  const conceptoFinal = catalogoActivo.find((c) => c.id === catalogoEntregadoId) || null
  const esSeriado = conceptoFinal?.tipo_control === "SERIADO"
  const esGranelDespacho = conceptoFinal?.tipo_control === "GRANEL"

  async function guardarNuevoConceptoRapido() {
    if (nuevoCatNombre.trim().length < 3) {
      setError("Escribe el nombre del nuevo concepto (mínimo 3 caracteres).")
      return
    }
    setError("")
    setCreandoCat(true)
    try {
      const { data, error: err } = await H.from("tbl_catalogo_herramientas")
        .insert({
          nombre: nuevoCatNombre.trim(),
          categoria: nuevoCatCategoria,
          tipo_control: nuevoCatControl,
          piezas_kit: nuevoCatControl === "KIT" && Number(nuevoCatPiezas) > 0 ? Number(nuevoCatPiezas) : null,
          activo: true,
        })
        .select("*")
        .single()
      if (err) throw err
      await onCatalogoCreado(data)
      setCatalogoEntregadoId(data.id)
      setMostrarAltaRapidaCat(false)
    } catch (err) {
      setError(err?.message || "No se pudo agregar el concepto al catálogo.")
    } finally {
      setCreandoCat(false)
    }
  }

  async function confirmarDespacho(e) {
    e.preventDefault()
    setError("")

    if (!catalogoEntregadoId) {
      setError("Selecciona o da de alta en el catálogo el concepto definitivo que vas a enviar.")
      return
    }
    if (esSeriado && !sinSerieDespacho && !serieAsignada.trim()) {
      setError(`«${conceptoFinal.nombre}» es de control SERIADO: captura el número de serie físico o marca «Sin serie visible / Genérico».`)
      return
    }
    if (!origenEnvio.trim() || !destinoEnvio.trim() || !folioCartaPorte.trim() || !horaSalida) {
      setError("Completa origen, destino, folio de carta porte / guía interna y hora de salida.")
      return
    }

    setGuardando(true)
    try {
      const serieParaRpc = esGranelDespacho
        ? null
        : sinSerieDespacho
          ? "SIN SERIE"
          : (serieAsignada.trim().toUpperCase() || null)

      const { data, error: err } = await H.rpc("fn_herramientas_despachar_envio", {
        p_solicitud_id: solicitud.id,
        p_catalogo_entregado_id: catalogoEntregadoId,
        p_marca_asignada: marcaAsignada.trim() || null,
        p_modelo_asignado: modeloAsignado.trim() || null,
        p_serie_asignada: serieParaRpc,
        p_resolucion_anterior: resolucionAnterior,
        p_origen_envio: origenEnvio.trim().toUpperCase(),
        p_destino_envio: destinoEnvio.trim().toUpperCase(),
        p_folio_carta_porte: folioCartaPorte.trim().toUpperCase(),
        p_hora_salida: new Date(horaSalida).toISOString(),
        p_hora_llegada_estimada: horaLlegadaEstimada ? new Date(horaLlegadaEstimada).toISOString() : null,
        p_comentario_jefe: comentarioJefe.trim() || null,
      })
      if (err) throw err
      onDespachada(data)
    } catch (err) {
      setError(herramientasTraducirErrorGuardado(err, serieAsignada))
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "her-backdrop", onClick: () => !guardando && onCerrar() }),
      (0, U.jsxs)("form", {
        onSubmit: confirmarDespacho,
        className: "her-dialog her-dialog-lg",
        children: [
          (0, U.jsxs)("div", {
            className: "her-modal-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", { className: "her-title", style: { fontSize: "1.18rem" }, children: `Despacho y Carta Porte · ${solicitud.folio}` }),
                  (0, U.jsx)("p", {
                    className: "her-hint",
                    children: `Define la herramienta física exacta que se envía a ${solicitud.base_solicitante}; este nombre, marca, modelo y serie quedarán en la responsiva.`,
                  }),
                ],
              }),
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn her-btn-sm", children: "Cerrar" }),
            ],
          }),

          error && (0, U.jsx)("div", { className: "her-banner her-banner-danger", style: { fontWeight: 600 }, children: error }),

          // 1. Concepto definitivo + Marca + Modelo + Serie
          (0, U.jsxs)("div", {
            className: "her-section-box",
            children: [
              (0, U.jsxs)("div", {
                style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" },
                children: [
                  (0, U.jsx)("p", { className: "her-section-title", children: "1. Especificación física del equipo que se envía" }),
                  alcanceGlobal && (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => setMostrarAltaRapidaCat((v) => !v),
                    className: "her-link-btn",
                    children: mostrarAltaRapidaCat ? "Ocultar alta de concepto" : "+ Dar de alta nuevo concepto en catálogo",
                  }),
                ],
              }),

              solicitud.herramienta_sugerida && (0, U.jsx)("div", {
                className: "her-banner her-banner-amber",
                children: alcanceGlobal
                  ? `El solicitante pidió herramienta especial fuera de catálogo: «${solicitud.herramienta_sugerida}». Selecciónala o dala de alta arriba para estandarizarla.`
                  : `El solicitante pidió herramienta especial fuera de catálogo: «${solicitud.herramienta_sugerida}». Selecciona el concepto equivalente del catálogo para estandarizarla.`,
              }),

              alcanceGlobal && mostrarAltaRapidaCat && (0, U.jsxs)("div", {
                style: { background: "#ffffff", border: "1px solid var(--color-border)", borderRadius: "0.75rem", padding: "0.9rem", display: "flex", flexDirection: "column", gap: "0.75rem" },
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Alta rápida de concepto genérico en catálogo" }),
                  (0, U.jsxs)("div", {
                    className: "her-three-col",
                    children: [
                      (0, U.jsx)("input", {
                        type: "text",
                        value: nuevoCatNombre,
                        onChange: (e) => setNuevoCatNombre(e.target.value),
                        placeholder: "Ej. Taladro Rotomartillo Inalámbrico",
                        className: "her-input",
                      }),
                      (0, U.jsx)("select", {
                        value: nuevoCatCategoria,
                        onChange: (e) => setNuevoCatCategoria(e.target.value),
                        className: "her-select",
                        children: HER_CATEGORIAS.map((c) => (0, U.jsx)("option", { value: c, children: c }, c)),
                      }),
                      (0, U.jsx)("select", {
                        value: nuevoCatControl,
                        onChange: (e) => setNuevoCatControl(e.target.value),
                        className: "her-select",
                        children: HER_TIPOS_CONTROL.map((t) => (0, U.jsx)("option", { value: t.value, children: t.value }, t.value)),
                      }),
                    ],
                  }),
                  (0, U.jsxs)("div", {
                    style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap" },
                    children: [
                      nuevoCatControl === "KIT"
                        ? (0, U.jsx)("input", {
                          type: "number",
                          min: 1,
                          value: nuevoCatPiezas,
                          onChange: (e) => setNuevoCatPiezas(e.target.value),
                          placeholder: "Número de piezas del kit (ej. 40)",
                          className: "her-input tabular",
                          style: { maxWidth: "240px" },
                        })
                        : (0, U.jsx)("span", {}),
                      (0, U.jsx)("button", {
                        type: "button",
                        disabled: creandoCat,
                        onClick: guardarNuevoConceptoRapido,
                        className: "her-btn her-btn-navy her-btn-sm",
                        children: creandoCat ? "Guardando…" : "Guardar concepto y seleccionar",
                      }),
                    ],
                  }),
                ],
              }),

              (0, U.jsxs)("label", {
                className: "her-field",
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Concepto definitivo enviado (nombre final en inventario y responsiva)" }),
                  (0, U.jsxs)("select", {
                    value: catalogoEntregadoId,
                    onChange: (e) => setCatalogoEntregadoId(e.target.value),
                    className: "her-select",
                    children: [
                      (0, U.jsx)("option", { value: "", children: "Selecciona el concepto que se envía…" }),
                      ...catalogoActivo.map((c) => (0, U.jsx)(
                        "option",
                        { value: c.id, children: `${c.nombre} (${c.categoria} · ${c.tipo_control})` },
                        c.id
                      )),
                    ],
                  }),
                ],
              }),

              (0, U.jsxs)("div", {
                className: "her-three-col",
                children: [
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Marca" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        value: marcaAsignada,
                        onChange: (e) => setMarcaAsignada(e.target.value),
                        placeholder: "Ej. DeWalt, Fluke, Urrea…",
                        className: "her-input",
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Modelo" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        value: modeloAsignado,
                        onChange: (e) => setModeloAsignado(e.target.value),
                        placeholder: "Ej. DCD778, 117…",
                        className: "her-input tabular",
                      }),
                    ],
                  }),
                  (0, U.jsxs)("div", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", {
                        className: "her-label",
                        children: esGranelDespacho
                          ? "Número de Serie (No aplica)"
                          : esSeriado
                            ? "Número de Serie"
                            : "Número de Serie (Opcional)",
                      }),
                      (0, U.jsx)("input", {
                        type: "text",
                        disabled: esGranelDespacho || sinSerieDespacho,
                        value: esGranelDespacho || sinSerieDespacho ? "" : serieAsignada,
                        onChange: (e) => setSerieAsignada(e.target.value.toUpperCase()),
                        placeholder: esGranelDespacho
                          ? "No aplica en GRANEL"
                          : sinSerieDespacho
                            ? "Se registrará sin serie"
                            : esSeriado
                              ? "Capturar serie única…"
                              : "Opcional…",
                        className: "her-input tabular",
                      }),
                      !esGranelDespacho && (0, U.jsxs)("label", {
                        style: { display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.76rem", color: "#475569", cursor: "pointer", marginTop: "0.15rem" },
                        children: [
                          (0, U.jsx)("input", {
                            type: "checkbox",
                            checked: sinSerieDespacho,
                            onChange: (e) => {
                              setSinSerieDespacho(e.target.checked)
                              if (e.target.checked) setSerieAsignada("")
                            },
                          }),
                          "Sin serie visible / Genérico",
                        ],
                      }),
                    ],
                  }),
                ],
              }),

              (0, U.jsxs)("label", {
                className: "her-field",
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Resolución sobre herramienta anterior (si aplica reemplazo)" }),
                  (0, U.jsx)("select", {
                    value: resolucionAnterior,
                    onChange: (e) => setResolucionAnterior(e.target.value),
                    className: "her-select",
                    children: HER_RESOLUCIONES_ANTERIOR.map((r) => (0, U.jsx)("option", { value: r, children: r }, r)),
                  }),
                ],
              }),
            ],
          }),

          // 2. Datos de paquetería interna
          (0, U.jsxs)("div", {
            className: "her-section-box",
            children: [
              (0, U.jsx)("p", { className: "her-section-title", children: "2. Logística de envío (Paquetería interna)" }),
              (0, U.jsxs)("div", {
                className: "her-three-col",
                children: [
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Base / Almacén origen" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        list: "her-bases-datalist",
                        value: origenEnvio,
                        onChange: (e) => setOrigenEnvio(e.target.value.toUpperCase()),
                        placeholder: "Ej. TOCC",
                        className: "her-input tabular",
                        required: true,
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Base destino" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        list: "her-bases-datalist",
                        value: destinoEnvio,
                        onChange: (e) => setDestinoEnvio(e.target.value.toUpperCase()),
                        placeholder: solicitud.base_solicitante,
                        className: "her-input tabular",
                        required: true,
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Folio Carta Porte / Guía" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        value: folioCartaPorte,
                        onChange: (e) => setFolioCartaPorte(e.target.value.toUpperCase()),
                        placeholder: "Ej. CP-88412 o autobús guía",
                        className: "her-input tabular",
                        required: true,
                      }),
                    ],
                  }),
                ],
              }),
              (0, U.jsx)("datalist", {
                id: "her-bases-datalist",
                children: opcionesBases.map((b) => (0, U.jsx)("option", { value: b.clave, children: b.nombre }, b.clave)),
              }),
              (0, U.jsxs)("div", {
                className: "her-two-col",
                children: [
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Fecha y hora de salida" }),
                      (0, U.jsx)("input", {
                        type: "datetime-local",
                        value: horaSalida,
                        onChange: (e) => setHoraSalida(e.target.value),
                        className: "her-input tabular",
                        required: true,
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Llegada estimada (opcional)" }),
                      (0, U.jsx)("input", {
                        type: "datetime-local",
                        value: horaLlegadaEstimada,
                        onChange: (e) => setHoraLlegadaEstimada(e.target.value),
                        className: "her-input tabular",
                      }),
                    ],
                  }),
                ],
              }),
              (0, U.jsxs)("label", {
                className: "her-field",
                children: [
                  (0, U.jsx)("span", { className: "her-label", children: "Instrucciones o comentarios de envío" }),
                  (0, U.jsx)("input", {
                    type: "text",
                    value: comentarioJefe,
                    onChange: (e) => setComentarioJefe(e.target.value),
                    placeholder: "Ej. Enviado en maletín sellado vía taquilla / unidad 55110…",
                    className: "her-input",
                  }),
                ],
              }),
            ],
          }),

          (0, U.jsxs)("div", {
            className: "her-modal-footer",
            children: [
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn", children: "Cancelar" }),
              (0, U.jsx)("button", {
                type: "submit",
                disabled: guardando,
                className: "her-btn her-btn-primary",
                children: guardando ? "Registrando envío…" : "Confirmar Envío (En ruta al solicitante)",
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

// Modal: Confirmar Recepción y Firmar Carta Responsiva (o firmar activo existente)
function HerramientasModalRecepcionFirma({
  contexto, // { tipo: "solicitud", solicitud } | { tipo: "activo", item }
  usuario,
  catalogoMap,
  onCerrar,
  onFirmado,
}) {
  const padRef = S.useRef(null)
  const [tieneFirma, setTieneFirma] = S.useState(false)
  const [aceptaTerminos, setAceptaTerminos] = S.useState(false)
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  S.useEffect(() => {
    setTieneFirma(false)
    setAceptaTerminos(false)
    setGuardando(false)
    setError("")
  }, [contexto])

  if (!contexto) return null

  const esSolicitud = contexto.tipo === "solicitud"
  const sol = contexto.solicitud
  const item = contexto.item

  const cat = esSolicitud
    ? catalogoMap.get(sol.catalogo_entregado_id || sol.catalogo_id)
    : catalogoMap.get(item.catalogo_id)

  const base = esSolicitud ? sol.base_solicitante : item.base_operativa
  const marca = esSolicitud ? sol.marca_asignada : item.marca
  const modelo = esSolicitud ? sol.modelo_asignado : item.modelo
  const serie = esSolicitud ? sol.serie_asignada : item.numero_serie
  const cantidad = esSolicitud ? sol.cantidad : item.cantidad
  const folioRef = esSolicitud ? sol.folio : `INV-${String(item.id).slice(0, 8).toUpperCase()}`
  const nombreColaborador = usuario?.Empleado || usuario?.Nombre || "Colaborador"

  async function confirmarFirma(e) {
    e.preventDefault()
    setError("")
    if (!aceptaTerminos) {
      setError("Marca la casilla de aceptación de resguardo antes de firmar.")
      return
    }
    if (!tieneFirma) {
      setError("Dibuja tu firma autógrafa en el recuadro.")
      return
    }

    setGuardando(true)
    try {
      const blobFirma = await padRef.current.exportarBlob()
      const rutaFirma = herramientasGenerarRutaStorage("responsivas", base, folioRef)
      await herramientasSubirBlobStorage(blobFirma, rutaFirma)

      if (esSolicitud) {
        const { data, error: err } = await H.rpc("fn_herramientas_confirmar_recepcion", {
          p_solicitud_id: sol.id,
          p_firma_responsiva_url: rutaFirma,
        })
        if (err) throw err
        onFirmado({ tipo: "solicitud", data })
      } else {
        const { data, error: err } = await H.rpc("fn_herramientas_firmar_responsiva_activo", {
          p_herramienta_id: item.id,
          p_firma_responsiva_url: rutaFirma,
        })
        if (err) throw err
        onFirmado({ tipo: "activo", data })
      }
    } catch (err) {
      setError(err?.message || "No se pudo guardar la responsiva firmada.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "her-backdrop", onClick: () => !guardando && onCerrar() }),
      (0, U.jsxs)("form", {
        onSubmit: confirmarFirma,
        className: "her-dialog her-dialog-lg",
        children: [
          (0, U.jsxs)("div", {
            className: "her-modal-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", {
                    className: "her-title",
                    style: { fontSize: "1.18rem" },
                    children: esSolicitud
                      ? `Confirmar Recepción y Firmar Responsiva · ${sol.folio}`
                      : "Carta Responsiva de Herramienta Asignada",
                  }),
                  (0, U.jsx)("p", {
                    className: "her-hint",
                    children: "Verifica físicamente el material recibido antes de estampar tu firma digital.",
                  }),
                ],
              }),
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn her-btn-sm", children: "Cerrar" }),
            ],
          }),

          error && (0, U.jsx)("div", { className: "her-banner her-banner-danger", style: { fontWeight: 600 }, children: error }),

          (0, U.jsxs)("div", {
            className: "her-legal-doc",
            children: [
              (0, U.jsx)("strong", {
                style: { fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.03em", color: "#0b1220" },
                children: "CARTA RESPONSIVA DE RESGUARDO DE HERRAMIENTA DE TRABAJO",
              }),
              (0, U.jsxs)("p", {
                style: { margin: 0 },
                children: [
                  "Por medio de la presente, yo ",
                  (0, U.jsx)("strong", { children: nombreColaborador }),
                  usuario?.Clave ? ` (Clave: ${usuario.Clave})` : "",
                  `, adscrito a la Base Operativa `,
                  (0, U.jsx)("strong", { children: base }),
                  ", hago constar que recibo en buen estado de funcionamiento la siguiente herramienta propiedad de la empresa para el desempeño exclusivo de mis funciones técnicas:",
                ],
              }),
              (0, U.jsxs)("div", {
                style: { background: "#ffffff", border: "1px solid #d6ceb8", borderRadius: "0.6rem", padding: "0.75rem 0.95rem", display: "grid", gap: "0.3rem", fontSize: "0.84rem" },
                children: [
                  (0, U.jsxs)("div", { children: [(0, U.jsx)("strong", { children: "Concepto: " }), cat?.nombre || "Herramienta", cat?.piezas_kit ? ` (Kit de ${cat.piezas_kit} piezas)` : ""] }),
                  (0, U.jsxs)("div", { children: [(0, U.jsx)("strong", { children: "Marca / Modelo: " }), herramientasDescribirMarcaModelo(marca, modelo) || "Estándar"] }),
                  (0, U.jsxs)("div", { className: "tabular", children: [(0, U.jsx)("strong", { children: "Número de Serie: " }), serie || "No seriado (Control por cantidad)"] }),
                  (0, U.jsxs)("div", { className: "tabular", children: [(0, U.jsx)("strong", { children: "Cantidad: " }), `${cantidad} unidad(es) · Ref: ${folioRef}`] }),
                  esSolicitud && sol.folio_carta_porte && (0, U.jsxs)("div", { className: "tabular", children: [(0, U.jsx)("strong", { children: "Carta Porte / Guía: " }), `${sol.folio_carta_porte} (${sol.origen_envio} → ${sol.destino_envio})`] }),
                ],
              }),
              (0, U.jsx)("p", {
                style: { margin: 0, fontSize: "0.79rem", color: "#374151" },
                children: "Me comprometo a conservarla en óptimas condiciones, reportar de inmediato cualquier falla o desgaste normal por uso operativo, presentarla en las auditorías periódicas e inventario anual, y asumir la responsabilidad administrativa correspondiente en caso de extravío, negligencia o faltante injustificado de piezas.",
              }),
            ],
          }),

          (0, U.jsxs)("label", {
            style: { display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.84rem", fontWeight: 600, cursor: "pointer" },
            children: [
              (0, U.jsx)("input", {
                type: "checkbox",
                checked: aceptaTerminos,
                onChange: (e) => setAceptaTerminos(e.target.checked),
                style: { marginTop: "0.2rem", width: "1.05rem", height: "1.05rem" },
              }),
              (0, U.jsx)("span", {
                children: "He verificado físicamente la herramienta recibida (incluyendo serie y piezas del kit) y acepto los términos de resguardo.",
              }),
            ],
          }),

          (0, U.jsx)(HerramientasPadFirma, {
            firmanteNombre: nombreColaborador,
            onCambioEstado: setTieneFirma,
            padRef,
          }),

          (0, U.jsxs)("div", {
            className: "her-modal-footer",
            children: [
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn", children: "Cancelar" }),
              (0, U.jsxs)("button", {
                type: "submit",
                disabled: guardando || !aceptaTerminos || !tieneFirma,
                className: "her-btn her-btn-primary",
                children: [
                  (0, U.jsx)(HerramientasIconoPluma, { size: 16 }),
                  guardando
                    ? "Guardando firma e inventariando…"
                    : esSolicitud
                      ? "Firmar Responsiva e Ingresar a Inventario"
                      : "Guardar Firma de Responsiva",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

// Modal Visor de Responsiva Firmada / Evidencia Fotográfica
function HerramientasModalVisorResponsiva({ registro, catalogoMap, usuariosMap, onCerrar }) {
  const [urlImagen, setUrlImagen] = S.useState(null)
  const [cargando, setCargando] = S.useState(false)
  const [error, setError] = S.useState("")

  S.useEffect(() => {
    if (!registro?.ruta) return
    setCargando(true)
    setError("")
    setUrlImagen(null)
    herramientasObtenerUrlFirmada(registro.ruta)
      .then((url) => setUrlImagen(url))
      .catch((err) => setError(err?.message || "No se pudo obtener la imagen firmada."))
      .finally(() => setCargando(false))
  }, [registro])

  if (!registro) return null

  const cat = registro.catalogoId ? catalogoMap.get(registro.catalogoId) : null
  const resp = registro.responsableId ? usuariosMap.get(registro.responsableId) : null

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "her-backdrop", onClick: onCerrar }),
      (0, U.jsxs)("div", {
        className: "her-dialog",
        children: [
          (0, U.jsxs)("div", {
            className: "her-modal-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", { className: "her-title", style: { fontSize: "1.12rem" }, children: registro.titulo || "Documento Digital" }),
                  (0, U.jsx)("p", { className: "her-hint", children: registro.subtitulo || "" }),
                ],
              }),
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, className: "her-btn her-btn-sm", children: "Cerrar" }),
            ],
          }),

          cat && (0, U.jsxs)("div", {
            className: "her-section-box",
            style: { gap: "0.35rem" },
            children: [
              (0, U.jsx)("div", { style: { fontWeight: 700 }, children: `${cat.nombre} (${cat.tipo_control})` }),
              (0, U.jsx)("div", { className: "her-hint", children: `Marca/Modelo: ${herramientasDescribirMarcaModelo(registro.marca, registro.modelo) || "Estándar"} · Serie: ${registro.serie || "S/N no aplica"}` }),
              resp && (0, U.jsx)("div", { className: "her-hint", children: `Responsable firmante: ${resp.Empleado} (Base ${registro.base})` }),
            ],
          }),

          error && (0, U.jsx)("div", { className: "her-banner her-banner-danger", children: error }),
          cargando && (0, U.jsx)("div", { className: "her-banner her-banner-blue", children: "Cargando documento desde Storage seguro…" }),

          urlImagen && (0, U.jsxs)("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.75rem" },
            children: [
              (0, U.jsx)("img", {
                src: urlImagen,
                alt: registro.titulo,
                style: { width: "100%", maxHeight: "340px", objectFit: "contain", borderRadius: "0.75rem", border: "1px solid var(--color-border)", background: "#ffffff" },
              }),
              (0, U.jsxs)("div", {
                style: { display: "flex", justifyContent: "flex-end", gap: "0.65rem" },
                children: [
                  (0, U.jsx)("a", {
                    href: urlImagen,
                    target: "_blank",
                    rel: "noreferrer",
                    download: "responsiva_herramienta.jpg",
                    className: "her-btn her-btn-navy her-btn-sm",
                    style: { textDecoration: "none" },
                    children: "Abrir / Descargar Imagen",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

// Modal: Alta Directa / Edición de Ficha o Estado de Kit en Inventario + Gestión de Catálogo
function HerramientasModalFichaInventario({
  abierto,
  itemEditar,
  esJefatura,
  alcanceGlobal,
  basesAutorizadas,
  opcionesBases,
  catalogo,
  usuariosOperativos,
  onCatalogoActualizado,
  onGuardado,
  onCerrar,
}) {
  const baseInicial = itemEditar?.base_operativa || basesAutorizadas?.[0] || "TOCC"
  const [modoTab, setModoTab] = S.useState("activo") // "activo" | "catalogo"
  const [baseOperativa, setBaseOperativa] = S.useState(baseInicial)
  const [catalogoId, setCatalogoId] = S.useState("")
  const [responsableId, setResponsableId] = S.useState("")
  const [marca, setMarca] = S.useState("")
  const [modelo, setModelo] = S.useState("")
  const [numeroSerie, setNumeroSerie] = S.useState("")
  const [sinSerie, setSinSerie] = S.useState(false)
  const [cantidad, setCantidad] = S.useState(1)
  const [estatus, setEstatus] = S.useState("Activo")
  const [estadoKit, setEstadoKit] = S.useState("Completo")
  const [detalleFaltantes, setDetalleFaltantes] = S.useState("")

  // Campos para nuevo concepto de catálogo (solo Jefatura)
  const [catNombre, setCatNombre] = S.useState("")
  const [catCategoria, setCatCategoria] = S.useState("Eléctrica")
  const [catControl, setCatControl] = S.useState("SERIADO")
  const [catPiezas, setCatPiezas] = S.useState("")

  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  const prevAbiertoFichaRef = S.useRef(false)
  const prevClaveFichaRef = S.useRef("")
  const hidratadoFichaRef = S.useRef(false)
  const claveFichaActual = itemEditar?.id || "__NUEVO__"

  S.useEffect(() => {
    const recienAbierto = abierto && (!prevAbiertoFichaRef.current || prevClaveFichaRef.current !== claveFichaActual)
    prevAbiertoFichaRef.current = abierto
    prevClaveFichaRef.current = claveFichaActual
    if (!abierto) {
      hidratadoFichaRef.current = false
      return
    }
    if (!recienAbierto) return

    const borrador = herramientasLeerBorradores().ficha
    if (borrador && borrador.claveFicha === claveFichaActual) {
      setModoTab(borrador.modoTab || "activo")
      setBaseOperativa(borrador.baseOperativa || baseInicial)
      setCatalogoId(borrador.catalogoId ?? "")
      setResponsableId(borrador.responsableId ?? "")
      setMarca(borrador.marca ?? "")
      setModelo(borrador.modelo ?? "")
      setNumeroSerie(borrador.numeroSerie ?? "")
      setSinSerie(Boolean(borrador.sinSerie))
      setCantidad(borrador.cantidad || 1)
      setEstatus(borrador.estatus || "Activo")
      setEstadoKit(borrador.estadoKit || "Completo")
      setDetalleFaltantes(borrador.detalleFaltantes ?? "")
      setCatNombre(borrador.catNombre ?? "")
      setCatCategoria(borrador.catCategoria || "Eléctrica")
      setCatControl(borrador.catControl || "SERIADO")
      setCatPiezas(borrador.catPiezas ?? "")
    } else {
      setModoTab("activo")
      setBaseOperativa(baseInicial)
      setCatalogoId(itemEditar?.catalogo_id || "")
      setResponsableId(itemEditar?.responsable_id || "")
      setMarca(itemEditar?.marca || "")
      setModelo(itemEditar?.modelo || "")
      setNumeroSerie(herramientasLimpiarSerie(itemEditar?.numero_serie) || "")
      setSinSerie(Boolean(itemEditar && !herramientasLimpiarSerie(itemEditar?.numero_serie)))
      setCantidad(itemEditar?.cantidad || 1)
      setEstatus(itemEditar?.estatus || "Activo")
      setEstadoKit(itemEditar?.estado_kit || "Completo")
      setDetalleFaltantes(itemEditar?.detalle_faltantes || "")
      setCatNombre("")
      setCatCategoria("Eléctrica")
      setCatControl("SERIADO")
      setCatPiezas("")
    }
    setGuardando(false)
    setError("")
    hidratadoFichaRef.current = true
  }, [abierto, claveFichaActual, itemEditar, baseInicial])

  S.useEffect(() => {
    if (!abierto || !hidratadoFichaRef.current) return
    herramientasGuardarBorradorClave("ficha", {
      claveFicha: claveFichaActual,
      modoTab,
      baseOperativa,
      catalogoId,
      responsableId,
      marca,
      modelo,
      numeroSerie,
      sinSerie,
      cantidad,
      estatus,
      estadoKit,
      detalleFaltantes,
      catNombre,
      catCategoria,
      catControl,
      catPiezas,
    })
  }, [
    abierto,
    claveFichaActual,
    modoTab,
    baseOperativa,
    catalogoId,
    responsableId,
    marca,
    modelo,
    numeroSerie,
    sinSerie,
    cantidad,
    estatus,
    estadoKit,
    detalleFaltantes,
    catNombre,
    catCategoria,
    catControl,
    catPiezas,
  ])

  if (!abierto) return null

  const conceptoSel = catalogo.find((c) => c.id === catalogoId) || null
  const esKit = conceptoSel?.tipo_control === "KIT"
  const esSeriado = conceptoSel?.tipo_control === "SERIADO"
  const esGranel = conceptoSel?.tipo_control === "GRANEL"

  const usuariosDeBase = usuariosOperativos.filter((u) => {
    const basesU = Array.isArray(u.Bases) && u.Bases.length > 0 ? u.Bases : u.Base ? [u.Base] : []
    return basesU.map((x) => String(x).toUpperCase()).includes(baseOperativa)
  })

  async function guardarActivo(e) {
    e.preventDefault()
    setError("")
    if (!catalogoId) {
      setError("Selecciona el concepto del catálogo.")
      return
    }
    if (esSeriado && !sinSerie && !numeroSerie.trim()) {
      setError("Ingresa el número de serie del equipo o marca «Sin serie visible / Genérico» si no lo trae.")
      return
    }
    if (esKit && estadoKit === "Incompleto" && detalleFaltantes.trim().length < 3) {
      setError("Especifica qué piezas faltan en el kit incompleto.")
      return
    }

    setGuardando(true)
    try {
      const serieNormalizada = esGranel || sinSerie ? null : herramientasLimpiarSerie(numeroSerie)
      const payload = {
        catalogo_id: catalogoId,
        base_operativa: baseOperativa,
        responsable_id: responsableId || null,
        marca: marca.trim() || null,
        modelo: modelo.trim() || null,
        numero_serie: serieNormalizada,
        cantidad: esSeriado || esKit ? 1 : Math.max(1, Number(cantidad) || 1),
        estatus,
        estado_kit: esKit ? estadoKit : null,
        detalle_faltantes: esKit && estadoKit === "Incompleto" ? detalleFaltantes.trim() : null,
      }

      if (itemEditar?.id) {
        const { data, error: err } = await H.from("tbl_inventario_herramientas")
          .update(payload)
          .eq("id", itemEditar.id)
          .select("*")
          .single()
        if (err) throw err
        onGuardado(data)
      } else {
        const { data, error: err } = await H.from("tbl_inventario_herramientas")
          .insert(payload)
          .select("*")
          .single()
        if (err) throw err
        onGuardado(data)
      }
    } catch (err) {
      setError(herramientasTraducirErrorGuardado(err, numeroSerie))
    } finally {
      setGuardando(false)
    }
  }

  async function crearConceptoCatalogo(e) {
    e.preventDefault()
    setError("")
    if (catNombre.trim().length < 3) {
      setError("Ingresa un nombre válido para el catálogo.")
      return
    }
    setGuardando(true)
    try {
      const { data, error: err } = await H.from("tbl_catalogo_herramientas")
        .insert({
          nombre: catNombre.trim(),
          categoria: catCategoria,
          tipo_control: catControl,
          piezas_kit: catControl === "KIT" && Number(catPiezas) > 0 ? Number(catPiezas) : null,
          activo: true,
        })
        .select("*")
        .single()
      if (err) throw err
      await onCatalogoActualizado(data)
      setCatNombre("")
      setCatPiezas("")
      setCatalogoId(data.id)
      setModoTab("activo")
    } catch (err) {
      setError(err?.message || "No se pudo crear el concepto en catálogo.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "her-backdrop", onClick: () => !guardando && onCerrar() }),
      (0, U.jsxs)("div", {
        className: "her-dialog",
        children: [
          (0, U.jsxs)("div", {
            className: "her-modal-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", {
                    className: "her-title",
                    style: { fontSize: "1.15rem" },
                    children: itemEditar ? "Actualizar Ficha / Estado de Kit" : "Alta en Inventario y Catálogo",
                  }),
                  (0, U.jsx)("p", { className: "her-hint", children: "Control de dotación física por base, serie y completitud de kits." }),
                ],
              }),
              (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn her-btn-sm", children: "Cerrar" }),
            ],
          }),

          !itemEditar && alcanceGlobal && (0, U.jsxs)("div", {
            className: "her-segmented",
            children: [
              (0, U.jsx)("button", {
                type: "button",
                onClick: () => setModoTab("activo"),
                className: `her-tab-btn ${modoTab === "activo" ? "is-active" : ""}`,
                children: "Registrar Activo en Base",
              }),
              (0, U.jsx)("button", {
                type: "button",
                onClick: () => setModoTab("catalogo"),
                className: `her-tab-btn ${modoTab === "catalogo" ? "is-active" : ""}`,
                children: "Catálogo Maestro (+ Concepto)",
              }),
            ],
          }),

          error && (0, U.jsx)("div", { className: "her-banner her-banner-danger", style: { fontWeight: 600 }, children: error }),

          modoTab === "activo"
            ? (0, U.jsxs)("form", {
              onSubmit: guardarActivo,
              style: { display: "flex", flexDirection: "column", gap: "1rem" },
              children: [
                (0, U.jsxs)("div", {
                  className: "her-two-col",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Base operativa" }),
                        (0, U.jsx)("select", {
                          value: baseOperativa,
                          disabled: Boolean(itemEditar && !esJefatura),
                          onChange: (e) => setBaseOperativa(e.target.value),
                          className: "her-select",
                          children: (esJefatura ? opcionesBases : opcionesBases.filter((b) => basesAutorizadas.includes(b.clave))).map((b) =>
                            (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)
                          ),
                        }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Responsable asignado" }),
                        (0, U.jsxs)("select", {
                          value: responsableId,
                          onChange: (e) => setResponsableId(e.target.value),
                          className: "her-select",
                          children: [
                            (0, U.jsx)("option", { value: "", children: "Sin asignar / Responsable de base" }),
                            ...usuariosDeBase.map((u) => (0, U.jsx)(
                              "option",
                              { value: u.id_usuario, children: `${u.Empleado} (${u.Nivel})` },
                              u.id_usuario
                            )),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),

                (0, U.jsxs)("label", {
                  className: "her-field",
                  children: [
                    (0, U.jsx)("span", { className: "her-label", children: "Concepto del catálogo" }),
                    (0, U.jsxs)("select", {
                      value: catalogoId,
                      onChange: (e) => setCatalogoId(e.target.value),
                      className: "her-select",
                      children: [
                        (0, U.jsx)("option", { value: "", children: "Selecciona herramienta…" }),
                        ...catalogo.filter((c) => c.activo || c.id === catalogoId).map((c) => (0, U.jsx)(
                          "option",
                          { value: c.id, children: `${c.nombre} — ${c.categoria} (${c.tipo_control})` },
                          c.id
                        )),
                      ],
                    }),
                  ],
                }),

                (0, U.jsxs)("div", {
                  className: "her-three-col",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Marca" }),
                        (0, U.jsx)("input", { type: "text", value: marca, onChange: (e) => setMarca(e.target.value), placeholder: "Ej. DeWalt, Urrea", className: "her-input" }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Modelo" }),
                        (0, U.jsx)("input", { type: "text", value: modelo, onChange: (e) => setModelo(e.target.value), placeholder: "Ej. DCD778", className: "her-input tabular" }),
                      ],
                    }),
                    (0, U.jsxs)("div", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", {
                          className: "her-label",
                          children: esGranel ? "Número de Serie (No aplica)" : esSeriado ? "Número de Serie" : "Número de Serie (Opcional)",
                        }),
                        (0, U.jsx)("input", {
                          type: "text",
                          disabled: esGranel || sinSerie,
                          value: esGranel || sinSerie ? "" : numeroSerie,
                          onChange: (e) => setNumeroSerie(e.target.value.toUpperCase()),
                          placeholder: esGranel
                            ? "No aplica en GRANEL"
                            : sinSerie
                              ? "Se guardará sin serie"
                              : "Ej. 081576",
                          className: "her-input tabular",
                        }),
                        !esGranel && (0, U.jsxs)("label", {
                          style: { display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.76rem", color: "#475569", cursor: "pointer", marginTop: "0.15rem" },
                          children: [
                            (0, U.jsx)("input", {
                              type: "checkbox",
                              checked: sinSerie,
                              onChange: (e) => {
                                setSinSerie(e.target.checked)
                                if (e.target.checked) setNumeroSerie("")
                              },
                            }),
                            "Sin serie visible / Genérico",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),

                (0, U.jsxs)("div", {
                  className: "her-two-col",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Estatus físico" }),
                        (0, U.jsx)("select", {
                          value: estatus,
                          onChange: (e) => setEstatus(e.target.value),
                          className: "her-select",
                          children: HER_ESTATUS_INVENTARIO.map((est) => (0, U.jsx)("option", { value: est, children: est }, est)),
                        }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Cantidad" }),
                        (0, U.jsx)("input", {
                          type: "number",
                          min: 1,
                          readOnly: esSeriado || esKit,
                          value: esSeriado || esKit ? 1 : cantidad,
                          onChange: (e) => setCantidad(Math.max(1, Number(e.target.value) || 1)),
                          className: "her-input tabular",
                        }),
                      ],
                    }),
                  ],
                }),

                esKit && (0, U.jsxs)("div", {
                  className: "her-section-box",
                  children: [
                    (0, U.jsx)("span", { className: "her-section-title", children: `Integridad del Juego / Kit${conceptoSel?.piezas_kit ? ` (${conceptoSel.piezas_kit} piezas totales)` : ""}` }),
                    (0, U.jsx)("select", {
                      value: estadoKit,
                      onChange: (e) => setEstadoKit(e.target.value),
                      className: "her-select",
                      children: HER_ESTADOS_KIT.map((ek) => (0, U.jsx)("option", { value: ek, children: ek }, ek)),
                    }),
                    estadoKit === "Incompleto" && (0, U.jsx)("textarea", {
                      value: detalleFaltantes,
                      onChange: (e) => setDetalleFaltantes(e.target.value),
                      placeholder: "Especifica las piezas faltantes (ej. falta dado 10mm y extensión corta)…",
                      className: "her-textarea",
                    }),
                  ],
                }),

                (0, U.jsxs)("div", {
                  className: "her-modal-footer",
                  children: [
                    (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn", children: "Cancelar" }),
                    (0, U.jsx)("button", { type: "submit", disabled: guardando, className: "her-btn her-btn-primary", children: guardando ? "Guardando…" : "Guardar en Inventario" }),
                  ],
                }),
              ],
            })
            : (0, U.jsxs)("form", {
              onSubmit: crearConceptoCatalogo,
              style: { display: "flex", flexDirection: "column", gap: "1rem" },
              children: [
                (0, U.jsxs)("label", {
                  className: "her-field",
                  children: [
                    (0, U.jsx)("span", { className: "her-label", children: "Nombre estandarizado del concepto (sin marca)" }),
                    (0, U.jsx)("input", {
                      type: "text",
                      value: catNombre,
                      onChange: (e) => setCatNombre(e.target.value),
                      placeholder: "Ej. Pinza Amperimétrica Digital",
                      className: "her-input",
                      required: true,
                    }),
                  ],
                }),
                (0, U.jsxs)("div", {
                  className: "her-two-col",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Categoría" }),
                        (0, U.jsx)("select", {
                          value: catCategoria,
                          onChange: (e) => setCatCategoria(e.target.value),
                          className: "her-select",
                          children: HER_CATEGORIAS.map((c) => (0, U.jsx)("option", { value: c, children: c }, c)),
                        }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "her-field",
                      children: [
                        (0, U.jsx)("span", { className: "her-label", children: "Tipo de control" }),
                        (0, U.jsx)("select", {
                          value: catControl,
                          onChange: (e) => setCatControl(e.target.value),
                          className: "her-select",
                          children: HER_TIPOS_CONTROL.map((t) => (0, U.jsx)("option", { value: t.value, children: t.label }, t.value)),
                        }),
                      ],
                    }),
                  ],
                }),
                catControl === "KIT" && (0, U.jsxs)("label", {
                  className: "her-field",
                  children: [
                    (0, U.jsx)("span", { className: "her-label", children: "Número total de piezas del Kit" }),
                    (0, U.jsx)("input", {
                      type: "number",
                      min: 1,
                      value: catPiezas,
                      onChange: (e) => setCatPiezas(e.target.value),
                      placeholder: "Ej. 32",
                      className: "her-input tabular",
                    }),
                  ],
                }),
                (0, U.jsxs)("div", {
                  className: "her-modal-footer",
                  children: [
                    (0, U.jsx)("button", { type: "button", onClick: onCerrar, disabled: guardando, className: "her-btn", children: "Cancelar" }),
                    (0, U.jsx)("button", { type: "submit", disabled: guardando, className: "her-btn her-btn-navy", children: guardando ? "Creando…" : "Agregar al Catálogo Maestro" }),
                  ],
                }),
              ],
            }),
        ],
      }),
    ],
  })
}

// Componente Principal de la Pestaña Herramientas
function HerramientasModulo() {
  const { usuario } = Uc()
  const nivel = herramientasNormalizar(usuario?.Nivel)
  const esJefatura = ["jefe", "gerente"].includes(nivel)
  // Jefatura con "Bases" asignadas conserva su rol, pero solo opera esas bases
  const alcanceGlobal = esJefatura && !(Array.isArray(usuario?.Bases) && usuario.Bases.length > 0)
  const esCoordinador = nivel === "coordinador"
  const puedeOperar = ["auxiliar", "tecnico", "coordinador", "jefe", "gerente"].includes(nivel)
  const puedeAdministrarBase = esJefatura || esCoordinador
  const modoDemoSinSesion = typeof localStorage !== "undefined" && localStorage.getItem("modo_demo_jefe") === "true"

  const basesAutorizadasKey = Array.isArray(usuario?.Bases) && usuario.Bases.length > 0
    ? Array.from(new Set(usuario.Bases.map((b) => String(b ?? "").trim().toUpperCase()).filter(Boolean))).join("|")
    : String(usuario?.Base ?? "").trim().toUpperCase()

  const basesAutorizadas = S.useMemo(
    () => (basesAutorizadasKey ? basesAutorizadasKey.split("|") : []),
    [basesAutorizadasKey]
  )

  const estadoGuardadoHer = S.useMemo(() => herramientasLeerBorradores(), [])
  const [subVista, setSubVista] = S.useState(estadoGuardadoHer.subVista || "inventario")
  const [catalogo, setCatalogo] = S.useState([])
  const [inventario, setInventario] = S.useState([])
  const [solicitudes, setSolicitudes] = S.useState([])
  const [auditorias, setAuditorias] = S.useState([])
  const [catalogoBases, setCatalogoBases] = S.useState([])
  const [usuariosOperativos, setUsuariosOperativos] = S.useState([])

  const [cargando, setCargando] = S.useState(true)
  const [errorCarga, setErrorCarga] = S.useState("")
  const [avisoExito, setAvisoExito] = S.useState("")

  // Filtros Sub-vista 1: Inventario por Base
  const [invFiltroBase, setInvFiltroBase] = S.useState("")
  const [invFiltroCat, setInvFiltroCat] = S.useState("")
  const [invFiltroEstatus, setInvFiltroEstatus] = S.useState("")
  const [invFiltroTexto, setInvFiltroTexto] = S.useState("")
  const [invSoloIncompletos, setInvSoloIncompletos] = S.useState(false)
  const [invSinResponsiva, setInvSinResponsiva] = S.useState(false)

  // Filtros Sub-vista 2: Solicitudes y Envíos
  const [solFiltroBase, setSolFiltroBase] = S.useState("")
  const [solFiltroEstatus, setSolFiltroEstatus] = S.useState("")
  const [solFiltroTexto, setSolFiltroTexto] = S.useState("")

  // Estado Sub-vista 3: Auditoría / Inventario Anual (persistido al cambiar de pestaña)
  const [audPeriodo, setAudPeriodo] = S.useState(estadoGuardadoHer.audPeriodo || herramientasPeriodoDefault())
  const [audBaseSeleccionada, setAudBaseSeleccionada] = S.useState(estadoGuardadoHer.audBaseSeleccionada || "")
  const [audBorradores, setAudBorradores] = S.useState(
    () => herramientasMemoria.audBorradores || estadoGuardadoHer.audBorradores || {}
  )
  const [audGuardandoId, setAudGuardandoId] = S.useState(null)
  const [audGuardandoLote, setAudGuardandoLote] = S.useState(false)

  // Modales activos (se restauran si el usuario cambió de pestaña sin cerrar)
  const [modalSolicitarAbierto, setModalSolicitarAbierto] = S.useState(Boolean(estadoGuardadoHer.modalSolicitarAbierto))
  const [modalFichaInv, setModalFichaInv] = S.useState(
    estadoGuardadoHer.modalFichaInv?.abierto
      ? estadoGuardadoHer.modalFichaInv
      : { abierto: false, item: null }
  )
  const [modalRevision, setModalRevision] = S.useState(estadoGuardadoHer.modalRevision || null) // { solicitud, modo }
  const [modalDespacho, setModalDespacho] = S.useState(estadoGuardadoHer.modalDespacho || null) // solicitud
  const [modalRecepcionFirma, setModalRecepcionFirma] = S.useState(null) // { tipo, solicitud | item }
  const [visorDocumento, setVisorDocumento] = S.useState(null)

  S.useEffect(() => {
    herramientasGuardarBorradorClave("subVista", subVista)
  }, [subVista])

  S.useEffect(() => {
    herramientasGuardarBorradorClave("audPeriodo", audPeriodo)
  }, [audPeriodo])

  S.useEffect(() => {
    herramientasGuardarBorradorClave("audBaseSeleccionada", audBaseSeleccionada)
  }, [audBaseSeleccionada])

  S.useEffect(() => {
    herramientasMemoria.audBorradores = audBorradores
    const serializable = {}
    for (const [k, v] of Object.entries(audBorradores || {})) {
      if (v && typeof v === "object") {
        serializable[k] = {
          estatus_encontrado: v.estatus_encontrado,
          observaciones: v.observaciones,
        }
      }
    }
    herramientasGuardarBorradorClave("audBorradores", serializable)
  }, [audBorradores])

  S.useEffect(() => {
    herramientasGuardarBorradorClave("modalSolicitarAbierto", modalSolicitarAbierto)
  }, [modalSolicitarAbierto])

  S.useEffect(() => {
    herramientasGuardarBorradorClave("modalFichaInv", modalFichaInv)
  }, [modalFichaInv])

  S.useEffect(() => {
    herramientasGuardarBorradorClave("modalRevision", modalRevision)
  }, [modalRevision])

  S.useEffect(() => {
    herramientasGuardarBorradorClave("modalDespacho", modalDespacho)
  }, [modalDespacho])

  S.useEffect(() => {
    herramientasInyectarEstilos()
  }, [])

  S.useEffect(() => {
    if (!audBaseSeleccionada && basesAutorizadas.length > 0) {
      setAudBaseSeleccionada(basesAutorizadas[0])
    }
  }, [basesAutorizadas, audBaseSeleccionada])

  const cargarTodo = S.useCallback(async () => {
    setCargando(true)
    setErrorCarga("")
    if (modoDemoSinSesion) {
      setCatalogo([
        { id: "demo-1", nombre: "Taladro Rotomartillo Inalámbrico", categoria: "Eléctrica", tipo_control: "SERIADO", piezas_kit: null, activo: true },
        { id: "demo-2", nombre: "Juego de Dados y Matraca Mecánico", categoria: "Juego/Kit", tipo_control: "KIT", piezas_kit: 40, activo: true },
      ])
      setInventario([])
      setSolicitudes([])
      setAuditorias([])
      setCatalogoBases([{ clave: "TOCC", nombre: "OCCIDENTE", tiene_coordinador: true }])
      setCargando(false)
      return
    }

    try {
      const [catRes, invRes, solRes, audRes, basesRes, usrRes] = await Promise.all([
        H.from("tbl_catalogo_herramientas").select("*").order("categoria").order("nombre"),
        H.from("tbl_inventario_herramientas").select("*").order("base_operativa").order("created_at", { ascending: false }),
        H.from("tbl_solicitudes_herramienta").select("*").order("created_at", { ascending: false }).limit(600),
        H.from("tbl_auditorias_inventario").select("*").eq("periodo", audPeriodo),
        H.from("catalogo_bases").select("clave, nombre, activo, tiene_coordinador").eq("activo", true).order("clave"),
        H.from("tbl_usuarios").select('id_usuario, "Empleado", "Clave", "Nivel", "Base", "Bases", "Activo"').eq("Activo", true),
      ])

      if (catRes.error) throw catRes.error
      if (invRes.error) throw invRes.error
      if (solRes.error) throw solRes.error
      if (audRes.error) throw audRes.error

      setCatalogo(catRes.data ?? [])
      setInventario(invRes.data ?? [])
      setSolicitudes(solRes.data ?? [])
      setAuditorias(audRes.data ?? [])
      setCatalogoBases(basesRes.data ?? [])
      setUsuariosOperativos((usrRes.data ?? []).filter((u) => u.Nivel && String(u.Nivel).trim() !== ""))

      if (!audBaseSeleccionada && (basesRes.data ?? []).length > 0 && basesAutorizadas.length === 0) {
        setAudBaseSeleccionada(basesRes.data[0].clave)
      }
    } catch (err) {
      setErrorCarga(err?.message || "No se pudo cargar la información de Herramientas desde Supabase.")
    } finally {
      setCargando(false)
    }
  }, [audPeriodo, modoDemoSinSesion, audBaseSeleccionada, basesAutorizadas])

  S.useEffect(() => {
    cargarTodo()
  }, [cargarTodo])

  const catalogoMap = S.useMemo(() => {
    const m = new Map()
    for (const c of catalogo) m.set(c.id, c)
    return m
  }, [catalogo])

  const usuariosMap = S.useMemo(() => {
    const m = new Map()
    for (const u of usuariosOperativos) m.set(u.id_usuario, u)
    return m
  }, [usuariosOperativos])

  const inventarioMap = S.useMemo(() => {
    const m = new Map()
    for (const i of inventario) m.set(i.id, i)
    return m
  }, [inventario])

  const opcionesBases = S.useMemo(() => {
    const m = new Map()
    for (const b of catalogoBases) {
      if (b?.clave) m.set(String(b.clave).toUpperCase(), { clave: String(b.clave).toUpperCase(), nombre: b.nombre || b.clave, tiene_coordinador: b.tiene_coordinador !== false })
    }
    for (const cl of basesAutorizadas) {
      if (!m.has(cl)) m.set(cl, { clave: cl, nombre: cl, tiene_coordinador: true })
    }
    const lista = Array.from(m.values()).sort((a, b) => a.clave.localeCompare(b.clave))
    return esJefatura && !alcanceGlobal ? lista.filter((b) => basesAutorizadas.includes(b.clave)) : lista
  }, [catalogoBases, basesAutorizadas, esJefatura, alcanceGlobal])

  const catalogoActivo = S.useMemo(() => catalogo.filter((c) => c.activo), [catalogo])

  // Envíos actualmente en tránsito hacia la(s) base(s) del usuario
  const enviosEnRuta = S.useMemo(
    () => solicitudes.filter((s) => s.estatus_flujo === "En ruta al solicitante"),
    [solicitudes]
  )

  const conteoPorConfirmar = S.useMemo(
    () => solicitudes.filter((s) => s.estatus_flujo === "Pendiente por Confirmar").length,
    [solicitudes]
  )
  const conteoPorAutorizar = S.useMemo(
    () => solicitudes.filter((s) => s.estatus_flujo === "Pendiente por Autorizar").length,
    [solicitudes]
  )
  const conteoEnProceso = S.useMemo(
    () => solicitudes.filter((s) => s.estatus_flujo === "En Proceso").length,
    [solicitudes]
  )

  // Filtrado de Inventario por Base
  const inventarioFiltrado = S.useMemo(() => {
    const q = herramientasNormalizar(invFiltroTexto)
    return inventario.filter((item) => {
      const cat = catalogoMap.get(item.catalogo_id)
      const resp = usuariosMap.get(item.responsable_id)
      if (invFiltroBase && item.base_operativa !== invFiltroBase) return false
      if (invFiltroCat && cat?.categoria !== invFiltroCat) return false
      if (invFiltroEstatus && item.estatus !== invFiltroEstatus) return false
      if (invSoloIncompletos && item.estado_kit !== "Incompleto") return false
      if (invSinResponsiva && Boolean(item.responsiva_firma_url)) return false
      if (q) {
        const texto = herramientasNormalizar(
          `${cat?.nombre ?? ""} ${item.marca ?? ""} ${item.modelo ?? ""} ${item.numero_serie ?? ""} ${item.base_operativa} ${resp?.Empleado ?? ""}`
        )
        if (!texto.includes(q)) return false
      }
      return true
    })
  }, [inventario, catalogoMap, usuariosMap, invFiltroBase, invFiltroCat, invFiltroEstatus, invFiltroTexto, invSoloIncompletos, invSinResponsiva])

  // Filtrado de Solicitudes
  const solicitudesFiltradas = S.useMemo(() => {
    const q = herramientasNormalizar(solFiltroTexto)
    return solicitudes.filter((sol) => {
      if (solFiltroBase && sol.base_solicitante !== solFiltroBase) return false
      if (solFiltroEstatus && sol.estatus_flujo !== solFiltroEstatus) return false
      if (q) {
        const catSol = catalogoMap.get(sol.catalogo_id)
        const catEnt = catalogoMap.get(sol.catalogo_entregado_id)
        const usr = usuariosMap.get(sol.solicitante_id)
        const texto = herramientasNormalizar(
          `${sol.folio} ${sol.base_solicitante} ${catSol?.nombre ?? ""} ${catEnt?.nombre ?? ""} ${sol.herramienta_sugerida ?? ""} ${sol.serie_asignada ?? ""} ${sol.folio_carta_porte ?? ""} ${usr?.Empleado ?? ""}`
        )
        if (!texto.includes(q)) return false
      }
      return true
    })
  }, [solicitudes, catalogoMap, usuariosMap, solFiltroBase, solFiltroEstatus, solFiltroTexto])

  // Datos de Auditoría por Base y Consolidado
  const auditoriaPorHerramienta = S.useMemo(() => {
    const m = new Map()
    for (const a of auditorias) {
      if (a.periodo === audPeriodo) m.set(a.herramienta_id, a)
    }
    return m
  }, [auditorias, audPeriodo])

  const herramientasAuditarBase = S.useMemo(() => {
    const baseTarget = audBaseSeleccionada || basesAutorizadas[0] || ""
    return inventario.filter((i) => i.base_operativa === baseTarget && i.estatus !== "Baja")
  }, [inventario, audBaseSeleccionada, basesAutorizadas])

  const resumenConsolidadoBases = S.useMemo(() => {
    const activos = inventario.filter((i) => i.estatus !== "Baja")
    const porBase = new Map()
    for (const item of activos) {
      if (!porBase.has(item.base_operativa)) {
        porBase.set(item.base_operativa, {
          base: item.base_operativa,
          total: 0,
          auditadas: 0,
          ok: 0,
          incompletos: 0,
          danados: 0,
          faltantes: 0,
        })
      }
      const g = porBase.get(item.base_operativa)
      g.total += 1
      const aud = auditoriaPorHerramienta.get(item.id)
      if (aud) {
        g.auditadas += 1
        if (aud.estatus_encontrado === "OK") g.ok += 1
        else if (aud.estatus_encontrado === "Incompleto") g.incompletos += 1
        else if (aud.estatus_encontrado === "Dañado") g.danados += 1
        else if (aud.estatus_encontrado === "Faltante") g.faltantes += 1
      }
    }
    return Array.from(porBase.values()).sort((a, b) => a.base.localeCompare(b.base))
  }, [inventario, auditoriaPorHerramienta])

  const incidenciasAuditoria = S.useMemo(() => {
    return auditorias.filter((a) => a.periodo === audPeriodo && a.estatus_encontrado !== "OK")
  }, [auditorias, audPeriodo])

  function obtenerBorradorAuditoria(item) {
    if (audBorradores[item.id]) return audBorradores[item.id]
    const guardado = auditoriaPorHerramienta.get(item.id)
    return {
      estatus_encontrado: guardado?.estatus_encontrado || "",
      observaciones: guardado?.observaciones || "",
      foto_evidencia_url: guardado?.foto_evidencia_url || "",
      fotoLocal: null,
      comprimiendo: false,
    }
  }

  function actualizarBorradorAuditoria(herramientaId, cambiosParciales) {
    setAudBorradores((prev) => {
      const actual = prev[herramientaId] || (() => {
        const g = auditoriaPorHerramienta.get(herramientaId)
        return {
          estatus_encontrado: g?.estatus_encontrado || "",
          observaciones: g?.observaciones || "",
          foto_evidencia_url: g?.foto_evidencia_url || "",
          fotoLocal: null,
          comprimiendo: false,
        }
      })()
      return {
        ...prev,
        [herramientaId]: { ...actual, ...cambiosParciales },
      }
    })
  }

  async function seleccionarFotoAuditoria(item, archivo) {
    actualizarBorradorAuditoria(item.id, { comprimiendo: true })
    try {
      const opt = await herramientasComprimirImagen(archivo)
      actualizarBorradorAuditoria(item.id, { fotoLocal: opt, comprimiendo: false })
    } catch (err) {
      setErrorCarga(err?.message || "No se pudo comprimir la foto de auditoría.")
      actualizarBorradorAuditoria(item.id, { comprimiendo: false })
    }
  }

  async function guardarRenglonAuditoria(item, estatusForzado = null) {
    if (!usuario?.id_usuario) {
      setErrorCarga("Inicia sesión con tu clave de colaborador para registrar auditoría.")
      return
    }
    const borrador = obtenerBorradorAuditoria(item)
    const estatusFinal = estatusForzado || borrador.estatus_encontrado
    if (!estatusFinal) {
      setErrorCarga("Selecciona el estado encontrado (OK, Incompleto, Dañado o Faltante).")
      return
    }
    if (estatusFinal === "Dañado" && !borrador.fotoLocal?.blob && !borrador.foto_evidencia_url) {
      setErrorCarga("Para reportar una herramienta como «Dañado» en auditoría es obligatorio adjuntar fotografía.")
      return
    }

    setErrorCarga("")
    setAudGuardandoId(item.id)
    try {
      let rutaFoto = borrador.fotoLocal?.rutaSubida || borrador.foto_evidencia_url || null
      if (borrador.fotoLocal?.blob && !borrador.fotoLocal.rutaSubida) {
        const ruta = herramientasGenerarRutaStorage("auditorias", item.base_operativa, audPeriodo)
        rutaFoto = await herramientasSubirBlobStorage(borrador.fotoLocal.blob, ruta)
      }

      const { data, error: err } = await H.from("tbl_auditorias_inventario")
        .upsert(
          {
            periodo: audPeriodo,
            base_operativa: item.base_operativa,
            herramienta_id: item.id,
            estatus_encontrado: estatusFinal,
            observaciones: (borrador.observaciones || "").trim(),
            foto_evidencia_url: rutaFoto,
            auditado_por: usuario.id_usuario,
          },
          { onConflict: "periodo,herramienta_id" }
        )
        .select("*")
        .single()

      if (err) throw err

      // Sincronizar estado de kit si se auditó Incompleto u OK en un KIT
      const cat = catalogoMap.get(item.catalogo_id)
      if (cat?.tipo_control === "KIT" && puedeAdministrarBase) {
        if (estatusFinal === "Incompleto" && (borrador.observaciones || "").trim().length >= 3) {
          await H.from("tbl_inventario_herramientas")
            .update({ estado_kit: "Incompleto", detalle_faltantes: borrador.observaciones.trim() })
            .eq("id", item.id)
        } else if (estatusFinal === "OK" && item.estado_kit === "Incompleto") {
          await H.from("tbl_inventario_herramientas")
            .update({ estado_kit: "Completo", detalle_faltantes: null })
            .eq("id", item.id)
        }
      }

      setAuditorias((prev) => {
        const resto = prev.filter((x) => !(x.periodo === data.periodo && x.herramienta_id === data.herramienta_id))
        return [data, ...resto]
      })
      actualizarBorradorAuditoria(item.id, {
        estatus_encontrado: estatusFinal,
        foto_evidencia_url: rutaFoto || "",
        fotoLocal: null,
      })
      setAvisoExito(`Renglón auditado (${estatusFinal}) en base ${item.base_operativa}.`)
    } catch (err) {
      setErrorCarga(err?.message || "No se pudo guardar el registro de auditoría.")
    } finally {
      setAudGuardandoId(null)
    }
  }

  async function marcarRestantesComoOk() {
    if (!usuario?.id_usuario) return
    const sinAuditar = herramientasAuditarBase.filter((item) => !auditoriaPorHerramienta.has(item.id))
    if (sinAuditar.length === 0) return

    setAudGuardandoLote(true)
    setErrorCarga("")
    try {
      const filas = sinAuditar.map((item) => ({
        periodo: audPeriodo,
        base_operativa: item.base_operativa,
        herramienta_id: item.id,
        estatus_encontrado: "OK",
        observaciones: "Verificado sin novedad",
        foto_evidencia_url: null,
        auditado_por: usuario.id_usuario,
      }))
      const { data, error: err } = await H.from("tbl_auditorias_inventario")
        .upsert(filas, { onConflict: "periodo,herramienta_id" })
        .select("*")
      if (err) throw err
      setAuditorias((prev) => {
        const idsNuevos = new Set((data ?? []).map((d) => `${d.periodo}_${d.herramienta_id}`))
        const filtrados = prev.filter((x) => !idsNuevos.has(`${x.periodo}_${x.herramienta_id}`))
        return [...(data ?? []), ...filtrados]
      })
      setAvisoExito(`Se marcaron ${sinAuditar.length} herramientas pendientes como OK en ${audBaseSeleccionada}.`)
    } catch (err) {
      setErrorCarga(err?.message || "Error al guardar lote de auditoría.")
    } finally {
      setAudGuardandoLote(false)
    }
  }

  function exportarCsvInventario() {
    if (inventarioFiltrado.length === 0) return
    const cols = ["Base", "Categoria", "Concepto", "Tipo_Control", "Marca", "Modelo", "Numero_Serie", "Cantidad", "Estatus", "Estado_Kit", "Detalle_Faltantes", "Responsable", "Responsiva_Firmada", "Fecha_Asignacion"]
    const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`
    const rows = inventarioFiltrado.map((i) => {
      const c = catalogoMap.get(i.catalogo_id)
      const u = usuariosMap.get(i.responsable_id)
      return [
        i.base_operativa,
        c?.categoria || "",
        c?.nombre || "",
        c?.tipo_control || "",
        i.marca || "",
        i.modelo || "",
        i.numero_serie || "",
        i.cantidad,
        i.estatus,
        i.estado_kit || "",
        i.detalle_faltantes || "",
        u?.Empleado || "",
        i.responsiva_firma_url ? "SI" : "NO",
        herramientasFormatearFecha(i.fecha_asignacion),
      ]
    })
    const csv = [cols, ...rows].map((r) => r.map(esc).join(",")).join("\r\n")
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `inventario_herramientas_${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  function exportarCsvAuditoria() {
    if (auditorias.length === 0) return
    const cols = ["Periodo", "Base", "Concepto", "Marca_Modelo", "Numero_Serie", "Estatus_Encontrado", "Observaciones", "Auditado_Por", "Fecha"]
    const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`
    const rows = auditorias.map((a) => {
      const inv = inventarioMap.get(a.herramienta_id)
      const cat = inv ? catalogoMap.get(inv.catalogo_id) : null
      const usr = usuariosMap.get(a.auditado_por)
      return [
        a.periodo,
        a.base_operativa,
        cat?.nombre || "",
        herramientasDescribirMarcaModelo(inv?.marca, inv?.modelo),
        inv?.numero_serie || "",
        a.estatus_encontrado,
        a.observaciones || "",
        usr?.Empleado || "",
        herramientasFormatearFecha(a.updated_at || a.created_at),
      ]
    })
    const csv = [cols, ...rows].map((r) => r.map(esc).join(",")).join("\r\n")
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `consolidado_auditoria_${audPeriodo}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const etiquetaAlcance = alcanceGlobal
    ? "Panorama global · Todas las bases"
    : basesAutorizadas.length > 0
      ? `${esJefatura ? "Bases asignadas" : "Base operativa"}: ${basesAutorizadas.join(", ")}`
      : "Alcance por base"

  const badgesPendientesSolicitudes = (esCoordinador ? conteoPorConfirmar : 0)
    + (esJefatura ? conteoPorAutorizar + conteoEnProceso : 0)
    + enviosEnRuta.length

  return (0, U.jsxs)("div", {
    className: "her-page",
    children: [
      // Encabezado
      (0, U.jsxs)("div", {
        className: "her-header",
        children: [
          (0, U.jsxs)("div", {
            className: "her-header-info",
            children: [
              (0, U.jsxs)("div", {
                className: "her-title-row",
                children: [
                  (0, U.jsx)("h2", { className: "her-title", children: "Herramientas y Responsivas" }),
                  (0, U.jsx)("span", {
                    className: "her-pill",
                    style: { background: "var(--color-teal-bg)", color: "#085c52" },
                    children: etiquetaAlcance,
                  }),
                ],
              }),
              (0, U.jsx)("p", {
                className: "her-subtitle",
                children: "Control de dotación por base, solicitudes, carta porte interna, firma digital de responsivas y corte anual de inventario.",
              }),
            ],
          }),
          (0, U.jsxs)("div", {
            className: "her-actions",
            children: [
              (0, U.jsx)("button", {
                type: "button",
                onClick: cargarTodo,
                disabled: cargando,
                className: "her-btn",
                children: cargando ? "Actualizando…" : "Actualizar",
              }),
              puedeAdministrarBase && (0, U.jsx)("button", {
                type: "button",
                onClick: () => setModalFichaInv({ abierto: true, item: null }),
                className: "her-btn",
                children: alcanceGlobal ? "Catálogo / Alta Directa" : basesAutorizadas.length > 1 ? "Alta en Mis Bases" : "Alta en Mi Base",
              }),
              puedeOperar && (0, U.jsx)("button", {
                type: "button",
                onClick: () => {
                  setAvisoExito("")
                  setModalSolicitarAbierto(true)
                },
                className: "her-btn her-btn-primary",
                children: "Solicitar Herramienta",
              }),
            ],
          }),
        ],
      }),

      errorCarga && (0, U.jsx)("div", { role: "alert", className: "her-banner her-banner-danger", style: { fontWeight: 600 }, children: errorCarga }),

      avisoExito && (0, U.jsxs)("div", {
        role: "status",
        className: "her-banner her-banner-teal",
        style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", fontWeight: 600 },
        children: [
          (0, U.jsx)("span", { children: avisoExito }),
          (0, U.jsx)("button", { type: "button", onClick: () => setAvisoExito(""), className: "her-link-btn", children: "Ocultar" }),
        ],
      }),

      // Alerta destacada global cuando existen herramientas "En ruta al solicitante"
      enviosEnRuta.length > 0 && (0, U.jsxs)("div", {
        className: "her-transit-box",
        children: [
          (0, U.jsxs)("div", {
            style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem", flexWrap: "wrap" },
            children: [
              (0, U.jsx)("strong", {
                style: { fontSize: "0.94rem", color: "#085c52" },
                children: `Material en camino hacia base (${enviosEnRuta.length} envío${enviosEnRuta.length > 1 ? "s" : ""} «En ruta al solicitante»)`,
              }),
              (0, U.jsx)("span", {
                className: "her-hint",
                children: "Al recibir el paquete, verifica serie/piezas y firma la responsiva para ingresarlo al inventario.",
              }),
            ],
          }),
          ...enviosEnRuta.map((sol) => {
            const catEnt = catalogoMap.get(sol.catalogo_entregado_id || sol.catalogo_id)
            const mm = herramientasDescribirMarcaModelo(sol.marca_asignada, sol.modelo_asignado)
            return (0, U.jsxs)("div", {
              className: "her-transit-item",
              children: [
                (0, U.jsxs)("div", {
                  style: { display: "flex", flexDirection: "column", gap: "0.25rem", flex: "1 1 280px" },
                  children: [
                    (0, U.jsxs)("div", {
                      style: { fontWeight: 700, fontSize: "0.9rem" },
                      children: [
                        (0, U.jsx)("span", { className: "tabular", style: { color: "#0f766e" }, children: `${sol.folio} · ` }),
                        catEnt?.nombre || sol.herramienta_sugerida || "Herramienta",
                        mm ? ` (${mm})` : "",
                        sol.serie_asignada ? ` · S/N: ${sol.serie_asignada}` : "",
                      ],
                    }),
                    (0, U.jsxs)("div", {
                      className: "her-hint tabular",
                      children: [
                        `Carta Porte: ${sol.folio_carta_porte || "—"} · Ruta: ${sol.origen_envio || "—"} → ${sol.destino_envio || sol.base_solicitante}`,
                        ` · Salida: ${herramientasFormatearFecha(sol.hora_salida)}`,
                        sol.hora_llegada_estimada ? ` · Est. llegada: ${herramientasFormatearFecha(sol.hora_llegada_estimada)}` : "",
                      ],
                    }),
                  ],
                }),
                puedeOperar && (0, U.jsxs)("button", {
                  type: "button",
                  onClick: () => setModalRecepcionFirma({ tipo: "solicitud", solicitud: sol }),
                  className: "her-btn her-btn-primary",
                  children: [(0, U.jsx)(HerramientasIconoPluma, { size: 16 }), "Confirmar Recepción y Firmar Responsiva"],
                }),
              ],
            }, sol.id)
          }),
        ],
      }),

      // Navegación interna de las 3 sub-vistas
      (0, U.jsxs)("div", {
        className: "her-toolbar",
        children: [
          (0, U.jsxs)("div", {
            className: "her-segmented",
            role: "tablist",
            children: [
              (0, U.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": subVista === "inventario",
                onClick: () => setSubVista("inventario"),
                className: `her-tab-btn ${subVista === "inventario" ? "is-active" : ""}`,
                children: `Inventario por Base (${inventarioFiltrado.length})`,
              }),
              (0, U.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": subVista === "solicitudes",
                onClick: () => setSubVista("solicitudes"),
                className: `her-tab-btn ${subVista === "solicitudes" ? "is-active" : ""}`,
                children: [
                  `Solicitudes y Envíos (${solicitudesFiltradas.length})`,
                  badgesPendientesSolicitudes > 0 && (0, U.jsx)("span", { className: "her-badge-count", children: badgesPendientesSolicitudes }),
                ],
              }),
              (0, U.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": subVista === "auditoria",
                onClick: () => setSubVista("auditoria"),
                className: `her-tab-btn ${subVista === "auditoria" ? "is-active" : ""}`,
                children: `Auditoría / Corte Diciembre`,
              }),
            ],
          }),
          subVista === "inventario" && (0, U.jsx)("button", {
            type: "button",
            onClick: exportarCsvInventario,
            disabled: inventarioFiltrado.length === 0,
            className: "her-btn",
            children: "Exportar Inventario CSV",
          }),
          subVista === "auditoria" && (0, U.jsx)("button", {
            type: "button",
            onClick: exportarCsvAuditoria,
            disabled: auditorias.length === 0,
            className: "her-btn",
            children: "Exportar Consolidado CSV",
          }),
        ],
      }),

      // ======================================================================
      // SUB-VISTA 1: INVENTARIO POR BASE
      // ======================================================================
      subVista === "inventario" && (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsxs)("div", {
            className: "her-card",
            children: [
              (0, U.jsxs)("div", {
                className: "her-filtros-grid",
                children: [
                  (esJefatura || basesAutorizadas.length > 1) && (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Base operativa" }),
                      (0, U.jsxs)("select", {
                        value: invFiltroBase,
                        onChange: (e) => setInvFiltroBase(e.target.value),
                        className: "her-select",
                        children: [
                          (0, U.jsx)("option", { value: "", children: "Todas las bases" }),
                          ...(esJefatura ? opcionesBases : opcionesBases.filter((b) => basesAutorizadas.includes(b.clave))).map((b) =>
                            (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)
                          ),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Categoría" }),
                      (0, U.jsxs)("select", {
                        value: invFiltroCat,
                        onChange: (e) => setInvFiltroCat(e.target.value),
                        className: "her-select",
                        children: [
                          (0, U.jsx)("option", { value: "", children: "Todas las categorías" }),
                          ...HER_CATEGORIAS.map((c) => (0, U.jsx)("option", { value: c, children: c }, c)),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Estatus" }),
                      (0, U.jsxs)("select", {
                        value: invFiltroEstatus,
                        onChange: (e) => setInvFiltroEstatus(e.target.value),
                        className: "her-select",
                        children: [
                          (0, U.jsx)("option", { value: "", children: "Todos los estatus" }),
                          ...HER_ESTATUS_INVENTARIO.map((e) => (0, U.jsx)("option", { value: e, children: e }, e)),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Buscar serie, marca o herramienta" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        value: invFiltroTexto,
                        onChange: (e) => setInvFiltroTexto(e.target.value),
                        placeholder: "Ej. S/N, DeWalt, taladro, responsable…",
                        className: "her-input tabular",
                      }),
                    ],
                  }),
                ],
              }),
              (0, U.jsxs)("div", {
                className: "her-filter-footer",
                children: [
                  (0, U.jsxs)("div", {
                    className: "her-chip-group",
                    children: [
                      (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => setInvSoloIncompletos((v) => !v),
                        className: `her-filter-chip ${invSoloIncompletos ? "is-amber" : ""}`,
                        children: "Solo Kits Incompletos",
                      }),
                      (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => setInvSinResponsiva((v) => !v),
                        className: `her-filter-chip ${invSinResponsiva ? "is-danger" : ""}`,
                        children: "Pendientes de Responsiva",
                      }),
                    ],
                  }),
                  (invFiltroBase || invFiltroCat || invFiltroEstatus || invFiltroTexto || invSoloIncompletos || invSinResponsiva) && (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      setInvFiltroBase("")
                      setInvFiltroCat("")
                      setInvFiltroEstatus("")
                      setInvFiltroTexto("")
                      setInvSoloIncompletos(false)
                      setInvSinResponsiva(false)
                    },
                    className: "her-link-btn",
                    children: "Limpiar filtros",
                  }),
                ],
              }),
            ],
          }),

          (0, U.jsx)("div", {
            className: "her-table-wrap",
            children: (0, U.jsxs)("table", {
              className: "her-table",
              children: [
                (0, U.jsx)("thead", {
                  children: (0, U.jsxs)("tr", {
                    children: [
                      (0, U.jsx)("th", { children: "Base" }),
                      (0, U.jsx)("th", { children: "Herramienta / Categoría" }),
                      (0, U.jsx)("th", { children: "Marca · Modelo · Serie" }),
                      (0, U.jsx)("th", { children: "Cant. / Kit" }),
                      (0, U.jsx)("th", { children: "Responsable" }),
                      (0, U.jsx)("th", { children: "Estatus" }),
                      (0, U.jsx)("th", { children: "Responsiva" }),
                      puedeAdministrarBase && (0, U.jsx)("th", { children: "Gestión" }),
                    ],
                  }),
                }),
                (0, U.jsx)("tbody", {
                  children: cargando
                    ? (0, U.jsx)("tr", { children: (0, U.jsx)("td", { colSpan: puedeAdministrarBase ? 8 : 7, className: "her-empty", children: "Cargando inventario de herramientas…" }) })
                    : inventarioFiltrado.length > 0
                      ? inventarioFiltrado.map((item) => {
                        const cat = catalogoMap.get(item.catalogo_id)
                        const resp = usuariosMap.get(item.responsable_id)
                        const mm = herramientasDescribirMarcaModelo(item.marca, item.modelo)
                        return (0, U.jsxs)("tr", {
                          children: [
                            (0, U.jsx)("td", { className: "tabular", style: { fontWeight: 700, whiteSpace: "nowrap" }, children: item.base_operativa }),
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("div", { style: { fontWeight: 700 }, children: cat?.nombre || "Herramienta" }),
                                (0, U.jsx)("div", {
                                  className: "her-hint",
                                  children: `${cat?.categoria || "—"} · ${cat?.tipo_control || "—"}${cat?.piezas_kit ? ` (${cat.piezas_kit} pzas)` : ""}`,
                                }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("div", { style: { fontWeight: 600 }, children: mm || "—" }),
                                (0, U.jsx)("div", {
                                  className: "her-hint tabular",
                                  children: item.numero_serie ? `S/N: ${item.numero_serie}` : "Sin serie",
                                }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700 }, children: `${item.cantidad} pza(s)` }),
                                cat?.tipo_control === "KIT" && (0, U.jsx)("span", {
                                  className: "her-pill",
                                  style: item.estado_kit === "Incompleto"
                                    ? { background: "var(--color-amber-bg)", color: "#92400e", marginTop: "0.25rem" }
                                    : { background: "var(--color-teal-bg)", color: "#085c52", marginTop: "0.25rem" },
                                  children: item.estado_kit === "Incompleto" ? "Kit Incompleto" : "Kit Completo",
                                }),
                                item.estado_kit === "Incompleto" && item.detalle_faltantes && (0, U.jsx)("div", {
                                  style: { fontSize: "0.75rem", color: "#92400e", marginTop: "0.25rem", maxWidth: "220px" },
                                  children: `Falta: ${item.detalle_faltantes}`,
                                }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("div", { style: { fontWeight: 600 }, children: resp?.Empleado || "Por asignar en base" }),
                                (0, U.jsx)("div", { className: "her-hint tabular", children: herramientasFormatearFecha(item.fecha_asignacion) }),
                              ],
                            }),
                            (0, U.jsx)("td", {
                              children: (0, U.jsx)("span", {
                                className: "her-pill",
                                style: herramientasEstiloEstatusInventario(item.estatus),
                                children: item.estatus,
                              }),
                            }),
                            (0, U.jsx)("td", {
                              style: { whiteSpace: "nowrap" },
                              children: item.responsiva_firma_url
                                ? (0, U.jsx)("button", {
                                  type: "button",
                                  onClick: () => setVisorDocumento({
                                    titulo: "Carta Responsiva Firmada",
                                    subtitulo: `Asignada el ${herramientasFormatearFecha(item.fecha_asignacion)}`,
                                    ruta: item.responsiva_firma_url,
                                    catalogoId: item.catalogo_id,
                                    responsableId: item.responsable_id,
                                    marca: item.marca,
                                    modelo: item.modelo,
                                    serie: item.numero_serie,
                                    base: item.base_operativa,
                                  }),
                                  className: "her-btn her-btn-sm",
                                  children: "Ver Responsiva",
                                })
                                : puedeOperar
                                  ? (0, U.jsxs)("button", {
                                    type: "button",
                                    onClick: () => setModalRecepcionFirma({ tipo: "activo", item }),
                                    className: "her-btn her-btn-sm",
                                    style: { borderColor: "#0f9e8e", color: "#085c52" },
                                    children: [(0, U.jsx)(HerramientasIconoPluma, { size: 13 }), "Firmar"],
                                  })
                                  : (0, U.jsx)("span", { className: "her-hint", children: "Sin firma" }),
                            }),
                            puedeAdministrarBase && (0, U.jsx)("td", {
                              style: { whiteSpace: "nowrap" },
                              children: (0, U.jsx)("button", {
                                type: "button",
                                onClick: () => setModalFichaInv({ abierto: true, item }),
                                className: "her-link-btn",
                                children: "Editar / Kit",
                              }),
                            }),
                          ],
                        }, item.id)
                      })
                      : (0, U.jsx)("tr", {
                        children: (0, U.jsx)("td", {
                          colSpan: puedeAdministrarBase ? 8 : 7,
                          className: "her-empty",
                          children: "No hay herramientas registradas con los filtros actuales. Se inventarían automáticamente al recibir envíos firmados o desde «Catálogo / Alta Directa».",
                        }),
                      }),
                }),
              ],
            }),
          }),
        ],
      }),

      // ======================================================================
      // SUB-VISTA 2: SOLICITUDES Y ENVÍOS
      // ======================================================================
      subVista === "solicitudes" && (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsxs)("div", {
            className: "her-card",
            children: [
              (0, U.jsxs)("div", {
                className: "her-filtros-grid",
                children: [
                  (esJefatura || basesAutorizadas.length > 1) && (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Base solicitante" }),
                      (0, U.jsxs)("select", {
                        value: solFiltroBase,
                        onChange: (e) => setSolFiltroBase(e.target.value),
                        className: "her-select",
                        children: [
                          (0, U.jsx)("option", { value: "", children: "Todas las bases" }),
                          ...(esJefatura ? opcionesBases : opcionesBases.filter((b) => basesAutorizadas.includes(b.clave))).map((b) =>
                            (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)
                          ),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Etapa del flujo" }),
                      (0, U.jsxs)("select", {
                        value: solFiltroEstatus,
                        onChange: (e) => setSolFiltroEstatus(e.target.value),
                        className: "her-select",
                        children: [
                          (0, U.jsx)("option", { value: "", children: "Todas las etapas" }),
                          ...HER_ESTATUS_FLUJO.map((ef) => (0, U.jsx)("option", { value: ef, children: ef }, ef)),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsxs)("label", {
                    className: "her-field",
                    children: [
                      (0, U.jsx)("span", { className: "her-label", children: "Buscar folio, carta porte, serie o técnico" }),
                      (0, U.jsx)("input", {
                        type: "text",
                        value: solFiltroTexto,
                        onChange: (e) => setSolFiltroTexto(e.target.value),
                        placeholder: "Ej. HER-TOCC-0001, CP-884, taladro…",
                        className: "her-input tabular",
                      }),
                    ],
                  }),
                ],
              }),
              (0, U.jsxs)("div", {
                className: "her-filter-footer",
                children: [
                  (0, U.jsxs)("div", {
                    className: "her-chip-group",
                    children: [
                      (esCoordinador || esJefatura) && (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => setSolFiltroEstatus(solFiltroEstatus === "Pendiente por Confirmar" ? "" : "Pendiente por Confirmar"),
                        className: `her-filter-chip ${solFiltroEstatus === "Pendiente por Confirmar" ? "is-amber" : ""}`,
                        children: `Por confirmar Coord. (${conteoPorConfirmar})`,
                      }),
                      esJefatura && (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => setSolFiltroEstatus(solFiltroEstatus === "Pendiente por Autorizar" ? "" : "Pendiente por Autorizar"),
                        className: `her-filter-chip ${solFiltroEstatus === "Pendiente por Autorizar" ? "is-active" : ""}`,
                        children: `Por autorizar Jefe (${conteoPorAutorizar})`,
                      }),
                      esJefatura && (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => setSolFiltroEstatus(solFiltroEstatus === "En Proceso" ? "" : "En Proceso"),
                        className: `her-filter-chip ${solFiltroEstatus === "En Proceso" ? "is-active" : ""}`,
                        children: `En Proceso / Despacho (${conteoEnProceso})`,
                      }),
                      (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => setSolFiltroEstatus(solFiltroEstatus === "En ruta al solicitante" ? "" : "En ruta al solicitante"),
                        className: `her-filter-chip ${solFiltroEstatus === "En ruta al solicitante" ? "is-active" : ""}`,
                        children: `En ruta (${enviosEnRuta.length})`,
                      }),
                    ],
                  }),
                  (solFiltroBase || solFiltroEstatus || solFiltroTexto) && (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      setSolFiltroBase("")
                      setSolFiltroEstatus("")
                      setSolFiltroTexto("")
                    },
                    className: "her-link-btn",
                    children: "Mostrar todas",
                  }),
                ],
              }),
            ],
          }),

          (0, U.jsx)("div", {
            className: "her-table-wrap",
            children: (0, U.jsxs)("table", {
              className: "her-table",
              children: [
                (0, U.jsx)("thead", {
                  children: (0, U.jsxs)("tr", {
                    children: [
                      (0, U.jsx)("th", { children: "Folio / Fecha" }),
                      (0, U.jsx)("th", { children: "Base y Solicitante" }),
                      (0, U.jsx)("th", { children: "Solicitado vs. Enviado" }),
                      (0, U.jsx)("th", { children: "Motivo / Resolución" }),
                      (0, U.jsx)("th", { children: "Estatus del Flujo" }),
                      (0, U.jsx)("th", { children: "Logística / Carta Porte" }),
                      (0, U.jsx)("th", { children: "Acción / Documentos" }),
                    ],
                  }),
                }),
                (0, U.jsx)("tbody", {
                  children: cargando
                    ? (0, U.jsx)("tr", { children: (0, U.jsx)("td", { colSpan: 7, className: "her-empty", children: "Cargando solicitudes…" }) })
                    : solicitudesFiltradas.length > 0
                      ? solicitudesFiltradas.map((sol) => {
                        const catSol = catalogoMap.get(sol.catalogo_id)
                        const catEnt = catalogoMap.get(sol.catalogo_entregado_id)
                        const usrSol = usuariosMap.get(sol.solicitante_id)
                        const nombreSolicitado = catSol?.nombre || sol.herramienta_sugerida || "Solicitud especial"
                        const nombreEntregado = catEnt?.nombre || null
                        const cambioVariante = nombreEntregado && nombreEntregado !== nombreSolicitado
                        const mm = herramientasDescribirMarcaModelo(sol.marca_asignada, sol.modelo_asignado)

                        return (0, U.jsxs)("tr", {
                          children: [
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700, whiteSpace: "nowrap" }, children: sol.folio }),
                                (0, U.jsx)("div", { className: "her-hint tabular", children: herramientasFormatearFecha(sol.created_at) }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700 }, children: sol.base_solicitante }),
                                (0, U.jsx)("div", { className: "her-hint", children: usrSol?.Empleado || "Colaborador" }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              style: { maxWidth: "250px" },
                              children: [
                                (0, U.jsx)("div", {
                                  style: { fontWeight: 700 },
                                  children: `${nombreEntregado || nombreSolicitado} (×${sol.cantidad})`,
                                }),
                                cambioVariante && (0, U.jsx)("div", {
                                  className: "her-hint",
                                  children: `Solicitado orig.: ${nombreSolicitado}`,
                                }),
                                (mm || sol.serie_asignada) && (0, U.jsx)("div", {
                                  className: "her-hint tabular",
                                  style: { color: "#0f766e", fontWeight: 600 },
                                  children: `${mm ? `${mm} · ` : ""}${sol.serie_asignada ? `S/N: ${sol.serie_asignada}` : ""}`,
                                }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              style: { maxWidth: "220px" },
                              children: [
                                (0, U.jsx)("div", { style: { fontWeight: 600 }, children: sol.motivo }),
                                (0, U.jsx)("div", { className: "her-hint", children: sol.descripcion_motivo }),
                                sol.resolucion_anterior && sol.resolucion_anterior !== "No aplica" && (0, U.jsx)("div", {
                                  style: { fontSize: "0.75rem", fontWeight: 600, color: "#92400e", marginTop: "0.2rem" },
                                  children: `Equipo anterior: ${sol.resolucion_anterior}`,
                                }),
                              ],
                            }),
                            (0, U.jsxs)("td", {
                              children: [
                                (0, U.jsx)("span", {
                                  className: "her-pill",
                                  style: herramientasEstiloEstatusFlujo(sol.estatus_flujo),
                                  children: sol.estatus_flujo,
                                }),
                                (sol.comentario_jefe || sol.comentario_coordinador) && (0, U.jsx)("div", {
                                  className: "her-hint",
                                  style: { marginTop: "0.3rem", maxWidth: "200px" },
                                  children: sol.comentario_jefe || sol.comentario_coordinador,
                                }),
                              ],
                            }),
                            (0, U.jsx)("td", {
                              children: sol.folio_carta_porte
                                ? (0, U.jsxs)("div", {
                                  className: "tabular",
                                  style: { fontSize: "0.79rem" },
                                  children: [
                                    (0, U.jsx)("div", { style: { fontWeight: 700 }, children: `Guía: ${sol.folio_carta_porte}` }),
                                    (0, U.jsx)("div", { className: "her-hint", children: `${sol.origen_envio} → ${sol.destino_envio}` }),
                                    sol.fecha_recepcion && (0, U.jsx)("div", { className: "her-hint", style: { color: "#085c52" }, children: `Recibido: ${herramientasFormatearFecha(sol.fecha_recepcion)}` }),
                                  ],
                                })
                                : (0, U.jsx)("span", { className: "her-hint", children: "Sin envío aún" }),
                            }),
                            (0, U.jsxs)("td", {
                              style: { whiteSpace: "nowrap" },
                              children: [
                                (0, U.jsxs)("div", {
                                  style: { display: "flex", flexDirection: "column", gap: "0.38rem", alignItems: "flex-start" },
                                  children: [
                                    // Acción Coordinador
                                    sol.estatus_flujo === "Pendiente por Confirmar" && (esCoordinador || esJefatura) && (0, U.jsx)("button", {
                                      type: "button",
                                      onClick: () => setModalRevision({ solicitud: sol, modo: "coordinador" }),
                                      className: "her-btn her-btn-navy her-btn-sm",
                                      children: "Confirmar / Revisar",
                                    }),
                                    // Acción Jefe: Autorizar
                                    sol.estatus_flujo === "Pendiente por Autorizar" && esJefatura && (0, U.jsx)("button", {
                                      type: "button",
                                      onClick: () => setModalRevision({ solicitud: sol, modo: "jefe" }),
                                      className: "her-btn her-btn-navy her-btn-sm",
                                      children: "Autorizar / Rechazar",
                                    }),
                                    // Acción Jefe: Despachar
                                    sol.estatus_flujo === "En Proceso" && esJefatura && (0, U.jsx)("button", {
                                      type: "button",
                                      onClick: () => setModalDespacho(sol),
                                      className: "her-btn her-btn-primary her-btn-sm",
                                      children: "Registrar Serie y Envío",
                                    }),
                                    // Acción Base: Recibir y Firmar
                                    sol.estatus_flujo === "En ruta al solicitante" && puedeOperar && (0, U.jsx)("button", {
                                      type: "button",
                                      onClick: () => setModalRecepcionFirma({ tipo: "solicitud", solicitud: sol }),
                                      className: "her-btn her-btn-primary her-btn-sm",
                                      children: "Recibir y Firmar",
                                    }),
                                    // Ver foto evidencia
                                    sol.foto_evidencia_url && (0, U.jsx)("button", {
                                      type: "button",
                                      onClick: () => setVisorDocumento({
                                        titulo: `Evidencia de Solicitud · ${sol.folio}`,
                                        subtitulo: `${sol.motivo} · Base ${sol.base_solicitante}`,
                                        ruta: sol.foto_evidencia_url,
                                      }),
                                      className: "her-link-btn",
                                      children: "Ver foto evidencia",
                                    }),
                                    // Ver firma de responsiva
                                    sol.firma_responsiva_url && (0, U.jsx)("button", {
                                      type: "button",
                                      onClick: () => setVisorDocumento({
                                        titulo: `Responsiva Firmada · ${sol.folio}`,
                                        subtitulo: `Entregado el ${herramientasFormatearFecha(sol.fecha_recepcion)}`,
                                        ruta: sol.firma_responsiva_url,
                                        catalogoId: sol.catalogo_entregado_id || sol.catalogo_id,
                                        responsableId: sol.receptor_id,
                                        marca: sol.marca_asignada,
                                        modelo: sol.modelo_asignado,
                                        serie: sol.serie_asignada,
                                        base: sol.base_solicitante,
                                      }),
                                      className: "her-link-btn",
                                      children: "Ver responsiva firmada",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }, sol.id)
                      })
                      : (0, U.jsx)("tr", {
                        children: (0, U.jsx)("td", {
                          colSpan: 7,
                          className: "her-empty",
                          children: "No hay solicitudes de herramienta en esta vista. Usa «Solicitar Herramienta» para iniciar un folio.",
                        }),
                      }),
                }),
              ],
            }),
          }),
        ],
      }),

      // ======================================================================
      // SUB-VISTA 3: AUDITORÍA / INVENTARIO ANUAL (CORTE DICIEMBRE)
      // ======================================================================
      subVista === "auditoria" && (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsxs)("div", {
            className: "her-card",
            children: [
              (0, U.jsxs)("div", {
                style: { display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem" },
                children: [
                  (0, U.jsxs)("div", {
                    style: { display: "flex", flexWrap: "wrap", gap: "1rem" },
                    children: [
                      (0, U.jsxs)("label", {
                        className: "her-field",
                        style: { minWidth: "170px" },
                        children: [
                          (0, U.jsx)("span", { className: "her-label", children: "Periodo de Corte" }),
                          (0, U.jsx)("input", {
                            type: "month",
                            value: audPeriodo,
                            onChange: (e) => setAudPeriodo(e.target.value || herramientasPeriodoDefault()),
                            className: "her-input tabular",
                          }),
                        ],
                      }),
                      (0, U.jsxs)("label", {
                        className: "her-field",
                        style: { minWidth: "220px" },
                        children: [
                          (0, U.jsx)("span", { className: "her-label", children: "Base a verificar en Checklist" }),
                          (0, U.jsx)("select", {
                            value: audBaseSeleccionada,
                            onChange: (e) => setAudBaseSeleccionada(e.target.value),
                            className: "her-select",
                            children: (esJefatura ? opcionesBases : opcionesBases.filter((b) => basesAutorizadas.includes(b.clave))).map((b) =>
                              (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                  puedeOperar && herramientasAuditarBase.some((i) => !auditoriaPorHerramienta.has(i.id)) && (0, U.jsx)("button", {
                    type: "button",
                    disabled: audGuardandoLote,
                    onClick: marcarRestantesComoOk,
                    className: "her-btn her-btn-navy",
                    children: audGuardandoLote ? "Guardando lote…" : "Marcar pendientes sin incidencia como OK",
                  }),
                ],
              }),
            ],
          }),

          // Checklist rápido de la base seleccionada
          (0, U.jsx)("div", {
            className: "her-table-wrap",
            children: (0, U.jsxs)("table", {
              className: "her-table",
              children: [
                (0, U.jsx)("thead", {
                  children: (0, U.jsxs)("tr", {
                    children: [
                      (0, U.jsx)("th", { children: "Herramienta en Base" }),
                      (0, U.jsx)("th", { children: "Serie / Piezas" }),
                      (0, U.jsx)("th", { children: "Resultado Físico" }),
                      (0, U.jsx)("th", { children: "Observaciones y Foto (obligatoria en Dañado)" }),
                      (0, U.jsx)("th", { children: "Confirmar" }),
                    ],
                  }),
                }),
                (0, U.jsx)("tbody", {
                  children: herramientasAuditarBase.length === 0
                    ? (0, U.jsx)("tr", {
                      children: (0, U.jsx)("td", {
                        colSpan: 5,
                        className: "her-empty",
                        children: `La base ${audBaseSeleccionada || "seleccionada"} no tiene herramientas activas registradas para auditar.`,
                      }),
                    })
                    : herramientasAuditarBase.map((item) => {
                      const cat = catalogoMap.get(item.catalogo_id)
                      const guardado = auditoriaPorHerramienta.get(item.id)
                      const borrador = obtenerBorradorAuditoria(item)
                      const estSel = borrador.estatus_encontrado
                      const mm = herramientasDescribirMarcaModelo(item.marca, item.modelo)

                      return (0, U.jsxs)("tr", {
                        children: [
                          (0, U.jsxs)("td", {
                            children: [
                              (0, U.jsx)("div", { style: { fontWeight: 700 }, children: cat?.nombre || "Herramienta" }),
                              (0, U.jsx)("div", { className: "her-hint", children: `${mm || cat?.categoria || ""}` }),
                            ],
                          }),
                          (0, U.jsxs)("td", {
                            children: [
                              (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 600 }, children: item.numero_serie ? `S/N: ${item.numero_serie}` : `Cant: ${item.cantidad}` }),
                              cat?.piezas_kit && (0, U.jsx)("div", { className: "her-hint", children: `Kit de ${cat.piezas_kit} pzas` }),
                            ],
                          }),
                          (0, U.jsx)("td", {
                            children: (0, U.jsx)("div", {
                              className: "her-audit-choices",
                              children: HER_ESTATUS_AUDITORIA.map((op) => {
                                const cls = op === "OK" ? "is-ok" : op === "Incompleto" ? "is-incompleto" : op === "Dañado" ? "is-danado" : "is-faltante"
                                return (0, U.jsx)("button", {
                                  type: "button",
                                  onClick: () => actualizarBorradorAuditoria(item.id, { estatus_encontrado: op }),
                                  className: `her-audit-btn ${estSel === op ? cls : ""}`,
                                  children: op,
                                }, op)
                              }),
                            }),
                          }),
                          (0, U.jsxs)("td", {
                            style: { minWidth: "250px" },
                            children: [
                              (0, U.jsx)("input", {
                                type: "text",
                                value: borrador.observaciones,
                                onChange: (e) => actualizarBorradorAuditoria(item.id, { observaciones: e.target.value }),
                                placeholder: estSel === "Incompleto" ? "Detalla piezas faltantes…" : "Observaciones…",
                                className: "her-input",
                                style: { minHeight: "2.2rem", padding: "0.4rem 0.7rem", fontSize: "0.81rem" },
                              }),
                              (estSel === "Dañado" || estSel === "Incompleto" || borrador.foto_evidencia_url || borrador.fotoLocal) && (0, U.jsxs)("div", {
                                style: { display: "flex", alignItems: "center", gap: "0.65rem", marginTop: "0.4rem", flexWrap: "wrap" },
                                children: [
                                  (0, U.jsxs)("label", {
                                    className: "her-link-btn",
                                    children: [
                                      borrador.comprimiendo
                                        ? "Comprimiendo…"
                                        : borrador.fotoLocal?.blob
                                          ? `Foto lista (${herramientasTamanoKb(borrador.fotoLocal.bytesFinal)})`
                                          : borrador.foto_evidencia_url
                                            ? "Reemplazar foto"
                                            : estSel === "Dañado" ? "+ Adjuntar foto (Obligatoria)" : "+ Adjuntar foto",
                                      (0, U.jsx)("input", {
                                        type: "file",
                                        accept: "image/*",
                                        capture: "environment",
                                        style: { display: "none" },
                                        onChange: (e) => {
                                          const f = e.target.files?.[0]
                                          e.target.value = ""
                                          if (f) seleccionarFotoAuditoria(item, f)
                                        },
                                      }),
                                    ],
                                  }),
                                  borrador.foto_evidencia_url && (0, U.jsx)("button", {
                                    type: "button",
                                    onClick: () => setVisorDocumento({
                                      titulo: `Evidencia Auditoría ${audPeriodo}`,
                                      subtitulo: `${cat?.nombre || "Herramienta"} · Base ${item.base_operativa}`,
                                      ruta: borrador.foto_evidencia_url,
                                    }),
                                    className: "her-link-btn",
                                    children: "Ver guardada",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, U.jsxs)("td", {
                            style: { whiteSpace: "nowrap" },
                            children: [
                              (0, U.jsx)("button", {
                                type: "button",
                                disabled: !estSel || audGuardandoId === item.id || borrador.comprimiendo,
                                onClick: () => guardarRenglonAuditoria(item),
                                className: `her-btn her-btn-sm ${guardado && guardado.estatus_encontrado === estSel && !borrador.fotoLocal ? "" : "her-btn-primary"}`,
                                children: audGuardandoId === item.id ? "Guardando…" : guardado ? "Actualizar" : "Guardar",
                              }),
                              guardado && (0, U.jsx)("div", {
                                className: "her-hint",
                                style: { marginTop: "0.2rem", color: "#085c52" },
                                children: `Auditado: ${guardado.estatus_encontrado}`,
                              }),
                            ],
                          }),
                        ],
                      }, item.id)
                    }),
                }),
              ],
            }),
          }),

          // Reporte Consolidado de Diferencias (Resumen por Base + Detalle de Incidencias)
          (0, U.jsxs)("div", {
            className: "her-card",
            style: { display: "flex", flexDirection: "column", gap: "1rem" },
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", { className: "her-title", style: { fontSize: "1.08rem" }, children: `Reporte Consolidado de Auditoría (${audPeriodo})` }),
                  (0, U.jsx)("p", { className: "her-hint", children: "Avance de verificación por base y desglose de herramientas incompletas, dañadas o faltantes." }),
                ],
              }),

              resumenConsolidadoBases.length > 0 && (0, U.jsx)("div", {
                className: "her-table-wrap",
                children: (0, U.jsxs)("table", {
                  className: "her-table",
                  style: { minWidth: "620px" },
                  children: [
                    (0, U.jsx)("thead", {
                      children: (0, U.jsxs)("tr", {
                        children: [
                          (0, U.jsx)("th", { children: "Base" }),
                          (0, U.jsx)("th", { children: "Total Activos" }),
                          (0, U.jsx)("th", { children: "Auditados" }),
                          (0, U.jsx)("th", { children: "OK" }),
                          (0, U.jsx)("th", { children: "Incompletos" }),
                          (0, U.jsx)("th", { children: "Dañados" }),
                          (0, U.jsx)("th", { children: "Faltantes" }),
                        ],
                      }),
                    }),
                    (0, U.jsx)("tbody", {
                      children: resumenConsolidadoBases.map((r) => {
                        const pct = r.total > 0 ? Math.round((r.auditadas / r.total) * 100) : 0
                        return (0, U.jsxs)("tr", {
                          children: [
                            (0, U.jsx)("td", { className: "tabular", style: { fontWeight: 700 }, children: r.base }),
                            (0, U.jsx)("td", { className: "tabular", children: r.total }),
                            (0, U.jsx)("td", { className: "tabular", style: { fontWeight: 600 }, children: `${r.auditadas} (${pct}%)` }),
                            (0, U.jsx)("td", { className: "tabular", style: { color: "#085c52", fontWeight: 700 }, children: r.ok }),
                            (0, U.jsx)("td", { className: "tabular", style: { color: r.incompletos > 0 ? "#92400e" : "inherit", fontWeight: r.incompletos > 0 ? 700 : 400 }, children: r.incompletos }),
                            (0, U.jsx)("td", { className: "tabular", style: { color: r.danados > 0 ? "#9a3412" : "inherit", fontWeight: r.danados > 0 ? 700 : 400 }, children: r.danados }),
                            (0, U.jsx)("td", { className: "tabular", style: { color: r.faltantes > 0 ? "#991b1b" : "inherit", fontWeight: r.faltantes > 0 ? 700 : 400 }, children: r.faltantes }),
                          ],
                        }, r.base)
                      }),
                    }),
                  ],
                }),
              }),

              incidenciasAuditoria.length > 0
                ? (0, U.jsxs)("div", {
                  style: { display: "flex", flexDirection: "column", gap: "0.5rem" },
                  children: [
                    (0, U.jsx)("span", { className: "her-label", style: { color: "#991b1b" }, children: `Diferencias e Incidencias Detectadas (${incidenciasAuditoria.length})` }),
                    ...incidenciasAuditoria.map((inc) => {
                      const inv = inventarioMap.get(inc.herramienta_id)
                      const cat = inv ? catalogoMap.get(inv.catalogo_id) : null
                      const usr = usuariosMap.get(inc.auditado_por)
                      return (0, U.jsxs)("div", {
                        style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.6rem", padding: "0.7rem 0.95rem", borderRadius: "0.65rem", border: "1px solid var(--color-border)", background: "#fffafa" },
                        children: [
                          (0, U.jsxs)("div", {
                            children: [
                              (0, U.jsx)("strong", { children: `[${inc.base_operativa}] ${cat?.nombre || "Herramienta"}${inv?.numero_serie ? ` · S/N ${inv.numero_serie}` : ""}` }),
                              (0, U.jsx)("div", { className: "her-hint", children: `${inc.estatus_encontrado} — ${inc.observaciones || "Sin observaciones"} · Auditó: ${usr?.Empleado || "Colaborador"}` }),
                            ],
                          }),
                          inc.foto_evidencia_url && (0, U.jsx)("button", {
                            type: "button",
                            onClick: () => setVisorDocumento({
                              titulo: `Evidencia de Diferencia (${inc.estatus_encontrado})`,
                              subtitulo: `Base ${inc.base_operativa} · Periodo ${inc.periodo}`,
                              ruta: inc.foto_evidencia_url,
                            }),
                            className: "her-btn her-btn-sm",
                            children: "Ver evidencia",
                          }),
                        ],
                      }, inc.id)
                    }),
                  ],
                })
                : (0, U.jsx)("p", { className: "her-hint", children: "Sin diferencias ni faltantes reportados en el periodo seleccionado." }),
            ],
          }),
        ],
      }),

      // ======================================================================
      // MODALES
      // ======================================================================
      (0, U.jsx)(HerramientasModalSolicitar, {
        abierto: modalSolicitarAbierto,
        onCerrar: () => {
          herramientasLimpiarBorradorSolicitar()
          setModalSolicitarAbierto(false)
        },
        onCreada: (sol) => {
          herramientasLimpiarBorradorSolicitar()
          setModalSolicitarAbierto(false)
          setSubVista("solicitudes")
          setAvisoExito(`Solicitud ${sol.folio} registrada con estatus «${sol.estatus_flujo}».`)
          cargarTodo()
        },
        usuario,
        esJefatura,
        basesAutorizadas,
        opcionesBases,
        catalogoActivo,
        inventario,
        modoDemoSinSesion,
      }),

      (0, U.jsx)(HerramientasModalFichaInventario, {
        abierto: modalFichaInv.abierto,
        itemEditar: modalFichaInv.item,
        esJefatura,
        alcanceGlobal,
        basesAutorizadas,
        opcionesBases,
        catalogo,
        usuariosOperativos,
        onCatalogoActualizado: (nuevoCat) => {
          setCatalogo((prev) => [...prev, nuevoCat])
          setAvisoExito(`Concepto «${nuevoCat.nombre}» agregado al catálogo maestro.`)
        },
        onGuardado: () => {
          herramientasLimpiarBorradorFicha()
          setModalFichaInv({ abierto: false, item: null })
          setAvisoExito("Inventario de herramienta actualizado correctamente.")
          cargarTodo()
        },
        onCerrar: () => {
          herramientasLimpiarBorradorFicha()
          setModalFichaInv({ abierto: false, item: null })
        },
      }),

      (0, U.jsx)(HerramientasModalRevision, {
        solicitud: modalRevision?.solicitud || null,
        modo: modalRevision?.modo || "coordinador",
        catalogoMap,
        usuariosMap,
        inventarioMap,
        onCerrar: () => {
          herramientasLimpiarBorradorRevision()
          setModalRevision(null)
        },
        onActualizada: (sol) => {
          herramientasLimpiarBorradorRevision()
          setModalRevision(null)
          setAvisoExito(`Solicitud ${sol.folio} actualizada a «${sol.estatus_flujo}».`)
          cargarTodo()
        },
      }),

      (0, U.jsx)(HerramientasModalDespachoJefe, {
        solicitud: modalDespacho,
        alcanceGlobal,
        catalogoActivo,
        opcionesBases,
        onCatalogoCreado: (nuevoCat) => {
          setCatalogo((prev) => [...prev, nuevoCat])
        },
        onCerrar: () => {
          herramientasLimpiarBorradorDespacho()
          setModalDespacho(null)
        },
        onDespachada: (sol) => {
          herramientasLimpiarBorradorDespacho()
          setModalDespacho(null)
          setAvisoExito(`Envío despachado (${sol.folio}): estatus cambiado a «En ruta al solicitante» con carta porte ${sol.folio_carta_porte}.`)
          cargarTodo()
        },
      }),

      (0, U.jsx)(HerramientasModalRecepcionFirma, {
        contexto: modalRecepcionFirma,
        usuario,
        catalogoMap,
        onCerrar: () => setModalRecepcionFirma(null),
        onFirmado: (res) => {
          setModalRecepcionFirma(null)
          if (res.tipo === "solicitud") {
            setAvisoExito(`Recepción confirmada y responsiva firmada (${res.data.folio}): estatus «Entregado e Inventariado».`)
          } else {
            setAvisoExito("Carta responsiva firmada y vinculada al activo en inventario.")
          }
          cargarTodo()
        },
      }),

      (0, U.jsx)(HerramientasModalVisorResponsiva, {
        registro: visorDocumento,
        catalogoMap,
        usuariosMap,
        onCerrar: () => setVisorDocumento(null),
      }),
    ],
  })
}
