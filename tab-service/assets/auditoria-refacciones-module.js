function audrefInyectarEstilos() {
  if (typeof document === "undefined") return
  let style = document.getElementById("auditoria-refacciones-styles")
  if (!style) {
    style = document.createElement("style")
    style.id = "auditoria-refacciones-styles"
    document.head.appendChild(style)
  }
  style.textContent = `
    .audref-backdrop {
      position: fixed;
      inset: 0;
      z-index: 65;
      background: rgba(11, 18, 32, 0.62);
      backdrop-filter: blur(2px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .audref-dialog {
      width: min(96vw, 74rem);
      height: min(92vh, 54rem);
      background: var(--color-card);
      border: 1px solid var(--color-border);
      border-radius: 1.05rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.42);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      color: var(--color-text);
    }
    .audref-header {
      background: var(--color-navy);
      color: #ffffff;
      padding: 1.15rem 1.5rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-shrink: 0;
    }
    .audref-title {
      font-family: var(--font-display);
      font-size: 1.18rem;
      font-weight: 700;
      margin: 0;
      line-height: 1.25;
    }
    .audref-subtitle {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.74);
      margin: 0.25rem 0 0 0;
      line-height: 1.4;
    }
    .audref-topbar {
      padding: 0.95rem 1.5rem;
      background: #f8fafc;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
      flex-shrink: 0;
    }
    .audref-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 0.3rem;
      padding: 0.28rem;
      border-radius: 0.75rem;
      background: #e2e8f0;
    }
    .audref-tab {
      border: none;
      background: transparent;
      color: #475569;
      font-size: 0.83rem;
      font-weight: 600;
      padding: 0.52rem 1rem;
      border-radius: 0.55rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .audref-tab:hover {
      color: var(--color-text);
    }
    .audref-tab.is-active {
      background: var(--color-navy);
      color: #ffffff;
      box-shadow: 0 1px 3px rgba(11, 18, 32, 0.2);
    }
    .audref-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.35rem;
      height: 1.35rem;
      padding: 0 0.4rem;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 700;
    }
    .audref-body {
      flex: 1 1 auto;
      overflow-y: auto;
      padding: 1.35rem 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }
    .audref-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      min-height: 2.4rem;
      padding: 0.5rem 0.95rem;
      border-radius: 0.6rem;
      font-size: 0.82rem;
      font-weight: 600;
      border: 1px solid var(--color-border);
      background: #ffffff;
      color: var(--color-text);
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .audref-btn:hover:not(:disabled) {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }
    .audref-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .audref-btn-sm {
      min-height: 1.95rem;
      padding: 0.3rem 0.68rem;
      font-size: 0.76rem;
      border-radius: 0.5rem;
    }
    .audref-btn-danger {
      background: #dc2626;
      border-color: #dc2626;
      color: #ffffff;
    }
    .audref-btn-danger:hover:not(:disabled) {
      background: #b91c1c;
      border-color: #b91c1c;
    }
    .audref-btn-teal {
      background: var(--color-teal);
      border-color: var(--color-teal);
      color: #ffffff;
    }
    .audref-btn-teal:hover:not(:disabled) {
      background: #0c8779;
      border-color: #0c8779;
    }
    .audref-btn-navy {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: #ffffff;
    }
    .audref-btn-navy:hover:not(:disabled) {
      background: var(--color-navy-light);
    }
    .audref-filters {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 0.85rem;
      background: #f8fafc;
      border: 1px solid var(--color-border);
      border-radius: 0.85rem;
      padding: 1rem 1.15rem;
    }
    .audref-input,
    .audref-select {
      width: 100%;
      min-height: 2.45rem;
      padding: 0.5rem 0.8rem;
      border-radius: 0.55rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
      font-size: 0.84rem;
      color: var(--color-text);
      outline: none;
    }
    .audref-input:focus,
    .audref-select:focus {
      border-color: var(--color-teal);
      box-shadow: 0 0 0 3px rgba(15, 158, 142, 0.14);
    }
    .audref-table-wrap {
      border: 1px solid var(--color-border);
      border-radius: 0.85rem;
      overflow-x: auto;
      background: #ffffff;
    }
    .audref-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      min-width: 820px;
    }
    .audref-table th {
      padding: 0.82rem 1rem;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
      background: #f8fafc;
      border-bottom: 1px solid var(--color-border);
      white-space: nowrap;
    }
    .audref-table td {
      padding: 0.88rem 1rem;
      font-size: 0.83rem;
      line-height: 1.42;
      border-bottom: 1px solid var(--color-border);
      vertical-align: top;
    }
    .audref-table tbody tr:last-child td {
      border-bottom: none;
    }
    .audref-table tbody tr:hover {
      background: #fafbfd;
    }
    .audref-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.24rem 0.65rem;
      border-radius: 9999px;
      font-size: 0.74rem;
      font-weight: 600;
      white-space: nowrap;
    }
    .audref-reserva-card {
      border: 1px solid var(--color-border);
      border-radius: 0.9rem;
      background: #ffffff;
      overflow: hidden;
    }
    .audref-reserva-head {
      padding: 1rem 1.2rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem 1.25rem;
      background: #f8fafc;
      cursor: pointer;
    }
    .audref-progress {
      width: 100%;
      height: 0.48rem;
      border-radius: 9999px;
      background: #e2e8f0;
      overflow: hidden;
      display: flex;
    }
    .audref-timeline {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      position: relative;
    }
    .audref-step {
      display: flex;
      align-items: flex-start;
      gap: 0.9rem;
      padding: 0.82rem 1rem;
      border-radius: 0.78rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
    }
    .audref-step.is-done {
      border-color: rgba(15, 158, 142, 0.35);
      background: #f7fdfc;
    }
    .audref-step.is-stuck {
      border-color: #dc2626;
      background: #fef2f2;
    }
    .audref-step.is-pending {
      opacity: 0.62;
      background: #f8fafc;
    }
    .audref-dot {
      width: 1.7rem;
      height: 1.7rem;
      border-radius: 9999px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      flex-shrink: 0;
      margin-top: 0.1rem;
    }
    .audref-alert-strip {
      background: #fef2f2;
      border: 1.5px solid #ef4444;
      border-radius: 0.95rem;
      padding: 0.9rem 1.15rem;
      margin-bottom: 1rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem 1rem;
    }
    .audref-trigger-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      border: 1px solid var(--color-teal);
      background: var(--color-teal);
      color: #ffffff;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 2px 6px rgba(15, 158, 142, 0.22);
      transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .audref-trigger-btn:hover {
      background: #0c8779;
      border-color: #0c8779;
      box-shadow: 0 4px 10px rgba(15, 158, 142, 0.3);
    }
    .audref-trigger-badge {
      display: inline-flex;
      align-items: center;
      border-radius: 9999px;
      padding: 0.1rem 0.52rem;
      font-size: 0.7rem;
      font-weight: 700;
      line-height: 1.2;
      background: #ffffff;
      color: #b91c1c;
      box-shadow: 0 1px 2px rgba(11, 18, 32, 0.14);
    }
  `
}

function audrefFechaHora(iso) {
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

function audrefFormatearDuracionHoras(horasNum) {
  const h = Number(horasNum ?? 0)
  if (!Number.isFinite(h) || h < 0) return "—"
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} min`
  if (h < 24) return `${h.toFixed(1)} h`
  const dias = Math.floor(h / 24)
  const resto = Math.round(h % 24)
  return resto > 0 ? `${dias} d ${resto} h` : `${dias} d`
}

function audrefHorasEntre(isoInicio, isoFin) {
  if (!isoInicio || !isoFin) return null
  const a = new Date(isoInicio).getTime()
  const b = new Date(isoFin).getTime()
  if (Number.isNaN(a) || Number.isNaN(b) || b < a) return null
  return (b - a) / 3600000
}

function audrefConstruirTextoReclamo(items, tituloEncabezado = null) {
  if (!items || items.length === 0) return ""
  const porReserva = new Map()
  for (const it of items) {
    const clave = `${it.numero_reserva || "SIN-RESERVA"} (${it.sociedad || "-"})`
    if (!porReserva.has(clave)) {
      porReserva.set(clave, {
        reserva: it.numero_reserva || "SIN RESERVA",
        sociedad: it.sociedad || "-",
        totalReserva: it.total_reserva ?? null,
        enviadosReserva: it.enviados_reserva ?? null,
        items: [],
      })
    }
    porReserva.get(clave).items.push(it)
  }

  const lineas = [
    tituloEncabezado || `⚠️ *RECLAMO DE MATERIAL EXTRAÍDO DE ALMACÉN SIN ENVIAR (${items.length} pza${items.length > 1 ? "s" : ""})*`,
    `Fecha de corte: ${audrefFechaHora(new Date().toISOString())}`,
    "",
  ]

  for (const g of porReserva.values()) {
    const contexto = g.totalReserva !== null
      ? ` — Enviados: ${g.enviadosReserva} de ${g.totalReserva}`
      : ""
    lineas.push(`📦 *Reserva ${g.reserva} · Sociedad ${g.sociedad}*${contexto}`)
    for (const m of g.items) {
      const claveMat = m.clave_material ? ` [${m.clave_material}]` : ""
      const extInfo = m.extraido_en
        ? `Extraído: ${audrefFechaHora(m.extraido_en)}${m.extraido_por ? ` por ${m.extraido_por}` : ""}`
        : `Estatus: ${m.estado}`
      lineas.push(
        `  • ${m.folio} | Unidad ${m.autobus_numero} (Base ${m.base}) | ${m.componente_nombre || "Componente"}${claveMat} | ${extInfo}`
      )
    }
    lineas.push("")
  }

  lineas.push("Favor de confirmar envío inmediato y compartir número de carta porte.")
  return lineas.join("\n")
}

// Sub-componente: Línea de tiempo de las 8 etapas de un material
function AudrefLineaTiempoMaterial({ solicitudId, onCerrarDetalle = null }) {
  const [datos, setDatos] = S.useState(null)
  const [cargando, setCargando] = S.useState(true)
  const [error, setError] = S.useState("")

  S.useEffect(() => {
    if (!solicitudId) return
    audrefInyectarEstilos()
    let activo = true
    setCargando(true)
    setError("")
    H.rpc("fn_detalle_ciclo_refaccion", { p_solicitud_id: solicitudId })
      .then(({ data, error: err }) => {
        if (!activo) return
        if (err) setError(err.message || "No se pudo consultar el ciclo del material.")
        else setDatos(data)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })
    return () => { activo = false }
  }, [solicitudId])

  if (cargando) {
    return (0, U.jsx)("div", {
      style: { padding: "1.5rem", textAlign: "center", fontSize: "0.85rem", color: "var(--color-text-muted)" },
      children: "Reconstruyendo ciclo completo y bitácora del material…",
    })
  }

  if (error) {
    return (0, U.jsx)("div", {
      style: { padding: "0.9rem 1rem", borderRadius: "0.7rem", background: "var(--color-danger-bg)", color: "var(--color-danger)", fontSize: "0.83rem" },
      children: error,
    })
  }

  const f = datos?.ficha
  const eventos = datos?.eventos ?? []
  if (!f) return null

  const detenidoEnExtraccion = f.estado === "Preparando Envío"
  const detenidoSinExtraer = f.estado === "En Proceso de Extracción"
  const horasSinEnviar = f.extraido_en
    ? (Date.now() - new Date(f.extraido_en).getTime()) / 3600000
    : null

  const etapas = [
    {
      num: 1,
      titulo: "Solicitud registrada en Base",
      completada: Boolean(f.created_at),
      fecha: f.created_at,
      responsable: f.tecnico_nombre || "Solicitante",
      detalle: `Unidad ${f.autobus_numero} · Base ${f.base} · Serie dañada: ${f.serie_danada || "—"}`,
      deltaHoras: null,
    },
    {
      num: 2,
      titulo: "Validación de Coordinador",
      completada: Boolean(f.coordinador_fecha) || ["Pendiente por Autorizar", "Autorizada", "En Proceso de Extracción", "Preparando Envío", "En Ruta al Solicitante", "Recibido en Base", "Pendiente de Confirmar Instalación", "Cerrada"].includes(f.estado),
      fecha: f.coordinador_fecha || (f.estado !== "Pendiente por Confirmar" ? f.created_at : null),
      responsable: f.coordinador_nombre || (f.estado !== "Pendiente por Confirmar" ? "Paso directo / Sin coordinador" : "Pendiente"),
      detalle: `Urgencia: ${f.urgencia || "Ordinaria"}${f.coordinador_nota ? ` · Nota: ${f.coordinador_nota}` : ""}`,
      deltaHoras: audrefHorasEntre(f.created_at, f.coordinador_fecha),
    },
    {
      num: 3,
      titulo: "Autorización de Jefatura",
      completada: Boolean(f.autorizador_fecha),
      fecha: f.autorizador_fecha,
      responsable: f.autorizador_nombre || (f.estado === "Rechazada" ? "Rechazada" : "Pendiente"),
      detalle: f.autorizador_nota ? `Nota: ${f.autorizador_nota}` : "Aprobación para gestión de almacén",
      deltaHoras: audrefHorasEntre(f.coordinador_fecha || f.created_at, f.autorizador_fecha),
    },
    {
      num: 4,
      titulo: "Asignación de Número de Reserva",
      completada: Boolean(f.numero_reserva || f.reserva_asignada_en),
      bloqueadaAqui: detenidoSinExtraer,
      fecha: f.reserva_asignada_en,
      responsable: f.reserva_asignada_por || "Gestor de Almacén",
      detalle: f.numero_reserva
        ? `Reserva #${f.numero_reserva} · Sociedad ${f.sociedad}${detenidoSinExtraer ? " — ⚠️ Pendiente de extraer de almacén" : ""}`
        : "Sin número de reserva asignado aún",
      deltaHoras: audrefHorasEntre(f.autorizador_fecha, f.reserva_asignada_en),
    },
    {
      num: 5,
      titulo: "Extracción Física del Almacén",
      completada: Boolean(f.extraido_en) || ["Preparando Envío", "En Ruta al Solicitante", "Recibido en Base", "Pendiente de Confirmar Instalación", "Cerrada"].includes(f.estado),
      bloqueadaAqui: detenidoEnExtraccion,
      fecha: f.extraido_en,
      responsable: f.extraido_por || "Gestor de Almacén",
      detalle: detenidoEnExtraccion
        ? `🚨 EXTRAÍDO PERO NO ENVIADO — Lleva ${audrefFormatearDuracionHoras(horasSinEnviar)} detenido en almacén tras su extracción`
        : f.extraido_en
          ? "Material retirado físicamente de estantería"
          : "Aún no extraído",
      deltaHoras: audrefHorasEntre(f.reserva_asignada_en, f.extraido_en),
    },
    {
      num: 6,
      titulo: "Envío / Carta Porte a Base",
      completada: Boolean(f.envio_fecha_salida || f.envio_carta_porte),
      fecha: f.envio_fecha_salida,
      responsable: f.enviado_por || "Almacén / Logística",
      detalle: f.envio_carta_porte
        ? `Carta Porte: ${f.envio_carta_porte} (${f.envio_origen || "—"} → ${f.envio_destino || f.base})`
        : "Pendiente de despacho",
      deltaHoras: audrefHorasEntre(f.extraido_en, f.envio_fecha_salida),
    },
    {
      num: 7,
      titulo: "Recepción Confirmada en Base",
      completada: Boolean(f.recepcion_confirmada_en),
      fecha: f.recepcion_confirmada_en,
      responsable: f.recibido_por || `Personal Base ${f.base}`,
      detalle: f.serie_recibida ? `Serie recibida: ${f.serie_recibida}` : "Acuse de llegada a taller/base",
      deltaHoras: audrefHorasEntre(f.envio_fecha_salida, f.recepcion_confirmada_en),
    },
    {
      num: 8,
      titulo: "Instalación y Cierre Doble Firma",
      completada: f.estado === "Cerrada" || Boolean(f.destino_final),
      fecha: f.coordinador_confirma_fecha || f.tecnico_confirma_fecha,
      responsable: `Técnico: ${f.tecnico_confirma ? "Confirmó" : "Pendiente"} · Coordinador: ${f.coordinador_confirma ? "Confirmó" : "Pendiente"}`,
      detalle: f.destino_final ? `Destino final: ${f.destino_final}` : "Pendiente de cierre final",
      deltaHoras: audrefHorasEntre(f.recepcion_confirmada_en, f.coordinador_confirma_fecha || f.tecnico_confirma_fecha),
    },
  ]

  return (0, U.jsxs)("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      // Encabezado resumen del folio
      (0, U.jsxs)("div", {
        style: {
          background: "#f8fafc",
          border: "1px solid var(--color-border)",
          borderRadius: "0.85rem",
          padding: "1rem 1.2rem",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
        },
        children: [
          (0, U.jsxs)("div", {
            children: [
              (0, U.jsxs)("div", {
                style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.55rem" },
                children: [
                  (0, U.jsx)("span", { className: "tabular", style: { fontWeight: 700, fontSize: "1rem" }, children: f.folio }),
                  (0, U.jsx)("span", { className: "audref-pill", style: { background: "#e2e8f0", color: "#0f172a" }, children: `Unidad ${f.autobus_numero} · Base ${f.base}` }),
                  f.numero_reserva && (0, U.jsx)("span", { className: "audref-pill tabular", style: { background: "#dbeafe", color: "#1d4ed8" }, children: `Reserva ${f.numero_reserva} (${f.sociedad})` }),
                  (0, U.jsx)(pG, { estado: f.estado }),
                ],
              }),
              (0, U.jsxs)("p", {
                style: { margin: "0.35rem 0 0 0", fontSize: "0.84rem", color: "#334155", fontWeight: 600 },
                children: [
                  f.componente_nombre || "Componente",
                  f.clave_material ? ` (${f.clave_material})` : "",
                  ` — Falla: ${f.falla || "—"}`,
                ],
              }),
            ],
          }),
          onCerrarDetalle && (0, U.jsx)("button", {
            type: "button",
            onClick: onCerrarDetalle,
            className: "audref-btn audref-btn-sm",
            children: "← Volver al listado",
          }),
        ],
      }),

      // Línea de tiempo de 8 pasos
      (0, U.jsx)("div", {
        className: "audref-timeline",
        children: etapas.map((et) => {
          const clase = et.bloqueadaAqui
            ? "is-stuck"
            : et.completada
              ? "is-done"
              : "is-pending"
          const dotStyle = et.bloqueadaAqui
            ? { background: "#dc2626", color: "#ffffff" }
            : et.completada
              ? { background: "var(--color-teal)", color: "#ffffff" }
              : { background: "#e2e8f0", color: "#64748b" }

          return (0, U.jsxs)("div", {
            className: `audref-step ${clase}`,
            children: [
              (0, U.jsx)("div", { className: "audref-dot", style: dotStyle, children: et.num }),
              (0, U.jsxs)("div", {
                style: { flex: "1 1 auto", minWidth: 0 },
                children: [
                  (0, U.jsxs)("div", {
                    style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" },
                    children: [
                      (0, U.jsx)("strong", {
                        style: { fontSize: "0.86rem", color: et.bloqueadaAqui ? "#991b1b" : "var(--color-text)" },
                        children: et.titulo,
                      }),
                      (0, U.jsxs)("div", {
                        style: { display: "flex", alignItems: "center", gap: "0.45rem" },
                        children: [
                          et.deltaHoras !== null && (0, U.jsx)("span", {
                            className: "audref-pill tabular",
                            style: { background: "#f1f5f9", color: "#475569" },
                            children: `+${audrefFormatearDuracionHoras(et.deltaHoras)}`,
                          }),
                          (0, U.jsx)("span", {
                            className: "tabular",
                            style: { fontSize: "0.78rem", color: "var(--color-text-muted)", fontWeight: 600 },
                            children: audrefFechaHora(et.fecha),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsx)("div", {
                    style: { fontSize: "0.8rem", color: et.bloqueadaAqui ? "#b91c1c" : "#334155", fontWeight: et.bloqueadaAqui ? 700 : 500, marginTop: "0.2rem" },
                    children: et.detalle,
                  }),
                  (0, U.jsx)("div", {
                    style: { fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.15rem" },
                    children: `Actor: ${et.responsable}`,
                  }),
                ],
              }),
            ],
          }, et.num)
        }),
      }),

      // Bitácora cruda auditable (incluye reversiones)
      eventos.length > 0 && (0, U.jsxs)("div", {
        style: { border: "1px solid var(--color-border)", borderRadius: "0.8rem", padding: "0.95rem 1.1rem", background: "#ffffff" },
        children: [
          (0, U.jsx)("p", {
            style: { margin: "0 0 0.6rem 0", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", color: "#475569" },
            children: `Bitácora auditable de movimientos (${eventos.length} eventos registrados)`,
          }),
          (0, U.jsx)("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.4rem" },
            children: eventos.map((ev) => (0, U.jsxs)("div", {
              style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.5rem", fontSize: "0.78rem", paddingBottom: "0.38rem", borderBottom: "1px dashed #e2e8f0" },
              children: [
                (0, U.jsxs)("span", {
                  children: [
                    (0, U.jsx)("strong", { children: `${ev.de || "Inicio"} → ${ev.a || "—"}` }),
                    ev.usuario ? ` · por ${ev.usuario}` : "",
                  ],
                }),
                (0, U.jsx)("span", { className: "tabular", style: { color: "var(--color-text-muted)" }, children: audrefFechaHora(ev.fecha) }),
              ],
            }, ev.id)),
          }),
        ],
      }),
    ],
  })
}

// Modal Principal: Auditoría de Almacén y Ciclo de Materiales
function ModalAuditoriaRefacciones({ abierto, pestanaInicial = "extraidos", onCerrar }) {
  const [pestana, setPestana] = S.useState(pestanaInicial)
  const [extraidos, setExtraidos] = S.useState([])
  const [reservas, setReservas] = S.useState([])
  const [materialesCiclo, setMaterialesCiclo] = S.useState([])
  const [cargando, setCargando] = S.useState(false)
  const [error, setError] = S.useState("")
  const [avisoCopiado, setAvisoCopiado] = S.useState("")

  // Filtros en Extraídos sin Enviar
  const [filtroSociedad, setFiltroSociedad] = S.useState("")
  const [filtroBase, setFiltroBase] = S.useState("")
  const [filtroTexto, setFiltroTexto] = S.useState("")

  // Reservas expandidas
  const [reservaExpandida, setReservaExpandida] = S.useState("")

  // Buscador de Ciclo de Vida
  const [busquedaCiclo, setBusquedaCiclo] = S.useState("")
  const [solicitudDetalleId, setSolicitudDetalleId] = S.useState(null)

  const consultarDatos = S.useCallback(async (terminoCiclo = "") => {
    setCargando(true)
    setError("")
    try {
      const { data, error: err } = await H.rpc("fn_auditoria_almacen_refacciones", {
        p_busqueda: terminoCiclo.trim() || null,
      })
      if (err) throw err
      const ext = data?.extraidos_sin_enviar ?? []
      const res = data?.reservas_incompletas ?? []
      const cic = data?.materiales_ciclo ?? []
      setExtraidos(ext)
      setReservas(res)
      setMaterialesCiclo(cic)
      if (res.length > 0 && !reservaExpandida) {
        setReservaExpandida(`${res[0].numero_reserva}_${res[0].sociedad}`)
      }
    } catch (err) {
      setError(err?.message || "Error al cargar la auditoría de almacén.")
    } finally {
      setCargando(false)
    }
  }, [reservaExpandida])

  S.useEffect(() => {
    if (!abierto) return
    audrefInyectarEstilos()
    setPestana(pestanaInicial)
    setSolicitudDetalleId(null)
    setAvisoCopiado("")
    consultarDatos("")
  }, [abierto, pestanaInicial])

  S.useEffect(() => {
    if (!abierto) return undefined
    const onKey = (e) => { if (e.key === "Escape") onCerrar() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [abierto, onCerrar])

  const sociedadesDisponibles = S.useMemo(
    () => Array.from(new Set(extraidos.map((x) => x.sociedad).filter(Boolean))).sort(),
    [extraidos]
  )
  const basesDisponibles = S.useMemo(
    () => Array.from(new Set(extraidos.map((x) => x.base).filter(Boolean))).sort(),
    [extraidos]
  )

  const extraidosFiltrados = S.useMemo(() => {
    const q = filtroTexto.trim().toLowerCase()
    return extraidos.filter((it) => {
      if (filtroSociedad && it.sociedad !== filtroSociedad) return false
      if (filtroBase && it.base !== filtroBase) return false
      if (q) {
        const str = `${it.folio} ${it.numero_reserva ?? ""} ${it.autobus_numero} ${it.componente_nombre ?? ""} ${it.clave_material ?? ""} ${it.extraido_por ?? ""}`.toLowerCase()
        if (!str.includes(q)) return false
      }
      return true
    })
  }, [extraidos, filtroSociedad, filtroBase, filtroTexto])

  if (!abierto) return null

  async function copiarAlPortapapeles(texto, etiqueta) {
    try {
      await navigator.clipboard.writeText(texto)
      setAvisoCopiado(etiqueta || "Texto de reclamo copiado al portapapeles.")
      setTimeout(() => setAvisoCopiado(""), 4000)
    } catch {
      setError("No se pudo copiar automáticamente; selecciona y copia manualmente.")
    }
  }

  function exportarReclamoCsv() {
    if (extraidosFiltrados.length === 0) return
    const cols = ["Reserva", "Sociedad", "Total_Reserva", "Enviados_Reserva", "Extraidos_Sin_Enviar", "Folio", "Autobus", "Base_Destino", "Componente", "Clave_Material", "Extraido_Por", "Fecha_Extraccion", "Horas_Detenido"]
    const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`
    const rows = extraidosFiltrados.map((m) => [
      m.numero_reserva || "",
      m.sociedad || "",
      m.total_reserva,
      m.enviados_reserva,
      m.extraidos_sin_enviar_reserva,
      m.folio,
      m.autobus_numero,
      m.base,
      m.componente_nombre || "",
      m.clave_material || "",
      m.extraido_por || "",
      audrefFechaHora(m.extraido_en),
      m.horas_detenido ?? "",
    ])
    const csv = [cols, ...rows].map((r) => r.map(esc).join(",")).join("\r\n")
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `reclamo_almacen_sin_enviar_${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (0, U.jsx)("div", {
    className: "audref-backdrop",
    onClick: (e) => { if (e.target === e.currentTarget) onCerrar() },
    children: (0, U.jsxs)("div", {
      className: "audref-dialog",
      children: [
        // Encabezado
        (0, U.jsxs)("div", {
          className: "audref-header",
          children: [
            (0, U.jsxs)("div", {
              children: [
                (0, U.jsxs)("div", {
                  style: { display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" },
                  children: [
                    (0, U.jsx)("h3", { className: "audref-title", children: "Auditoría de Almacén y Ciclo de Materiales" }),
                    (0, U.jsx)("span", {
                      className: "audref-pill",
                      style: { background: "rgba(15, 158, 142, 0.25)", color: "#5eead4", border: "1px solid rgba(94, 234, 212, 0.35)" },
                      children: "Control Jefatura / Gerencia",
                    }),
                  ],
                }),
                (0, U.jsx)("p", {
                  className: "audref-subtitle",
                  children: "Detecta piezas extraídas de almacén que no fueron enviadas, reservas surtidas parcialmente y consulta la trazabilidad completa por folio.",
                }),
              ],
            }),
            (0, U.jsxs)("div", {
              style: { display: "flex", alignItems: "center", gap: "0.6rem" },
              children: [
                (0, U.jsx)("button", {
                  type: "button",
                  onClick: () => consultarDatos(busquedaCiclo),
                  disabled: cargando,
                  className: "audref-btn audref-btn-sm",
                  children: cargando ? "Actualizando…" : "Actualizar",
                }),
                (0, U.jsx)("button", {
                  type: "button",
                  onClick: onCerrar,
                  className: "audref-btn audref-btn-sm",
                  children: "Cerrar ✕",
                }),
              ],
            }),
          ],
        }),

        // Barra de Pestañas + Acciones rápidas
        (0, U.jsxs)("div", {
          className: "audref-topbar",
          children: [
            (0, U.jsxs)("div", {
              className: "audref-tabs",
              children: [
                (0, U.jsxs)("button", {
                  type: "button",
                  onClick: () => { setPestana("extraidos"); setSolicitudDetalleId(null) },
                  className: `audref-tab ${pestana === "extraidos" ? "is-active" : ""}`,
                  children: [
                    "Extraídos sin Enviar",
                    (0, U.jsx)("span", {
                      className: "audref-count",
                      style: extraidos.length > 0
                        ? { background: "#dc2626", color: "#ffffff" }
                        : { background: "#cbd5e1", color: "#334155" },
                      children: extraidos.length,
                    }),
                  ],
                }),
                (0, U.jsxs)("button", {
                  type: "button",
                  onClick: () => { setPestana("reservas"); setSolicitudDetalleId(null) },
                  className: `audref-tab ${pestana === "reservas" ? "is-active" : ""}`,
                  children: [
                    "Reservas Parciales / Pendientes",
                    (0, U.jsx)("span", {
                      className: "audref-count",
                      style: { background: "#d97706", color: "#ffffff" },
                      children: reservas.length,
                    }),
                  ],
                }),
                (0, U.jsx)("button", {
                  type: "button",
                  onClick: () => setPestana("ciclo"),
                  className: `audref-tab ${pestana === "ciclo" ? "is-active" : ""}`,
                  children: "Ciclo Completo por Material",
                }),
              ],
            }),

            pestana === "extraidos" && extraidosFiltrados.length > 0 && (0, U.jsxs)("div", {
              style: { display: "flex", flexWrap: "wrap", gap: "0.55rem" },
              children: [
                (0, U.jsx)("button", {
                  type: "button",
                  onClick: () => copiarAlPortapapeles(audrefConstruirTextoReclamo(extraidosFiltrados), "Reclamo copiado listo para pegar en WhatsApp o Correo."),
                  className: "audref-btn audref-btn-danger",
                  children: "📋 Copiar Reclamo (WhatsApp / Correo)",
                }),
                (0, U.jsx)("button", {
                  type: "button",
                  onClick: exportarReclamoCsv,
                  className: "audref-btn",
                  children: "Exportar CSV",
                }),
              ],
            }),
          ],
        }),

        // Cuerpo principal con scroll
        (0, U.jsxs)("div", {
          className: "audref-body",
          children: [
            error && (0, U.jsx)("div", {
              style: { padding: "0.85rem 1.1rem", borderRadius: "0.75rem", background: "var(--color-danger-bg)", color: "var(--color-danger)", fontSize: "0.84rem", fontWeight: 600 },
              children: error,
            }),

            avisoCopiado && (0, U.jsx)("div", {
              style: { padding: "0.85rem 1.1rem", borderRadius: "0.75rem", background: "var(--color-teal-bg)", color: "#085c52", fontSize: "0.84rem", fontWeight: 600 },
              children: `✓ ${avisoCopiado}`,
            }),

            // Si el usuario abrió el detalle paso a paso de un folio desde cualquier pestaña
            solicitudDetalleId
              ? (0, U.jsx)(AudrefLineaTiempoMaterial, {
                solicitudId: solicitudDetalleId,
                onCerrarDetalle: () => setSolicitudDetalleId(null),
              })
              : pestana === "extraidos"
                ? (0, U.jsxs)(U.Fragment, {
                  children: [
                    (0, U.jsxs)("div", {
                      className: "audref-filters",
                      children: [
                        (0, U.jsxs)("select", {
                          value: filtroSociedad,
                          onChange: (e) => setFiltroSociedad(e.target.value),
                          className: "audref-select",
                          children: [
                            (0, U.jsx)("option", { value: "", children: "Todas las sociedades" }),
                            ...sociedadesDisponibles.map((s) => (0, U.jsx)("option", { value: s, children: `Sociedad ${s}` }, s)),
                          ],
                        }),
                        (0, U.jsxs)("select", {
                          value: filtroBase,
                          onChange: (e) => setFiltroBase(e.target.value),
                          className: "audref-select",
                          children: [
                            (0, U.jsx)("option", { value: "", children: "Todas las bases destino" }),
                            ...basesDisponibles.map((b) => (0, U.jsx)("option", { value: b, children: `Base ${b}` }, b)),
                          ],
                        }),
                        (0, U.jsx)("input", {
                          type: "text",
                          value: filtroTexto,
                          onChange: (e) => setFiltroTexto(e.target.value),
                          placeholder: "Filtrar por reserva, folio, unidad, componente o gestor…",
                          className: "audref-input tabular",
                        }),
                      ],
                    }),

                    (0, U.jsx)("div", {
                      className: "audref-table-wrap",
                      children: (0, U.jsxs)("table", {
                        className: "audref-table",
                        children: [
                          (0, U.jsx)("thead", {
                            children: (0, U.jsxs)("tr", {
                              children: [
                                (0, U.jsx)("th", { children: "Reserva / Estado de Grupo" }),
                                (0, U.jsx)("th", { children: "Folio / Unidad / Base" }),
                                (0, U.jsx)("th", { children: "Material / Clave" }),
                                (0, U.jsx)("th", { children: "Quién lo Sacó de Almacén" }),
                                (0, U.jsx)("th", { children: "Detenido" }),
                                (0, U.jsx)("th", { children: "Acciones" }),
                              ],
                            }),
                          }),
                          (0, U.jsx)("tbody", {
                            children: cargando
                              ? (0, U.jsx)("tr", { children: (0, U.jsx)("td", { colSpan: 6, style: { textAlign: "center", padding: "2.5rem" }, children: "Auditando movimientos de almacén…" }) })
                              : extraidosFiltrados.length === 0
                                ? (0, U.jsx)("tr", {
                                  children: (0, U.jsx)("td", {
                                    colSpan: 6,
                                    style: { textAlign: "center", padding: "2.5rem", color: "var(--color-text-muted)" },
                                    children: "Excelente: No hay materiales extraídos sin enviar en este momento.",
                                  }),
                                })
                                : extraidosFiltrados.map((m) => (0, U.jsxs)("tr", {
                                  children: [
                                    (0, U.jsxs)("td", {
                                      children: [
                                        (0, U.jsx)("div", {
                                          className: "tabular",
                                          style: { fontWeight: 700, fontSize: "0.88rem" },
                                          children: `Reserva ${m.numero_reserva || "S/N"} · ${m.sociedad}`,
                                        }),
                                        (0, U.jsx)("div", {
                                          style: { fontSize: "0.75rem", color: m.enviados_reserva > 0 ? "#b91c1c" : "#92400e", fontWeight: 600, marginTop: "0.2rem" },
                                          children: m.enviados_reserva > 0
                                            ? `Envío parcial: mandaron ${m.enviados_reserva} de ${m.total_reserva}`
                                            : `0 enviados de ${m.total_reserva} en la reserva`,
                                        }),
                                      ],
                                    }),
                                    (0, U.jsxs)("td", {
                                      children: [
                                        (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700 }, children: m.folio }),
                                        (0, U.jsx)("div", {
                                          className: "tabular",
                                          style: { fontSize: "0.77rem", color: "var(--color-text-muted)" },
                                          children: `Unidad ${m.autobus_numero} → Base ${m.base}`,
                                        }),
                                      ],
                                    }),
                                    (0, U.jsxs)("td", {
                                      children: [
                                        (0, U.jsx)("div", { style: { fontWeight: 600 }, children: m.componente_nombre || "—" }),
                                        m.clave_material && (0, U.jsx)("div", {
                                          className: "tabular",
                                          style: { fontSize: "0.75rem", color: "var(--color-text-muted)" },
                                          children: `Clave: ${m.clave_material}`,
                                        }),
                                      ],
                                    }),
                                    (0, U.jsxs)("td", {
                                      children: [
                                        (0, U.jsx)("div", { style: { fontWeight: 600 }, children: m.extraido_por || "Gestor de Almacén" }),
                                        (0, U.jsx)("div", {
                                          className: "tabular",
                                          style: { fontSize: "0.76rem", color: "var(--color-text-muted)" },
                                          children: audrefFechaHora(m.extraido_en),
                                        }),
                                      ],
                                    }),
                                    (0, U.jsx)("td", {
                                      style: { whiteSpace: "nowrap" },
                                      children: (0, U.jsx)("span", {
                                        className: "audref-pill tabular",
                                        style: Number(m.horas_detenido) >= 24
                                          ? { background: "#fee2e2", color: "#991b1b" }
                                          : { background: "#fef3c7", color: "#92400e" },
                                        children: `${audrefFormatearDuracionHoras(m.horas_detenido)} sin enviar`,
                                      }),
                                    }),
                                    (0, U.jsx)("td", {
                                      style: { whiteSpace: "nowrap" },
                                      children: (0, U.jsxs)("div", {
                                        style: { display: "flex", gap: "0.4rem" },
                                        children: [
                                          (0, U.jsx)("button", {
                                            type: "button",
                                            onClick: () => setSolicitudDetalleId(m.id),
                                            className: "audref-btn audref-btn-sm audref-btn-navy",
                                            children: "Ver Ciclo",
                                          }),
                                          (0, U.jsx)("button", {
                                            type: "button",
                                            onClick: () => copiarAlPortapapeles(audrefConstruirTextoReclamo([m]), `Reclamo de ${m.folio} copiado.`),
                                            className: "audref-btn audref-btn-sm",
                                            title: "Copiar reclamo de esta pieza",
                                            children: "📋 Reclamar",
                                          }),
                                        ],
                                      }),
                                    }),
                                  ],
                                }, m.id)),
                          }),
                        ],
                      }),
                    }),
                  ],
                })
                : pestana === "reservas"
                  ? (0, U.jsxs)("div", {
                    style: { display: "flex", flexDirection: "column", gap: "0.9rem" },
                    children: [
                      reservas.length === 0
                        ? (0, U.jsx)("p", { style: { textAlign: "center", padding: "2rem", color: "var(--color-text-muted)" }, children: "No hay reservas con materiales pendientes de extraer o enviar." })
                        : reservas.map((r) => {
                          const key = `${r.numero_reserva}_${r.sociedad}`
                          const abiertoCard = reservaExpandida === key
                          const pctEnv = Math.round((r.enviados / r.total_materiales) * 100)
                          const pctExt = Math.round((r.extraidos_sin_enviar / r.total_materiales) * 100)
                          const pctPend = Math.max(0, 100 - pctEnv - pctExt)
                          const materialesReclamo = (r.materiales || [])
                            .filter((m) => m.estado === "Preparando Envío" || m.estado === "En Proceso de Extracción")
                            .map((m) => ({
                              ...m,
                              numero_reserva: r.numero_reserva,
                              sociedad: r.sociedad,
                              total_reserva: r.total_materiales,
                              enviados_reserva: r.enviados,
                            }))

                          return (0, U.jsxs)("div", {
                            className: "audref-reserva-card",
                            children: [
                              (0, U.jsxs)("div", {
                                className: "audref-reserva-head",
                                onClick: () => setReservaExpandida(abiertoCard ? "" : key),
                                children: [
                                  (0, U.jsxs)("div", {
                                    style: { flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "0.45rem" },
                                    children: [
                                      (0, U.jsxs)("div", {
                                        style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.55rem" },
                                        children: [
                                          (0, U.jsx)("strong", { className: "tabular", style: { fontSize: "0.98rem" }, children: `Reserva ${r.numero_reserva}` }),
                                          (0, U.jsx)("span", { className: "audref-pill", style: { background: "#e2e8f0", color: "#1e293b" }, children: `Sociedad ${r.sociedad}` }),
                                          r.enviados > 0 && (r.extraidos_sin_enviar > 0 || r.sin_extraer > 0) && (0, U.jsx)("span", {
                                            className: "audref-pill",
                                            style: { background: "#fee2e2", color: "#991b1b" },
                                            children: "⚠️ ENVÍO PARCIAL / INCOMPLETO",
                                          }),
                                        ],
                                      }),
                                      (0, U.jsxs)("div", {
                                        style: { display: "flex", flexWrap: "wrap", gap: "0.85rem", fontSize: "0.8rem" },
                                        children: [
                                          (0, U.jsx)("span", { style: { fontWeight: 600 }, children: `Total: ${r.total_materiales}` }),
                                          (0, U.jsx)("span", { style: { color: "#0f766e", fontWeight: 700 }, children: `✓ Enviados: ${r.enviados}` }),
                                          (0, U.jsx)("span", {
                                            style: { color: r.extraidos_sin_enviar > 0 ? "#dc2626" : "#64748b", fontWeight: 700 },
                                            children: `🚨 Extraídos SIN enviar: ${r.extraidos_sin_enviar}`,
                                          }),
                                          (0, U.jsx)("span", {
                                            style: { color: r.sin_extraer > 0 ? "#d97706" : "#64748b", fontWeight: 600 },
                                            children: `⏳ Sin extraer aún: ${r.sin_extraer}`,
                                          }),
                                        ],
                                      }),
                                      (0, U.jsxs)("div", {
                                        className: "audref-progress",
                                        children: [
                                          pctEnv > 0 && (0, U.jsx)("div", { style: { width: `${pctEnv}%`, background: "#0f9e8e" } }),
                                          pctExt > 0 && (0, U.jsx)("div", { style: { width: `${pctExt}%`, background: "#dc2626" } }),
                                          pctPend > 0 && (0, U.jsx)("div", { style: { width: `${pctPend}%`, background: "#f59e0b" } }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, U.jsxs)("div", {
                                    style: { display: "flex", alignItems: "center", gap: "0.55rem" },
                                    onClick: (e) => e.stopPropagation(),
                                    children: [
                                      materialesReclamo.length > 0 && (0, U.jsx)("button", {
                                        type: "button",
                                        onClick: () => copiarAlPortapapeles(
                                          audrefConstruirTextoReclamo(
                                            materialesReclamo,
                                            `⚠️ *RECLAMO DE RESERVA INCOMPLETA #${r.numero_reserva} (${r.sociedad}) — Faltan ${materialesReclamo.length} de ${r.total_materiales} materiales por enviar*`
                                          ),
                                          `Reclamo de la reserva ${r.numero_reserva} copiado.`
                                        ),
                                        className: "audref-btn audref-btn-sm audref-btn-danger",
                                        children: "📋 Reclamar faltantes",
                                      }),
                                      (0, U.jsx)("button", {
                                        type: "button",
                                        onClick: () => setReservaExpandida(abiertoCard ? "" : key),
                                        className: "audref-btn audref-btn-sm",
                                        children: abiertoCard ? "Ocultar ▲" : "Desglosar ▼",
                                      }),
                                    ],
                                  }),
                                ],
                              }),

                              abiertoCard && (0, U.jsx)("div", {
                                style: { borderTop: "1px solid var(--color-border)" },
                                children: (0, U.jsxs)("table", {
                                  className: "audref-table",
                                  children: [
                                    (0, U.jsx)("thead", {
                                      children: (0, U.jsxs)("tr", {
                                        children: [
                                          (0, U.jsx)("th", { children: "Folio / Unidad / Base" }),
                                          (0, U.jsx)("th", { children: "Componente / Clave" }),
                                          (0, U.jsx)("th", { children: "Estatus Actual" }),
                                          (0, U.jsx)("th", { children: "Trazabilidad Almacén / Envío" }),
                                          (0, U.jsx)("th", { children: "Ciclo" }),
                                        ],
                                      }),
                                    }),
                                    (0, U.jsx)("tbody", {
                                      children: (r.materiales || []).map((m) => (0, U.jsxs)("tr", {
                                        style: m.estado === "Preparando Envío"
                                          ? { background: "#fef2f2" }
                                          : m.estado === "En Proceso de Extracción"
                                            ? { background: "#fffbeb" }
                                            : undefined,
                                        children: [
                                          (0, U.jsxs)("td", {
                                            children: [
                                              (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700 }, children: m.folio }),
                                              (0, U.jsx)("div", { className: "tabular", style: { fontSize: "0.76rem", color: "var(--color-text-muted)" }, children: `Bus ${m.autobus_numero} · Base ${m.base}` }),
                                            ],
                                          }),
                                          (0, U.jsxs)("td", {
                                            children: [
                                              (0, U.jsx)("div", { style: { fontWeight: 600 }, children: m.componente_nombre || "—" }),
                                              m.clave_material && (0, U.jsx)("div", { className: "tabular", style: { fontSize: "0.75rem", color: "var(--color-text-muted)" }, children: m.clave_material }),
                                            ],
                                          }),
                                          (0, U.jsx)("td", { children: (0, U.jsx)(pG, { estado: m.estado }) }),
                                          (0, U.jsx)("td", {
                                            style: { fontSize: "0.79rem" },
                                            children: m.estado === "Preparando Envío"
                                              ? (0, U.jsx)("span", { style: { color: "#b91c1c", fontWeight: 700 }, children: `🚨 Extraído el ${audrefFechaHora(m.extraido_en)}${m.extraido_por ? ` por ${m.extraido_por}` : ""} — NO ENVIADO` })
                                              : m.estado === "En Proceso de Extracción"
                                                ? (0, U.jsx)("span", { style: { color: "#92400e", fontWeight: 600 }, children: `⏳ Con reserva desde ${audrefFechaHora(m.reserva_en)} — Sin extraer de almacén` })
                                                : (0, U.jsx)("span", { style: { color: "#0f766e" }, children: `✓ Carta Porte: ${m.envio_carta_porte || "—"} (${audrefFechaHora(m.envio_fecha_salida)})` }),
                                          }),
                                          (0, U.jsx)("td", {
                                            children: (0, U.jsx)("button", {
                                              type: "button",
                                              onClick: () => setSolicitudDetalleId(m.id),
                                              className: "audref-btn audref-btn-sm",
                                              children: "Ver Ciclo",
                                            }),
                                          }),
                                        ],
                                      }, m.id)),
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }, key)
                        }),
                    ],
                  })
                  : (0, U.jsxs)(U.Fragment, {
                    children: [
                      // Pestaña 3: Buscador de Ciclo Completo por Material
                      (0, U.jsxs)("form", {
                        onSubmit: (e) => {
                          e.preventDefault()
                          consultarDatos(busquedaCiclo)
                        },
                        style: { display: "flex", gap: "0.65rem", flexWrap: "wrap" },
                        children: [
                          (0, U.jsx)("input", {
                            type: "text",
                            value: busquedaCiclo,
                            onChange: (e) => setBusquedaCiclo(e.target.value),
                            placeholder: "Busca por Folio (REF-2026-...), Reserva (435971), Autobús, Base, Componente o Carta Porte…",
                            className: "audref-input tabular",
                            style: { flex: "1 1 320px" },
                          }),
                          (0, U.jsx)("button", {
                            type: "submit",
                            disabled: cargando,
                            className: "audref-btn audref-btn-navy",
                            children: cargando ? "Buscando…" : "Buscar Material",
                          }),
                          busquedaCiclo && (0, U.jsx)("button", {
                            type: "button",
                            onClick: () => {
                              setBusquedaCiclo("")
                              consultarDatos("")
                            },
                            className: "audref-btn",
                            children: "Limpiar",
                          }),
                        ],
                      }),

                      (0, U.jsx)("div", {
                        className: "audref-table-wrap",
                        children: (0, U.jsxs)("table", {
                          className: "audref-table",
                          children: [
                            (0, U.jsx)("thead", {
                              children: (0, U.jsxs)("tr", {
                                children: [
                                  (0, U.jsx)("th", { children: "Folio / Unidad / Base" }),
                                  (0, U.jsx)("th", { children: "Componente" }),
                                  (0, U.jsx)("th", { children: "Reserva" }),
                                  (0, U.jsx)("th", { children: "Hitos Clave (Solicitud → Extracción → Envío)" }),
                                  (0, U.jsx)("th", { children: "Estado Actual" }),
                                  (0, U.jsx)("th", { children: "Detalle" }),
                                ],
                              }),
                            }),
                            (0, U.jsx)("tbody", {
                              children: materialesCiclo.length === 0
                                ? (0, U.jsx)("tr", { children: (0, U.jsx)("td", { colSpan: 6, style: { textAlign: "center", padding: "2.5rem", color: "var(--color-text-muted)" }, children: "Sin materiales que coincidan con la búsqueda." }) })
                                : materialesCiclo.map((c) => (0, U.jsxs)("tr", {
                                  children: [
                                    (0, U.jsxs)("td", {
                                      children: [
                                        (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700 }, children: c.folio }),
                                        (0, U.jsx)("div", { className: "tabular", style: { fontSize: "0.76rem", color: "var(--color-text-muted)" }, children: `Bus ${c.autobus_numero} · ${c.base}` }),
                                      ],
                                    }),
                                    (0, U.jsxs)("td", {
                                      children: [
                                        (0, U.jsx)("div", { style: { fontWeight: 600 }, children: c.componente_nombre || "—" }),
                                        c.clave_material && (0, U.jsx)("div", { className: "tabular", style: { fontSize: "0.75rem", color: "var(--color-text-muted)" }, children: c.clave_material }),
                                      ],
                                    }),
                                    (0, U.jsx)("td", {
                                      className: "tabular",
                                      children: c.numero_reserva ? `${c.numero_reserva} (${c.sociedad})` : "—",
                                    }),
                                    (0, U.jsxs)("td", {
                                      style: { fontSize: "0.77rem", lineHeight: 1.45 },
                                      children: [
                                        (0, U.jsx)("div", { children: `1. Solicitado: ${audrefFechaHora(c.created_at)}` }),
                                        c.extraido_en && (0, U.jsx)("div", {
                                          style: { color: c.estado === "Preparando Envío" ? "#dc2626" : "#334155", fontWeight: c.estado === "Preparando Envío" ? 700 : 400 },
                                          children: `2. Extraído: ${audrefFechaHora(c.extraido_en)}${c.extraido_por ? ` (${c.extraido_por})` : ""}`,
                                        }),
                                        c.envio_fecha_salida && (0, U.jsx)("div", {
                                          style: { color: "#0f766e" },
                                          children: `3. Enviado: ${audrefFechaHora(c.envio_fecha_salida)} · Guía ${c.envio_carta_porte || "—"}`,
                                        }),
                                      ],
                                    }),
                                    (0, U.jsx)("td", { children: (0, U.jsx)(pG, { estado: c.estado }) }),
                                    (0, U.jsx)("td", {
                                      children: (0, U.jsx)("button", {
                                        type: "button",
                                        onClick: () => setSolicitudDetalleId(c.id),
                                        className: "audref-btn audref-btn-sm audref-btn-teal",
                                        children: "Ver 8 etapas",
                                      }),
                                    }),
                                  ],
                                }, c.id)),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
          ],
        }),
      ],
    }),
  })
}

// Botón en el encabezado de Refacciones (exclusivo Jefe / Gerente)
function BotonAuditoriaRefacciones() {
  const [abierto, setAbierto] = S.useState(false)
  const [conteoRetenidos, setConteoRetenidos] = S.useState(0)

  S.useEffect(() => {
    audrefInyectarEstilos()
    let vigente = true
    H.from("solicitudes_refaccion")
      .select("id", { count: "exact", head: true })
      .eq("estado", "Preparando Envío")
      .then(({ count }) => {
        if (vigente && typeof count === "number") setConteoRetenidos(count)
      })
      .catch(() => { })
    return () => { vigente = false }
  }, [abierto])

  return (0, U.jsxs)(S.Fragment, {
    children: [
      (0, U.jsxs)("button", {
        type: "button",
        onClick: () => setAbierto(true),
        className: "audref-trigger-btn",
        title: "Ver materiales extraídos de almacén sin enviar, reservas incompletas y ciclo de cada material",
        children: [
          (0, U.jsxs)("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: [
              (0, U.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
              (0, U.jsx)("polyline", { points: "12 7 12 12 15.5 14" }),
            ],
          }),
          (0, U.jsx)("span", { children: "Auditoría Almacén / Ciclo" }),
        ],
      }),
      (0, U.jsx)(ModalAuditoriaRefacciones, {
        abierto,
        pestanaInicial: conteoRetenidos > 0 ? "extraidos" : "reservas",
        onCerrar: () => setAbierto(false),
      }),
    ],
  })
}

// Franja de alerta directa en la pestaña Refacciones para Jefe / Gerente cuando hay piezas sacadas sin enviar
function BannerAlertaExtraidosSinEnviar() {
  const [resumen, setResumen] = S.useState({ piezas: 0, reservas: 0 })
  const [modalAbierto, setModalAbierto] = S.useState(false)

  S.useEffect(() => {
    audrefInyectarEstilos()
    let vigente = true
    H.from("solicitudes_refaccion")
      .select("id, numero_reserva")
      .eq("estado", "Preparando Envío")
      .then(({ data }) => {
        if (!vigente || !data) return
        const resSet = new Set(data.map((x) => (x.numero_reserva || "").trim()).filter(Boolean))
        setResumen({ piezas: data.length, reservas: resSet.size })
      })
      .catch(() => { })
    return () => { vigente = false }
  }, [modalAbierto])

  if (resumen.piezas === 0) return null

  return (0, U.jsxs)(S.Fragment, {
    children: [
      (0, U.jsxs)("div", {
        className: "audref-alert-strip",
        children: [
          (0, U.jsxs)("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.18rem" },
            children: [
              (0, U.jsx)("strong", {
                style: { fontSize: "0.88rem", color: "#991b1b" },
                children: `Hay ${resumen.piezas} componente${resumen.piezas === 1 ? "" : "s"} YA EXTRAÍDO${resumen.piezas === 1 ? "" : "S"} ${resumen.reservas > 0 ? ` de ${resumen.reservas} reserva${resumen.reservas === 1 ? "" : "s"}` : ""} SIN ENVIAR`,
              }),
              (0, U.jsx)("span", {
                style: { fontSize: "0.79rem", color: "#7f1d1d" },
                children: "Fueron marcados como sacados de almacén («Preparando Envío») pero aún no tienen carta porte ni salida registrada.",
              }),
            ],
          }),
          (0, U.jsx)("button", {
            type: "button",
            onClick: () => setModalAbierto(true),
            className: "audref-btn audref-btn-danger",
            children: "Ver faltantes y generar reclamo →",
          }),
        ],
      }),
      (0, U.jsx)(ModalAuditoriaRefacciones, {
        abierto: modalAbierto,
        pestanaInicial: "extraidos",
        onCerrar: () => setModalAbierto(false),
      }),
    ],
  })
}

// Bloque plegable dentro del detalle individual /tecnico/refacciones/:id para Jefe / Gerente
function BloqueCicloIndividualRefaccion({ solicitudId }) {
  const [mostrar, setMostrar] = S.useState(false)

  return (0, U.jsxs)("div", {
    style: { marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--color-border)" },
    children: [
      (0, U.jsx)("button", {
        type: "button",
        onClick: () => setMostrar((v) => !v),
        className: "audref-btn",
        style: { width: "100%" },
        children: mostrar
          ? "Ocultar ciclo de vida y bitácora del material ▲"
          : "⏱️ Ver ciclo completo, tiempos y quién extrajo / envió este material ▼",
      }),
      mostrar && (0, U.jsx)("div", {
        style: { marginTop: "0.9rem" },
        children: (0, U.jsx)(AudrefLineaTiempoMaterial, { solicitudId }),
      }),
    ],
  })
}
