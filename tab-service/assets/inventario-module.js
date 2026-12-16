const inventarioOperadoras = [
  "Telcel - Radiomóvil Dipsa, S.A. de C.V.",
  "AT&T - AT&T Comunicaciones Digitales, S. de R.L. de C.V.",
  "Movistar - Pegaso PCS, S.A. de C.V.",
  "Yumovil - AG Impresores S.A. de C.V.",
]

const inventarioTiposAlmacenamiento = [
  'HDD SATA 2.5"',
  'HDD SATA 3.5"',
  'SSD SATA 2.5"',
  "SSD M.2 SATA",
  "MicroSD Videovigilancia",
  "SD / SDXC Videovigilancia",
]

const inventarioEtiquetasAlmacenamiento = {
  'HDD SATA 2.5"': 'HDD SATA 2.5" — Disco mecánico 2.5"',
  'HDD SATA 3.5"': 'HDD SATA 3.5" — Disco mecánico 3.5" (MDVR X3NPro)',
  'SSD SATA 2.5"': 'SSD SATA 2.5" — Estado sólido 2.5"',
  "SSD M.2 SATA": "SSD M.2 SATA — Estado sólido M.2 (MDVR M1N 2.0)",
  "MicroSD Videovigilancia": "MicroSD Videovigilancia — Alta durabilidad (Dashcam / M1N 2.0)",
  "SD / SDXC Videovigilancia": "SD / SDXC Videovigilancia — Respaldo hot-swap (MDVR X3NPro)",
}

const inventarioAliasAlmacenamiento = {
  'Disco Duro 2.5" Intercambiable': 'HDD SATA 2.5"',
  'Disco Duro 3.5" Fijo': 'HDD SATA 3.5"',
  'SSD 2.5" Intercambiable': 'SSD SATA 2.5"',
  "M.2 Fijo": "SSD M.2 SATA",
}

const inventarioOrdenBandejas = [
  "Caddy Compacto",
  "Caddy Tornillo Cautivo",
  "Caddy Asa Abatible",
  'Cartucho 3.5" Streamax (X3NPro)',
  "Módulo M.2 Extraíble (M1N 2.0)",
  "Ranura Directa (Sin Caddy)",
]

const inventarioEtiquetasBandejas = {
  "Caddy Compacto": 'Caddy Compacto 2.5" — Riel liso sin herraje (antes BDI)',
  "Caddy Tornillo Cautivo": 'Caddy Tornillo Cautivo 2.5" — Fijación lateral con perillas',
  "Caddy Asa Abatible": 'Caddy Asa Abatible 2.5" — Extracción con manija / jaladera',
  'Cartucho 3.5" Streamax (X3NPro)': 'Cartucho 3.5" Streamax (X3NPro) — Asa + tornillos cautivos y llave',
  "Módulo M.2 Extraíble (M1N 2.0)": "Módulo M.2 Extraíble (M1N 2.0) — Compartimento frontal con llave",
  "Ranura Directa (Sin Caddy)": "Ranura Directa (Sin Caddy) — Inserción directa SD / MicroSD",
}

function inventarioOrdenBandeja(nombre) {
  const idx = inventarioOrdenBandejas.indexOf(nombre)
  return idx < 0 ? inventarioOrdenBandejas.length : idx
}

const inventarioOrdenCamaras = [
  "Camino",
  "Operador Superior",
  "Pasajeros Frontal",
  "Pasajeros Intermedia",
  "Cuerno Derecho",
  "Cuerno Izquierdo",
  "Operador Frontal",
  "Pasajeros Frontal 2do Piso",
  "Pasajeros Intermedia 2do Piso",
  "Escalones 2do Piso",
  "Otro",
]

const inventarioAliasCamaras = {
  "Pasajeros Frontal Deck 2": "Pasajeros Frontal 2do Piso",
  "Pasajeros Intermedia Frontal Deck 2": "Pasajeros Intermedia 2do Piso",
  "Escalones Superior": "Escalones 2do Piso",
}

function inventarioNombreCamara(nombre) {
  return inventarioAliasCamaras[nombre] ?? nombre
}

function inventarioOrdenCamara(nombre) {
  const posicion = inventarioOrdenCamaras.indexOf(inventarioNombreCamara(nombre))
  return posicion < 0 ? inventarioOrdenCamaras.length : posicion
}

const inventarioCamposIniciales = {
  tiene_boletera: false,
  boletera_sistema_operativo: "",
  boletera_sistema_operativo_otro: "",
  boletera_punto_venta: "",
  boletera_mini_pc: false,
  boletera_monitor: false,
  boletera_impresora: false,
  boletera_lector_qr: false,
  boletera_tarjeta_gps: false,
  boletera_antena_gps: false,
  boletera_hub_usb: false,
  boletera_contador_delantero: false,
  boletera_contador_trasero: false,
  boletera_gps: "",
  tiene_cctv: false,
  cctv_tiene_dvr: false,
  cctv_dvr: "",
  cctv_dvr_otro: "",
  cctv_canales_analogicos: "",
  cctv_canales_ip: "",
  cctv_tipo_bandeja_id: "",
  cctv_tipo_almacenamiento: "",
  cctv_disco_25_intercambiable: false,
  cctv_disco_35_fijo: false,
  cctv_ssd_25: false,
  cctv_microsd: false,
  cctv_modulo_sim: false,
  cctv_sim_instalada: false,
  cctv_operadora: "",
  cctv_icc: "",
  cctv_modo_conexion: "",
  tiene_tpv: false,
  tpv_numero_serie: "",
  conectividad_tiene_modem: false,
  conectividad_modelo_modem_id: "",
  conectividad_serie_modem: "",
  conectividad_tiene_sim: false,
  conectividad_operadora: "",
  conectividad_icc: "",
  tiene_tablet: false,
  tablet_numero_serie: "",
  tablet_tiene_sim: false,
  tablet_operadora: "",
  tablet_icc: "",
  tiene_camara_inteligente: false,
  camara_inteligente_marca: "",
  camara_inteligente_marca_otro: "",
  camara_inteligente_modo: "",
}

let inventarioEstilosInyectados = false
function inventarioInyectarEstilosFormulario() {
  if (inventarioEstilosInyectados || typeof document === "undefined") return
  const existente = document.getElementById("invform-styles")
  const style = existente || document.createElement("style")
  style.id = "invform-styles"
  style.textContent = `
    .invform-backdrop {
      position: fixed;
      inset: 0;
      z-index: 40;
      background: rgba(11, 18, 32, 0.52);
      backdrop-filter: blur(2px);
      cursor: default;
    }
    .invform-dialog {
      position: fixed;
      left: 50%;
      top: 50%;
      z-index: 50;
      transform: translate(-50%, -50%);
      width: min(95vw, 64rem);
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      background: #ffffff;
      border: 1px solid var(--color-border, #e3e6eb);
      border-radius: 16px;
      box-shadow: 0 24px 48px -12px rgba(11, 18, 32, 0.32), 0 8px 16px -6px rgba(11, 18, 32, 0.12);
      overflow: hidden;
    }
    .invform-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 16px;
      padding: 16px 24px;
      background: #ffffff;
      border-bottom: 1px solid var(--color-border, #e3e6eb);
      flex-shrink: 0;
    }
    .invform-header-left {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .invform-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 10px;
    }
    .invform-bus-title {
      font-family: var(--font-display, var(--font-sans));
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--color-navy, #0b1220);
      letter-spacing: -0.01em;
    }
    .invform-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 0.8125rem;
      color: var(--color-text-muted, #6b7280);
    }
    .invform-meta-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 9px;
      border-radius: 9999px;
      background: #f1f5f9;
      color: #334155;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .invform-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .invform-status-pill.is-ok {
      background: #dcfce7;
      color: #15803d;
    }
    .invform-status-pill.is-warn {
      background: #fef3c7;
      color: #b45309;
      border: 1px solid #fcd34d;
    }
    .invform-status-pill.is-edit {
      background: var(--color-teal-bg, #e6f5f3);
      color: var(--color-teal, #0f9e8e);
    }
    .invform-status-pill.is-readonly {
      background: #f1f5f9;
      color: #64748b;
    }
    .invform-header-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .invform-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 20px 24px;
      background: #f6f8fb;
      display: block;
    }
    .invform-body > * + * {
      margin-top: 16px;
    }
    .invform-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 24px;
      background: #ffffff;
      border-top: 1px solid var(--color-border, #e3e6eb);
      flex-shrink: 0;
    }
    .invform-footer-msg {
      flex: 1 1 240px;
      min-width: 0;
      font-size: 0.8125rem;
    }
    .invform-footer-btns {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-left: auto;
    }
    .invform-btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px 16px;
      border-radius: 9px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #334155;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s, border-color 0.15s;
    }
    .invform-btn-secondary:hover {
      background: #f8fafc;
      border-color: #94a3b8;
    }
    .invform-btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 9px 20px;
      border-radius: 9px;
      border: 1px solid var(--color-navy, #0b1220);
      background: var(--color-navy, #0b1220);
      color: #ffffff;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s, opacity 0.15s;
    }
    .invform-btn-primary:hover:not(:disabled) {
      background: var(--color-navy-light, #16223a);
    }
    .invform-btn-primary:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* Tarjetas de tecnología */
    .invform-section {
      background: #ffffff;
      border: 1px solid #dbe1ea;
      border-radius: 13px;
      flex-shrink: 0;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .invform-section.is-active {
      border-color: #99d8d0;
      box-shadow: 0 2px 8px rgba(15, 158, 142, 0.06);
    }
    .invform-section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px 16px;
      padding: 14px 18px;
      background: #ffffff;
      border-radius: 12px;
    }
    .invform-section.has-body .invform-section-head {
      border-radius: 12px 12px 0 0;
      border-bottom: 1px solid #eef2f6;
    }
    .invform-section.is-active .invform-section-head {
      background: linear-gradient(90deg, #f2fbf9 0%, #ffffff 65%);
    }
    .invform-section.is-active.has-body .invform-section-head {
      border-bottom-color: #e5efed;
    }
    .invform-section-head-left {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .invform-section-title-wrap {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 10px;
    }
    .invform-section-title {
      font-size: 0.975rem;
      font-weight: 700;
      color: var(--color-navy, #0b1220);
    }
    .invform-section-sub {
      font-size: 0.78rem;
      color: var(--color-text-muted, #6b7280);
    }
    .invform-section-body {
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      border-radius: 0 0 12px 12px;
    }
    .invform-section-body > * {
      flex-shrink: 0;
    }

    /* Switch principal de sección */
    .invform-switch {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      padding: 5px 12px;
      border-radius: 9999px;
      border: 1px solid #dbe1ea;
      background: #f8fafc;
      font-size: 0.825rem;
      font-weight: 600;
      color: #334155;
      transition: all 0.15s;
    }
    .invform-switch.is-on {
      background: #e6f5f3;
      border-color: #5eead4;
      color: #0f766e;
    }
    .invform-switch.is-disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }
    .invform-switch input {
      width: 16px;
      height: 16px;
      accent-color: var(--color-teal, #0f9e8e);
      cursor: inherit;
    }

    /* Sub-bloques internos */
    .invform-subbox {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .invform-subbox-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 12px;
    }
    .invform-subbox-title {
      font-size: 0.85rem;
      font-weight: 700;
      color: #1e293b;
    }
    .invform-subbox-desc {
      font-size: 0.775rem;
      color: #64748b;
      line-height: 1.4;
      margin-top: -6px;
    }

    /* Campos y etiquetas */
    .invform-field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      min-width: 0;
    }
    .invform-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: #334155;
    }
    .invform-control {
      width: 100%;
      min-height: 40px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      font-size: 0.875rem;
      color: var(--color-text, #1a2332);
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .invform-control:focus {
      outline: none;
      border-color: var(--color-teal, #0f9e8e);
      box-shadow: 0 0 0 3px rgba(15, 158, 142, 0.14);
    }
    .invform-control:disabled {
      background: #f1f5f9;
      color: #64748b;
      cursor: not-allowed;
    }

    /* Tarjetas de Checkbox */
    .invform-check-tile {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 42px;
      padding: 8px 12px;
      border-radius: 9px;
      border: 1px solid #dbe1ea;
      background: #ffffff;
      font-size: 0.84rem;
      font-weight: 500;
      color: #334155;
      cursor: pointer;
      user-select: none;
      transition: border-color 0.15s, background-color 0.15s;
    }
    .invform-check-tile:hover:not(.is-disabled) {
      border-color: #94a3b8;
      background: #fcfdff;
    }
    .invform-check-tile.is-checked {
      border-color: #2dd4bf;
      background: #f0fdfa;
      color: #0f5132;
      font-weight: 600;
    }
    .invform-check-tile.is-idle.is-checked {
      border-color: #93c5fd;
      background: #eff6ff;
      color: #1e40af;
    }
    .invform-check-tile.is-disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }
    .invform-check-tile input {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      accent-color: var(--color-teal, #0f9e8e);
      cursor: inherit;
    }
    .invform-check-text {
      flex: 1 1 auto;
      min-width: 0;
      line-height: 1.25;
    }
    .invform-mini-tag {
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 9999px;
      font-size: 0.68rem;
      font-weight: 700;
      white-space: nowrap;
      background: #dbeafe;
      color: #1d4ed8;
    }
    .invform-mini-tag.is-muted {
      background: #f1f5f9;
      color: #64748b;
    }

    /* Rejillas responsivas explícitas */
    .invform-grid-2,
    .invform-grid-3,
    .invform-grid-4 {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 14px 16px;
    }
    .invform-check-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 10px;
    }
    .invform-catalogs-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
    }
    @media (min-width: 600px) {
      .invform-grid-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .invform-grid-4 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (min-width: 768px) {
      .invform-grid-3 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      .invform-catalogs-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    @media (min-width: 920px) {
      .invform-grid-4 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }

    /* Historial dentro del modal */
    .invform-history-list {
      display: flex;
      flex-direction: column;
    }
    .invform-history-item {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px 16px;
      padding: 11px 0;
      border-bottom: 1px solid #eef2f6;
      font-size: 0.825rem;
    }
    .invform-history-item:first-child {
      padding-top: 0;
    }
    .invform-history-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
  `
  if (!existente) document.head.appendChild(style)
  inventarioEstilosInyectados = true
}

function InventarioCampo({ etiqueta, valor, onChange, tipo = "text", opciones = [], placeholder = "", min, disabled = false }) {
  const cambio = (evento) => onChange(tipo === "number" ? (evento.target.value === "" ? "" : Number(evento.target.value)) : evento.target.value)

  return (0, U.jsxs)("label", {
    className: "invform-field",
    children: [
      (0, U.jsx)("span", { className: "invform-label", children: etiqueta }),
      tipo === "select"
        ? (0, U.jsxs)("select", {
            value: valor ?? "",
            onChange: cambio,
            disabled,
            className: "invform-control",
            children: [
              (0, U.jsx)("option", { value: "", children: "Selecciona una opción" }),
              opciones.map((opcion) => (0, U.jsx)("option", { value: opcion.value, children: opcion.label }, opcion.value)),
            ],
          })
        : (0, U.jsx)("input", {
            type: tipo,
            min,
            value: valor ?? "",
            onChange: cambio,
            disabled,
            placeholder,
            className: "invform-control",
          }),
    ],
  })
}

function InventarioCheck({ etiqueta, valor, onChange, destacado = false, disabled = false, tag = "", idle = false }) {
  const activo = Boolean(valor)
  return (0, U.jsxs)("label", {
    className: `invform-check-tile ${activo ? "is-checked" : ""} ${idle ? "is-idle" : ""} ${disabled ? "is-disabled" : ""}`,
    children: [
      (0, U.jsx)("input", { type: "checkbox", checked: activo, disabled, onChange: (evento) => onChange(evento.target.checked) }),
      (0, U.jsx)("span", { className: "invform-check-text", children: etiqueta }),
      tag && (0, U.jsx)("span", { className: `invform-mini-tag ${idle ? "" : "is-muted"}`, children: tag }),
    ],
  })
}

function InventarioSeccion({ titulo, subtitulo = "", badge = null, activo = false, toggleLabel = "", onToggle = null, disabledToggle = false, children }) {
  const mostrarCuerpo = Boolean((onToggle ? Boolean(activo) : true) && children)
  return (0, U.jsxs)("section", {
    className: `invform-section ${activo ? "is-active" : ""} ${mostrarCuerpo ? "has-body" : ""}`,
    children: [
      (0, U.jsxs)("div", {
        className: "invform-section-head",
        children: [
          (0, U.jsxs)("div", {
            className: "invform-section-head-left",
            children: [
              (0, U.jsxs)("div", {
                className: "invform-section-title-wrap",
                children: [
                  (0, U.jsx)("h3", { className: "invform-section-title", children: titulo }),
                  badge,
                ],
              }),
              subtitulo && (0, U.jsx)("p", { className: "invform-section-sub", children: subtitulo }),
            ],
          }),
          onToggle && (0, U.jsxs)("label", {
            className: `invform-switch ${activo ? "is-on" : ""} ${disabledToggle ? "is-disabled" : ""}`,
            children: [
              (0, U.jsx)("input", {
                type: "checkbox",
                checked: Boolean(activo),
                disabled: disabledToggle,
                onChange: (ev) => onToggle(ev.target.checked),
              }),
              (0, U.jsx)("span", { children: toggleLabel || "Instalado" }),
            ],
          }),
        ],
      }),
      mostrarCuerpo && (0, U.jsx)("div", {
        className: "invform-section-body",
        children,
      }),
    ],
  })
}

function inventarioNuevoRegistro(autobusId) {
  return { ...inventarioCamposIniciales, autobus_id: autobusId }
}

function inventarioTipoAlmacenamiento(registro) {
  if (registro?.cctv_tipo_almacenamiento) {
    return inventarioAliasAlmacenamiento[registro.cctv_tipo_almacenamiento] ?? registro.cctv_tipo_almacenamiento
  }
  const anteriores = [
    registro?.cctv_disco_25_intercambiable && 'HDD SATA 2.5"',
    registro?.cctv_ssd_25 && 'SSD SATA 2.5"',
    registro?.cctv_disco_35_fijo && 'HDD SATA 3.5"',
  ].filter(Boolean)
  return anteriores.length === 1 ? anteriores[0] : ""
}

function inventarioNormalizarTexto(valor) {
  return String(valor ?? "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

function inventarioIccValido(valor) {
  return !valor || /^[A-Za-z0-9]{19,20}$/.test(valor)
}

function inventarioEvaluarCompletitud(item, numCamaras = 0) {
  if (!item) {
    return {
      incompleto: false,
      faltantesBoletera: [],
      faltantesCctv: [],
      ociosBoletera: [],
      componentesBoletera: [],
      resumenFaltantes: "",
    }
  }
  const faltantesBoletera = []
  const ociosBoletera = []
  const componentesBoletera = []

  if (item.tiene_boletera) {
    if (item.boletera_mini_pc) componentesBoletera.push("Mini-PC")
    else faltantesBoletera.push("Mini-PC")

    if (item.boletera_monitor) componentesBoletera.push("Monitor")
    else faltantesBoletera.push("Monitor")

    if (item.boletera_impresora) componentesBoletera.push("Impresora")
    else faltantesBoletera.push("Impresora")

    if (item.boletera_lector_qr) componentesBoletera.push("Lector códigos")
    else faltantesBoletera.push("Lector códigos")

    if (item.boletera_tarjeta_gps) {
      componentesBoletera.push(item.boletera_gps === "Módem" ? "Tarjeta GPS (sin uso)" : "Tarjeta GPS")
      if (item.boletera_gps === "Módem") ociosBoletera.push("Tarjeta GPS")
    } else if (item.boletera_gps === "Interfaz") {
      faltantesBoletera.push("Tarjeta GPS")
    }

    if (item.boletera_antena_gps) {
      componentesBoletera.push(item.boletera_gps === "Módem" ? "Antena GPS (sin uso)" : "Antena GPS")
      if (item.boletera_gps === "Módem") ociosBoletera.push("Antena GPS")
    } else if (item.boletera_gps === "Interfaz") {
      faltantesBoletera.push("Antena GPS")
    }

    if (item.boletera_hub_usb) componentesBoletera.push("Hub USB")
  }

  const faltantesCctv = []
  if (item.tiene_cctv) {
    if (!item.cctv_tiene_dvr) faltantesCctv.push("Sin DVR")
    if (numCamaras === 0) faltantesCctv.push("Sin cámaras")
  }

  const partes = []
  if (faltantesBoletera.length > 0) partes.push(`Boletera sin: ${faltantesBoletera.join(", ")}`)
  if (faltantesCctv.length > 0) partes.push(`CCTV: ${faltantesCctv.join(", ")}`)

  return {
    incompleto: faltantesBoletera.length > 0 || faltantesCctv.length > 0,
    faltantesBoletera,
    faltantesCctv,
    ociosBoletera,
    componentesBoletera,
    resumenFaltantes: partes.join(" · "),
  }
}

async function inventarioCargarTodoPaginado(construirConsulta, paso = 1000) {
  const acumulado = []
  let desde = 0
  while (true) {
    const { data, error } = await construirConsulta().range(desde, desde + paso - 1)
    if (error) throw error
    const lote = data ?? []
    acumulado.push(...lote)
    if (lote.length < paso) break
    desde += paso
  }
  return acumulado
}

function InventarioEquipos() {
  const { usuario } = Uc()
  const [autobuses, setAutobuses] = S.useState([])
  const [autobusesBase, setAutobusesBase] = S.useState([])
  const [inventarios, setInventarios] = S.useState([])
  const [camarasInventario, setCamarasInventario] = S.useState([])
  const [historialSims, setHistorialSims] = S.useState([])
  const [categoriaVista, setCategoriaVista] = S.useState("todos")
  const [busquedaVista, setBusquedaVista] = S.useState("")
  const [busSeleccionado, setBusSeleccionado] = S.useState(null)
  const [textoAutobus, setTextoAutobus] = S.useState("")
  const [selectorAbierto, setSelectorAbierto] = S.useState(false)
  const [registro, setRegistro] = S.useState(null)
  const [camaras, setCamaras] = S.useState([])
  const [camarasGuardadas, setCamarasGuardadas] = S.useState([])
  const [catalogoCctv, setCatalogoCctv] = S.useState([])
  const [modelosModem, setModelosModem] = S.useState([])
  const [historial, setHistorial] = S.useState([])
  const [puedeEditar, setPuedeEditar] = S.useState(false)
  const [cargando, setCargando] = S.useState(true)
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")
  const [aviso, setAviso] = S.useState("")
  const [mostrarCatalogos, setMostrarCatalogos] = S.useState(false)
  const [nuevoModelo, setNuevoModelo] = S.useState("")
  const [nuevaPosicion, setNuevaPosicion] = S.useState("")
  const [nuevoTipoBandeja, setNuevoTipoBandeja] = S.useState("")
  const [subVistaInventario, setSubVistaInventario] = S.useState("flota")
  const [movimientosEquipo, setMovimientosEquipo] = S.useState([])
  const [itemsMovimiento, setItemsMovimiento] = S.useState([])
  const [almacenesCat, setAlmacenesCat] = S.useState([])
  const [catalogoBasesMov, setCatalogoBasesMov] = S.useState([])
  const [usuariosMov, setUsuariosMov] = S.useState([])
  const [busMoverOrigen, setBusMoverOrigen] = S.useState(null)
  const [modalDictamenMov, setModalDictamenMov] = S.useState(null)
  const [modalRetiroMov, setModalRetiroMov] = S.useState(null)
  const [modalProcesarCustodia, setModalProcesarCustodia] = S.useState(null)
  const [visorFotoMov, setVisorFotoMov] = S.useState(null)
  const nivel = inventarioNormalizarTexto(usuario?.Nivel)
  const tieneBasesRestringidas = Array.isArray(usuario?.Bases) && usuario.Bases.length > 0
  const esJefe = nivel === "jefe" && !tieneBasesRestringidas
  const esJefaturaRol = ["jefe", "gerente"].includes(nivel)
  const esAlcanceGlobal = esJefaturaRol && !tieneBasesRestringidas
  const esCoordinador = nivel === "coordinador"
  const puedeVerCatalogoSims = ["jefe", "gerente"].includes(nivel)
  const puedeVerHistorial = ["coordinador", "jefe", "gerente"].includes(nivel)
  const basesAutorizadas = S.useMemo(() => {
    const lista = Array.isArray(usuario?.Bases) && usuario.Bases.length > 0
      ? usuario.Bases
      : usuario?.Base
        ? [usuario.Base]
        : []
    return Array.from(new Set(lista.map((b) => String(b ?? "").trim().toUpperCase()).filter(Boolean)))
  }, [usuario])

  async function cargarCatalogos() {
    const [cctvResult, modemResult] = await Promise.all([
      H.from("inventario_catalogos_cctv").select("id,categoria,nombre,activo").order("nombre"),
      H.from("inventario_modelos_modem").select("id,nombre,activo").order("nombre"),
    ])
    if (cctvResult.error) throw cctvResult.error
    if (modemResult.error) throw modemResult.error
    setCatalogoCctv(cctvResult.data ?? [])
    setModelosModem(modemResult.data ?? [])
  }

  const cargarTodoInventario = S.useCallback(async (silencioso = false) => {
    if (nivel === "analista") {
      setCargando(false)
      return
    }
    if (!silencioso) setCargando(true)
    try {
      const historialSimsQuery = puedeVerCatalogoSims
        ? H.from("historial_sims_inventario").select("id,inventario_id,autobus_id,ubicacion,evento,detalle,usuario_id,usuario_nombre,base,created_at").order("created_at", { ascending: false }).limit(200)
        : Promise.resolve({ data: [], error: null })
      const [
        busesResult,
        busesBaseResult,
        cctvResult,
        modemResult,
        inventariosLista,
        camarasLista,
        historialSimsResult,
        movResult,
        movItemsResult,
        almResult,
        basesCatResult,
        usrResult,
      ] = await Promise.all([
        H.rpc("fn_listar_autobuses_inventario"),
        H.rpc("fn_listar_autobuses_base_inventario"),
        H.from("inventario_catalogos_cctv").select("id,categoria,nombre,activo").order("nombre"),
        H.from("inventario_modelos_modem").select("id,nombre,activo").order("nombre"),
        inventarioCargarTodoPaginado(() =>
          H.from("inventario_equipos_instalados")
            .select("*")
            .order("id", { ascending: true })
        ),
        inventarioCargarTodoPaginado(() =>
          H.from("inventario_equipos_camaras")
            .select("inventario_id,catalogo_id,otro_texto")
            .order("inventario_id", { ascending: true })
            .order("catalogo_id", { ascending: true })
        ),
        historialSimsQuery,
        H.from("tbl_movimientos_equipo").select("*").order("created_at", { ascending: false }).limit(500),
        H.from("tbl_movimientos_equipo_items").select("*").order("created_at", { ascending: false }).limit(1500),
        H.from("almacenes").select("clave,nombre,activo").eq("activo", true).order("clave"),
        H.from("catalogo_bases").select("clave,nombre,activo").eq("activo", true).order("clave"),
        H.from("tbl_usuarios").select('id_usuario, "Empleado", "Nivel"'),
      ])
      if (busesResult.error) throw busesResult.error
      if (busesBaseResult.error) throw busesBaseResult.error
      if (cctvResult.error) throw cctvResult.error
      if (modemResult.error) throw modemResult.error
      if (historialSimsResult.error) throw historialSimsResult.error
      setAutobuses(busesResult.data ?? [])
      setAutobusesBase(busesBaseResult.data ?? [])
      setCatalogoCctv(cctvResult.data ?? [])
      setModelosModem(modemResult.data ?? [])
      setInventarios(inventariosLista)
      setCamarasInventario(camarasLista)
      setHistorialSims(historialSimsResult.data ?? [])
      if (!movResult.error) setMovimientosEquipo(movResult.data ?? [])
      if (!movItemsResult.error) setItemsMovimiento(movItemsResult.data ?? [])
      if (!almResult.error) setAlmacenesCat(almResult.data ?? [])
      if (!basesCatResult.error) setCatalogoBasesMov(basesCatResult.data ?? [])
      if (!usrResult.error) setUsuariosMov(usrResult.data ?? [])
    } catch (cargaError) {
      setError(cargaError.message || "No se pudo cargar el inventario.")
    } finally {
      if (!silencioso) setCargando(false)
    }
  }, [nivel, puedeVerCatalogoSims])

  S.useEffect(() => {
    inventarioInyectarEstilosFormulario()
    if (typeof invmovInyectarEstilos === "function") invmovInyectarEstilos()
    cargarTodoInventario(false)
  }, [cargarTodoInventario])

  async function seleccionarAutobus(autobus) {
    setBusSeleccionado(autobus)
    setTextoAutobus(autobus.autobus)
    setSelectorAbierto(false)
    setRegistro(null)
    setCamaras([])
    setCamarasGuardadas([])
    setHistorial([])
    setError("")
    setAviso("")
    setCargando(true)
    try {
      const [inventarioResult, permisoResult] = await Promise.all([
        H.from("inventario_equipos_instalados").select("*").eq("autobus_id", autobus.id).maybeSingle(),
        H.rpc("fn_inventario_puede_editar", { p_autobus_id: autobus.id }),
      ])
      if (inventarioResult.error) throw inventarioResult.error
      if (permisoResult.error) throw permisoResult.error
      const fila = inventarioResult.data
      const registroCargado = fila ? { ...inventarioNuevoRegistro(autobus.id), ...fila } : inventarioNuevoRegistro(autobus.id)
      setRegistro(registroCargado)
      setPuedeEditar(permisoResult.data === true)

      if (fila) {
        const camarasResult = await H.from("inventario_equipos_camaras")
          .select("catalogo_id,otro_texto")
          .eq("inventario_id", fila.id)
        if (camarasResult.error) throw camarasResult.error
        const seleccionadas = camarasResult.data ?? []
        setCamaras(seleccionadas)
        setCamarasGuardadas(seleccionadas)
        if (puedeVerHistorial) {
          const historialResult = await H.from("historial_inventario_equipos")
            .select("id,evento,detalle,usuario_id,usuario_nombre,base,created_at")
            .eq("inventario_id", fila.id)
            .order("created_at", { ascending: false })
            .limit(50)
          if (historialResult.error) throw historialResult.error
          setHistorial(historialResult.data ?? [])
        }
      }
    } catch (cargaError) {
      setError(cargaError.message || "No se pudo abrir el inventario de esta unidad.")
    } finally {
      setCargando(false)
    }
  }

  function cerrarDetalle() {
    setBusSeleccionado(null)
    setRegistro(null)
    setCamaras([])
    setCamarasGuardadas([])
    setHistorial([])
    setError("")
    setAviso("")
  }

  function cambiar(campo, valor) {
    setRegistro((actual) => {
      const siguiente = { ...actual, [campo]: valor }
      if (campo === "tiene_boletera" && valor) {
        const ningunoMarcado = !actual.boletera_mini_pc && !actual.boletera_monitor && !actual.boletera_impresora && !actual.boletera_lector_qr
        if (ningunoMarcado) {
          siguiente.boletera_mini_pc = true
          siguiente.boletera_monitor = true
          siguiente.boletera_impresora = true
          siguiente.boletera_lector_qr = true
        }
      }
      if (campo === "boletera_gps" && valor === "Interfaz") {
        if (!actual.boletera_tarjeta_gps) siguiente.boletera_tarjeta_gps = true
        if (!actual.boletera_antena_gps) siguiente.boletera_antena_gps = true
      }
      if (campo === "tiene_cctv" && valor && !actual.tiene_cctv) {
        siguiente.cctv_tiene_dvr = true
      }
      if (campo === "cctv_tiene_dvr" && !valor) {
        siguiente.cctv_dvr = ""
        siguiente.cctv_dvr_otro = ""
        siguiente.cctv_canales_analogicos = ""
        siguiente.cctv_canales_ip = ""
        siguiente.cctv_tipo_bandeja_id = ""
        siguiente.cctv_tipo_almacenamiento = ""
        siguiente.cctv_microsd = false
        siguiente.cctv_modulo_sim = false
        siguiente.cctv_sim_instalada = false
        siguiente.cctv_operadora = ""
        siguiente.cctv_icc = ""
        siguiente.cctv_modo_conexion = ""
      }
      if (campo === "boletera_sistema_operativo" && valor !== "Otro") siguiente.boletera_sistema_operativo_otro = ""
      if (campo === "conectividad_tiene_modem" && !valor) {
        siguiente.conectividad_tiene_sim = false
        siguiente.conectividad_operadora = ""
        siguiente.conectividad_icc = ""
      }
      if (campo === "cctv_modulo_sim" && !valor) {
        siguiente.cctv_sim_instalada = false
        siguiente.cctv_operadora = ""
        siguiente.cctv_icc = ""
        siguiente.cctv_modo_conexion = ""
      }
      if (campo === "cctv_dvr" || campo === "cctv_tipo_almacenamiento") {
        const tipo = campo === "cctv_tipo_almacenamiento" ? valor : inventarioTipoAlmacenamiento(siguiente)
        const dvr = campo === "cctv_dvr" ? valor : siguiente.cctv_dvr
        if (!['HDD SATA 3.5"', "SSD M.2 SATA"].includes(tipo) && dvr !== "DASHCAM MERIVA DUAL") siguiente.cctv_microsd = false
        if (campo === "cctv_tipo_almacenamiento") {
          const buscarBandeja = (nombre) => catalogoCctv.find((item) => item.categoria === "tipo_bandeja" && item.nombre === nombre && item.activo)?.id
          if (valor === 'HDD SATA 3.5"') {
            const idSug = buscarBandeja('Cartucho 3.5" Streamax (X3NPro)')
            if (idSug) siguiente.cctv_tipo_bandeja_id = idSug
          } else if (valor === "SSD M.2 SATA") {
            const idSug = buscarBandeja("Módulo M.2 Extraíble (M1N 2.0)")
            if (idSug) siguiente.cctv_tipo_bandeja_id = idSug
          } else if (valor === "MicroSD Videovigilancia" || valor === "SD / SDXC Videovigilancia") {
            const idSug = buscarBandeja("Ranura Directa (Sin Caddy)")
            if (idSug) siguiente.cctv_tipo_bandeja_id = idSug
          }
        }
      }
      return siguiente
    })
  }

  function cambiarCamara(catalogoId, marcada) {
    setCamaras((actual) => marcada
      ? [...actual, { catalogo_id: catalogoId, otro_texto: "" }]
      : actual.filter((camara) => camara.catalogo_id !== catalogoId))
  }

  function cambiarTextoOtro(catalogoId, texto) {
    setCamaras((actual) => actual.map((camara) => camara.catalogo_id === catalogoId ? { ...camara, otro_texto: texto } : camara))
  }

  function validarRegistro() {
    if (!registro) return "Selecciona un autobús."
    if (aplicaBoletera && registro.tiene_boletera && registro.boletera_sistema_operativo === "Otro" && !registro.boletera_sistema_operativo_otro.trim()) return "Especifica el sistema operativo de la boletera."
    if (aplicaCctv && registro.tiene_cctv && registro.cctv_tiene_dvr && registro.cctv_dvr === "Otro" && !registro.cctv_dvr_otro.trim()) return "Especifica el DVR instalado."
    if (aplicaCctv && registro.tiene_cctv && registro.cctv_tiene_dvr && registro.cctv_modulo_sim && registro.cctv_sim_instalada) {
      if (!registro.cctv_operadora || !registro.cctv_icc || !inventarioIccValido(registro.cctv_icc)) return "Revisa la operadora y el ICC del CCTV (19 o 20 caracteres alfanuméricos)."
    }
    if (aplicaCctv && registro.tiene_cctv && registro.cctv_tiene_dvr && registro.cctv_modulo_sim && !registro.cctv_sim_instalada && !registro.cctv_modo_conexion) return "Selecciona el modo de conexión del CCTV."
    if ((aplicaRegular || aplicaPlus) && registro.conectividad_tiene_sim && (!registro.conectividad_operadora || !registro.conectividad_icc || !inventarioIccValido(registro.conectividad_icc))) return "Revisa la operadora y el ICC de Conectividad (19 o 20 caracteres alfanuméricos)."
    if (aplicaPlus && registro.tiene_tablet && registro.tablet_tiene_sim && (!registro.tablet_operadora || !registro.tablet_icc || !inventarioIccValido(registro.tablet_icc))) return "Revisa la operadora y el ICC de la Bitácora (19 o 20 caracteres alfanuméricos)."
    if (aplicaPlus && registro.tiene_camara_inteligente && registro.camara_inteligente_marca === "Otro" && !registro.camara_inteligente_marca_otro.trim()) return "Especifica la marca de la Cámara Inteligente."
    if (aplicaCctv && registro.tiene_cctv && camaras.some((camara) => catalogoCctv.find((opcion) => opcion.id === camara.catalogo_id)?.nombre === "Otro" && !camara.otro_texto.trim())) return "Especifica la posición de la cámara marcada como Otro."
    return ""
  }

  function limpiarCamposDesactivados(payload, aplicarBoletera, aplicarCctv, aplicarTpv, aplicarConectividad, aplicarTableta, aplicarInteligente) {
    if (!aplicarBoletera) payload.tiene_boletera = false
    if (!aplicarBoletera || !payload.tiene_boletera) {
      payload.boletera_sistema_operativo = null
      payload.boletera_sistema_operativo_otro = null
      payload.boletera_punto_venta = null
      payload.boletera_mini_pc = false
      payload.boletera_monitor = false
      payload.boletera_impresora = false
      payload.boletera_lector_qr = false
      payload.boletera_tarjeta_gps = false
      payload.boletera_antena_gps = false
      payload.boletera_hub_usb = false
      payload.boletera_contador_delantero = false
      payload.boletera_contador_trasero = false
      payload.boletera_gps = null
    }
    if (!aplicarTpv || !payload.tiene_tpv) payload.tpv_numero_serie = null
    if (!aplicarCctv || !payload.tiene_cctv) {
      payload.cctv_tiene_dvr = false
      for (const campo of ["cctv_dvr", "cctv_dvr_otro", "cctv_canales_analogicos", "cctv_canales_ip", "cctv_tipo_bandeja_id", "cctv_tipo_almacenamiento", "cctv_operadora", "cctv_icc", "cctv_modo_conexion"]) payload[campo] = null
      for (const campo of ["cctv_disco_25_intercambiable", "cctv_disco_35_fijo", "cctv_ssd_25", "cctv_microsd", "cctv_modulo_sim", "cctv_sim_instalada"]) payload[campo] = false
    } else if (!payload.cctv_tiene_dvr) {
      for (const campo of ["cctv_dvr", "cctv_dvr_otro", "cctv_canales_analogicos", "cctv_canales_ip", "cctv_tipo_bandeja_id", "cctv_tipo_almacenamiento", "cctv_operadora", "cctv_icc", "cctv_modo_conexion"]) payload[campo] = null
      for (const campo of ["cctv_disco_25_intercambiable", "cctv_disco_35_fijo", "cctv_ssd_25", "cctv_microsd", "cctv_modulo_sim", "cctv_sim_instalada"]) payload[campo] = false
    } else {
      const tipoAlmacenamiento = inventarioTipoAlmacenamiento(payload)
      payload.cctv_tipo_almacenamiento = tipoAlmacenamiento || null
      if (tipoAlmacenamiento) {
        payload.cctv_disco_25_intercambiable = tipoAlmacenamiento === 'HDD SATA 2.5"'
        payload.cctv_ssd_25 = tipoAlmacenamiento === 'SSD SATA 2.5"'
        payload.cctv_disco_35_fijo = tipoAlmacenamiento === 'HDD SATA 3.5"'
      }
      const microSdPermitida = ['HDD SATA 3.5"', "SSD M.2 SATA"].includes(tipoAlmacenamiento)
        || payload.cctv_dvr === "DASHCAM MERIVA DUAL"
      if (!microSdPermitida) payload.cctv_microsd = false
      if (!payload.cctv_modulo_sim) {
        payload.cctv_sim_instalada = false
        payload.cctv_operadora = null
        payload.cctv_icc = null
        payload.cctv_modo_conexion = null
      } else if (payload.cctv_sim_instalada) {
        payload.cctv_modo_conexion = null
      } else {
        payload.cctv_operadora = null
        payload.cctv_icc = null
      }
    }
    if (!aplicarConectividad || !payload.conectividad_tiene_modem) {
      payload.conectividad_modelo_modem_id = null
      payload.conectividad_serie_modem = null
    }
    if (!aplicarConectividad || !payload.conectividad_tiene_sim) {
      payload.conectividad_operadora = null
      payload.conectividad_icc = null
    }
    if (!aplicarTableta || !payload.tiene_tablet) {
      payload.tablet_numero_serie = null
      payload.tablet_tiene_sim = false
      payload.tablet_operadora = null
      payload.tablet_icc = null
    } else if (!payload.tablet_tiene_sim) {
      payload.tablet_operadora = null
      payload.tablet_icc = null
    }
    if (!aplicarInteligente || !payload.tiene_camara_inteligente) {
      payload.camara_inteligente_marca = null
      payload.camara_inteligente_marca_otro = null
      payload.camara_inteligente_modo = null
    }
    return payload
  }

  async function guardarInventario() {
    const mensajeValidacion = validarRegistro()
    if (mensajeValidacion) return setError(mensajeValidacion)
    if (!puedeEditar) return setError("No tienes permiso para editar unidades fuera de tus bases.")
    setGuardando(true)
    setError("")
    setAviso("")
    try {
      const servicio = inventarioNormalizarTexto(busSeleccionado.servicio)
      const regular = ["regular", "suburbano"].includes(servicio)
      const plus = ["plus", "plus doble piso"].includes(servicio)
      const payload = limpiarCamposDesactivados(
        { ...registro },
        regular || plus,
        regular || plus,
        regular,
        regular || plus,
        plus,
        plus,
      )
      const camarasPayload = (regular || plus) && payload.tiene_cctv ? camaras : []
      for (const campo of ["cctv_canales_analogicos", "cctv_canales_ip"]) if (payload[campo] === "") payload[campo] = null
      for (const campo of ["boletera_sistema_operativo", "boletera_sistema_operativo_otro", "boletera_punto_venta", "boletera_gps", "cctv_dvr", "cctv_dvr_otro", "cctv_tipo_almacenamiento", "cctv_modo_conexion", "tpv_numero_serie", "conectividad_serie_modem", "cctv_operadora", "conectividad_operadora", "tablet_numero_serie", "tablet_operadora", "camara_inteligente_marca", "camara_inteligente_marca_otro", "camara_inteligente_modo"]) {
        if (payload[campo] === "") payload[campo] = null
      }
      const { data: fila, error: guardarError } = await H.from("inventario_equipos_instalados")
        .upsert(payload, { onConflict: "autobus_id" })
        .select("id,autobus_id")
        .single()
      if (guardarError) throw guardarError

      const idsActuales = new Set(camarasPayload.map((camara) => camara.catalogo_id))
      const idsPrevios = new Set(camarasGuardadas.map((camara) => camara.catalogo_id))
      const quitar = [...idsPrevios].filter((id) => !idsActuales.has(id))
      if (quitar.length) {
        const { error: quitarError } = await H.from("inventario_equipos_camaras")
          .delete()
          .eq("inventario_id", fila.id)
          .in("catalogo_id", quitar)
        if (quitarError) throw quitarError
      }
      for (const camara of camarasPayload) {
        const previa = camarasGuardadas.find((item) => item.catalogo_id === camara.catalogo_id)
        if (previa && (previa.otro_texto ?? "") === (camara.otro_texto ?? "")) continue
        const { error: camaraError } = await H.from("inventario_equipos_camaras").upsert({
          inventario_id: fila.id,
          catalogo_id: camara.catalogo_id,
          otro_texto: camara.otro_texto.trim() || null,
        }, { onConflict: "inventario_id,catalogo_id" })
        if (camaraError) throw camaraError
      }

      setRegistro((actual) => ({ ...actual, ...payload, id: fila.id }))
      setCamaras(camarasPayload.map((camara) => ({ ...camara })))
      setCamarasGuardadas(camarasPayload.map((camara) => ({ ...camara })))
      setInventarios((actual) => actual.some((item) => item.autobus_id === fila.autobus_id)
        ? actual.map((item) => item.autobus_id === fila.autobus_id ? { ...item, ...payload, id: fila.id } : item)
        : [...actual, { ...payload, id: fila.id }])
      setCamarasInventario((actual) => [
        ...actual.filter((camara) => camara.inventario_id !== fila.id),
        ...camarasPayload.map((camara) => ({ inventario_id: fila.id, catalogo_id: camara.catalogo_id, otro_texto: camara.otro_texto.trim() || null })),
      ])
      if (puedeVerHistorial) {
        const { data: eventos, error: historialError } = await H.from("historial_inventario_equipos")
          .select("id,evento,detalle,usuario_id,usuario_nombre,base,created_at")
          .eq("inventario_id", fila.id)
          .order("created_at", { ascending: false })
          .limit(50)
        if (historialError) throw historialError
        setHistorial(eventos ?? [])
      }
      if (puedeVerCatalogoSims) {
        const { data: eventosSim, error: historialSimsError } = await H.from("historial_sims_inventario")
          .select("id,inventario_id,autobus_id,ubicacion,evento,detalle,usuario_id,usuario_nombre,base,created_at")
          .order("created_at", { ascending: false })
          .limit(200)
        if (historialSimsError) throw historialSimsError
        setHistorialSims(eventosSim ?? [])
      }
      setAviso("Inventario guardado.")
    } catch (guardarError) {
      setError(guardarError.message || "No se pudo guardar el inventario.")
    } finally {
      setGuardando(false)
    }
  }

  async function guardarCatalogo(tabla, valores, limpiar) {
    const nombre = valores.trim()
    if (!nombre) return setError("Escribe el nombre del nuevo elemento.")
    try {
      const { error: catalogoError } = await H.from(tabla).insert(nombre ? { nombre, ...(tabla === "inventario_catalogos_cctv" ? { categoria: limpiar } : {}) } : {})
      if (catalogoError) throw catalogoError
      await cargarCatalogos()
      limpiar === "posicion_camara" ? setNuevaPosicion("") : limpiar === "tipo_bandeja" ? setNuevoTipoBandeja("") : setNuevoModelo("")
      setAviso("Catálogo actualizado.")
      setError("")
    } catch (catalogoError) {
      setError(catalogoError.message || "No se pudo actualizar el catálogo.")
    }
  }

  async function alternarCatalogo(tabla, elemento) {
    const { error: catalogoError } = await H.from(tabla).update({ activo: !elemento.activo }).eq("id", elemento.id)
    if (catalogoError) return setError(catalogoError.message)
    await cargarCatalogos()
  }

  const textoBuscado = inventarioNormalizarTexto(textoAutobus)
  const autobusesFiltrados = autobuses
    .filter((autobus) => inventarioNormalizarTexto(`${autobus.autobus} ${autobus.base} ${autobus.servicio}`).includes(textoBuscado))
    .slice(0, 20)
  const servicio = inventarioNormalizarTexto(busSeleccionado?.servicio)
  const aplicaRegular = ["regular", "suburbano"].includes(servicio)
  const aplicaPlus = ["plus", "plus doble piso"].includes(servicio)
  const aplicaBoletera = aplicaRegular || aplicaPlus
  const aplicaCctv = aplicaRegular || aplicaPlus
  const catalogoPosiciones = catalogoCctv
    .filter((item) => item.categoria === "posicion_camara")
    .sort((a, b) => inventarioOrdenCamara(a.nombre) - inventarioOrdenCamara(b.nombre))
  const catalogoBandejas = catalogoCctv
    .filter((item) => item.categoria === "tipo_bandeja")
    .sort((a, b) => inventarioOrdenBandeja(a.nombre) - inventarioOrdenBandeja(b.nombre))
  const tipoAlmacenamiento = inventarioTipoAlmacenamiento(registro)
  const microSdAplica = ['HDD SATA 3.5"', "SSD M.2 SATA"].includes(tipoAlmacenamiento)
    || registro?.cctv_dvr === "DASHCAM MERIVA DUAL"
  const puedeAdministrarCatalogos = esJefe
  const autobusesVista = ["jefe", "gerente"].includes(nivel) && !(Array.isArray(usuario?.Bases) && usuario.Bases.length > 0) ? autobuses : autobusesBase
  const idsAutobusesEditables = S.useMemo(() => new Set((esAlcanceGlobal ? autobuses : autobusesBase).map((b) => b.id)), [esAlcanceGlobal, autobuses, autobusesBase])
  const usuariosMovMap = S.useMemo(() => new Map(usuariosMov.map((u) => [u.id_usuario, u])), [usuariosMov])
  const movimientosMap = S.useMemo(() => new Map(movimientosEquipo.map((m) => [m.id, m])), [movimientosEquipo])

  const traspasosSociedadPorBus = S.useMemo(() => {
    const mapa = new Map()
    for (const it of itemsMovimiento) {
      if (it.activo_en_destino && it.es_traspaso_sociedad && it.autobus_destino_id) {
        if (!mapa.has(it.autobus_destino_id)) mapa.set(it.autobus_destino_id, [])
        mapa.get(it.autobus_destino_id).push(it)
      }
    }
    return mapa
  }, [itemsMovimiento])

  const reposicionPendientePorBus = S.useMemo(() => {
    const mapa = new Map()
    for (const mov of movimientosEquipo) {
      if (mov.requiere_reposicion && !mov.reposicion_atendida && mov.autobus_origen_id) {
        if (!mapa.has(mov.autobus_origen_id)) mapa.set(mov.autobus_origen_id, [])
        mapa.get(mov.autobus_origen_id).push(mov)
      }
    }
    return mapa
  }, [movimientosEquipo])

  const conteoAlertasMov = S.useMemo(() => {
    const porAut = movimientosEquipo.filter((m) => m.estatus === "Pendiente por Autorizar").length
    const porRet = movimientosEquipo.filter((m) => m.estatus === "Autorizado · Pendiente Retiro").length
    const enTran = movimientosEquipo.filter((m) => m.estatus === "En Tránsito").length
    return esJefaturaRol ? (porAut + enTran) : (porRet + enTran)
  }, [movimientosEquipo, esJefaturaRol])

  const conteoItemsResguardo = S.useMemo(
    () => itemsMovimiento.filter((it) => ["En Resguardo Base", "En Resguardo Almacén", "En Tránsito"].includes(it.estatus_item)).length,
    [itemsMovimiento]
  )

  async function marcarReposicionAtendida(mov) {
    const nota = window.prompt(`¿Confirmas que ya se repuso el componente pendiente a la unidad ${mov.autobus_origen_numero} (${mov.folio})?\n\nPuedes anotar folio de refacción o comentario opcional:`, "")
    if (nota === null) return
    try {
      const { error: err } = await H.rpc("fn_mov_marcar_reposicion_atendida", {
        p_movimiento_id: mov.id,
        p_nota: nota.trim() || null,
      })
      if (err) throw err
      setAviso(`Pendiente de reposición cerrado para la unidad ${mov.autobus_origen_numero}.`)
      await cargarTodoInventario(true)
    } catch (err) {
      setError(err.message || "No se pudo cerrar el pendiente de reposición.")
    }
  }
  const inventarioPorAutobus = new Map(inventarios.map((item) => [item.autobus_id, item]))
  const catalogoCctvPorId = new Map(catalogoCctv.map((item) => [item.id, item]))
  const camarasPorInventario = new Map()
  for (const camara of camarasInventario) {
    if (!camarasPorInventario.has(camara.inventario_id)) camarasPorInventario.set(camara.inventario_id, [])
    camarasPorInventario.get(camara.inventario_id).push(camara)
  }

  const opcionesVista = [
    { value: "todos", label: "Todos los autobuses" },
    { value: "incompletos", label: "🧩 Unidades con equipamiento incompleto" },
    { value: "inter_sociedad", label: "⚠️ Unidades con equipo de otra sociedad" },
    { value: "pendiente_reposicion", label: "🔧 Unidades pendientes de reposición" },
    { value: "boletera", label: "Autobuses con Boletera" },
    { value: "cctv", label: "Autobuses con CCTV" },
    { value: "tpv", label: "Autobuses con TPV" },
    { value: "conectividad", label: "Autobuses con Conectividad" },
    { value: "bitacora", label: "Autobuses con Bitácora Electrónica" },
    { value: "camara_inteligente", label: "Autobuses con Cámara Inteligente" },
    ...(puedeVerCatalogoSims ? [{ value: "sims", label: "Catálogo de SIMs" }] : []),
  ]

  const coloresEquipamiento = {
    Boletera: { backgroundColor: "#dbeafe", color: "#1d4ed8" },
    CCTV: { backgroundColor: "#dcfce7", color: "#15803d" },
    TPV: { backgroundColor: "#ffedd5", color: "#c2410c" },
    Conectividad: { backgroundColor: "#f3e8ff", color: "#7e22ce" },
    "Bitácora": { backgroundColor: "#e5e7eb", color: "#4b5563" },
    "Cámara inteligente": { backgroundColor: "#cffafe", color: "#0e7490" },
  }

  const filasSims = puedeVerCatalogoSims ? autobusesVista.flatMap((autobus) => {
    const item = inventarioPorAutobus.get(autobus.id);
    if (!item) return []
    const sims = []
    if (item.cctv_modulo_sim && item.cctv_sim_instalada) sims.push({ autobus, item, ubicacion: "CCTV", icc: item.cctv_icc, operadora: item.cctv_operadora })
    if (item.conectividad_tiene_sim) sims.push({ autobus, item, ubicacion: "Conectividad", icc: item.conectividad_icc, operadora: item.conectividad_operadora })
    if (item.tablet_tiene_sim) sims.push({ autobus, item, ubicacion: "Bitácora Electrónica", icc: item.tablet_icc, operadora: item.tablet_operadora })
    return sims
  }) : []

  const columnasPorVista = {
    todos: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Equipamiento", "Acciones"],
    incompletos: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Equipamiento", "Componentes faltantes", "Acciones"],
    inter_sociedad: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Equipamiento", "Traspaso inter-sociedad", "Acciones"],
    pendiente_reposicion: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Equipamiento", "Pendiente reposición", "Acciones"],
    boletera: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Estado Boletera", "Componentes instalados", "Sistema operativo", "Punto de venta", "Contador delantero", "Contador trasero", "GPS", "Acciones"],
    cctv: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "DVR", "Canales analógicos", "Canales IP", "Cámaras", "Almacenamiento", "MicroSD", "Bandeja", "Acceso remoto", "Operadora", "ICC", "Acciones"],
    tpv: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Número de serie TPV", "Acciones"],
    conectividad: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Módem", "Modelo", "Serie módem", "SIM", "Operadora", "ICC", "Acciones"],
    bitacora: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Tablet", "Serie", "SIM", "Operadora", "ICC", "Acciones"],
    camara_inteligente: ["Autobús", "Base", "Servicio", "Rol", "Estatus", "Marca", "Modo", "Acciones"],
    sims: ["ICC", "Operadora", "Autobús", "Estatus del autobús", "Ubicación", "Base", "Servicio"],
  }

  const filasVista = categoriaVista === "sims"
    ? filasSims.map(({ autobus, ubicacion, icc, operadora }) => ({
      _autobusId: autobus.id,
        ICC: icc || "",
        Operadora: operadora || "",
        Autobús: autobus.autobus,
        "Estatus del autobús": autobus.estatus || "",
        Ubicación: ubicacion,
        Base: autobus.base || "",
        Servicio: autobus.servicio || "",
      }))
    : autobusesVista.flatMap((autobus) => {
        const item = inventarioPorAutobus.get(autobus.id)
        const camarasListaBus = item ? (camarasPorInventario.get(item.id) ?? []) : []
        const evalComp = inventarioEvaluarCompletitud(item, camarasListaBus.length)
        const traspasosBus = traspasosSociedadPorBus.get(autobus.id) || []
        const reposicionesBus = reposicionPendientePorBus.get(autobus.id) || []
        const activo = categoriaVista === "boletera" ? item?.tiene_boletera
          : categoriaVista === "cctv" ? item?.tiene_cctv
            : categoriaVista === "tpv" ? item?.tiene_tpv
              : categoriaVista === "conectividad" ? item?.conectividad_tiene_modem || item?.conectividad_tiene_sim
                : categoriaVista === "bitacora" ? item?.tiene_tablet
                  : categoriaVista === "camara_inteligente" ? item?.tiene_camara_inteligente
                    : categoriaVista === "incompletos" ? evalComp.incompleto
                      : categoriaVista === "inter_sociedad" ? traspasosBus.length > 0
                        : categoriaVista === "pendiente_reposicion" ? reposicionesBus.length > 0
                          : true
        if (!activo) return []
        const camarasTexto = item
          ? [...(camarasPorInventario.get(item.id) ?? [])]
              .sort((a, b) => {
                const nomA = catalogoCctvPorId.get(a.catalogo_id)?.nombre || ""
                const nomB = catalogoCctvPorId.get(b.catalogo_id)?.nombre || ""
                return inventarioOrdenCamara(nomA) - inventarioOrdenCamara(nomB)
              })
              .map((camara) => {
                const nombre = catalogoCctvPorId.get(camara.catalogo_id)?.nombre
                return nombre === "Otro" && camara.otro_texto
                  ? `Otro: ${camara.otro_texto}`
                  : inventarioNombreCamara(nombre || "")
              })
              .filter(Boolean)
              .join(", ")
          : ""
        const base = {
          Autobús: autobus.autobus,
          Base: autobus.base || "",
          Servicio: autobus.servicio || "",
          Rol: autobus.rol || "",
          Estatus: autobus.estatus || "",
        }
        const etiquetaBoleteraChip = item?.tiene_boletera
          ? (evalComp.faltantesBoletera.length > 0 ? `Boletera (Sin ${evalComp.faltantesBoletera.join(", ")})` : "Boletera")
          : null
        const etiquetaCctvChip = item?.tiene_cctv
          ? (evalComp.faltantesCctv.length > 0 ? `CCTV (${evalComp.faltantesCctv.join(", ")})` : "CCTV")
          : null
        const equipamiento = [
          etiquetaBoleteraChip,
          etiquetaCctvChip,
          item?.tiene_tpv && "TPV",
          (item?.conectividad_tiene_modem || item?.conectividad_tiene_sim) && "Conectividad",
          item?.tiene_tablet && "Bitácora",
          item?.tiene_camara_inteligente && "Cámara inteligente",
        ].filter(Boolean)
        const detalle = categoriaVista === "boletera" ? {
          "Estado Boletera": evalComp.faltantesBoletera.length > 0 ? `Incompleta (Falta: ${evalComp.faltantesBoletera.join(", ")})` : "Completa",
          "Componentes instalados": evalComp.componentesBoletera.join(", ") || "—",
          "Sistema operativo": item.boletera_sistema_operativo === "Otro" ? item.boletera_sistema_operativo_otro || "Otro" : item.boletera_sistema_operativo || "",
          "Punto de venta": item.boletera_punto_venta || "",
          "Contador delantero": item.boletera_contador_delantero ? "Sí" : "No",
          "Contador trasero": item.boletera_contador_trasero ? "Sí" : "No",
          GPS: item.boletera_gps || "",
        } : categoriaVista === "cctv" ? {
          DVR: !item.cctv_tiene_dvr ? "SIN DVR (Retirado / Incompleto)" : (item.cctv_dvr === "Otro" ? item.cctv_dvr_otro || "Otro" : item.cctv_dvr || ""),
          "Canales analógicos": item.cctv_canales_analogicos ?? "",
          "Canales IP": item.cctv_canales_ip ?? "",
          Cámaras: camarasTexto,
          Almacenamiento: inventarioTipoAlmacenamiento(item),
          MicroSD: item.cctv_microsd ? "Sí" : "No",
          Bandeja: catalogoCctvPorId.get(item.cctv_tipo_bandeja_id)?.nombre || "",
          "Acceso remoto": item.cctv_modulo_sim ? "Módulo SIM" : "No",
          Operadora: item.cctv_sim_instalada ? item.cctv_operadora || "" : "",
          ICC: item.cctv_sim_instalada ? item.cctv_icc || "" : "",
        } : categoriaVista === "tpv" ? {
          "Número de serie TPV": item.tpv_numero_serie || "",
        } : categoriaVista === "conectividad" ? {
          Módem: item.conectividad_tiene_modem ? "Sí" : "No",
          Modelo: modelosModem.find((modelo) => modelo.id === item.conectividad_modelo_modem_id)?.nombre || "",
          "Serie módem": item.conectividad_serie_modem || "",
          SIM: item.conectividad_tiene_sim ? "Sí" : "No",
          Operadora: item.conectividad_tiene_sim ? item.conectividad_operadora || "" : "",
          ICC: item.conectividad_tiene_sim ? item.conectividad_icc || "" : "",
        } : categoriaVista === "bitacora" ? {
          Tablet: item.tiene_tablet ? "Sí" : "No",
          Serie: item.tablet_numero_serie || "",
          SIM: item.tablet_tiene_sim ? "Sí" : "No",
          Operadora: item.tablet_tiene_sim ? item.tablet_operadora || "" : "",
          ICC: item.tablet_tiene_sim ? item.tablet_icc || "" : "",
        } : categoriaVista === "camara_inteligente" ? {
          Marca: item.camara_inteligente_marca === "Otro" ? item.camara_inteligente_marca_otro || "Otro" : item.camara_inteligente_marca || "",
          Modo: item.camara_inteligente_modo || "",
        } : {
          Equipamiento: equipamiento.join(", ") || "Sin equipos registrados",
        }
        const textoTraspasoSociedad = traspasosBus
          .map((t) => `${t.componente_nombre}${t.numero_serie ? ` (${t.numero_serie})` : ""} de Unidad ${t.autobus_origen_numero} [${t.sociedad_origen} → ${t.sociedad_destino}]`)
          .join("; ")
        const textoReposicion = reposicionesBus
          .map((m) => `${m.folio}: ${m.motivo}`)
          .join("; ")
        return [{
          _autobusId: autobus.id,
          _autobusObj: autobus,
          _equipamiento: equipamiento,
          _tieneEquipos: Boolean(
            item?.tiene_boletera ||
            item?.tiene_cctv ||
            item?.tiene_tpv ||
            item?.conectividad_tiene_modem ||
            item?.tiene_tablet ||
            item?.tiene_camara_inteligente
          ),
          _traspasosSociedad: traspasosBus,
          _reposicionesPendientes: reposicionesBus,
          _incompleto: evalComp.incompleto,
          "Componentes faltantes": evalComp.resumenFaltantes,
          "Traspaso inter-sociedad": textoTraspasoSociedad,
          "Pendiente reposición": textoReposicion,
          ...base,
          ...detalle,
        }]
      })

  const textoTabla = inventarioNormalizarTexto(busquedaVista)
  const filasVistaFiltradas = filasVista.filter((fila) => inventarioNormalizarTexto(fila.Autobús ?? "").includes(textoTabla))
  const columnasVista = columnasPorVista[categoriaVista] ?? columnasPorVista.todos

  function campo(etiqueta, key, options = {}) {
    return (0, U.jsx)(InventarioCampo, {
      etiqueta,
      valor: key === "cctv_tipo_almacenamiento" ? tipoAlmacenamiento : registro?.[key],
      tipo: options.tipo ?? "text",
      opciones: options.opciones ?? [],
      placeholder: options.placeholder ?? "",
      min: options.min,
      disabled: !puedeEditar,
      onChange: (valor) => cambiar(key, valor),
    }, key)
  }

  function check(etiqueta, key, destacado = false, despuesDeCambiar = null, extra = {}) {
    return (0, U.jsx)(InventarioCheck, {
      etiqueta,
      valor: registro?.[key],
      destacado,
      tag: extra.tag ?? "",
      idle: Boolean(extra.idle),
      disabled: !puedeEditar,
      onChange: (valor) => {
        cambiar(key, valor)
        despuesDeCambiar?.(valor)
      },
    }, key)
  }

  function campoOperadora(etiqueta, key) {
    return campo(etiqueta, key, { tipo: "select", opciones: inventarioOperadoras.map((operadora) => ({ value: operadora, label: operadora })) })
  }

  function exportarVistaActual() {
    if (filasVistaFiltradas.length === 0) return setError("La vista actual no tiene datos para exportar.")
    const escapar = (valor) => `"${String(valor ?? "").replaceAll('"', '""')}"`
    const colsBase = columnasVista.filter((c) => c !== "Acciones")
    const colsCsv = categoriaVista === "sims" || colsBase.includes("Traspaso inter-sociedad")
      ? colsBase
      : [...colsBase, "Traspaso inter-sociedad"]
    const contenido = [colsCsv, ...filasVistaFiltradas.map((fila) => colsCsv.map((columna) => fila[columna] ?? ""))]
      .map((fila) => fila.map(escapar).join(","))
      .join("\r\n")
    const blob = new Blob(["\ufeff", contenido], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const enlace = document.createElement("a")
    enlace.href = url
    enlace.download = `inventario_${categoriaVista}_${Date.now()}.csv`
    enlace.click()
    URL.revokeObjectURL(url)
  }

  function administrarLista(titulo, categoria, items, nuevo, setNuevo) {
    const tabla = categoria === "modelo_modem" ? "inventario_modelos_modem" : "inventario_catalogos_cctv"
    return (0, U.jsxs)("div", {
      className: "space-y-2",
      children: [
        (0, U.jsx)("h4", { className: "text-sm font-semibold", children: titulo }),
        items.map((item) => (0, U.jsxs)("div", {
          className: "flex items-center justify-between gap-3 border-b border-[var(--color-border)] py-2",
          children: [
            (0, U.jsx)("span", { className: "text-sm", children: categoria === "modelo_modem" ? item.nombre : inventarioNombreCamara(item.nombre) }),
            (0, U.jsx)("button", {
              type: "button",
              onClick: () => alternarCatalogo(tabla, item),
              className: "text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]",
              children: item.activo ? "Desactivar" : "Activar",
            }),
          ],
        }, item.id)),
        (0, U.jsxs)("div", {
          className: "flex gap-2",
          children: [
            (0, U.jsx)("input", { value: nuevo, onChange: (evento) => setNuevo(evento.target.value), placeholder: `Nuevo elemento de ${titulo.toLowerCase()}`, className: "min-w-0 flex-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm" }),
            (0, U.jsx)("button", {
              type: "button",
              onClick: () => guardarCatalogo(tabla, nuevo, categoria === "modelo_modem" ? categoria : categoria),
              className: "rounded-lg bg-[var(--color-navy)] px-3 py-2 text-sm font-medium text-white",
              children: "Agregar",
            }),
          ],
        }),
      ],
    })
  }

  const modeloActualInactivo = registro?.conectividad_modelo_modem_id && modelosModem.some((modelo) => modelo.id === registro.conectividad_modelo_modem_id && !modelo.activo)
  const bandejaActualInactiva = registro?.cctv_tipo_bandeja_id && catalogoBandejas.some((bandeja) => bandeja.id === registro.cctv_tipo_bandeja_id && !bandeja.activo)
  const camarasActivas = catalogoPosiciones.filter((item) => item.activo || camaras.some((camara) => camara.catalogo_id === item.id))
  const modelosActivos = modelosModem.filter((item) => item.activo || item.id === registro?.conectividad_modelo_modem_id)
  const bandejasActivas = catalogoBandejas.filter((item) => item.activo || item.id === registro?.cctv_tipo_bandeja_id)

  if (nivel === "analista") {
    return (0, U.jsx)("p", {
      role: "alert",
      className: "rounded-lg bg-[var(--color-danger-bg)] px-3 py-2 text-sm text-[var(--color-danger)]",
      children: "Tu nivel no tiene acceso al módulo Inventario.",
    })
  }

  return (0, U.jsxs)("div", {
    className: "space-y-4 pb-8",
    children: [
      (0, U.jsxs)("div", {
        className: "flex flex-wrap items-start justify-between gap-3",
        children: [
          (0, U.jsxs)("div", {
            children: [
              (0, U.jsx)("h2", { className: "font-[var(--font-display)] text-xl font-semibold text-[var(--color-text)]", children: "Inventario de equipos instalados" }),
              (0, U.jsx)("p", { className: "mt-1 text-sm text-[var(--color-text-muted)]", children: "Equipamiento registrado por unidad de flota." }),
            ],
          }),
          puedeAdministrarCatalogos && (0, U.jsx)("button", {
            type: "button",
            onClick: () => setMostrarCatalogos((actual) => !actual),
            className: "rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-medium",
            children: mostrarCatalogos ? "Cerrar catálogos" : "Administrar catálogos",
          }),
        ],
      }),
      error && (0, U.jsx)("p", { role: "alert", className: "rounded-lg bg-[var(--color-danger-bg)] px-3 py-2 text-sm text-[var(--color-danger)]", children: error }),
      aviso && (0, U.jsx)("p", { role: "status", className: "rounded-lg bg-[var(--color-teal-bg)] px-3 py-2 text-sm text-[var(--color-teal)]", children: aviso }),
      mostrarCatalogos && puedeAdministrarCatalogos && (0, U.jsxs)("section", {
        className: "invform-catalogs-grid rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4",
        children: [
          administrarLista("Modelos de módem", "modelo_modem", modelosModem, nuevoModelo, setNuevoModelo),
          administrarLista("Posiciones de cámara", "posicion_camara", catalogoPosiciones, nuevaPosicion, setNuevaPosicion),
          administrarLista("Tipos de bandeja", "tipo_bandeja", catalogoBandejas, nuevoTipoBandeja, setNuevoTipoBandeja),
        ],
      }),
      (0, U.jsxs)("div", {
        className: "invmov-subnav",
        children: [
          (0, U.jsx)("button", {
            type: "button",
            onClick: () => setSubVistaInventario("flota"),
            className: `invmov-subtab ${subVistaInventario === "flota" ? "is-active" : ""}`,
            children: "Flota y Equipamiento",
          }),
          (0, U.jsxs)("button", {
            type: "button",
            onClick: () => setSubVistaInventario("movimientos"),
            className: `invmov-subtab ${subVistaInventario === "movimientos" ? "is-active" : ""}`,
            children: [
              "Autorizaciones e Historial Donante → Receptor",
              conteoAlertasMov > 0 && (0, U.jsx)("span", {
                className: "invmov-count-pill is-alert",
                children: conteoAlertasMov,
              }),
            ],
          }),
          (0, U.jsxs)("button", {
            type: "button",
            onClick: () => setSubVistaInventario("resguardo"),
            className: `invmov-subtab ${subVistaInventario === "resguardo" ? "is-active" : ""}`,
            children: [
              "En Resguardo (Base / Almacén)",
              (0, U.jsx)("span", {
                className: "invmov-count-pill",
                children: conteoItemsResguardo,
              }),
            ],
          }),
        ],
      }),
      subVistaInventario === "movimientos" && (0, U.jsx)(SubvistaMovimientosHistorial, {
        movimientos: movimientosEquipo,
        itemsMovimiento,
        usuariosMap: usuariosMovMap,
        esJefaturaRol,
        esCoordinador,
        onAbrirDictamen: (mov, items) => setModalDictamenMov({ mov, items }),
        onAbrirRetiro: (mov, items) => setModalRetiroMov({ mov, items }),
        onAbrirProcesarCustodia: (items, busDestinoId) => setModalProcesarCustodia({ items, busDestinoId }),
        onMarcarReposicionAtendida: marcarReposicionAtendida,
        onVerFoto: (titulo, ruta) => setVisorFotoMov({ titulo, ruta }),
      }),
      subVistaInventario === "resguardo" && (0, U.jsx)(SubvistaBolsaResguardo, {
        itemsMovimiento,
        movimientosMap,
        onAbrirProcesarCustodia: (items, busDestinoId) => setModalProcesarCustodia({ items, busDestinoId }),
        onVerFoto: (titulo, ruta) => setVisorFotoMov({ titulo, ruta }),
      }),
      subVistaInventario === "flota" && (0, U.jsxs)("section", {
        className: "space-y-3",
        children: [
          (0, U.jsxs)("div", { className: "flex flex-wrap items-end justify-between gap-3", children: [
            (0, U.jsxs)("label", { className: "block min-w-[240px] text-sm font-medium", children: [
              (0, U.jsx)("span", { className: "mb-1 block", children: "Vista" }),
              (0, U.jsx)("select", {
                value: categoriaVista,
                onChange: (evento) => setCategoriaVista(evento.target.value),
                className: "w-full rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm",
                children: opcionesVista.map((opcion) => (0, U.jsx)("option", { value: opcion.value, children: opcion.label }, opcion.value)),
              }),
            ] }),
            (0, U.jsxs)("div", { className: "flex items-end gap-2", children: [
              (0, U.jsxs)("div", { className: "relative", children: [
                (0, U.jsx)("label", { className: "mb-1 block text-sm font-medium", htmlFor: "inventario-filtro-autobus", children: "Buscar autobús" }),
                (0, U.jsx)("input", {
                  id: "inventario-filtro-autobus",
                  value: busquedaVista,
                  onFocus: () => busquedaVista.trim() && setSelectorAbierto(true),
                  onChange: (evento) => {
                    const valor = evento.target.value
                    setBusquedaVista(valor)
                    setTextoAutobus(valor)
                    setSelectorAbierto(Boolean(valor.trim()))
                    setBusSeleccionado(null)
                    setRegistro(null)
                  },
                  onKeyDown: (evento) => evento.key === "Enter" && autobusesFiltrados.length === 1 && seleccionarAutobus(autobusesFiltrados[0]),
                  placeholder: tieneBasesRestringidas && ["jefe", "gerente"].includes(nivel) ? "Número de autobús en tus bases" : "Número de autobús, cualquier base",
                  className: "w-64 rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm",
                }),
                selectorAbierto && busquedaVista.trim() && (0, U.jsx)("div", {
                  className: "absolute right-0 z-20 mt-1 max-h-64 w-80 overflow-y-auto rounded-lg border border-[var(--color-border)] bg-white shadow-lg",
                  children: autobusesFiltrados.map((autobus) => (0, U.jsxs)("button", {
                    type: "button",
                    onClick: () => seleccionarAutobus(autobus),
                    className: "block w-full border-b border-[var(--color-border)] px-3 py-2 text-left last:border-0 hover:bg-[var(--color-bg)]",
                    children: [
                      (0, U.jsx)("span", { className: "tabular font-medium", children: autobus.autobus }),
                      (0, U.jsxs)("span", { className: "ml-2 text-xs text-[var(--color-text-muted)]", children: [autobus.base || "Sin base", " · ", autobus.servicio || "Sin servicio"] }),
                    ],
                  }, autobus.id)),
                }),
              ] }),
              (0, U.jsx)("button", {
                type: "button",
                onClick: exportarVistaActual,
                className: "rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-medium",
                children: "Exportar vista CSV",
              }),
            ] }),
          ] }),
          (0, U.jsx)("div", { className: "overflow-x-auto rounded-lg border border-[var(--color-border)]", children: (0, U.jsxs)("table", {
            className: "w-full min-w-max text-left text-sm",
            children: [
              (0, U.jsx)("thead", { className: "bg-[var(--color-bg)] text-xs text-[var(--color-text-muted)]", children: (0, U.jsx)("tr", { children: columnasVista.map((columna) => (0, U.jsx)("th", { className: "whitespace-nowrap px-3 py-2.5 font-medium", children: columna }, columna)) }) }),
              (0, U.jsx)("tbody", { children: filasVistaFiltradas.length
                ? filasVistaFiltradas.map((fila, index) => (0, U.jsx)("tr", {
                    className: "border-t border-[var(--color-border)]",
                    children: columnasVista.map((columna) => (0, U.jsx)("td", {
                      className: "max-w-[280px] px-3 py-2.5 align-top",
                      children: columna === "Autobús"
                        ? (0, U.jsxs)("div", {
                            style: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.25rem" },
                            children: [
                              (0, U.jsx)("button", { type: "button", title: "Consultar inventario del autobús", onClick: () => { const autobus = autobuses.find((item) => item.id === fila._autobusId) || fila._autobusObj; if (autobus) seleccionarAutobus(autobus) }, className: "tabular cursor-pointer font-medium text-[var(--color-teal)] hover:underline", children: fila[columna] }),
                              fila._traspasosSociedad?.length > 0 && (0, U.jsx)("span", {
                                className: "invmov-badge-sociedad",
                                title: fila["Traspaso inter-sociedad"],
                                children: `⚠️ Equipo Soc. ${Array.from(new Set(fila._traspasosSociedad.map((t) => t.sociedad_origen))).join("/")}`,
                              }),
                              fila._reposicionesPendientes?.length > 0 && (0, U.jsx)("span", {
                                className: "invmov-badge-reposicion",
                                title: fila["Pendiente reposición"],
                                children: "🔧 Pendiente reposición",
                              }),
                            ],
                          })
                        : columna === "Acciones"
                          ? (0, U.jsxs)("div", {
                              className: "invmov-action-cell",
                              children: [
                                (0, U.jsx)("button", {
                                  type: "button",
                                  onClick: () => {
                                    const autobus = autobuses.find((item) => item.id === fila._autobusId) || fila._autobusObj
                                    if (autobus) seleccionarAutobus(autobus)
                                  },
                                  className: "invmov-btn invmov-btn-xs",
                                  children: idsAutobusesEditables.has(fila._autobusId) ? "Editar" : "Ver",
                                }),
                                (0, U.jsx)("button", {
                                  type: "button",
                                  disabled: !fila._tieneEquipos || !idsAutobusesEditables.has(fila._autobusId),
                                  title: !fila._tieneEquipos
                                    ? "Esta unidad no tiene equipamiento activo registrado para retirar"
                                    : !idsAutobusesEditables.has(fila._autobusId)
                                      ? "Unidad fuera de tus bases autorizadas"
                                      : "Desinstalar o traspasar tecnología / componentes de esta unidad",
                                  onClick: () => {
                                    const autobus = autobuses.find((item) => item.id === fila._autobusId) || fila._autobusObj
                                    if (autobus) setBusMoverOrigen(autobus)
                                  },
                                  className: "invmov-btn invmov-btn-teal invmov-btn-xs",
                                  children: "Mover / Retirar",
                                }),
                              ],
                            })
                        : columna === "Equipamiento"
                          ? fila._equipamiento?.length
                            ? (0, U.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px" }, children: fila._equipamiento.map((sistema) => {
                                const esIncompletoChip = sistema.startsWith("Boletera (Sin") || sistema.startsWith("CCTV (Sin")
                                const estiloChip = esIncompletoChip
                                  ? { backgroundColor: "#fef3c7", color: "#b45309", border: "1px solid #f59e0b" }
                                  : (coloresEquipamiento[sistema] || { backgroundColor: "#e2e8f0", color: "#334155" })
                                return (0, U.jsx)("span", { style: { ...estiloChip, display: "inline-flex", alignItems: "center", borderRadius: "9999px", padding: "2px 8px", fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap" }, children: esIncompletoChip ? `🧩 ${sistema}` : sistema }, sistema)
                              }) })
                            : (0, U.jsx)("span", { style: { backgroundColor: "var(--color-danger-bg)", color: "var(--color-danger)", display: "inline-flex", alignItems: "center", borderRadius: "9999px", padding: "3px 9px", fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap" }, children: "Sin equipos registrados" })
                          : fila[columna] || "—",
                    }, `${index}-${columna}`)),
                  }, `${fila._autobusId}-${index}`))
                : (0, U.jsx)("tr", { children: (0, U.jsx)("td", { colSpan: columnasVista.length, className: "px-3 py-8 text-center text-sm text-[var(--color-text-muted)]", children: "No hay autobuses para esta vista y filtro." }) }),
              }),
            ],
          }) }),
          categoriaVista === "sims" && puedeVerCatalogoSims && (0, U.jsx)("div", { className: "overflow-x-auto rounded-lg border border-[var(--color-border)]", children: (0, U.jsxs)("div", {
            className: "p-4",
            children: [
              (0, U.jsx)("h3", { className: "mb-2 text-sm font-semibold", children: "Historial específico de SIMs" }),
              historialSims.length
                ? (0, U.jsx)("ul", { className: "divide-y divide-[var(--color-border)]", children: historialSims.filter((evento) => filasVistaFiltradas.some((fila) => fila._autobusId === evento.autobus_id)).map((evento) => (0, U.jsxs)("li", { className: "grid gap-1 py-2 text-sm sm:grid-cols-[1fr_auto]", children: [
                    (0, U.jsxs)("span", { children: [`${evento.evento} · ${evento.ubicacion} · ${evento.usuario_nombre} · Base: ${evento.base} · `, JSON.stringify(evento.detalle)] }),
                    (0, U.jsx)("time", { className: "text-xs text-[var(--color-text-muted)]", dateTime: evento.created_at, children: new Date(evento.created_at).toLocaleString("es-MX") }),
                  ] }, evento.id)) })
                : (0, U.jsx)("p", { className: "text-sm text-[var(--color-text-muted)]", children: "Sin cambios de SIM registrados." }),
            ],
          }) }),
        ],
      }),
      cargando && (0, U.jsx)("p", { className: "py-6 text-center text-sm text-[var(--color-text-muted)]", children: "Cargando inventario…" }),
      busSeleccionado && registro && !cargando && (() => {
        const evalModal = inventarioEvaluarCompletitud(registro, camaras.length)
        const camarasOtroItem = camarasActivas.find((item) => item.nombre === "Otro")
        const camaraOtroSeleccionada = camarasOtroItem && camaras.some((c) => c.catalogo_id === camarasOtroItem.id)
        const tieneAlgunEquipo = Boolean(
          registro.tiene_boletera ||
          registro.tiene_cctv ||
          registro.tiene_tpv ||
          registro.conectividad_tiene_modem ||
          registro.tiene_tablet ||
          registro.tiene_camara_inteligente
        )

        return (0, U.jsxs)(U.Fragment, { children: [
          (0, U.jsx)("button", { type: "button", "aria-label": "Cerrar detalle de autobús", onClick: cerrarDetalle, className: "invform-backdrop" }),
          (0, U.jsxs)("div", {
            role: "dialog",
            "aria-modal": true,
            "aria-labelledby": "inventario-modal-titulo",
            tabIndex: -1,
            onKeyDown: (evento) => evento.key === "Escape" && cerrarDetalle(),
            className: "invform-dialog",
            children: [
              /* Encabezado fijo */
              (0, U.jsxs)("header", {
                className: "invform-header",
                children: [
                  (0, U.jsxs)("div", {
                    className: "invform-header-left",
                    children: [
                      (0, U.jsxs)("div", {
                        className: "invform-title-row",
                        children: [
                          (0, U.jsx)("h3", { id: "inventario-modal-titulo", className: "invform-bus-title tabular", children: `Autobús ${busSeleccionado.autobus}` }),
                          tieneAlgunEquipo && (0, U.jsx)("span", {
                            className: `invform-status-pill ${evalModal.incompleto ? "is-warn" : "is-ok"}`,
                            children: evalModal.incompleto ? `🧩 Incompleto (${evalModal.resumenFaltantes})` : "✓ Equipamiento completo",
                          }),
                          (0, U.jsx)("span", {
                            className: `invform-status-pill ${puedeEditar ? "is-edit" : "is-readonly"}`,
                            children: puedeEditar ? "Edición permitida" : "Solo consulta",
                          }),
                        ],
                      }),
                      (0, U.jsxs)("div", {
                        className: "invform-meta-row",
                        children: [
                          (0, U.jsx)("span", { className: "invform-meta-pill", children: `Base: ${busSeleccionado.base || "Sin base"}` }),
                          (0, U.jsx)("span", { className: "invform-meta-pill", children: `Servicio: ${busSeleccionado.servicio || "Sin especificar"}` }),
                          busSeleccionado.sociedad && (0, U.jsx)("span", { className: "invform-meta-pill", children: `Sociedad: ${busSeleccionado.sociedad}` }),
                          busSeleccionado.rol && (0, U.jsx)("span", { className: "invform-meta-pill", children: `Rol: ${busSeleccionado.rol}` }),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsxs)("div", {
                    className: "invform-header-actions",
                    children: [
                      puedeEditar && tieneAlgunEquipo && (0, U.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          const b = busSeleccionado
                          cerrarDetalle()
                          setBusMoverOrigen(b)
                        },
                        className: "invmov-btn invmov-btn-teal invmov-btn-xs",
                        children: "Mover / Retirar equipo",
                      }),
                      (0, U.jsx)("button", { type: "button", onClick: cerrarDetalle, className: "invform-btn-secondary", children: "Cerrar" }),
                    ],
                  }),
                ],
              }),

              /* Cuerpo desplazable con secciones limpias */
              (0, U.jsxs)("div", {
                className: "invform-body",
                children: [
                  (traspasosSociedadPorBus.get(busSeleccionado.id) || []).length > 0 && (0, U.jsxs)("div", {
                    className: "invmov-alert invmov-alert-amber",
                    children: [
                      (0, U.jsx)("p", { style: { fontWeight: 700, marginBottom: "0.25rem" }, children: `⚠️ Alerta contable: Esta unidad (${busSeleccionado.sociedad || "—"}) opera con equipamiento cedido de otra sociedad:` }),
                      ...(traspasosSociedadPorBus.get(busSeleccionado.id) || []).map((t) => (0, U.jsx)("p", {
                        key: t.id,
                        style: { fontSize: "0.8rem" },
                        children: `• ${t.componente_nombre}${t.numero_serie ? ` (Serie: ${t.numero_serie})` : ""} — proveniente del Autobús ${t.autobus_origen_numero} (Sociedad ${t.sociedad_origen} · Base ${t.base_origen})`,
                      })),
                    ],
                  }),

                  !aplicaRegular && !aplicaPlus && (0, U.jsx)("p", {
                    className: "rounded-lg bg-[var(--color-amber-bg)] px-3 py-2 text-sm text-[var(--color-amber)]",
                    children: "El servicio de esta unidad no corresponde a las categorías configuradas para el inventario.",
                  }),

                  /* 1. BOLETERA */
                  aplicaBoletera && (0, U.jsxs)(InventarioSeccion, {
                    titulo: "Sistema de Boletera",
                    subtitulo: "Punto de venta a bordo, periféricos y conteo de pasajeros",
                    activo: registro.tiene_boletera,
                    toggleLabel: registro.tiene_boletera ? "Tiene boletera" : "Sin boletera",
                    disabledToggle: !puedeEditar,
                    onToggle: (v) => cambiar("tiene_boletera", v),
                    badge: registro.tiene_boletera
                      ? (0, U.jsx)("span", {
                          className: `invform-status-pill ${evalModal.faltantesBoletera.length > 0 ? "is-warn" : "is-ok"}`,
                          children: evalModal.faltantesBoletera.length > 0 ? `Falta: ${evalModal.faltantesBoletera.join(", ")}` : "Kit completo",
                        })
                      : null,
                    children: [
                      (0, U.jsxs)("div", {
                        className: registro.boletera_sistema_operativo === "Otro" ? "invform-grid-4" : "invform-grid-3",
                        children: [
                          campo("Sistema operativo", "boletera_sistema_operativo", { tipo: "select", opciones: ["Windows", "Ubuntu", "Debian", "Otro"].map((value) => ({ value, label: value })) }),
                          registro.boletera_sistema_operativo === "Otro" && campo("Especifica el sistema operativo", "boletera_sistema_operativo_otro"),
                          campo("Punto de venta", "boletera_punto_venta", { tipo: "select", opciones: ["MOVILDATA", "BOLABO"].map((value) => ({ value, label: value })) }),
                          campo("Fuente de señal GPS", "boletera_gps", { tipo: "select", opciones: ["Interfaz", "Módem"].map((value) => ({ value, label: value })) }),
                        ],
                      }),

                      (0, U.jsxs)("div", {
                        className: "invform-subbox",
                        children: [
                          (0, U.jsxs)("div", {
                            className: "invform-subbox-head",
                            children: [
                              (0, U.jsx)("span", { className: "invform-subbox-title", children: "Componentes físicos presentes en la unidad" }),
                              (0, U.jsx)("span", { className: "invform-mini-tag is-muted", children: `${evalModal.componentesBoletera.length} instalados` }),
                            ],
                          }),
                          (0, U.jsx)("p", {
                            className: "invform-subbox-desc",
                            children: "Desmarca cualquier periférico faltante. Si la unidad trabaja con GPS por Módem pero conserva físicamente la Tarjeta o Antena GPS desconectadas, déjalas marcadas para tenerlas inventariadas.",
                          }),
                          (0, U.jsxs)("div", {
                            className: "invform-check-grid",
                            children: [
                              check("Mini-PC", "boletera_mini_pc", true),
                              check("Monitor", "boletera_monitor", true),
                              check("Impresora térmica", "boletera_impresora", true),
                              check("Lector de códigos", "boletera_lector_qr", true),
                              check(
                                "Interfaz / Tarjeta GPS",
                                "boletera_tarjeta_gps",
                                true,
                                null,
                                registro.boletera_gps === "Módem"
                                  ? { tag: "Sin uso", idle: true }
                                  : { tag: "Arduino" }
                              ),
                              check(
                                "Antena GPS",
                                "boletera_antena_gps",
                                true,
                                null,
                                registro.boletera_gps === "Módem"
                                  ? { tag: "Sin uso", idle: true }
                                  : {}
                              ),
                              check("Hub USB", "boletera_hub_usb", false, null, { tag: "Opcional" }),
                            ],
                          }),
                        ],
                      }),

                      (0, U.jsxs)("div", {
                        className: "invform-subbox",
                        children: [
                          (0, U.jsx)("div", {
                            className: "invform-subbox-head",
                            children: (0, U.jsx)("span", { className: "invform-subbox-title", children: "Contadores de pasajeros" }),
                          }),
                          (0, U.jsxs)("div", {
                            className: "invform-grid-2",
                            children: [
                              check("Contador delantero", "boletera_contador_delantero", true),
                              check("Contador trasero", "boletera_contador_trasero", true),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),

                  /* 2. CCTV */
                  aplicaCctv && (0, U.jsxs)(InventarioSeccion, {
                    titulo: "Sistema de Videovigilancia (CCTV)",
                    subtitulo: "Grabador DVR, bandeja/almacenamiento, cámaras cableadas y acceso remoto",
                    activo: registro.tiene_cctv,
                    toggleLabel: registro.tiene_cctv ? "Tiene CCTV" : "Sin CCTV",
                    disabledToggle: !puedeEditar,
                    onToggle: (v) => cambiar("tiene_cctv", v),
                    badge: registro.tiene_cctv
                      ? (0, U.jsx)("span", {
                          className: `invform-status-pill ${evalModal.faltantesCctv.length > 0 ? "is-warn" : "is-ok"}`,
                          children: evalModal.faltantesCctv.length > 0 ? evalModal.faltantesCctv.join(" · ") : `${camaras.length} cámaras + DVR`,
                        })
                      : null,
                    children: [
                      /* Sub-bloque Grabador DVR y Almacenamiento */
                      (0, U.jsxs)("div", {
                        className: "invform-subbox",
                        children: [
                          (0, U.jsxs)("div", {
                            className: "invform-subbox-head",
                            children: [
                              (0, U.jsx)("span", { className: "invform-subbox-title", children: "Grabador DVR y Medio de Almacenamiento" }),
                              (0, U.jsxs)("label", {
                                className: `invform-switch ${registro.cctv_tiene_dvr ? "is-on" : ""} ${!puedeEditar ? "is-disabled" : ""}`,
                                children: [
                                  (0, U.jsx)("input", {
                                    type: "checkbox",
                                    checked: Boolean(registro.cctv_tiene_dvr),
                                    disabled: !puedeEditar,
                                    onChange: (ev) => cambiar("cctv_tiene_dvr", ev.target.checked),
                                  }),
                                  (0, U.jsx)("span", { children: registro.cctv_tiene_dvr ? "DVR instalado físicamente" : "Sin DVR (solo cámaras en unidad)" }),
                                ],
                              }),
                            ],
                          }),
                          registro.cctv_tiene_dvr
                            ? (0, U.jsxs)(U.Fragment, {
                                children: [
                                  (0, U.jsxs)("div", {
                                    className: registro.cctv_dvr === "Otro" ? "invform-grid-4" : "invform-grid-3",
                                    children: [
                                      campo("Marca / Modelo DVR", "cctv_dvr", { tipo: "select", opciones: ["MERIVA", "DASHCAM MERIVA DUAL", "HIKVISION", "Otro"].map((value) => ({ value, label: value })) }),
                                      registro.cctv_dvr === "Otro" && campo("Especifica el DVR", "cctv_dvr_otro"),
                                      campo("Canales analógicos", "cctv_canales_analogicos", { tipo: "number", min: 0, placeholder: "Ej. 4" }),
                                      campo("Canales IP", "cctv_canales_ip", { tipo: "number", min: 0, placeholder: "Ej. 0" }),
                                    ],
                                  }),
                                  (0, U.jsxs)("div", {
                                    className: "invform-grid-2",
                                    children: [
                                      campo("Tipo de bandeja / encapsulado", "cctv_tipo_bandeja_id", { tipo: "select", opciones: bandejasActivas.map((item) => ({ value: item.id, label: `${inventarioEtiquetasBandejas[item.nombre] ?? item.nombre}${item.activo ? "" : " (inactivo)"}` })) }),
                                      campo("Tipo de almacenamiento principal", "cctv_tipo_almacenamiento", { tipo: "select", opciones: inventarioTiposAlmacenamiento.map((value) => ({ value, label: inventarioEtiquetasAlmacenamiento[value] ?? value })) }),
                                    ],
                                  }),
                                  microSdAplica && check("Cuenta con tarjeta SD / MicroSD como almacenamiento secundario", "cctv_microsd", true),
                                ],
                              })
                            : (0, U.jsx)("p", {
                                className: "invform-subbox-desc",
                                style: { marginTop: 0 },
                                children: "El autobús no cuenta actualmente con grabador DVR instalado, pero conserva su instalación/cámaras cableadas.",
                              }),
                        ],
                      }),

                      /* Sub-bloque Cámaras instaladas */
                      (0, U.jsxs)("div", {
                        className: "invform-subbox",
                        children: [
                          (0, U.jsxs)("div", {
                            className: "invform-subbox-head",
                            children: [
                              (0, U.jsx)("span", { className: "invform-subbox-title", children: "Cámaras instaladas por posición" }),
                              (0, U.jsx)("span", { className: "invform-mini-tag is-muted", children: `${camaras.length} seleccionadas` }),
                            ],
                          }),
                          (0, U.jsx)("div", {
                            className: "invform-check-grid",
                            children: camarasActivas.map((item) =>
                              (0, U.jsx)(InventarioCheck, {
                                etiqueta: inventarioNombreCamara(item.nombre),
                                valor: camaras.some((camara) => camara.catalogo_id === item.id),
                                disabled: !puedeEditar,
                                onChange: (marcada) => cambiarCamara(item.id, marcada),
                              }, item.id)
                            ),
                          }),
                          camaraOtroSeleccionada && camarasOtroItem && (0, U.jsx)(InventarioCampo, {
                            etiqueta: "Especifica la posición de la cámara adicional («Otro»)",
                            valor: camaras.find((camara) => camara.catalogo_id === camarasOtroItem.id)?.otro_texto ?? "",
                            disabled: !puedeEditar,
                            placeholder: "Ej. Maletero / Puerta trasera",
                            onChange: (texto) => cambiarTextoOtro(camarasOtroItem.id, texto),
                          }),
                        ],
                      }),

                      /* Sub-bloque Acceso Remoto (cuando hay DVR) */
                      registro.cctv_tiene_dvr && (0, U.jsxs)("div", {
                        className: "invform-subbox",
                        children: [
                          (0, U.jsxs)("div", {
                            className: "invform-subbox-head",
                            children: [
                              (0, U.jsx)("span", { className: "invform-subbox-title", children: "Acceso Remoto del DVR" }),
                              (0, U.jsxs)("label", {
                                className: `invform-switch ${registro.cctv_modulo_sim ? "is-on" : ""} ${!puedeEditar ? "is-disabled" : ""}`,
                                children: [
                                  (0, U.jsx)("input", {
                                    type: "checkbox",
                                    checked: Boolean(registro.cctv_modulo_sim),
                                    disabled: !puedeEditar,
                                    onChange: (ev) => cambiar("cctv_modulo_sim", ev.target.checked),
                                  }),
                                  (0, U.jsx)("span", { children: "Cuenta con Módulo SIM" }),
                                ],
                              }),
                            ],
                          }),
                          registro.cctv_modulo_sim && (0, U.jsxs)("div", {
                            className: registro.cctv_sim_instalada ? "invform-grid-3" : "invform-grid-2",
                            children: [
                              (0, U.jsxs)("div", {
                                className: "invform-field",
                                children: [
                                  (0, U.jsx)("span", { className: "invform-label", children: "Tarjeta SIM en DVR" }),
                                  check("Tiene SIM instalada", "cctv_sim_instalada", true),
                                ],
                              }),
                              registro.cctv_sim_instalada
                                ? (0, U.jsxs)(U.Fragment, {
                                    children: [
                                      campoOperadora("Operadora", "cctv_operadora"),
                                      campo("ICC (19-20 caracteres alfanuméricos)", "cctv_icc", { placeholder: "8952..." }),
                                    ],
                                  })
                                : campo("Modo de conexión alterno", "cctv_modo_conexion", { tipo: "select", opciones: ["WIFI", "Ethernet", "Fuera de Línea"].map((value) => ({ value, label: value })) }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),

                  /* 3. TPV */
                  aplicaRegular && (0, U.jsx)(InventarioSeccion, {
                    titulo: "Terminal Punto de Venta (TPV)",
                    subtitulo: "Cobro electrónico bancario",
                    activo: registro.tiene_tpv,
                    toggleLabel: registro.tiene_tpv ? "Tiene TPV" : "Sin TPV",
                    disabledToggle: !puedeEditar,
                    onToggle: (v) => cambiar("tiene_tpv", v),
                    children: (0, U.jsx)("div", {
                      className: "invform-grid-2",
                      children: campo("Número de serie de la TPV", "tpv_numero_serie", { placeholder: "Ingresa número de serie" }),
                    }),
                  }),

                  /* 4. CONECTIVIDAD */
                  (aplicaRegular || aplicaPlus) && (0, U.jsxs)(InventarioSeccion, {
                    titulo: "Conectividad (Módem / Router)",
                    subtitulo: "Enlace celular y tarjeta SIM de datos de la unidad",
                    activo: Boolean(registro.conectividad_tiene_modem || registro.conectividad_tiene_sim),
                    toggleLabel: registro.conectividad_tiene_modem ? "Tiene módem" : "Sin módem",
                    disabledToggle: !puedeEditar,
                    onToggle: (v) => cambiar("conectividad_tiene_modem", v),
                    children: [
                      (0, U.jsxs)("div", {
                        className: "invform-grid-2",
                        children: [
                          campo("Modelo del módem", "conectividad_modelo_modem_id", { tipo: "select", opciones: modelosActivos.map((item) => ({ value: item.id, label: `${item.nombre}${item.activo ? "" : " (inactivo)"}` })) }),
                          campo("Número de serie del módem", "conectividad_serie_modem", { placeholder: "Serie física del módem" }),
                        ],
                      }),
                      (0, U.jsxs)("div", {
                        className: "invform-subbox",
                        children: [
                          (0, U.jsxs)("div", {
                            className: "invform-subbox-head",
                            children: [
                              (0, U.jsx)("span", { className: "invform-subbox-title", children: "Tarjeta SIM del Módem" }),
                              (0, U.jsxs)("label", {
                                className: `invform-switch ${registro.conectividad_tiene_sim ? "is-on" : ""} ${!puedeEditar ? "is-disabled" : ""}`,
                                children: [
                                  (0, U.jsx)("input", {
                                    type: "checkbox",
                                    checked: Boolean(registro.conectividad_tiene_sim),
                                    disabled: !puedeEditar,
                                    onChange: (ev) => cambiar("conectividad_tiene_sim", ev.target.checked),
                                  }),
                                  (0, U.jsx)("span", { children: registro.conectividad_tiene_sim ? "Con SIM instalada" : "Sin SIM" }),
                                ],
                              }),
                            ],
                          }),
                          registro.conectividad_tiene_sim && (0, U.jsxs)("div", {
                            className: "invform-grid-2",
                            children: [
                              campoOperadora("Operadora", "conectividad_operadora"),
                              campo("ICC (19-20 caracteres alfanuméricos)", "conectividad_icc", { placeholder: "8952..." }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),

                  /* 5. BITÁCORA ELECTRÓNICA */
                  aplicaPlus && (0, U.jsxs)(InventarioSeccion, {
                    titulo: "Bitácora Electrónica (Tablet)",
                    subtitulo: "Tableta de operador y línea celular asociada",
                    activo: registro.tiene_tablet,
                    toggleLabel: registro.tiene_tablet ? "Tiene tablet" : "Sin tablet",
                    disabledToggle: !puedeEditar,
                    onToggle: (v) => cambiar("tiene_tablet", v),
                    children: [
                      (0, U.jsxs)("div", {
                        className: "invform-grid-2",
                        children: [
                          campo("Número de serie de la tablet", "tablet_numero_serie", { placeholder: "Serie de la unidad" }),
                          (0, U.jsxs)("div", {
                            className: "invform-field",
                            children: [
                              (0, U.jsx)("span", { className: "invform-label", children: "Tarjeta SIM en Tablet" }),
                              check("Tiene SIM instalada", "tablet_tiene_sim", true),
                            ],
                          }),
                        ],
                      }),
                      registro.tablet_tiene_sim && (0, U.jsxs)("div", {
                        className: "invform-grid-2",
                        children: [
                          campoOperadora("Operadora", "tablet_operadora"),
                          campo("ICC (19-20 caracteres alfanuméricos)", "tablet_icc", { placeholder: "8952..." }),
                        ],
                      }),
                    ],
                  }),

                  /* 6. CÁMARA INTELIGENTE */
                  aplicaPlus && (0, U.jsx)(InventarioSeccion, {
                    titulo: "Cámara Inteligente (ADAS / Telemetría)",
                    subtitulo: "Sensor inteligente de cabina y conducción",
                    activo: registro.tiene_camara_inteligente,
                    toggleLabel: registro.tiene_camara_inteligente ? "Tiene cámara inteligente" : "Sin cámara inteligente",
                    disabledToggle: !puedeEditar,
                    onToggle: (v) => cambiar("tiene_camara_inteligente", v),
                    children: (0, U.jsxs)("div", {
                      className: registro.camara_inteligente_marca === "Otro" ? "invform-grid-3" : "invform-grid-2",
                      children: [
                        campo("Marca", "camara_inteligente_marca", { tipo: "select", opciones: ["Samsara", "Motive", "Otro"].map((value) => ({ value, label: value })) }),
                        registro.camara_inteligente_marca === "Otro" && campo("Especifica la marca", "camara_inteligente_marca_otro"),
                        campo("Modo de operación", "camara_inteligente_modo", { tipo: "select", opciones: ["Escucha", "Telemetría"].map((value) => ({ value, label: value })) }),
                      ],
                    }),
                  }),

                  /* 7. HISTORIAL DE CAMBIOS */
                  registro.id && puedeVerHistorial && (0, U.jsx)(InventarioSeccion, {
                    titulo: "Historial de cambios de la unidad",
                    subtitulo: `${historial.length} registros recientes`,
                    activo: false,
                    children: historial.length
                      ? (0, U.jsx)("div", {
                          className: "invform-history-list",
                          children: historial.map((evento) => (0, U.jsxs)("article", {
                            className: "invform-history-item",
                            children: [
                              (0, U.jsxs)("div", {
                                style: { flex: "1 1 320px", minWidth: 0 },
                                children: [
                                  (0, U.jsx)("p", { style: { fontWeight: 600, color: "#1e293b" }, children: evento.evento === "alta" ? "Alta de inventario" : evento.evento === "cambio_camaras" ? "Cambio de cámaras" : "Edición de inventario" }),
                                  (0, U.jsx)("p", { style: { fontSize: "0.75rem", color: "#64748b", marginTop: "2px" }, children: `${evento.usuario_nombre || evento.usuario_id || "Usuario desconocido"} · Base: ${evento.base || "—"}` }),
                                  (0, U.jsx)("p", {
                                    style: { fontSize: "0.75rem", color: "#475569", marginTop: "4px", wordBreak: "break-word" },
                                    children: evento.evento === "cambio_camaras"
                                      ? JSON.stringify(evento.detalle)
                                      : evento.evento === "alta"
                                        ? "Registro inicial capturado"
                                        : Object.entries(evento.detalle ?? {}).map(([key, cambio]) => `${key}: ${JSON.stringify(cambio.de)} → ${JSON.stringify(cambio.a)}`).join(" · "),
                                  }),
                                ],
                              }),
                              (0, U.jsx)("time", {
                                style: { fontSize: "0.75rem", color: "#64748b", whiteSpace: "nowrap" },
                                dateTime: evento.created_at,
                                children: new Date(evento.created_at).toLocaleString("es-MX"),
                              }),
                            ],
                          }, evento.id)),
                        })
                      : (0, U.jsx)("p", { style: { fontSize: "0.85rem", color: "#64748b" }, children: "Sin cambios registrados." }),
                  }),
                ],
              }),

              /* Pie fijo con retroalimentación inline y acciones */
              (0, U.jsxs)("footer", {
                className: "invform-footer",
                children: [
                  (0, U.jsxs)("div", {
                    className: "invform-footer-msg",
                    children: [
                      error && (0, U.jsx)("p", {
                        role: "alert",
                        style: { background: "var(--color-danger-bg)", color: "var(--color-danger)", padding: "6px 12px", borderRadius: "8px", fontWeight: 600 },
                        children: error,
                      }),
                      !error && aviso && (0, U.jsx)("p", {
                        role: "status",
                        style: { background: "var(--color-teal-bg)", color: "var(--color-teal)", padding: "6px 12px", borderRadius: "8px", fontWeight: 600 },
                        children: `✓ ${aviso}`,
                      }),
                    ],
                  }),
                  (0, U.jsxs)("div", {
                    className: "invform-footer-btns",
                    children: [
                      (0, U.jsx)("button", { type: "button", onClick: cerrarDetalle, className: "invform-btn-secondary", children: "Cancelar" }),
                      (aplicaRegular || aplicaPlus) && (0, U.jsx)("button", {
                        type: "button",
                        disabled: !puedeEditar || guardando,
                        onClick: guardarInventario,
                        className: "invform-btn-primary",
                        children: guardando ? "Guardando…" : "Guardar inventario",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ]})
      })(),
      (0, U.jsx)(ModalIniciarMovimientoEquipo, {
        abierto: Boolean(busMoverOrigen),
        autobusOrigen: busMoverOrigen,
        itemInventario: busMoverOrigen ? inventarioPorAutobus.get(busMoverOrigen.id) : null,
        camarasBus: busMoverOrigen && inventarioPorAutobus.get(busMoverOrigen.id)
          ? (camarasPorInventario.get(inventarioPorAutobus.get(busMoverOrigen.id).id) || [])
          : [],
        catalogoCctvPorId,
        modelosModem,
        autobusesDisponibles: esAlcanceGlobal ? autobuses : autobusesBase,
        autobusesTodosDestino: autobuses,
        catalogoBases: catalogoBasesMov,
        almacenes: almacenesCat,
        esJefaturaRol,
        esAlcanceGlobal,
        basesAutorizadas,
        onCerrar: () => setBusMoverOrigen(null),
        onGuardado: async (mov) => {
          setBusMoverOrigen(null)
          setAviso(`Movimiento ${mov?.folio || ""} registrado con estatus «${mov?.estatus || ""}».`)
          setSubVistaInventario("movimientos")
          await cargarTodoInventario(true)
        },
      }),
      (0, U.jsx)(ModalDictaminarMovimiento, {
        movimiento: modalDictamenMov?.mov || null,
        items: modalDictamenMov?.items || [],
        onCerrar: () => setModalDictamenMov(null),
        onActualizado: async (mov) => {
          setModalDictamenMov(null)
          setAviso(`Folio ${mov?.folio || ""} actualizado a «${mov?.estatus || ""}».`)
          await cargarTodoInventario(true)
        },
      }),
      (0, U.jsx)(ModalEjecutarRetiroFisico, {
        movimiento: modalRetiroMov?.mov || null,
        items: modalRetiroMov?.items || [],
        onCerrar: () => setModalRetiroMov(null),
        onActualizado: async (mov) => {
          setModalRetiroMov(null)
          setAviso(`Desmontaje confirmado (${mov?.folio || ""}): Inventario actualizado automáticamente.`)
          await cargarTodoInventario(true)
        },
      }),
      (0, U.jsx)(ModalProcesarItemsCustodia, {
        itemsSeleccionados: modalProcesarCustodia?.items || null,
        autobusDestinoPreseleccionadoId: modalProcesarCustodia?.busDestinoId || null,
        autobusesDisponibles: esAlcanceGlobal ? autobuses : autobusesBase,
        catalogoBases: catalogoBasesMov,
        basesAutorizadas,
        esAlcanceGlobal,
        onCerrar: () => setModalProcesarCustodia(null),
        onProcesado: async () => {
          setModalProcesarCustodia(null)
          setAviso("Equipo procesado e Inventario actualizado correctamente.")
          await cargarTodoInventario(true)
        },
      }),
      (0, U.jsx)(ModalVisorFotoMovimiento, {
        titulo: visorFotoMov?.titulo || "",
        ruta: visorFotoMov?.ruta || null,
        onCerrar: () => setVisorFotoMov(null),
      }),
    ],
  })
}