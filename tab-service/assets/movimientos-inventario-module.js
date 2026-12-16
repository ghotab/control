// ============================================================================
// MÓDULO DE DESINSTALACIONES, TRASPASOS, RESGUARDO EN ALMACÉN Y CESIONES
// Integrado dentro de la pestaña Inventario (tab-service)
// ============================================================================

const INVMOV_BUCKET = "inventario-movimientos"

const INVMOV_MOTIVOS = [
  {
    value: "Venta / Baja de unidad",
    label: "Venta / Baja de unidad (retiro definitivo)",
    reposicionDefault: false,
  },
  {
    value: "Cambio de rol o nivel de servicio",
    label: "Cambio de rol o nivel de servicio (ya no ocupa tecnología)",
    reposicionDefault: false,
  },
  {
    value: "Equipo sin uso en rol actual",
    label: "Equipo instalado sin uso en rol actual (cesión a otra unidad)",
    reposicionDefault: false,
  },
  {
    value: "Emergencia operativa / Retraso almacén",
    label: "Emergencia operativa / Retraso de almacén (préstamo temporal)",
    reposicionDefault: true,
  },
]

const INVMOV_TIPOS_DESTINO = [
  {
    value: "TRASPLANTE_LOCAL",
    titulo: "A) Trasplante directo a otro autobús (misma base)",
    ayuda: "Se retira del donante y queda instalado de inmediato en la unidad receptora.",
  },
  {
    value: "ENVIO_OTRA_BASE",
    titulo: "B) Enviar a otra base (Carta Porte)",
    ayuda: "Viaja en paquetería interna; la base destino confirma recepción e instalación.",
  },
  {
    value: "RESGUARDO_BASE",
    titulo: "C) Dejar en resguardo en Base",
    ayuda: "Queda en stock recuperado de la base hasta asignarse a una unidad nueva o urgencia.",
  },
  {
    value: "RESGUARDO_ALMACEN",
    titulo: "D) Entregar a resguardo en Almacén",
    ayuda: "Se entrega con acuse/foto al Almacén para custodia hasta que sea requerido.",
  },
]

function invmovInyectarEstilos() {
  if (typeof document === "undefined") return
  if (document.getElementById("movimientos-inventario-styles")) return
  const st = document.createElement("style")
  st.id = "movimientos-inventario-styles"
  st.textContent = `
    .invmov-subnav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.55rem;
      padding: 0.45rem;
      background: #f1f5f9;
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
    }
    .invmov-subtab {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.52rem 0.95rem;
      border-radius: 0.65rem;
      font-size: 0.84rem;
      font-weight: 600;
      color: #475569;
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .invmov-subtab:hover {
      color: #0f172a;
      background: rgba(255,255,255,0.65);
    }
    .invmov-subtab.is-active {
      background: #0f172a;
      color: #ffffff;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.14);
    }
    .invmov-count-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.35rem;
      height: 1.25rem;
      padding: 0 0.4rem;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 700;
      background: #e2e8f0;
      color: #1e293b;
    }
    .invmov-subtab.is-active .invmov-count-pill {
      background: #0f9e8e;
      color: #ffffff;
    }
    .invmov-count-pill.is-alert {
      background: #dc2626;
      color: #ffffff;
    }

    .invmov-action-cell {
      display: flex;
      align-items: center;
      gap: 0.42rem;
      white-space: nowrap;
    }
    .invmov-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.38rem;
      padding: 0.48rem 0.85rem;
      border-radius: 0.55rem;
      font-size: 0.8rem;
      font-weight: 600;
      border: 1px solid var(--color-border);
      background: #ffffff;
      color: #0f172a;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .invmov-btn:hover:not(:disabled) {
      background: #f8fafc;
      border-color: #cbd5e1;
    }
    .invmov-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .invmov-btn-xs {
      padding: 0.32rem 0.62rem;
      font-size: 0.75rem;
      border-radius: 0.48rem;
    }
    .invmov-btn-navy {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }
    .invmov-btn-navy:hover:not(:disabled) {
      background: #1e293b;
      border-color: #1e293b;
    }
    .invmov-btn-teal {
      background: #0f9e8e;
      border-color: #0d8a7c;
      color: #ffffff;
    }
    .invmov-btn-teal:hover:not(:disabled) {
      background: #0d8577;
      border-color: #0b7266;
    }
    .invmov-btn-amber {
      background: #fffbeb;
      border-color: #fcd34d;
      color: #b45309;
    }
    .invmov-btn-amber:hover:not(:disabled) {
      background: #fef3c7;
    }
    .invmov-btn-danger {
      background: #fef2f2;
      border-color: #fecaca;
      color: #b91c1c;
    }
    .invmov-btn-danger:hover:not(:disabled) {
      background: #fee2e2;
    }

    .invmov-badge-sociedad {
      display: inline-flex;
      align-items: center;
      gap: 0.28rem;
      padding: 0.16rem 0.55rem;
      border-radius: 9999px;
      font-size: 0.7rem;
      font-weight: 700;
      background: #fef3c7;
      border: 1px solid #f59e0b;
      color: #92400e;
      white-space: nowrap;
    }
    .invmov-badge-reposicion {
      display: inline-flex;
      align-items: center;
      gap: 0.28rem;
      padding: 0.16rem 0.55rem;
      border-radius: 9999px;
      font-size: 0.7rem;
      font-weight: 700;
      background: #fee2e2;
      border: 1px solid #f87171;
      color: #991b1b;
      white-space: nowrap;
    }
    .invmov-status-pill {
      display: inline-flex;
      align-items: center;
      padding: 0.22rem 0.62rem;
      border-radius: 9999px;
      font-size: 0.73rem;
      font-weight: 700;
      white-space: nowrap;
    }

    .invmov-backdrop {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(15, 23, 42, 0.62);
      backdrop-filter: blur(3px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.1rem;
    }
    .invmov-dialog {
      background: #ffffff;
      border: 1px solid var(--color-border);
      border-radius: 1rem;
      box-shadow: 0 25px 55px -12px rgba(15, 23, 42, 0.35);
      width: min(96vw, 56rem);
      max-height: 91vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .invmov-dialog-sm {
      width: min(95vw, 38rem);
    }
    .invmov-modal-header {
      background: #0f172a;
      color: #ffffff;
      padding: 1.15rem 1.5rem;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      flex-shrink: 0;
    }
    .invmov-modal-body {
      padding: 1.3rem 1.5rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
      flex: 1;
    }
    .invmov-modal-footer {
      padding: 0.95rem 1.5rem;
      background: #f8fafc;
      border-top: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.65rem;
      flex-wrap: wrap;
      flex-shrink: 0;
    }

    .invmov-box {
      background: #f8fafc;
      border: 1px solid var(--color-border);
      border-radius: 0.85rem;
      padding: 1rem 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }
    .invmov-card {
      background: #ffffff;
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
      padding: 1.1rem 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .invmov-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.85rem;
    }
    .invmov-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.85rem;
    }
    @media (max-width: 720px) {
      .invmov-grid-2, .invmov-grid-3 {
        grid-template-columns: 1fr;
      }
      .invmov-modal-header, .invmov-modal-body, .invmov-modal-footer {
        padding-left: 1.05rem;
        padding-right: 1.05rem;
      }
    }

    .invmov-field {
      display: flex;
      flex-direction: column;
      gap: 0.32rem;
    }
    .invmov-label {
      font-size: 0.79rem;
      font-weight: 600;
      color: #334155;
    }
    .invmov-input, .invmov-select, .invmov-textarea {
      width: 100%;
      padding: 0.56rem 0.8rem;
      border-radius: 0.55rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
      font-size: 0.86rem;
      color: #0f172a;
      outline: none;
    }
    .invmov-input:focus, .invmov-select:focus, .invmov-textarea:focus {
      border-color: #0f9e8e;
      box-shadow: 0 0 0 3px rgba(15, 158, 142, 0.13);
    }

    .invmov-item-row {
      background: #ffffff;
      border: 1px solid var(--color-border);
      border-radius: 0.72rem;
      padding: 0.78rem 0.95rem;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }
    .invmov-item-row.is-checked {
      border-color: #0f9e8e;
      background: #f0fdfa;
    }
    .invmov-dest-option {
      border: 1px solid var(--color-border);
      background: #ffffff;
      border-radius: 0.72rem;
      padding: 0.78rem 0.95rem;
      cursor: pointer;
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      transition: all 0.14s ease;
    }
    .invmov-dest-option.is-selected {
      border-color: #0f172a;
      background: #f8fafc;
      box-shadow: 0 0 0 1px #0f172a;
    }

    .invmov-alert {
      padding: 0.78rem 1rem;
      border-radius: 0.68rem;
      font-size: 0.83rem;
      line-height: 1.42;
    }
    .invmov-alert-amber {
      background: #fffbeb;
      border: 1px solid #f59e0b;
      color: #92400e;
    }
    .invmov-alert-danger {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #b91c1c;
    }
    .invmov-alert-teal {
      background: #f0fdfa;
      border: 1px solid #99f6e4;
      color: #0f766e;
    }

    .invmov-filter-bar {
      background: #ffffff;
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
      padding: 1rem 1.2rem;
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }
    .invmov-pill-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.42rem;
    }
    .invmov-filter-pill {
      padding: 0.34rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.76rem;
      font-weight: 600;
      border: 1px solid var(--color-border);
      background: #f8fafc;
      color: #475569;
      cursor: pointer;
    }
    .invmov-filter-pill.is-active {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }
    .invmov-table-wrap {
      background: #ffffff;
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
      overflow-x: auto;
    }
    .invmov-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.83rem;
      text-align: left;
    }
    .invmov-table th {
      background: #f8fafc;
      color: #64748b;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      padding: 0.78rem 1rem;
      border-bottom: 1px solid var(--color-border);
      white-space: nowrap;
    }
    .invmov-table td {
      padding: 0.85rem 1rem;
      border-bottom: 1px solid #f1f5f9;
      vertical-align: top;
      color: #0f172a;
    }
    .invmov-table tbody tr:last-child td {
      border-bottom: none;
    }
    .invmov-table tbody tr:hover {
      background: #f8fafc;
    }
  `
  document.head.appendChild(st)
}

// Compresión ligera HTML5 Canvas (~800px, JPEG 0.5, ~40-70 KB)
function invmovComprimirImagen(archivo, maxWidth = 800, quality = 0.52) {
  return new Promise((resolve, reject) => {
    if (!archivo) return reject(new Error("No se seleccionó ningún archivo."))
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error("Formato de imagen no válido."))
      img.onload = () => {
        let w = img.width
        let h = img.height
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w)
          w = maxWidth
        }
        const canvas = document.createElement("canvas")
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext("2d")
        ctx.fillStyle = "#ffffff"
        ctx.fillRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("No se pudo comprimir la fotografía."))
            resolve({ blob, previewUrl: URL.createObjectURL(blob), kb: Math.max(1, Math.round(blob.size / 1024)) })
          },
          "image/jpeg",
          quality
        )
      }
      img.src = reader.result
    }
    reader.readAsDataURL(archivo)
  })
}

async function invmovSubirFotoStorage(blob, carpeta, referencia) {
  const ahora = new Date()
  const ym = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}`
  const refSegura = String(referencia || "MOV").replace(/[^A-Z0-9_-]/gi, "").toUpperCase() || "MOV"
  const rand = Math.random().toString(36).slice(2, 7)
  const ruta = `${carpeta}/${ym}/${refSegura}_${Date.now()}_${rand}.jpg`
  const { error } = await H.storage.from(INVMOV_BUCKET).upload(ruta, blob, {
    contentType: "image/jpeg",
    upsert: false,
  })
  if (error) throw new Error("No se pudo subir la evidencia fotográfica: " + error.message)
  return ruta
}

async function invmovObtenerUrlFirmada(ruta) {
  if (!ruta) return ""
  if (/^https?:\/\//i.test(ruta)) return ruta
  const { data, error } = await H.storage.from(INVMOV_BUCKET).createSignedUrl(ruta, 3600)
  if (error) throw error
  return data?.signedUrl || ""
}

function invmovEstiloEstatus(estatus) {
  switch (estatus) {
    case "Pendiente por Autorizar":
    case "Pendiente Autorización":
      return { background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d" }
    case "Autorizado · Pendiente Retiro":
    case "Autorizado por Retirar":
      return { background: "#dbeafe", color: "#1e40af", border: "1px solid #93c5fd" }
    case "En Tránsito":
      return { background: "#f3e8ff", color: "#6b21a8", border: "1px solid #d8b4fe" }
    case "En Resguardo":
    case "En Resguardo Base":
    case "En Resguardo Almacén":
      return { background: "#e0f2fe", color: "#075985", border: "1px solid #7dd3fc" }
    case "Completado":
    case "Instalado en Unidad":
      return { background: "#ccfbf1", color: "#115e59", border: "1px solid #5eead4" }
    case "Rechazado":
    case "Cancelado":
      return { background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" }
    default:
      return { background: "#f1f5f9", color: "#334155", border: "1px solid #cbd5e1" }
  }
}

function invmovEtiquetaTipoDestino(tipo) {
  switch (tipo) {
    case "TRASPLANTE_LOCAL": return "Trasplante directo"
    case "ENVIO_OTRA_BASE": return "Envío a otra base"
    case "RESGUARDO_BASE": return "Resguardo en Base"
    case "RESGUARDO_ALMACEN": return "Resguardo en Almacén"
    default: return tipo || "—"
  }
}

function invmovFormatearFecha(iso) {
  if (!iso) return "—"
  return new Date(iso).toLocaleString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

// Extrae los sistemas y sub-componentes físicos que el autobús tiene ACTUALMENTE activos en inventario_equipos_instalados
function invmovExtraerComponentesInstalados(itemInv, camarasBus, catalogoCctvPorId, modelosModem) {
  if (!itemInv) return []
  const lista = []

  if (itemInv.tiene_boletera) {
    const so = itemInv.boletera_sistema_operativo === "Otro"
      ? (itemInv.boletera_sistema_operativo_otro || "Otro")
      : (itemInv.boletera_sistema_operativo || "")
    const pv = itemInv.boletera_punto_venta || ""
    const esGpsModem = itemInv.boletera_gps === "Módem"

    if (itemInv.boletera_mini_pc) {
      const detMini = [pv, so].filter(Boolean).join(" · ")
      lista.push({
        key: "BOLETERA:MINI_PC",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "MINI_PC",
        componente_nombre: `Boletera · Mini-PC${detMini ? ` (${detMini})` : ""}`,
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {
          boletera_sistema_operativo: itemInv.boletera_sistema_operativo,
          boletera_sistema_operativo_otro: itemInv.boletera_sistema_operativo_otro,
          boletera_punto_venta: itemInv.boletera_punto_venta,
          boletera_gps: itemInv.boletera_gps,
        },
      })
    }
    if (itemInv.boletera_monitor) {
      lista.push({
        key: "BOLETERA:MONITOR",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "MONITOR",
        componente_nombre: "Boletera · Monitor Táctil",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {},
      })
    }
    if (itemInv.boletera_impresora) {
      lista.push({
        key: "BOLETERA:IMPRESORA",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "IMPRESORA",
        componente_nombre: "Boletera · Impresora Térmica",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {},
      })
    }
    if (itemInv.boletera_lector_qr) {
      lista.push({
        key: "BOLETERA:LECTOR_QR",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "LECTOR_QR",
        componente_nombre: "Boletera · Lector de Códigos de Barras",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {},
      })
    }
    if (itemInv.boletera_tarjeta_gps) {
      lista.push({
        key: "BOLETERA:TARJETA_GPS",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "TARJETA_GPS",
        componente_nombre: "Boletera · Interfaz / Tarjeta GPS (Arduino)",
        notaDisponibleSinUso: esGpsModem ? "En unidad sin uso (opera con GPS de Módem)" : "",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {},
      })
    }
    if (itemInv.boletera_antena_gps) {
      lista.push({
        key: "BOLETERA:ANTENA_GPS",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "ANTENA_GPS",
        componente_nombre: "Boletera · Antena GPS",
        notaDisponibleSinUso: esGpsModem ? "En unidad sin uso (opera con GPS de Módem)" : "",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {},
      })
    }
    if (itemInv.boletera_hub_usb) {
      lista.push({
        key: "BOLETERA:HUB_USB",
        grupo: "BOLETERA",
        codigo_sistema: "BOLETERA",
        subtipo_componente: "HUB_USB",
        componente_nombre: "Boletera · Hub Concentrador USB",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {},
      })
    }
    if (itemInv.boletera_contador_delantero) {
      lista.push({
        key: "CONTADOR_DELANTERO",
        grupo: "BOLETERA",
        codigo_sistema: "CONTADOR_DELANTERO",
        subtipo_componente: null,
        componente_nombre: "Boletera · Contador de pasajeros delantero",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: { boletera_contador_delantero: true },
      })
    }
    if (itemInv.boletera_contador_trasero) {
      lista.push({
        key: "CONTADOR_TRASERO",
        grupo: "BOLETERA",
        codigo_sistema: "CONTADOR_TRASERO",
        subtipo_componente: null,
        componente_nombre: "Boletera · Contador de pasajeros trasero",
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: { boletera_contador_trasero: true },
      })
    }
  }

  if (itemInv.tiene_cctv) {
    if (itemInv.cctv_tiene_dvr) {
      const dvrNombre = itemInv.cctv_dvr === "Otro" ? (itemInv.cctv_dvr_otro || "Otro") : (itemInv.cctv_dvr || "DVR")
      const tieneSim = Boolean(itemInv.cctv_modulo_sim && itemInv.cctv_sim_instalada && itemInv.cctv_icc)
      lista.push({
        key: "CCTV:DVR",
        grupo: "CCTV",
        codigo_sistema: "CCTV",
        subtipo_componente: "DVR",
        componente_nombre: `CCTV · DVR (${dvrNombre})`,
        serie_inicial: "",
        tiene_sim: tieneSim,
        sim_operadora: tieneSim ? (itemInv.cctv_operadora || "") : "",
        sim_icc: tieneSim ? (itemInv.cctv_icc || "") : "",
        snapshot_datos: {
          cctv_dvr: itemInv.cctv_dvr,
          cctv_dvr_otro: itemInv.cctv_dvr_otro,
          cctv_canales_analogicos: itemInv.cctv_canales_analogicos,
          cctv_canales_ip: itemInv.cctv_canales_ip,
          cctv_tipo_bandeja_id: itemInv.cctv_tipo_bandeja_id,
          cctv_tipo_almacenamiento: inventarioTipoAlmacenamiento(itemInv),
          cctv_microsd: itemInv.cctv_microsd,
          cctv_modulo_sim: itemInv.cctv_modulo_sim,
          cctv_modo_conexion: itemInv.cctv_modo_conexion,
        },
      })
    }

    const camsOrdenadas = [...(camarasBus || [])].sort((a, b) => {
      const nomA = catalogoCctvPorId?.get(a.catalogo_id)?.nombre || ""
      const nomB = catalogoCctvPorId?.get(b.catalogo_id)?.nombre || ""
      return inventarioOrdenCamara(nomA) - inventarioOrdenCamara(nomB)
    })

    for (const c of camsOrdenadas) {
      const nomRaw = catalogoCctvPorId?.get(c.catalogo_id)?.nombre || "Cámara"
      const nomPos = nomRaw === "Otro" && c.otro_texto ? `Otro (${c.otro_texto})` : inventarioNombreCamara(nomRaw)
      lista.push({
        key: `CCTV:CAMARA:${c.catalogo_id}`,
        grupo: "CCTV",
        codigo_sistema: "CCTV",
        subtipo_componente: `CAMARA:${c.catalogo_id}`,
        componente_nombre: `CCTV · Cámara ${nomPos}`,
        serie_inicial: "",
        tiene_sim: false,
        sim_operadora: "",
        sim_icc: "",
        snapshot_datos: {
          catalogo_id: c.catalogo_id,
          otro_texto: c.otro_texto || null,
          nombre: nomPos,
        },
      })
    }
  }

  if (itemInv.tiene_tpv) {
    lista.push({
      key: "TPV",
      grupo: "INDIVIDUAL",
      codigo_sistema: "TPV",
      subtipo_componente: null,
      componente_nombre: "Terminal Punto de Venta (TPV)",
      serie_inicial: itemInv.tpv_numero_serie || "",
      tiene_sim: false,
      sim_operadora: "",
      sim_icc: "",
      snapshot_datos: { tpv_numero_serie: itemInv.tpv_numero_serie || "" },
    })
  }

  if (itemInv.conectividad_tiene_modem) {
    const modNombre = (modelosModem || []).find((m) => m.id === itemInv.conectividad_modelo_modem_id)?.nombre || "Módem"
    const tieneSim = Boolean(itemInv.conectividad_tiene_sim && itemInv.conectividad_icc)
    lista.push({
      key: "MODEM",
      grupo: "INDIVIDUAL",
      codigo_sistema: "MODEM",
      subtipo_componente: null,
      componente_nombre: `Módem de Conectividad (${modNombre})`,
      serie_inicial: itemInv.conectividad_serie_modem || "",
      tiene_sim: tieneSim,
      sim_operadora: tieneSim ? (itemInv.conectividad_operadora || "") : "",
      sim_icc: tieneSim ? (itemInv.conectividad_icc || "") : "",
      snapshot_datos: {
        conectividad_modelo_modem_id: itemInv.conectividad_modelo_modem_id,
      },
    })
  }

  if (itemInv.tiene_tablet) {
    const tieneSim = Boolean(itemInv.tablet_tiene_sim && itemInv.tablet_icc)
    lista.push({
      key: "TABLET",
      grupo: "INDIVIDUAL",
      codigo_sistema: "TABLET",
      subtipo_componente: null,
      componente_nombre: "Tablet Bitácora Electrónica",
      serie_inicial: itemInv.tablet_numero_serie || "",
      tiene_sim: tieneSim,
      sim_operadora: tieneSim ? (itemInv.tablet_operadora || "") : "",
      sim_icc: tieneSim ? (itemInv.tablet_icc || "") : "",
      snapshot_datos: {},
    })
  }

  if (itemInv.tiene_camara_inteligente) {
    const marca = itemInv.camara_inteligente_marca === "Otro"
      ? (itemInv.camara_inteligente_marca_otro || "Otra")
      : (itemInv.camara_inteligente_marca || "Cámara")
    lista.push({
      key: "CAMARA_INTELIGENTE",
      grupo: "INDIVIDUAL",
      codigo_sistema: "CAMARA_INTELIGENTE",
      subtipo_componente: null,
      componente_nombre: `Cámara Inteligente (${marca}${itemInv.camara_inteligente_modo ? ` · ${itemInv.camara_inteligente_modo}` : ""})`,
      serie_inicial: "",
      tiene_sim: false,
      sim_operadora: "",
      sim_icc: "",
      snapshot_datos: {
        camara_inteligente_marca: itemInv.camara_inteligente_marca,
        camara_inteligente_marca_otro: itemInv.camara_inteligente_marca_otro,
        camara_inteligente_modo: itemInv.camara_inteligente_modo,
      },
    })
  }

  return lista
}

// Buscador ligero de autobús destino
function InvmovSelectorAutobus({ autobuses, excluirId, valorId, onChange, placeholder = "Escribe económico o base…" }) {
  const [texto, setTexto] = S.useState("")
  const [abierto, setAbierto] = S.useState(false)

  const seleccionado = S.useMemo(
    () => (autobuses || []).find((b) => b.id === valorId) || null,
    [autobuses, valorId]
  )

  S.useEffect(() => {
    if (seleccionado) {
      setTexto(`${seleccionado.autobus} · ${seleccionado.base || "Sin base"} (${seleccionado.sociedad || "S/S"})`)
    } else {
      setTexto("")
    }
  }, [seleccionado])

  const sugerencias = S.useMemo(() => {
    const q = inventarioNormalizarTexto(texto)
    return (autobuses || [])
      .filter((b) => b.id !== excluirId)
      .filter((b) => !q || inventarioNormalizarTexto(`${b.autobus} ${b.base} ${b.sociedad} ${b.servicio}`).includes(q))
      .slice(0, 25)
  }, [autobuses, excluirId, texto])

  return (0, U.jsxs)("div", {
    style: { position: "relative" },
    children: [
      (0, U.jsxs)("div", {
        style: { display: "flex", gap: "0.4rem" },
        children: [
          (0, U.jsx)("input", {
            type: "text",
            value: texto,
            placeholder,
            onFocus: () => setAbierto(true),
            onChange: (e) => {
              setTexto(e.target.value)
              setAbierto(true)
              if (valorId) onChange(null)
            },
            className: "invmov-input tabular",
          }),
          seleccionado && (0, U.jsx)("button", {
            type: "button",
            onClick: () => {
              onChange(null)
              setTexto("")
              setAbierto(true)
            },
            className: "invmov-btn invmov-btn-xs",
            children: "Cambiar",
          }),
        ],
      }),
      abierto && !seleccionado && (0, U.jsx)("div", {
        style: {
          position: "absolute",
          left: 0,
          right: 0,
          zIndex: 30,
          marginTop: "0.28rem",
          maxHeight: "13rem",
          overflowY: "auto",
          background: "#ffffff",
          border: "1px solid var(--color-border)",
          borderRadius: "0.6rem",
          boxShadow: "0 12px 28px rgba(15,23,42,0.16)",
        },
        children: sugerencias.length === 0
          ? (0, U.jsx)("p", { style: { padding: "0.65rem 0.9rem", fontSize: "0.8rem", color: "#64748b" }, children: "Sin coincidencias." })
          : sugerencias.map((b) => (0, U.jsxs)("button", {
              type: "button",
              onClick: () => {
                onChange(b.id)
                setAbierto(false)
              },
              style: {
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                padding: "0.55rem 0.85rem",
                border: "none",
                borderBottom: "1px solid #f1f5f9",
                background: "transparent",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "0.82rem",
              },
              children: [
                (0, U.jsx)("span", { className: "tabular", style: { fontWeight: 700 }, children: b.autobus }),
                (0, U.jsx)("span", { style: { color: "#64748b", fontSize: "0.76rem" }, children: `${b.base || "Sin base"} · Soc. ${b.sociedad || "—"} · ${b.servicio || ""}` }),
              ],
            }, b.id)),
      }),
    ],
  })
}

// ============================================================================
// MODAL 1: Solicitar u Ordenar Retiro / Movimiento de Equipamiento
// ============================================================================
function ModalIniciarMovimientoEquipo({
  abierto,
  autobusOrigen,
  itemInventario,
  camarasBus,
  catalogoCctvPorId,
  modelosModem,
  autobusesDisponibles,
  autobusesTodosDestino,
  catalogoBases,
  almacenes,
  esJefaturaRol,
  esAlcanceGlobal,
  basesAutorizadas,
  onCerrar,
  onGuardado,
}) {
  const disponibles = S.useMemo(
    () => invmovExtraerComponentesInstalados(itemInventario, camarasBus, catalogoCctvPorId, modelosModem),
    [itemInventario, camarasBus, catalogoCctvPorId, modelosModem]
  )

  const [seleccionados, setSeleccionados] = S.useState({})
  const [seriesPorCodigo, setSeriesPorCodigo] = S.useState({})
  const [simPorCodigo, setSimPorCodigo] = S.useState({})

  const [motivo, setMotivo] = S.useState(INVMOV_MOTIVOS[0].value)
  const [detalleMotivo, setDetalleMotivo] = S.useState("")
  const [requiereReposicion, setRequiereReposicion] = S.useState(false)

  const [tipoDestino, setTipoDestino] = S.useState("RESGUARDO_BASE")
  const [autobusDestinoId, setAutobusDestinoId] = S.useState(null)
  const [baseDestino, setBaseDestino] = S.useState("")
  const [almacenClave, setAlmacenClave] = S.useState("")

  const [ejecutarAhora, setEjecutarAhora] = S.useState(false)
  const [folioCartaPorte, setFolioCartaPorte] = S.useState("")
  const [recibidoAlmacenPor, setRecibidoAlmacenPor] = S.useState("")
  const [fotoEvidencia, setFotoEvidencia] = S.useState(null)
  const [comprimiendo, setComprimiendo] = S.useState(false)

  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  S.useEffect(() => {
    if (!abierto || !autobusOrigen) return
    const selIni = {}
    const serIni = {}
    const simIni = {}
    disponibles.forEach((d) => {
      selIni[d.key] = false
      serIni[d.key] = d.serie_inicial || ""
      simIni[d.key] = Boolean(d.tiene_sim)
    })
    if (disponibles.length === 1) selIni[disponibles[0].key] = true

    setSeleccionados(selIni)
    setSeriesPorCodigo(serIni)
    setSimPorCodigo(simIni)
    setMotivo(INVMOV_MOTIVOS[0].value)
    setDetalleMotivo("")
    setRequiereReposicion(false)
    setTipoDestino("RESGUARDO_BASE")
    setAutobusDestinoId(null)
    setBaseDestino(basesAutorizadas?.[0] || "")
    setAlmacenClave(almacenes?.[0]?.clave || "")
    setEjecutarAhora(false)
    setFolioCartaPorte("")
    setRecibidoAlmacenPor("")
    setFotoEvidencia(null)
    setError("")
  }, [abierto, autobusOrigen, disponibles, basesAutorizadas, almacenes])

  if (!abierto || !autobusOrigen) return null

  const itemsBoletera = disponibles.filter((d) => d.grupo === "BOLETERA")
  const itemsCctv = disponibles.filter((d) => d.grupo === "CCTV")
  const itemsIndividuales = disponibles.filter((d) => d.grupo === "INDIVIDUAL")

  function seleccionarTodo() {
    const todosMarcados = disponibles.every((d) => seleccionados[d.key])
    const nuevo = {}
    disponibles.forEach((d) => {
      nuevo[d.key] = !todosMarcados
    })
    setSeleccionados(nuevo)
  }

  function alternarGrupo(listaGrupo, marcar) {
    setSeleccionados((prev) => {
      const sig = { ...prev }
      listaGrupo.forEach((d) => { sig[d.key] = marcar })
      return sig
    })
  }

  function cambiarMotivo(val) {
    setMotivo(val)
    const info = INVMOV_MOTIVOS.find((m) => m.value === val)
    if (info) setRequiereReposicion(info.reposicionDefault)
  }

  const busDestinoObj = (autobusesTodosDestino || autobusesDisponibles || []).find((b) => b.id === autobusDestinoId) || null
  const sociedadOrigen = (autobusOrigen.sociedad || "").trim().toUpperCase()
  const sociedadDestino = (busDestinoObj?.sociedad || "").trim().toUpperCase()
  const hayTraspasoSociedad = Boolean(busDestinoObj && sociedadOrigen && sociedadDestino && sociedadOrigen !== sociedadDestino)

  // Un gerente restringido que envía a otra base fuera de sus bases requiere autorización de Jefatura Global
  const cruzaFueraDeAlcanceRestringido = Boolean(
    esJefaturaRol &&
    !esAlcanceGlobal &&
    tipoDestino === "ENVIO_OTRA_BASE" &&
    baseDestino &&
    !basesAutorizadas.includes(baseDestino)
  )
  const nacePreAutorizado = esJefaturaRol && !cruzaFueraDeAlcanceRestringido

  async function manejarCapturaFoto(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setComprimiendo(true)
    setError("")
    try {
      const res = await invmovComprimirImagen(file)
      setFotoEvidencia(res)
    } catch (err) {
      setError(err.message || "Error al comprimir fotografía.")
    } finally {
      setComprimiendo(false)
    }
  }

  async function enviarFormulario(e) {
    e.preventDefault()
    setError("")

    const itemsPayload = disponibles
      .filter((d) => seleccionados[d.key])
      .map((d) => ({
        codigo_sistema: d.codigo_sistema,
        subtipo_componente: d.subtipo_componente || null,
        componente_nombre: d.componente_nombre,
        numero_serie: (seriesPorCodigo[d.key] || "").trim().toUpperCase() || null,
        incluye_sim: d.tiene_sim ? Boolean(simPorCodigo[d.key]) : false,
        sim_operadora: d.tiene_sim && simPorCodigo[d.key] ? d.sim_operadora : null,
        sim_icc: d.tiene_sim && simPorCodigo[d.key] ? d.sim_icc : null,
        snapshot_datos: d.snapshot_datos || {},
      }))

    if (itemsPayload.length === 0) {
      return setError("Marca al menos un sistema o componente a retirar del autobús.")
    }
    if (detalleMotivo.trim().length < 5) {
      return setError("Escribe una breve explicación o justificación del retiro (mínimo 5 caracteres).")
    }
    if (tipoDestino === "TRASPLANTE_LOCAL" && !autobusDestinoId) {
      return setError("Selecciona el autobús receptor donde quedará instalado el equipo.")
    }
    if (tipoDestino === "ENVIO_OTRA_BASE" && !baseDestino) {
      return setError("Selecciona la base destino a la que se enviará el equipo.")
    }
    if (tipoDestino === "RESGUARDO_ALMACEN" && !almacenClave) {
      return setError("Selecciona el almacén donde se entregará el equipo.")
    }

    if (nacePreAutorizado && ejecutarAhora) {
      if (tipoDestino === "ENVIO_OTRA_BASE" && !folioCartaPorte.trim()) {
        return setError("Captura el folio de Carta Porte para dejar el envío en tránsito.")
      }
      if (tipoDestino === "RESGUARDO_ALMACEN") {
        if (!recibidoAlmacenPor.trim()) {
          return setError("Indica el nombre de quien recibe o el folio de ingreso en Almacén.")
        }
        if (!fotoEvidencia?.blob) {
          return setError("Adjunta la fotografía del acuse firmado o evidencia de entrega al Almacén.")
        }
      }
    }

    setGuardando(true)
    try {
      let urlFotoSubida = null
      if (nacePreAutorizado && ejecutarAhora && fotoEvidencia?.blob) {
        urlFotoSubida = await invmovSubirFotoStorage(
          fotoEvidencia.blob,
          tipoDestino === "RESGUARDO_ALMACEN" ? "acuses-almacen" : "retiros",
          autobusOrigen.autobus
        )
      }

      const { data, error: rpcErr } = await H.rpc("fn_mov_crear_solicitud", {
        p_autobus_origen_id: autobusOrigen.id,
        p_motivo: motivo,
        p_detalle_motivo: detalleMotivo.trim(),
        p_requiere_reposicion: requiereReposicion,
        p_tipo_destino: tipoDestino,
        p_items: itemsPayload,
        p_base_destino: ["ENVIO_OTRA_BASE", "RESGUARDO_BASE"].includes(tipoDestino) ? (baseDestino || null) : null,
        p_almacen_clave: tipoDestino === "RESGUARDO_ALMACEN" ? almacenClave : null,
        p_autobus_destino_id: ["TRASPLANTE_LOCAL", "ENVIO_OTRA_BASE"].includes(tipoDestino) ? autobusDestinoId : null,
        p_ejecutar_ahora: Boolean(nacePreAutorizado && ejecutarAhora),
        p_folio_carta_porte: folioCartaPorte.trim() || null,
        p_recibido_almacen_por: recibidoAlmacenPor.trim() || null,
        p_foto_retiro_url: tipoDestino !== "RESGUARDO_ALMACEN" ? urlFotoSubida : null,
        p_foto_acuse_almacen_url: tipoDestino === "RESGUARDO_ALMACEN" ? urlFotoSubida : null,
      })

      if (rpcErr) throw rpcErr
      onGuardado(data)
    } catch (err) {
      setError(err.message || "No se pudo registrar el movimiento.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsx)("div", {
    className: "invmov-backdrop",
    onClick: (e) => { if (e.target === e.currentTarget && !guardando) onCerrar() },
    children: (0, U.jsxs)("form", {
      onSubmit: enviarFormulario,
      className: "invmov-dialog",
      children: [
        (0, U.jsxs)("div", {
          className: "invmov-modal-header",
          children: [
            (0, U.jsxs)("div", {
              children: [
                (0, U.jsx)("h3", {
                  style: { fontSize: "1.12rem", fontWeight: 700 },
                  children: `Mover / Retirar Equipamiento · Unidad ${autobusOrigen.autobus}`,
                }),
                (0, U.jsx)("p", {
                  style: { fontSize: "0.8rem", color: "rgba(255,255,255,0.72)", marginTop: "0.2rem" },
                  children: `Base: ${autobusOrigen.base || "—"} · Sociedad: ${autobusOrigen.sociedad || "—"} · Servicio: ${autobusOrigen.servicio || "—"}`,
                }),
              ],
            }),
            (0, U.jsx)("button", {
              type: "button",
              disabled: guardando,
              onClick: onCerrar,
              className: "invmov-btn invmov-btn-xs",
              children: "Cerrar",
            }),
          ],
        }),

        (0, U.jsxs)("div", {
          className: "invmov-modal-body",
          children: [
            error && (0, U.jsx)("div", { className: "invmov-alert invmov-alert-danger", style: { fontWeight: 600 }, children: error }),

            // 1. Equipos a retirar (Árbol por Kit o Pieza Suelta)
            (0, U.jsxs)("div", {
              className: "invmov-box",
              children: [
                (0, U.jsxs)("div", {
                  style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" },
                  children: [
                    (0, U.jsxs)("div", {
                      children: [
                        (0, U.jsx)("span", { style: { fontSize: "0.88rem", fontWeight: 700, color: "#0f172a" }, children: "1. ¿Qué equipos o componentes se van a retirar?" }),
                        (0, U.jsx)("p", { style: { fontSize: "0.75rem", color: "#64748b", marginTop: "0.12rem" }, children: "Puedes retirar el kit completo en un clic o seleccionar piezas individuales. La serie es opcional cuando el periférico no cuenta con etiqueta." }),
                      ],
                    }),
                    disponibles.length > 1 && (0, U.jsx)("button", {
                      type: "button",
                      onClick: seleccionarTodo,
                      className: "invmov-btn invmov-btn-xs",
                      children: disponibles.every((d) => seleccionados[d.key]) ? "Desmarcar todo" : "Seleccionar todo el autobús",
                    }),
                  ],
                }),

                disponibles.length === 0 && (0, U.jsx)("p", {
                  style: { fontSize: "0.84rem", color: "#64748b" },
                  children: "Esta unidad no tiene sistemas activos registrados en Inventario.",
                }),

                // Grupo Boletera
                itemsBoletera.length > 0 && (0, U.jsxs)("div", {
                  style: { background: "#ffffff", border: "1px solid var(--color-border)", borderRadius: "0.8rem", padding: "0.85rem 1rem", display: "flex", flexDirection: "column", gap: "0.55rem" },
                  children: [
                    (0, U.jsxs)("label", {
                      style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", cursor: "pointer", paddingBottom: "0.45rem", borderBottom: "1px solid #f1f5f9" },
                      children: [
                        (0, U.jsxs)("span", {
                          style: { display: "flex", alignItems: "center", gap: "0.55rem", fontWeight: 700, fontSize: "0.86rem", color: "#1d4ed8" },
                          children: [
                            (0, U.jsx)("input", {
                              type: "checkbox",
                              checked: itemsBoletera.every((d) => seleccionados[d.key]),
                              onChange: (e) => alternarGrupo(itemsBoletera, e.target.checked),
                            }),
                            `Kit Boletera — Seleccionar todas sus piezas presentes (${itemsBoletera.length})`,
                          ],
                        }),
                        (0, U.jsx)("span", {
                          style: { fontSize: "0.74rem", color: "#64748b", fontWeight: 600 },
                          children: `${itemsBoletera.filter((d) => seleccionados[d.key]).length} de ${itemsBoletera.length} marcadas`,
                        }),
                      ],
                    }),
                    ...itemsBoletera.map((d) => {
                      const marcado = Boolean(seleccionados[d.key])
                      return (0, U.jsxs)("div", {
                        key: d.key,
                        className: `invmov-item-row ${marcado ? "is-checked" : ""}`,
                        style: { padding: "0.58rem 0.8rem" },
                        children: [
                          (0, U.jsxs)("div", {
                            style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" },
                            children: [
                              (0, U.jsxs)("label", {
                                style: { display: "flex", alignItems: "center", gap: "0.55rem", cursor: "pointer", fontWeight: 600, fontSize: "0.83rem" },
                                children: [
                                  (0, U.jsx)("input", {
                                    type: "checkbox",
                                    checked: marcado,
                                    onChange: (e) => setSeleccionados((p) => ({ ...p, [d.key]: e.target.checked })),
                                  }),
                                  (0, U.jsx)("span", { children: d.componente_nombre.replace(/^Boletera · /, "") }),
                                  d.notaDisponibleSinUso && (0, U.jsx)("span", {
                                    style: { fontSize: "0.7rem", background: "#ccfbf1", color: "#0f766e", padding: "0.1rem 0.48rem", borderRadius: "9999px", fontWeight: 700 },
                                    children: d.notaDisponibleSinUso,
                                  }),
                                ],
                              }),
                              marcado && (0, U.jsx)("input", {
                                type: "text",
                                value: seriesPorCodigo[d.key] || "",
                                onChange: (e) => setSeriesPorCodigo((p) => ({ ...p, [d.key]: e.target.value.toUpperCase() })),
                                placeholder: "Serie física (opcional)…",
                                className: "invmov-input tabular",
                                style: { maxWidth: "15rem", padding: "0.35rem 0.6rem", fontSize: "0.78rem" },
                              }),
                            ],
                          }),
                        ],
                      })
                    }),
                  ],
                }),

                // Grupo CCTV
                itemsCctv.length > 0 && (0, U.jsxs)("div", {
                  style: { background: "#ffffff", border: "1px solid var(--color-border)", borderRadius: "0.8rem", padding: "0.85rem 1rem", display: "flex", flexDirection: "column", gap: "0.55rem" },
                  children: [
                    (0, U.jsxs)("label", {
                      style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", cursor: "pointer", paddingBottom: "0.45rem", borderBottom: "1px solid #f1f5f9" },
                      children: [
                        (0, U.jsxs)("span", {
                          style: { display: "flex", alignItems: "center", gap: "0.55rem", fontWeight: 700, fontSize: "0.86rem", color: "#15803d" },
                          children: [
                            (0, U.jsx)("input", {
                              type: "checkbox",
                              checked: itemsCctv.every((d) => seleccionados[d.key]),
                              onChange: (e) => alternarGrupo(itemsCctv, e.target.checked),
                            }),
                            `Sistema CCTV — Seleccionar DVR y todas las cámaras (${itemsCctv.length})`,
                          ],
                        }),
                        (0, U.jsx)("span", {
                          style: { fontSize: "0.74rem", color: "#64748b", fontWeight: 600 },
                          children: `${itemsCctv.filter((d) => seleccionados[d.key]).length} de ${itemsCctv.length} marcadas`,
                        }),
                      ],
                    }),
                    ...itemsCctv.map((d) => {
                      const marcado = Boolean(seleccionados[d.key])
                      return (0, U.jsxs)("div", {
                        key: d.key,
                        className: `invmov-item-row ${marcado ? "is-checked" : ""}`,
                        style: { padding: "0.58rem 0.8rem" },
                        children: [
                          (0, U.jsxs)("div", {
                            style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" },
                            children: [
                              (0, U.jsxs)("label", {
                                style: { display: "flex", alignItems: "center", gap: "0.55rem", cursor: "pointer", fontWeight: 600, fontSize: "0.83rem" },
                                children: [
                                  (0, U.jsx)("input", {
                                    type: "checkbox",
                                    checked: marcado,
                                    onChange: (e) => setSeleccionados((p) => ({ ...p, [d.key]: e.target.checked })),
                                  }),
                                  (0, U.jsx)("span", { children: d.componente_nombre.replace(/^CCTV · /, "") }),
                                ],
                              }),
                              marcado && (0, U.jsx)("input", {
                                type: "text",
                                value: seriesPorCodigo[d.key] || "",
                                onChange: (e) => setSeriesPorCodigo((p) => ({ ...p, [d.key]: e.target.value.toUpperCase() })),
                                placeholder: "Serie física (opcional)…",
                                className: "invmov-input tabular",
                                style: { maxWidth: "15rem", padding: "0.35rem 0.6rem", fontSize: "0.78rem" },
                              }),
                            ],
                          }),
                          marcado && d.tiene_sim && (0, U.jsxs)("label", {
                            style: { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.78rem", color: "#0f766e", cursor: "pointer", paddingLeft: "1.5rem" },
                            children: [
                              (0, U.jsx)("input", {
                                type: "checkbox",
                                checked: Boolean(simPorCodigo[d.key]),
                                onChange: (e) => setSimPorCodigo((p) => ({ ...p, [d.key]: e.target.checked })),
                              }),
                              (0, U.jsx)("span", { children: `¿Viaja con su tarjeta SIM actual (${d.sim_icc})?` }),
                            ],
                          }),
                        ],
                      })
                    }),
                  ],
                }),

                // Sistemas individuales (TPV, Módem, Tablet, Cámara Inteligente)
                ...itemsIndividuales.map((d) => {
                  const marcado = Boolean(seleccionados[d.key])
                  return (0, U.jsxs)("div", {
                    key: d.key,
                    className: `invmov-item-row ${marcado ? "is-checked" : ""}`,
                    children: [
                      (0, U.jsxs)("label", {
                        style: { display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" },
                        children: [
                          (0, U.jsx)("input", {
                            type: "checkbox",
                            checked: marcado,
                            onChange: (e) => setSeleccionados((p) => ({ ...p, [d.key]: e.target.checked })),
                          }),
                          (0, U.jsx)("span", { children: d.componente_nombre }),
                        ],
                      }),
                      marcado && (0, U.jsxs)("div", {
                        className: "invmov-grid-2",
                        style: { paddingLeft: "1.5rem" },
                        children: [
                          (0, U.jsxs)("label", {
                            className: "invmov-field",
                            children: [
                              (0, U.jsx)("span", { className: "invmov-label", children: "Número de serie físico (opcional)" }),
                              (0, U.jsx)("input", {
                                type: "text",
                                value: seriesPorCodigo[d.key] || "",
                                onChange: (e) => setSeriesPorCodigo((p) => ({ ...p, [d.key]: e.target.value.toUpperCase() })),
                                placeholder: "Capturar serie para trazabilidad…",
                                className: "invmov-input tabular",
                              }),
                            ],
                          }),
                          d.tiene_sim && (0, U.jsxs)("label", {
                            style: { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "#0f172a", cursor: "pointer", paddingTop: "1.15rem" },
                            children: [
                              (0, U.jsx)("input", {
                                type: "checkbox",
                                checked: Boolean(simPorCodigo[d.key]),
                                onChange: (e) => setSimPorCodigo((p) => ({ ...p, [d.key]: e.target.checked })),
                              }),
                              (0, U.jsx)("span", { children: `Incluir tarjeta SIM (${d.sim_icc})` }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  })
                }),
              ],
            }),

            // 2. Motivo y regla de reposición
            (0, U.jsxs)("div", {
              className: "invmov-box",
              children: [
                (0, U.jsx)("span", { style: { fontSize: "0.88rem", fontWeight: 700, color: "#0f172a" }, children: "2. Motivo operativo de la desinstalación" }),
                (0, U.jsxs)("div", {
                  className: "invmov-grid-2",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", { className: "invmov-label", children: "Causa clasificada" }),
                        (0, U.jsx)("select", {
                          value: motivo,
                          onChange: (e) => cambiarMotivo(e.target.value),
                          className: "invmov-select",
                          children: INVMOV_MOTIVOS.map((m) => (0, U.jsx)("option", { value: m.value, children: m.label }, m.value)),
                        }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", { className: "invmov-label", children: "Justificación / Detalle" }),
                        (0, U.jsx)("input", {
                          type: "text",
                          value: detalleMotivo,
                          onChange: (e) => setDetalleMotivo(e.target.value),
                          placeholder: "Ej. Unidad pasa a venta lote dic / Apoyo urgente unidad nueva…",
                          className: "invmov-input",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, U.jsxs)("label", {
                  style: { display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.82rem", color: "#334155", cursor: "pointer" },
                  children: [
                    (0, U.jsx)("input", {
                      type: "checkbox",
                      checked: requiereReposicion,
                      onChange: (e) => setRequiereReposicion(e.target.checked),
                    }),
                    (0, U.jsx)("span", {
                      children: `Marcar a la unidad ${autobusOrigen.autobus} con alerta «Pendiente de reposición» (el autobús sigue necesitando este componente cuando Almacén surta)`,
                    }),
                  ],
                }),
              ],
            }),

            // 3. Destino del equipo (A, B, C, D)
            (0, U.jsxs)("div", {
              className: "invmov-box",
              children: [
                (0, U.jsx)("span", { style: { fontSize: "0.88rem", fontWeight: 700, color: "#0f172a" }, children: "3. Destino del equipo retirado" }),
                (0, U.jsx)("div", {
                  className: "invmov-grid-2",
                  children: INVMOV_TIPOS_DESTINO.map((td) => (0, U.jsxs)("label", {
                    key: td.value,
                    className: `invmov-dest-option ${tipoDestino === td.value ? "is-selected" : ""}`,
                    children: [
                      (0, U.jsx)("input", {
                        type: "radio",
                        name: "invmov_tipo_dest",
                        checked: tipoDestino === td.value,
                        onChange: () => {
                          setTipoDestino(td.value)
                          if (td.value !== "TRASPLANTE_LOCAL" && td.value !== "ENVIO_OTRA_BASE") {
                            setAutobusDestinoId(null)
                          }
                        },
                        style: { marginTop: "0.2rem" },
                      }),
                      (0, U.jsxs)("div", {
                        children: [
                          (0, U.jsx)("p", { style: { fontSize: "0.83rem", fontWeight: 700, color: "#0f172a" }, children: td.titulo }),
                          (0, U.jsx)("p", { style: { fontSize: "0.75rem", color: "#64748b", marginTop: "0.15rem" }, children: td.ayuda }),
                        ],
                      }),
                    ],
                  })),
                }),

                // Controles específicos por tipo de destino
                tipoDestino === "TRASPLANTE_LOCAL" && (0, U.jsxs)("div", {
                  className: "invmov-field",
                  children: [
                    (0, U.jsx)("span", { className: "invmov-label", children: "Autobús receptor (donde quedará montado)" }),
                    (0, U.jsx)(InvmovSelectorAutobus, {
                      autobuses: autobusesDisponibles,
                      excluirId: autobusOrigen.id,
                      valorId: autobusDestinoId,
                      onChange: setAutobusDestinoId,
                      placeholder: "Busca el número económico receptor en tu alcance…",
                    }),
                  ],
                }),

                tipoDestino === "ENVIO_OTRA_BASE" && (0, U.jsxs)("div", {
                  className: "invmov-grid-2",
                  children: [
                    (0, U.jsxs)("label", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", { className: "invmov-label", children: "Base destino" }),
                        (0, U.jsxs)("select", {
                          value: baseDestino,
                          onChange: (e) => setBaseDestino(e.target.value),
                          className: "invmov-select",
                          children: [
                            (0, U.jsx)("option", { value: "", children: "Selecciona base destino…" }),
                            ...(catalogoBases || []).map((b) => (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)),
                          ],
                        }),
                      ],
                    }),
                    (0, U.jsxs)("div", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", { className: "invmov-label", children: "Autobús receptor previsto (opcional)" }),
                        (0, U.jsx)(InvmovSelectorAutobus, {
                          autobuses: autobusesTodosDestino,
                          excluirId: autobusOrigen.id,
                          valorId: autobusDestinoId,
                          onChange: setAutobusDestinoId,
                          placeholder: "Opcional si ya se sabe a qué unidad va…",
                        }),
                      ],
                    }),
                  ],
                }),

                tipoDestino === "RESGUARDO_BASE" && (0, U.jsxs)("label", {
                  className: "invmov-field",
                  children: [
                    (0, U.jsx)("span", { className: "invmov-label", children: "Base donde quedará resguardado" }),
                    (0, U.jsx)("select", {
                      value: baseDestino,
                      onChange: (e) => setBaseDestino(e.target.value),
                      className: "invmov-select",
                      children: (esAlcanceGlobal
                        ? (catalogoBases || [])
                        : (catalogoBases || []).filter((b) => basesAutorizadas.includes(b.clave))
                      ).map((b) => (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)),
                    }),
                  ],
                }),

                tipoDestino === "RESGUARDO_ALMACEN" && (0, U.jsxs)("label", {
                  className: "invmov-field",
                  children: [
                    (0, U.jsx)("span", { className: "invmov-label", children: "Almacén receptor que custodiará el equipo" }),
                    (0, U.jsx)("select", {
                      value: almacenClave,
                      onChange: (e) => setAlmacenClave(e.target.value),
                      className: "invmov-select",
                      children: (almacenes || []).map((a) => (0, U.jsx)("option", { value: a.clave, children: `${a.clave} — ${a.nombre}` }, a.clave)),
                    }),
                  ],
                }),

                // Alerta automática de traspaso entre sociedades (Regla 2)
                hayTraspasoSociedad && (0, U.jsxs)("div", {
                  className: "invmov-alert invmov-alert-amber",
                  children: [
                    (0, U.jsx)("strong", { children: `⚠️ Traspaso inter-sociedad detectado (${sociedadOrigen} → ${sociedadDestino}): ` }),
                    `La unidad receptora ${busDestinoObj.autobus} pertenece a ${sociedadDestino}, mientras que el equipo proviene de ${sociedadOrigen}. Se permitirá el movimiento y la unidad receptora mostrará un badge de alerta contable.`,
                  ],
                }),

                cruzaFueraDeAlcanceRestringido && (0, U.jsx)("div", {
                  className: "invmov-alert invmov-alert-amber",
                  children: `Nota: Como el destino (${baseDestino}) está fuera de tus bases asignadas, esta solicitud quedará Pendiente por Autorizar por Jefatura Global.`,
                }),
              ],
            }),

            // 4. Opción rápida para Jefe / Gerente: solo dejar orden autorizada o ejecutar ya el retiro
            nacePreAutorizado ? (0, U.jsxs)("div", {
              className: "invmov-box",
              style: { background: "#f0fdfa", borderColor: "#99f6e4" },
              children: [
                (0, U.jsxs)("label", {
                  style: { display: "flex", alignItems: "center", gap: "0.6rem", fontWeight: 700, fontSize: "0.85rem", color: "#0f766e", cursor: "pointer" },
                  children: [
                    (0, U.jsx)("input", {
                      type: "checkbox",
                      checked: ejecutarAhora,
                      onChange: (e) => setEjecutarAhora(e.target.checked),
                    }),
                    (0, U.jsx)("span", {
                      children: "El equipo YA se desmontó físicamente: aplicar baja/traspaso en Inventario en este momento",
                    }),
                  ],
                }),
                !ejecutarAhora && (0, U.jsx)("p", {
                  style: { fontSize: "0.78rem", color: "#115e59" },
                  children: "Si no marcas esta casilla, se creará como «Orden Autorizada · Pendiente de Retiro» para que el técnico o coordinador de la base ejecute el desmontaje y suba evidencia/carta porte/acuse.",
                }),

                ejecutarAhora && (0, U.jsxs)("div", {
                  className: "invmov-grid-2",
                  children: [
                    tipoDestino === "ENVIO_OTRA_BASE" && (0, U.jsxs)("label", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", { className: "invmov-label", children: "Folio Carta Porte / Guía *" }),
                        (0, U.jsx)("input", {
                          type: "text",
                          value: folioCartaPorte,
                          onChange: (e) => setFolioCartaPorte(e.target.value.toUpperCase()),
                          placeholder: "Ej. CP-98412",
                          className: "invmov-input tabular",
                        }),
                      ],
                    }),
                    tipoDestino === "RESGUARDO_ALMACEN" && (0, U.jsxs)("label", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", { className: "invmov-label", children: "Nombre de quien recibe / Vale Almacén *" }),
                        (0, U.jsx)("input", {
                          type: "text",
                          value: recibidoAlmacenPor,
                          onChange: (e) => setRecibidoAlmacenPor(e.target.value),
                          placeholder: "Nombre almacenista o folio de vale…",
                          className: "invmov-input",
                        }),
                      ],
                    }),
                    (0, U.jsxs)("label", {
                      className: "invmov-field",
                      children: [
                        (0, U.jsx)("span", {
                          className: "invmov-label",
                          children: tipoDestino === "RESGUARDO_ALMACEN"
                            ? "Foto del acuse firmado por Almacén *"
                            : "Foto de evidencia (opcional, se comprime a ~50 KB)",
                        }),
                        (0, U.jsx)("input", {
                          type: "file",
                          accept: "image/*",
                          capture: "environment",
                          onChange: manejarCapturaFoto,
                          className: "invmov-input",
                        }),
                        comprimiendo && (0, U.jsx)("span", { style: { fontSize: "0.75rem", color: "#0f766e" }, children: "Comprimiendo imagen…" }),
                        fotoEvidencia && (0, U.jsx)("span", { style: { fontSize: "0.75rem", color: "#0f766e", fontWeight: 600 }, children: `✓ Imagen lista (${fotoEvidencia.kb} KB)` }),
                      ],
                    }),
                  ],
                }),
              ],
            }) : (0, U.jsx)("div", {
              className: "invmov-alert invmov-alert-teal",
              children: "Flujo de control: Tu solicitud quedará «Pendiente por Autorizar» para Jefe / Gerente. Una vez autorizada, podrás confirmar el desmontaje físico y actualizará el Inventario automáticamente.",
            }),
          ],
        }),

        (0, U.jsxs)("div", {
          className: "invmov-modal-footer",
          children: [
            (0, U.jsx)("button", { type: "button", disabled: guardando, onClick: onCerrar, className: "invmov-btn", children: "Cancelar" }),
            (0, U.jsx)("button", {
              type: "submit",
              disabled: guardando || comprimiendo || disponibles.length === 0,
              className: "invmov-btn invmov-btn-teal",
              children: guardando
                ? "Procesando…"
                : nacePreAutorizado
                  ? (ejecutarAhora ? "Autorizar y Aplicar Movimiento Ahora" : "Generar Orden Autorizada")
                  : "Solicitar Autorización de Retiro",
            }),
          ],
        }),
      ],
    }),
  })
}

// ============================================================================
// MODAL 2: Autorizar / Rechazar Retiro (Jefe / Gerente)
// ============================================================================
function ModalDictaminarMovimiento({ movimiento, items, onCerrar, onActualizado }) {
  const [comentario, setComentario] = S.useState("")
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  if (!movimiento) return null

  async function dictaminar(autorizar) {
    setError("")
    if (!autorizar && comentario.trim().length < 5) {
      return setError("Escribe el motivo del rechazo (mínimo 5 caracteres).")
    }
    setGuardando(true)
    try {
      const { data, error: err } = await H.rpc("fn_mov_dictaminar_jefe", {
        p_movimiento_id: movimiento.id,
        p_autorizar: autorizar,
        p_comentario: comentario.trim() || null,
      })
      if (err) throw err
      onActualizado(data)
    } catch (err) {
      setError(err.message || "No se pudo guardar el dictamen.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsx)("div", {
    className: "invmov-backdrop",
    onClick: (e) => { if (e.target === e.currentTarget && !guardando) onCerrar() },
    children: (0, U.jsxs)("div", {
      className: "invmov-dialog invmov-dialog-sm",
      children: [
        (0, U.jsxs)("div", {
          className: "invmov-modal-header",
          children: [
            (0, U.jsxs)("div", {
              children: [
                (0, U.jsx)("h3", { style: { fontSize: "1.08rem", fontWeight: 700 }, children: `Autorizar Retiro · ${movimiento.folio}` }),
                (0, U.jsx)("p", { style: { fontSize: "0.78rem", color: "rgba(255,255,255,0.72)" }, children: `Autobús Donante: ${movimiento.autobus_origen_numero} (Base ${movimiento.base_origen} · Soc. ${movimiento.sociedad_origen || "—"})` }),
              ],
            }),
            (0, U.jsx)("button", { type: "button", onClick: onCerrar, className: "invmov-btn invmov-btn-xs", children: "Cerrar" }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-body",
          children: [
            error && (0, U.jsx)("div", { className: "invmov-alert invmov-alert-danger", children: error }),
            (0, U.jsxs)("div", {
              className: "invmov-box",
              children: [
                (0, U.jsxs)("p", { style: { fontSize: "0.83rem" }, children: [(0, U.jsx)("strong", { children: "Motivo: " }), movimiento.motivo] }),
                (0, U.jsxs)("p", { style: { fontSize: "0.83rem" }, children: [(0, U.jsx)("strong", { children: "Justificación: " }), movimiento.detalle_motivo] }),
                (0, U.jsxs)("p", { style: { fontSize: "0.83rem" }, children: [(0, U.jsx)("strong", { children: "Destino solicitado: " }), invmovEtiquetaTipoDestino(movimiento.tipo_destino), movimiento.autobus_destino_previsto_numero ? ` → Unidad ${movimiento.autobus_destino_previsto_numero} (${movimiento.sociedad_destino_prevista || "—"})` : movimiento.base_destino ? ` → Base ${movimiento.base_destino}` : movimiento.almacen_resguardo_clave ? ` → Almacén ${movimiento.almacen_resguardo_clave}` : ""] }),
                (0, U.jsx)("div", {
                  style: { borderTop: "1px solid var(--color-border)", paddingTop: "0.55rem" },
                  children: (items || []).map((it) => (0, U.jsxs)("p", {
                    key: it.id,
                    style: { fontSize: "0.82rem", padding: "0.18rem 0" },
                    children: ["• ", (0, U.jsx)("strong", { children: it.componente_nombre }), it.numero_serie ? ` · Serie: ${it.numero_serie}` : "", it.incluye_sim && it.sim_icc ? ` · SIM: ${it.sim_icc}` : ""],
                  })),
                }),
              ],
            }),
            (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: "Comentario / Instrucción de Jefatura (obligatorio si rechaza)" }),
                (0, U.jsx)("textarea", {
                  rows: 3,
                  value: comentario,
                  onChange: (e) => setComentario(e.target.value),
                  placeholder: "Opcional al autorizar, obligatorio al rechazar…",
                  className: "invmov-textarea",
                }),
              ],
            }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-footer",
          children: [
            (0, U.jsx)("button", { type: "button", disabled: guardando, onClick: () => dictaminar(false), className: "invmov-btn invmov-btn-danger", children: "Rechazar Solicitud" }),
            (0, U.jsx)("button", { type: "button", disabled: guardando, onClick: () => dictaminar(true), className: "invmov-btn invmov-btn-teal", children: guardando ? "Guardando…" : "Autorizar Retiro" }),
          ],
        }),
      ],
    }),
  })
}

// ============================================================================
// MODAL 3: Confirmar Desmontaje Físico en Base (Orden Autorizada)
// ============================================================================
function ModalEjecutarRetiroFisico({ movimiento, items, onCerrar, onActualizado }) {
  const [series, setSeries] = S.useState({})
  const [cartaPorte, setCartaPorte] = S.useState("")
  const [recibidoAlmacen, setRecibidoAlmacen] = S.useState("")
  const [foto, setFoto] = S.useState(null)
  const [comprimiendo, setComprimiendo] = S.useState(false)
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  S.useEffect(() => {
    if (!movimiento) return
    const ini = {}
    ;(items || []).forEach((it) => { ini[it.id] = it.numero_serie || "" })
    setSeries(ini)
    setCartaPorte(movimiento.folio_carta_porte || "")
    setRecibidoAlmacen(movimiento.recibido_almacen_por || "")
    setFoto(null)
    setError("")
  }, [movimiento, items])

  if (!movimiento) return null

  const esAlmacen = movimiento.tipo_destino === "RESGUARDO_ALMACEN"
  const esEnvio = movimiento.tipo_destino === "ENVIO_OTRA_BASE"

  async function capturarFoto(e) {
    const f = e.target.files?.[0]
    if (!f) return
    setComprimiendo(true)
    setError("")
    try {
      setFoto(await invmovComprimirImagen(f))
    } catch (err) {
      setError(err.message)
    } finally {
      setComprimiendo(false)
    }
  }

  async function confirmar(e) {
    e.preventDefault()
    setError("")
    if (esEnvio && !cartaPorte.trim()) {
      return setError(`Captura el folio de Carta Porte para enviar a Base ${movimiento.base_destino}.`)
    }
    if (esAlmacen && !recibidoAlmacen.trim()) {
      return setError(`Indica quién recibe en Almacén ${movimiento.almacen_resguardo_clave}.`)
    }
    if (esAlmacen && !foto?.blob) {
      return setError("Es obligatorio adjuntar la foto del acuse firmado por Almacén.")
    }

    setGuardando(true)
    try {
      let urlFoto = null
      if (foto?.blob) {
        urlFoto = await invmovSubirFotoStorage(foto.blob, esAlmacen ? "acuses-almacen" : "retiros", movimiento.folio)
      }
      const { data, error: err } = await H.rpc("fn_mov_ejecutar_retiro", {
        p_movimiento_id: movimiento.id,
        p_folio_carta_porte: cartaPorte.trim() || null,
        p_recibido_almacen_por: recibidoAlmacen.trim() || null,
        p_foto_retiro_url: !esAlmacen ? urlFoto : null,
        p_foto_acuse_almacen_url: esAlmacen ? urlFoto : null,
        p_series_actualizadas: series,
      })
      if (err) throw err
      onActualizado(data)
    } catch (err) {
      setError(err.message || "Error al confirmar el desmontaje.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsx)("div", {
    className: "invmov-backdrop",
    onClick: (e) => { if (e.target === e.currentTarget && !guardando) onCerrar() },
    children: (0, U.jsxs)("form", {
      onSubmit: confirmar,
      className: "invmov-dialog invmov-dialog-sm",
      children: [
        (0, U.jsxs)("div", {
          className: "invmov-modal-header",
          children: [
            (0, U.jsxs)("div", {
              children: [
                (0, U.jsx)("h3", { style: { fontSize: "1.08rem", fontWeight: 700 }, children: `Confirmar Desmontaje Físico · ${movimiento.folio}` }),
                (0, U.jsx)("p", { style: { fontSize: "0.78rem", color: "rgba(255,255,255,0.72)" }, children: `Unidad Donante: ${movimiento.autobus_origen_numero} → ${invmovEtiquetaTipoDestino(movimiento.tipo_destino)}` }),
              ],
            }),
            (0, U.jsx)("button", { type: "button", onClick: onCerrar, className: "invmov-btn invmov-btn-xs", children: "Cerrar" }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-body",
          children: [
            error && (0, U.jsx)("div", { className: "invmov-alert invmov-alert-danger", children: error }),
            (0, U.jsxs)("div", {
              className: "invmov-box",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: "Verifica o completa las series físicas retiradas:" }),
                ...(items || []).map((it) => (0, U.jsxs)("label", {
                  key: it.id,
                  className: "invmov-field",
                  children: [
                    (0, U.jsx)("span", { style: { fontSize: "0.8rem", fontWeight: 600 }, children: it.componente_nombre }),
                    (0, U.jsx)("input", {
                      type: "text",
                      value: series[it.id] || "",
                      onChange: (e) => setSeries((p) => ({ ...p, [it.id]: e.target.value.toUpperCase() })),
                      placeholder: "Número de serie físico…",
                      className: "invmov-input tabular",
                    }),
                  ],
                })),
              ],
            }),

            esEnvio && (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: `Folio Carta Porte (Envío a Base ${movimiento.base_destino}) *` }),
                (0, U.jsx)("input", {
                  type: "text",
                  value: cartaPorte,
                  onChange: (e) => setCartaPorte(e.target.value.toUpperCase()),
                  placeholder: "Ej. CP-45820",
                  className: "invmov-input tabular",
                }),
              ],
            }),

            esAlmacen && (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: `Nombre de quien recibe / Vale en Almacén ${movimiento.almacen_resguardo_clave} *` }),
                (0, U.jsx)("input", {
                  type: "text",
                  value: recibidoAlmacen,
                  onChange: (e) => setRecibidoAlmacen(e.target.value),
                  placeholder: "Nombre y firma / folio de ingreso…",
                  className: "invmov-input",
                }),
              ],
            }),

            (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", {
                  className: "invmov-label",
                  children: esAlmacen ? "Fotografía del acuse firmado por Almacén *" : "Fotografía de evidencia del retiro (opcional)",
                }),
                (0, U.jsx)("input", { type: "file", accept: "image/*", capture: "environment", onChange: capturarFoto, className: "invmov-input" }),
                comprimiendo && (0, U.jsx)("span", { style: { fontSize: "0.75rem", color: "#0f766e" }, children: "Comprimiendo…" }),
                foto && (0, U.jsx)("span", { style: { fontSize: "0.75rem", color: "#0f766e", fontWeight: 600 }, children: `✓ Evidencia comprimida (${foto.kb} KB)` }),
              ],
            }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-footer",
          children: [
            (0, U.jsx)("button", { type: "button", disabled: guardando, onClick: onCerrar, className: "invmov-btn", children: "Cancelar" }),
            (0, U.jsx)("button", { type: "submit", disabled: guardando || comprimiendo, className: "invmov-btn invmov-btn-teal", children: guardando ? "Aplicando en Inventario…" : "Confirmar Retiro y Actualizar Inventario" }),
          ],
        }),
      ],
    }),
  })
}

// ============================================================================
// MODAL 4: Asignar / Instalar o Enviar Equipos desde Resguardo o Tránsito
// ============================================================================
function ModalProcesarItemsCustodia({
  itemsSeleccionados,
  autobusDestinoPreseleccionadoId,
  autobusesDisponibles,
  catalogoBases,
  basesAutorizadas,
  esAlcanceGlobal,
  onCerrar,
  onProcesado,
}) {
  const [accion, setAccion] = S.useState("INSTALAR_EN_UNIDAD")
  const [autobusDestinoId, setAutobusDestinoId] = S.useState(autobusDestinoPreseleccionadoId || null)
  const [baseDestino, setBaseDestino] = S.useState(basesAutorizadas?.[0] || "")
  const [cartaPorte, setCartaPorte] = S.useState("")
  const [observaciones, setObservaciones] = S.useState("")
  const [guardando, setGuardando] = S.useState(false)
  const [error, setError] = S.useState("")

  S.useEffect(() => {
    setAutobusDestinoId(autobusDestinoPreseleccionadoId || null)
    setAccion("INSTALAR_EN_UNIDAD")
    setCartaPorte("")
    setObservaciones("")
    setError("")
  }, [itemsSeleccionados, autobusDestinoPreseleccionadoId])

  if (!itemsSeleccionados || itemsSeleccionados.length === 0) return null

  const busDest = (autobusesDisponibles || []).find((b) => b.id === autobusDestinoId) || null
  const sociedadesOrigen = Array.from(new Set(itemsSeleccionados.map((x) => (x.sociedad_origen || "").trim().toUpperCase()).filter(Boolean)))
  const socDest = (busDest?.sociedad || "").trim().toUpperCase()
  const cruzaSociedad = Boolean(accion === "INSTALAR_EN_UNIDAD" && busDest && socDest && sociedadesOrigen.some((so) => so !== socDest))
  const algunoEnTransito = itemsSeleccionados.some((x) => x.estatus_item === "En Tránsito")

  async function procesar(e) {
    e.preventDefault()
    setError("")
    if (accion === "INSTALAR_EN_UNIDAD" && !autobusDestinoId) {
      return setError("Selecciona el autobús receptor donde se instalará el equipo.")
    }
    if (accion === "ENVIAR_A_BASE" && (!baseDestino || !cartaPorte.trim())) {
      return setError("Indica la Base destino y el folio de Carta Porte.")
    }

    setGuardando(true)
    try {
      const { data, error: err } = await H.rpc("fn_mov_procesar_items_custodia", {
        p_item_ids: itemsSeleccionados.map((x) => x.id),
        p_accion: accion,
        p_autobus_destino_id: accion === "INSTALAR_EN_UNIDAD" ? autobusDestinoId : null,
        p_base_destino: accion !== "INSTALAR_EN_UNIDAD" ? baseDestino : null,
        p_carta_porte: accion === "ENVIAR_A_BASE" ? cartaPorte.trim().toUpperCase() : null,
        p_observaciones: observaciones.trim() || null,
      })
      if (err) throw err
      onProcesado(data)
    } catch (err) {
      setError(err.message || "No se pudo procesar el equipo.")
    } finally {
      setGuardando(false)
    }
  }

  return (0, U.jsx)("div", {
    className: "invmov-backdrop",
    onClick: (e) => { if (e.target === e.currentTarget && !guardando) onCerrar() },
    children: (0, U.jsxs)("form", {
      onSubmit: procesar,
      className: "invmov-dialog invmov-dialog-sm",
      children: [
        (0, U.jsxs)("div", {
          className: "invmov-modal-header",
          children: [
            (0, U.jsxs)("div", {
              children: [
                (0, U.jsx)("h3", { style: { fontSize: "1.08rem", fontWeight: 700 }, children: `Destino Final / Instalación (${itemsSeleccionados.length} componente${itemsSeleccionados.length === 1 ? "" : "s"})` }),
                (0, U.jsx)("p", { style: { fontSize: "0.78rem", color: "rgba(255,255,255,0.72)" }, children: `Origen donante: ${Array.from(new Set(itemsSeleccionados.map((i) => `${i.autobus_origen_numero} (${i.sociedad_origen || "—"})`))).join(", ")}` }),
              ],
            }),
            (0, U.jsx)("button", { type: "button", onClick: onCerrar, className: "invmov-btn invmov-btn-xs", children: "Cerrar" }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-body",
          children: [
            error && (0, U.jsx)("div", { className: "invmov-alert invmov-alert-danger", children: error }),

            (0, U.jsx)("div", {
              className: "invmov-box",
              children: itemsSeleccionados.map((it) => (0, U.jsxs)("div", {
                key: it.id,
                style: { fontSize: "0.82rem", display: "flex", justifyContent: "space-between", gap: "0.5rem" },
                children: [
                  (0, U.jsx)("strong", { children: `${it.componente_nombre}${it.numero_serie ? ` · Serie ${it.numero_serie}` : ""}` }),
                  (0, U.jsx)("span", { style: { color: "#64748b" }, children: it.ubicacion_resguardo || it.estatus_item }),
                ],
              })),
            }),

            (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: "¿Qué acción vas a registrar?" }),
                (0, U.jsxs)("select", {
                  value: accion,
                  onChange: (e) => setAccion(e.target.value),
                  className: "invmov-select",
                  children: [
                    (0, U.jsx)("option", { value: "INSTALAR_EN_UNIDAD", children: "Instalar en Autobús Receptor (actualiza Inventario automáticamente)" }),
                    algunoEnTransito && (0, U.jsx)("option", { value: "RESGUARDAR_EN_BASE", children: "Acusar recibo y dejar en Resguardo en mi Base (sin instalar aún)" }),
                    !algunoEnTransito && (0, U.jsx)("option", { value: "ENVIAR_A_BASE", children: "Enviar por Carta Porte hacia otra Base" }),
                  ],
                }),
              ],
            }),

            accion === "INSTALAR_EN_UNIDAD" && (0, U.jsxs)("div", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: "Autobús Receptor (unidad nueva o receptora)" }),
                (0, U.jsx)(InvmovSelectorAutobus, {
                  autobuses: autobusesDisponibles,
                  excluirId: null,
                  valorId: autobusDestinoId,
                  onChange: setAutobusDestinoId,
                  placeholder: "Busca económico del autobús receptor…",
                }),
              ],
            }),

            cruzaSociedad && (0, U.jsxs)("div", {
              className: "invmov-alert invmov-alert-amber",
              children: [
                (0, U.jsx)("strong", { children: `⚠️ Traspaso inter-sociedad (${sociedadesOrigen.join("/")} → ${socDest}): ` }),
                `El autobús ${busDest.autobus} quedará marcado en Inventario con badge de equipo proveniente de otra sociedad.`,
              ],
            }),

            accion === "RESGUARDAR_EN_BASE" && (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: "Base que recibe en resguardo" }),
                (0, U.jsx)("select", {
                  value: baseDestino,
                  onChange: (e) => setBaseDestino(e.target.value),
                  className: "invmov-select",
                  children: (esAlcanceGlobal
                    ? (catalogoBases || [])
                    : (catalogoBases || []).filter((b) => basesAutorizadas.includes(b.clave))
                  ).map((b) => (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)),
                }),
              ],
            }),

            accion === "ENVIAR_A_BASE" && (0, U.jsxs)("div", {
              className: "invmov-grid-2",
              children: [
                (0, U.jsxs)("label", {
                  className: "invmov-field",
                  children: [
                    (0, U.jsx)("span", { className: "invmov-label", children: "Base destino *" }),
                    (0, U.jsxs)("select", {
                      value: baseDestino,
                      onChange: (e) => setBaseDestino(e.target.value),
                      className: "invmov-select",
                      children: [
                        (0, U.jsx)("option", { value: "", children: "Selecciona…" }),
                        ...(catalogoBases || []).map((b) => (0, U.jsx)("option", { value: b.clave, children: `${b.clave} — ${b.nombre}` }, b.clave)),
                      ],
                    }),
                  ],
                }),
                (0, U.jsxs)("label", {
                  className: "invmov-field",
                  children: [
                    (0, U.jsx)("span", { className: "invmov-label", children: "Folio Carta Porte *" }),
                    (0, U.jsx)("input", {
                      type: "text",
                      value: cartaPorte,
                      onChange: (e) => setCartaPorte(e.target.value.toUpperCase()),
                      placeholder: "CP-XXXXX",
                      className: "invmov-input tabular",
                    }),
                  ],
                }),
              ],
            }),

            (0, U.jsxs)("label", {
              className: "invmov-field",
              children: [
                (0, U.jsx)("span", { className: "invmov-label", children: "Observaciones (opcional)" }),
                (0, U.jsx)("input", {
                  type: "text",
                  value: observaciones,
                  onChange: (e) => setObservaciones(e.target.value),
                  placeholder: "Ej. Instalado en unidad nueva lote diciembre…",
                  className: "invmov-input",
                }),
              ],
            }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-footer",
          children: [
            (0, U.jsx)("button", { type: "button", disabled: guardando, onClick: onCerrar, className: "invmov-btn", children: "Cancelar" }),
            (0, U.jsx)("button", { type: "submit", disabled: guardando, className: "invmov-btn invmov-btn-teal", children: guardando ? "Guardando…" : "Confirmar y Actualizar" }),
          ],
        }),
      ],
    }),
  })
}

// Visor ligero de fotografía / acuse
function ModalVisorFotoMovimiento({ titulo, ruta, onCerrar }) {
  const [url, setUrl] = S.useState("")
  const [cargando, setCargando] = S.useState(true)
  const [err, setErr] = S.useState("")

  S.useEffect(() => {
    if (!ruta) return
    setCargando(true)
    setErr("")
    invmovObtenerUrlFirmada(ruta)
      .then(setUrl)
      .catch((e) => setErr(e.message || "No se pudo abrir la imagen."))
      .finally(() => setCargando(false))
  }, [ruta])

  if (!ruta) return null

  return (0, U.jsx)("div", {
    className: "invmov-backdrop",
    onClick: (e) => { if (e.target === e.currentTarget) onCerrar() },
    children: (0, U.jsxs)("div", {
      className: "invmov-dialog invmov-dialog-sm",
      children: [
        (0, U.jsxs)("div", {
          className: "invmov-modal-header",
          children: [
            (0, U.jsx)("h3", { style: { fontSize: "1rem", fontWeight: 700 }, children: titulo || "Evidencia fotográfica" }),
            (0, U.jsx)("button", { type: "button", onClick: onCerrar, className: "invmov-btn invmov-btn-xs", children: "Cerrar" }),
          ],
        }),
        (0, U.jsxs)("div", {
          className: "invmov-modal-body",
          style: { alignItems: "center" },
          children: [
            cargando && (0, U.jsx)("p", { style: { fontSize: "0.85rem", color: "#64748b" }, children: "Cargando fotografía…" }),
            err && (0, U.jsx)("div", { className: "invmov-alert invmov-alert-danger", children: err }),
            !cargando && url && (0, U.jsx)("img", {
              src: url,
              alt: titulo,
              style: { maxWidth: "100%", maxHeight: "68vh", borderRadius: "0.65rem", border: "1px solid var(--color-border)" },
            }),
          ],
        }),
      ],
    }),
  })
}

// ============================================================================
// SUB-VISTA 2: Autorizaciones e Historial Donante → Receptor (Exportable CSV)
// ============================================================================
function SubvistaMovimientosHistorial({
  movimientos,
  itemsMovimiento,
  usuariosMap,
  esJefaturaRol,
  esCoordinador,
  onAbrirDictamen,
  onAbrirRetiro,
  onAbrirProcesarCustodia,
  onMarcarReposicionAtendida,
  onVerFoto,
}) {
  const [filtroPill, setFiltroPill] = S.useState("todos")
  const [busqueda, setBusqueda] = S.useState("")

  const itemsPorMov = S.useMemo(() => {
    const m = new Map()
    for (const it of itemsMovimiento || []) {
      if (!m.has(it.movimiento_id)) m.set(it.movimiento_id, [])
      m.get(it.movimiento_id).push(it)
    }
    return m
  }, [itemsMovimiento])

  const movimientosFiltrados = S.useMemo(() => {
    const q = inventarioNormalizarTexto(busqueda)
    return (movimientos || []).filter((mov) => {
      const its = itemsPorMov.get(mov.id) || []
      if (filtroPill === "por_autorizar" && mov.estatus !== "Pendiente por Autorizar") return false
      if (filtroPill === "por_retirar" && mov.estatus !== "Autorizado · Pendiente Retiro") return false
      if (filtroPill === "en_transito" && mov.estatus !== "En Tránsito") return false
      if (filtroPill === "en_resguardo" && mov.estatus !== "En Resguardo") return false
      if (filtroPill === "completados" && mov.estatus !== "Completado") return false
      if (filtroPill === "inter_sociedad" && !its.some((i) => i.es_traspaso_sociedad)) return false
      if (filtroPill === "pendiente_reposicion" && !(mov.requiere_reposicion && !mov.reposicion_atendida)) return false

      if (!q) return true
      const textoItems = its.map((i) => `${i.componente_nombre} ${i.numero_serie || ""} ${i.sim_icc || ""} ${i.autobus_destino_numero || ""} ${i.base_destino_final || ""} ${i.sociedad_destino || ""}`).join(" ")
      const blob = inventarioNormalizarTexto(`${mov.folio} ${mov.autobus_origen_numero} ${mov.base_origen} ${mov.sociedad_origen || ""} ${mov.motivo} ${mov.detalle_motivo} ${mov.autobus_destino_previsto_numero || ""} ${mov.folio_carta_porte || ""} ${mov.almacen_resguardo_clave || ""} ${textoItems}`)
      return blob.includes(q)
    })
  }, [movimientos, itemsPorMov, filtroPill, busqueda])

  function exportarRelacionDonanteReceptorCsv() {
    const filas = []
    for (const mov of movimientosFiltrados) {
      const its = itemsPorMov.get(mov.id) || []
      const solicitante = usuariosMap.get(mov.solicitante_id)?.Empleado || ""
      const autorizador = usuariosMap.get(mov.autorizador_id)?.Empleado || ""
      const ejecutor = usuariosMap.get(mov.ejecutor_retiro_id)?.Empleado || ""
      for (const it of its) {
        const instalador = usuariosMap.get(it.instalado_por)?.Empleado || ""
        filas.push({
          Folio: mov.folio,
          "Fecha Solicitud": invmovFormatearFecha(mov.created_at),
          "Estatus Movimiento": mov.estatus,
          "Autobús Donante": mov.autobus_origen_numero,
          "Base Donante": mov.base_origen,
          "Sociedad Donante": mov.sociedad_origen || "",
          Motivo: mov.motivo,
          Detalle: mov.detalle_motivo,
          "Donante Pendiente Reposición": mov.requiere_reposicion && !mov.reposicion_atendida ? "SÍ" : "NO",
          "Componente Cedido / Retirado": it.componente_nombre,
          "Serie Física": it.numero_serie || "",
          "Incluye SIM": it.incluye_sim ? "SÍ" : "NO",
          "ICC SIM": it.sim_icc || "",
          "Estatus Componente": it.estatus_item,
          "Ubicación / Resguardo Actual": it.ubicacion_resguardo || "",
          "Autobús Receptor": it.autobus_destino_numero || mov.autobus_destino_previsto_numero || "",
          "Base Destino": it.base_destino_final || mov.base_destino || "",
          "Sociedad Receptora": it.sociedad_destino || mov.sociedad_destino_prevista || "",
          "Traspaso Inter-Sociedad": it.es_traspaso_sociedad ? `SÍ (${it.sociedad_origen || ""} -> ${it.sociedad_destino || ""})` : "NO",
          "Carta Porte": it.carta_porte_item || mov.folio_carta_porte || "",
          "Almacén Custodia": mov.almacen_resguardo_clave || "",
          "Recibió en Almacén": mov.recibido_almacen_por || "",
          Solicitó: solicitante,
          Autorizó: autorizador,
          "Ejecutó Retiro": ejecutor,
          "Fecha Retiro": invmovFormatearFecha(mov.fecha_retiro),
          "Instaló en Destino": instalador,
          "Fecha Instalación": invmovFormatearFecha(it.fecha_instalacion),
        })
      }
    }
    if (filas.length === 0) return
    const cols = Object.keys(filas[0])
    const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`
    const csv = [cols.map(esc).join(","), ...filas.map((f) => cols.map((c) => esc(f[c])).join(","))].join("\r\n")
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `relacion_donante_receptor_equipos_${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const pills = [
    { id: "todos", label: `Todos (${(movimientos || []).length})` },
    { id: "por_autorizar", label: `Por Autorizar (${(movimientos || []).filter((m) => m.estatus === "Pendiente por Autorizar").length})` },
    { id: "por_retirar", label: `Por Desmontar (${(movimientos || []).filter((m) => m.estatus === "Autorizado · Pendiente Retiro").length})` },
    { id: "en_transito", label: `En Tránsito (${(movimientos || []).filter((m) => m.estatus === "En Tránsito").length})` },
    { id: "en_resguardo", label: `En Resguardo (${(movimientos || []).filter((m) => m.estatus === "En Resguardo").length})` },
    { id: "completados", label: `Instalados / Completados (${(movimientos || []).filter((m) => m.estatus === "Completado").length})` },
    { id: "inter_sociedad", label: "⚠️ Traspasos entre Sociedades" },
    { id: "pendiente_reposicion", label: "🔧 Donantes Pendientes de Reposición" },
  ]

  return (0, U.jsxs)("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      (0, U.jsxs)("div", {
        className: "invmov-filter-bar",
        children: [
          (0, U.jsxs)("div", {
            style: { display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center", justifyContent: "space-between" },
            children: [
              (0, U.jsx)("input", {
                type: "text",
                value: busqueda,
                onChange: (e) => setBusqueda(e.target.value),
                placeholder: "Buscar por autobús donante, autobús receptor, folio, serie, ICC, carta porte o motivo…",
                className: "invmov-input",
                style: { maxWidth: "34rem" },
              }),
              (0, U.jsx)("button", {
                type: "button",
                disabled: movimientosFiltrados.length === 0,
                onClick: exportarRelacionDonanteReceptorCsv,
                className: "invmov-btn invmov-btn-navy",
                children: "Exportar Relación Donante → Receptor (CSV)",
              }),
            ],
          }),
          (0, U.jsx)("div", {
            className: "invmov-pill-row",
            children: pills.map((p) => (0, U.jsx)("button", {
              key: p.id,
              type: "button",
              onClick: () => setFiltroPill(p.id),
              className: `invmov-filter-pill ${filtroPill === p.id ? "is-active" : ""}`,
              children: p.label,
            })),
          }),
        ],
      }),

      movimientosFiltrados.length === 0
        ? (0, U.jsx)("div", {
            className: "invmov-card",
            style: { textAlign: "center", padding: "2.2rem", color: "#64748b", fontSize: "0.88rem" },
            children: "No hay movimientos registrados para el filtro seleccionado.",
          })
        : movimientosFiltrados.map((mov) => {
            const its = itemsPorMov.get(mov.id) || []
            const itemsDisponiblesCustodia = its.filter((i) => ["En Tránsito", "En Resguardo Base", "En Resguardo Almacén"].includes(i.estatus_item))
            const solicitante = usuariosMap.get(mov.solicitante_id)?.Empleado || "—"
            const autorizador = usuariosMap.get(mov.autorizador_id)?.Empleado || null

            return (0, U.jsxs)("div", {
              key: mov.id,
              className: "invmov-card",
              children: [
                (0, U.jsxs)("div", {
                  style: { display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem" },
                  children: [
                    (0, U.jsxs)("div", {
                      style: { display: "flex", flexDirection: "column", gap: "0.25rem" },
                      children: [
                        (0, U.jsxs)("div", {
                          style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" },
                          children: [
                            (0, U.jsx)("span", { className: "tabular", style: { fontWeight: 800, fontSize: "0.94rem" }, children: mov.folio }),
                            (0, U.jsx)("span", { className: "invmov-status-pill", style: invmovEstiloEstatus(mov.estatus), children: mov.estatus }),
                            mov.requiere_reposicion && !mov.reposicion_atendida && (0, U.jsx)("span", { className: "invmov-badge-reposicion", children: `🔧 Unidad ${mov.autobus_origen_numero} pendiente de reposición` }),
                            its.some((i) => i.es_traspaso_sociedad) && (0, U.jsx)("span", { className: "invmov-badge-sociedad", children: "⚠️ Traspaso inter-sociedad" }),
                          ],
                        }),
                        (0, U.jsxs)("p", {
                          style: { fontSize: "0.86rem", color: "#0f172a" },
                          children: [
                            (0, U.jsx)("strong", { children: `Donante: Unidad ${mov.autobus_origen_numero}` }),
                            ` (Base ${mov.base_origen} · Soc. ${mov.sociedad_origen || "—"})  →  `,
                            (0, U.jsx)("strong", { children: invmovEtiquetaTipoDestino(mov.tipo_destino) }),
                            mov.almacen_resguardo_clave ? ` (${mov.almacen_resguardo_clave})` : "",
                            mov.base_destino ? ` (Base ${mov.base_destino})` : "",
                            mov.folio_carta_porte ? ` · Carta Porte: ${mov.folio_carta_porte}` : "",
                          ],
                        }),
                        (0, U.jsx)("p", {
                          style: { fontSize: "0.79rem", color: "#475569" },
                          children: `${mov.motivo} — ${mov.detalle_motivo}`,
                        }),
                      ],
                    }),

                    // Acciones del movimiento
                    (0, U.jsxs)("div", {
                      style: { display: "flex", flexWrap: "wrap", gap: "0.45rem" },
                      children: [
                        mov.estatus === "Pendiente por Autorizar" && esJefaturaRol && (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => onAbrirDictamen(mov, its),
                          className: "invmov-btn invmov-btn-teal invmov-btn-xs",
                          children: "Autorizar / Rechazar",
                        }),
                        mov.estatus === "Autorizado · Pendiente Retiro" && (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => onAbrirRetiro(mov, its),
                          className: "invmov-btn invmov-btn-navy invmov-btn-xs",
                          children: "Confirmar Desmontaje Físico",
                        }),
                        itemsDisponiblesCustodia.length > 0 && (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => onAbrirProcesarCustodia(itemsDisponiblesCustodia, mov.autobus_destino_previsto_id),
                          className: "invmov-btn invmov-btn-teal invmov-btn-xs",
                          children: mov.estatus === "En Tránsito" ? "Confirmar Recepción / Instalar" : "Asignar / Instalar en Autobús…",
                        }),
                        mov.requiere_reposicion && !mov.reposicion_atendida && (esJefaturaRol || esCoordinador) && (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => onMarcarReposicionAtendida(mov),
                          className: "invmov-btn invmov-btn-amber invmov-btn-xs",
                          children: "Marcar Reposición Atendida",
                        }),
                        mov.foto_acuse_almacen_url && (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => onVerFoto(`Acuse Almacén · ${mov.folio}`, mov.foto_acuse_almacen_url),
                          className: "invmov-btn invmov-btn-xs",
                          children: "Ver Acuse Almacén",
                        }),
                        mov.foto_retiro_url && (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => onVerFoto(`Evidencia Retiro · ${mov.folio}`, mov.foto_retiro_url),
                          className: "invmov-btn invmov-btn-xs",
                          children: "Ver Foto Retiro",
                        }),
                      ],
                    }),
                  ],
                }),

                // Tabla compacta de componentes del movimiento
                (0, U.jsx)("div", {
                  className: "invmov-table-wrap",
                  children: (0, U.jsxs)("table", {
                    className: "invmov-table",
                    children: [
                      (0, U.jsx)("thead", {
                        children: (0, U.jsxs)("tr", {
                          children: [
                            (0, U.jsx)("th", { children: "Componente / Sistema" }),
                            (0, U.jsx)("th", { children: "Serie / SIM" }),
                            (0, U.jsx)("th", { children: "Estatus Pieza" }),
                            (0, U.jsx)("th", { children: "Autobús Receptor / Ubicación" }),
                            (0, U.jsx)("th", { children: "Acción Pieza" }),
                          ],
                        }),
                      }),
                      (0, U.jsx)("tbody", {
                        children: its.map((it) => (0, U.jsxs)("tr", {
                          key: it.id,
                          children: [
                            (0, U.jsx)("td", { style: { fontWeight: 600 }, children: it.componente_nombre }),
                            (0, U.jsxs)("td", {
                              className: "tabular",
                              children: [
                                it.numero_serie ? `Serie: ${it.numero_serie}` : "Sin serie",
                                it.incluye_sim && it.sim_icc ? (0, U.jsx)("div", { style: { fontSize: "0.73rem", color: "#0f766e" }, children: `SIM: ${it.sim_icc}` }) : null,
                              ],
                            }),
                            (0, U.jsx)("td", {
                              children: (0, U.jsx)("span", { className: "invmov-status-pill", style: invmovEstiloEstatus(it.estatus_item), children: it.estatus_item }),
                            }),
                            (0, U.jsxs)("td", {
                              children: [
                                it.autobus_destino_numero
                                  ? (0, U.jsxs)("div", {
                                      children: [
                                        (0, U.jsx)("strong", { className: "tabular", children: `Unidad ${it.autobus_destino_numero}` }),
                                        ` (${it.base_destino_final || "—"} · Soc. ${it.sociedad_destino || "—"})`,
                                        it.es_traspaso_sociedad && (0, U.jsx)("div", { style: { marginTop: "0.2rem" }, children: (0, U.jsx)("span", { className: "invmov-badge-sociedad", children: `⚠️ Cedido de ${it.sociedad_origen} a ${it.sociedad_destino}` }) }),
                                      ],
                                    })
                                  : (it.ubicacion_resguardo || "—"),
                                it.fecha_instalacion && (0, U.jsx)("div", { style: { fontSize: "0.73rem", color: "#64748b" }, children: `Instalado: ${invmovFormatearFecha(it.fecha_instalacion)}` }),
                              ],
                            }),
                            (0, U.jsx)("td", {
                              children: ["En Tránsito", "En Resguardo Base", "En Resguardo Almacén"].includes(it.estatus_item)
                                ? (0, U.jsx)("button", {
                                    type: "button",
                                    onClick: () => onAbrirProcesarCustodia([it], it.autobus_destino_id || mov.autobus_destino_previsto_id),
                                    className: "invmov-btn invmov-btn-xs",
                                    children: "Instalar / Mover…",
                                  })
                                : "—",
                            }),
                          ],
                        })),
                      }),
                    ],
                  }),
                }),

                (0, U.jsxs)("div", {
                  style: { display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.75rem", color: "#64748b" },
                  children: [
                    (0, U.jsx)("span", { children: `Registrado: ${invmovFormatearFecha(mov.created_at)} por ${solicitante}` }),
                    autorizador && (0, U.jsx)("span", { children: `Autorizó: ${autorizador} (${invmovFormatearFecha(mov.fecha_autorizacion)})` }),
                    mov.recibido_almacen_por && (0, U.jsx)("span", { children: `Recibió en Almacén ${mov.almacen_resguardo_clave}: ${mov.recibido_almacen_por}` }),
                    mov.comentario_autorizador && (0, U.jsx)("span", { style: { color: "#0f766e", fontWeight: 600 }, children: `Nota: ${mov.comentario_autorizador}` }),
                  ],
                }),
              ],
            })
          }),
    ],
  })
}

// ============================================================================
// SUB-VISTA 3: Bolsa Viva de Equipos en Resguardo (Base / Almacén / Tránsito)
// ============================================================================
function SubvistaBolsaResguardo({ itemsMovimiento, movimientosMap, onAbrirProcesarCustodia, onVerFoto }) {
  const [filtroUbicacion, setFiltroUbicacion] = S.useState("todos")
  const [busqueda, setBusqueda] = S.useState("")
  const [seleccionIds, setSeleccionIds] = S.useState([])

  const disponibles = S.useMemo(() => {
    const q = inventarioNormalizarTexto(busqueda)
    return (itemsMovimiento || [])
      .filter((it) => ["En Resguardo Base", "En Resguardo Almacén", "En Tránsito"].includes(it.estatus_item))
      .filter((it) => {
        if (filtroUbicacion === "almacen" && it.estatus_item !== "En Resguardo Almacén") return false
        if (filtroUbicacion === "base" && it.estatus_item !== "En Resguardo Base") return false
        if (filtroUbicacion === "transito" && it.estatus_item !== "En Tránsito") return false
        if (!q) return true
        const mov = movimientosMap.get(it.movimiento_id)
        return inventarioNormalizarTexto(`${it.componente_nombre} ${it.numero_serie || ""} ${it.sim_icc || ""} ${it.autobus_origen_numero} ${it.ubicacion_resguardo || ""} ${mov?.folio || ""} ${mov?.recibido_almacen_por || ""}`).includes(q)
      })
  }, [itemsMovimiento, movimientosMap, filtroUbicacion, busqueda])

  const itemsSeleccionados = disponibles.filter((it) => seleccionIds.includes(it.id))

  function toggleItem(id) {
    setSeleccionIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  return (0, U.jsxs)("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      (0, U.jsxs)("div", {
        className: "invmov-filter-bar",
        children: [
          (0, U.jsxs)("div", {
            style: { display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center", justifyContent: "space-between" },
            children: [
              (0, U.jsx)("input", {
                type: "text",
                value: busqueda,
                onChange: (e) => setBusqueda(e.target.value),
                placeholder: "Buscar componente disponible por nombre, serie, ICC, autobús origen o almacén…",
                className: "invmov-input",
                style: { maxWidth: "32rem" },
              }),
              itemsSeleccionados.length > 0 && (0, U.jsx)("button", {
                type: "button",
                onClick: () => {
                  onAbrirProcesarCustodia(itemsSeleccionados, null)
                  setSeleccionIds([])
                },
                className: "invmov-btn invmov-btn-teal",
                children: `Asignar / Instalar ${itemsSeleccionados.length} seleccionado${itemsSeleccionados.length === 1 ? "" : "s"}…`,
              }),
            ],
          }),
          (0, U.jsxs)("div", {
            className: "invmov-pill-row",
            children: [
              { id: "todos", label: "Todo disponible" },
              { id: "almacen", label: "En Resguardo Almacén" },
              { id: "base", label: "En Resguardo Base" },
              { id: "transito", label: "En Tránsito (Por recibir)" },
            ].map((p) => (0, U.jsx)("button", {
              key: p.id,
              type: "button",
              onClick: () => setFiltroUbicacion(p.id),
              className: `invmov-filter-pill ${filtroUbicacion === p.id ? "is-active" : ""}`,
              children: p.label,
            })),
          }),
        ],
      }),

      (0, U.jsx)("div", {
        className: "invmov-table-wrap",
        children: (0, U.jsxs)("table", {
          className: "invmov-table",
          children: [
            (0, U.jsx)("thead", {
              children: (0, U.jsxs)("tr", {
                children: [
                  (0, U.jsx)("th", { style: { width: "2.2rem" }, children: "" }),
                  (0, U.jsx)("th", { children: "Componente Recuperado" }),
                  (0, U.jsx)("th", { children: "Serie / SIM" }),
                  (0, U.jsx)("th", { children: "Proveniente de (Donante)" }),
                  (0, U.jsx)("th", { children: "Custodia Actual" }),
                  (0, U.jsx)("th", { children: "Folio / Acuse" }),
                  (0, U.jsx)("th", { children: "Acción" }),
                ],
              }),
            }),
            (0, U.jsx)("tbody", {
              children: disponibles.length === 0
                ? (0, U.jsx)("tr", {
                    children: (0, U.jsx)("td", { colSpan: 7, style: { textAlign: "center", padding: "2.2rem", color: "#64748b" }, children: "No hay equipos recuperados pendientes en resguardo o tránsito." }),
                  })
                : disponibles.map((it) => {
                    const mov = movimientosMap.get(it.movimiento_id)
                    return (0, U.jsxs)("tr", {
                      key: it.id,
                      children: [
                        (0, U.jsx)("td", {
                          children: (0, U.jsx)("input", {
                            type: "checkbox",
                            checked: seleccionIds.includes(it.id),
                            onChange: () => toggleItem(it.id),
                          }),
                        }),
                        (0, U.jsx)("td", { style: { fontWeight: 700 }, children: it.componente_nombre }),
                        (0, U.jsxs)("td", {
                          className: "tabular",
                          children: [
                            it.numero_serie || "Sin serie",
                            it.incluye_sim && it.sim_icc ? (0, U.jsx)("div", { style: { fontSize: "0.73rem", color: "#0f766e" }, children: `SIM: ${it.sim_icc}` }) : null,
                          ],
                        }),
                        (0, U.jsxs)("td", {
                          children: [
                            (0, U.jsx)("strong", { className: "tabular", children: `Unidad ${it.autobus_origen_numero}` }),
                            (0, U.jsx)("div", { style: { fontSize: "0.75rem", color: "#64748b" }, children: `Base ${it.base_origen} · Soc. ${it.sociedad_origen || "—"}` }),
                          ],
                        }),
                        (0, U.jsxs)("td", {
                          children: [
                            (0, U.jsx)("span", { className: "invmov-status-pill", style: invmovEstiloEstatus(it.estatus_item), children: it.ubicacion_resguardo || it.estatus_item }),
                            it.carta_porte_item && (0, U.jsx)("div", { style: { fontSize: "0.74rem", color: "#475569", marginTop: "0.2rem" }, children: `Carta Porte: ${it.carta_porte_item}` }),
                          ],
                        }),
                        (0, U.jsxs)("td", {
                          children: [
                            (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 600 }, children: mov?.folio || "—" }),
                            mov?.recibido_almacen_por && (0, U.jsx)("div", { style: { fontSize: "0.74rem", color: "#64748b" }, children: `Recibió: ${mov.recibido_almacen_por}` }),
                            mov?.foto_acuse_almacen_url && (0, U.jsx)("button", {
                              type: "button",
                              onClick: () => onVerFoto(`Acuse Almacén · ${mov.folio}`, mov.foto_acuse_almacen_url),
                              style: { fontSize: "0.73rem", color: "#0f9e8e", fontWeight: 700, background: "none", border: "none", cursor: "pointer", padding: 0, marginTop: "0.15rem" },
                              children: "Ver foto acuse →",
                            }),
                          ],
                        }),
                        (0, U.jsx)("td", {
                          children: (0, U.jsx)("button", {
                            type: "button",
                            onClick: () => onAbrirProcesarCustodia([it], it.autobus_destino_id || mov?.autobus_destino_previsto_id || null),
                            className: "invmov-btn invmov-btn-teal invmov-btn-xs",
                            children: "Instalar en Autobús…",
                          }),
                        }),
                      ],
                    })
                  }),
            }),
          ],
        }),
      }),
    ],
  })
}
