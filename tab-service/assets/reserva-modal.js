const LISTA_ESTADOS_RESERVA = [
  "Autorizada",
  "Pendiente por Autorizar",
  "Pendiente por Confirmar",
  "En Proceso de Extracción",
  "Preparando Envío",
  "En Ruta al Solicitante",
  "Recibido en Base",
  "Pendiente de Confirmar Instalación",
  "Rechazada",
  "No Procede",
  "Cerrada",
]

function resmodInyectarEstilos() {
  if (typeof document === "undefined") return
  let style = document.getElementById("reserva-modal-styles")
  if (!style) {
    style = document.createElement("style")
    style.id = "reserva-modal-styles"
    document.head.appendChild(style)
  }
  style.textContent = `
    .resmod-backdrop {
      position: fixed;
      inset: 0;
      z-index: 64;
      background: rgba(11, 18, 32, 0.62);
      backdrop-filter: blur(2px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }
    .resmod-dialog {
      width: min(95vw, 66rem);
      height: min(88vh, 51rem);
      background: var(--color-card);
      border: 1px solid var(--color-border);
      border-radius: 1.05rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.42);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      color: var(--color-text);
    }
    .resmod-header {
      background: var(--color-navy);
      color: #ffffff;
      padding: 1.15rem 1.55rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-shrink: 0;
    }
    .resmod-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.6rem;
    }
    .resmod-title {
      font-family: var(--font-display);
      font-size: 1.15rem;
      font-weight: 700;
      margin: 0;
      line-height: 1.25;
    }
    .resmod-role-badge {
      padding: 0.2rem 0.6rem;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 600;
      background: rgba(15, 158, 142, 0.24);
      color: #5eead4;
      border: 1px solid rgba(94, 234, 212, 0.35);
    }
    .resmod-subtitle {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.74);
      margin: 0.25rem 0 0 0;
      line-height: 1.4;
    }
    .resmod-close-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.15rem;
      height: 2.15rem;
      border-radius: 0.55rem;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: rgba(255, 255, 255, 0.82);
      cursor: pointer;
      transition: all 0.15s ease;
      flex-shrink: 0;
    }
    .resmod-close-btn:hover {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
    }
    .resmod-controls {
      padding: 1.15rem 1.55rem;
      background: #f8fafc;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
      flex-shrink: 0;
    }
    .resmod-search-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
    }
    .resmod-input {
      flex: 1 1 240px;
      min-height: 2.55rem;
      padding: 0.55rem 0.95rem;
      border-radius: 0.6rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
      font-size: 0.875rem;
      color: var(--color-text);
      outline: none;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .resmod-input:focus {
      border-color: var(--color-teal);
      box-shadow: 0 0 0 3px rgba(15, 158, 142, 0.14);
    }
    .resmod-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      min-height: 2.55rem;
      padding: 0.55rem 1.1rem;
      border-radius: 0.6rem;
      font-size: 0.84rem;
      font-weight: 600;
      border: 1px solid var(--color-border);
      background: #ffffff;
      color: var(--color-text);
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .resmod-btn:hover:not(:disabled) {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }
    .resmod-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }
    .resmod-btn-navy {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: #ffffff;
    }
    .resmod-btn-navy:hover:not(:disabled) {
      background: var(--color-navy-light);
      border-color: var(--color-navy-light);
    }
    .resmod-btn-danger-outline {
      background: #ffffff;
      border-color: rgba(214, 59, 59, 0.45);
      color: var(--color-danger);
      min-height: 2.25rem;
      padding: 0.45rem 0.9rem;
      font-size: 0.79rem;
    }
    .resmod-btn-danger-outline:hover:not(:disabled) {
      background: var(--color-danger-bg);
      border-color: var(--color-danger);
    }
    .resmod-recientes-label {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #64748b;
      margin: 0 0 0.4rem 0;
    }
    .resmod-chips-box {
      display: flex;
      flex-wrap: wrap;
      gap: 0.48rem;
      max-height: 5.8rem;
      overflow-y: auto;
      padding: 0.65rem 0.8rem;
      background: #ffffff;
      border: 1px solid var(--color-border);
      border-radius: 0.75rem;
    }
    .resmod-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.42rem;
      padding: 0.34rem 0.72rem;
      border-radius: 0.55rem;
      border: 1px solid var(--color-border);
      background: #f8fafc;
      color: var(--color-text);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .resmod-chip:hover {
      border-color: var(--color-teal);
      background: #f0fdfa;
    }
    .resmod-chip.is-active {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: #ffffff;
      box-shadow: 0 2px 5px rgba(11, 18, 32, 0.18);
    }
    .resmod-chip-count {
      padding: 0.1rem 0.45rem;
      border-radius: 9999px;
      font-size: 0.69rem;
      font-weight: 600;
      background: #e2e8f0;
      color: #475569;
    }
    .resmod-chip.is-active .resmod-chip-count {
      background: rgba(255, 255, 255, 0.2);
      color: #ffffff;
    }
    .resmod-alert {
      padding: 0.72rem 1rem;
      border-radius: 0.65rem;
      font-size: 0.82rem;
      font-weight: 500;
    }
    .resmod-alert-ok {
      background: var(--color-teal-bg);
      color: #085c52;
      border: 1px solid rgba(15, 158, 142, 0.32);
    }
    .resmod-alert-error {
      background: var(--color-danger-bg);
      color: #991b1b;
      border: 1px solid rgba(214, 59, 59, 0.32);
    }
    .resmod-alert-info {
      background: var(--color-amber-bg);
      color: #92400e;
      border: 1px solid rgba(201, 130, 10, 0.32);
    }
    .resmod-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 1.35rem 1.55rem;
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }
    .resmod-summary-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem 1.25rem;
      padding: 1rem 1.25rem;
      border-radius: 0.85rem;
      background: #f8fafc;
      border: 1px solid var(--color-border);
    }
    .resmod-count-pill {
      display: inline-flex;
      align-items: center;
      padding: 0.2rem 0.65rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 700;
      background: #dbeafe;
      color: #1d4ed8;
    }
    .resmod-table-wrap {
      border: 1px solid var(--color-border);
      border-radius: 0.85rem;
      overflow-x: auto;
      background: #ffffff;
    }
    .resmod-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      min-width: 720px;
    }
    .resmod-table th {
      padding: 0.85rem 1.05rem;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
      background: #f8fafc;
      border-bottom: 1px solid var(--color-border);
      white-space: nowrap;
    }
    .resmod-table td {
      padding: 0.92rem 1.05rem;
      font-size: 0.83rem;
      line-height: 1.42;
      border-bottom: 1px solid var(--color-border);
      vertical-align: middle;
    }
    .resmod-table tbody tr:last-child td {
      border-bottom: none;
    }
    .resmod-table tbody tr:hover {
      background: #fafbfd;
    }
    .resmod-select {
      width: 100%;
      max-width: 230px;
      min-height: 2.2rem;
      padding: 0.38rem 0.7rem;
      border-radius: 0.52rem;
      border: 1px solid var(--color-border);
      background: #ffffff;
      font-size: 0.8rem;
      color: var(--color-text);
      outline: none;
    }
    .resmod-select:focus {
      border-color: var(--color-teal);
    }
    .resmod-apply-btn {
      min-height: 2.1rem;
      padding: 0.38rem 0.9rem;
      border-radius: 0.52rem;
      font-size: 0.79rem;
      font-weight: 600;
      border: 1px solid var(--color-border);
      background: #f1f5f9;
      color: #94a3b8;
      cursor: not-allowed;
      transition: all 0.15s ease;
    }
    .resmod-apply-btn.is-ready {
      background: var(--color-navy);
      border-color: var(--color-navy);
      color: #ffffff;
      cursor: pointer;
    }
    .resmod-apply-btn.is-ready:hover:not(:disabled) {
      background: var(--color-navy-light);
    }
    .resmod-footer {
      padding: 0.95rem 1.55rem;
      background: #f8fafc;
      border-top: 1px solid var(--color-border);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      font-size: 0.79rem;
      color: var(--color-text-muted);
      flex-shrink: 0;
    }
  `
}

function BotonGestionReservas({ alActualizar }) {
  const [abierto, setAbierto] = S.useState(false)

  S.useEffect(() => {
    resmodInyectarEstilos()
  }, [])

  return (0, U.jsxs)(S.Fragment, {
    children: [
      (0, U.jsxs)("button", {
        type: "button",
        onClick: () => setAbierto(true),
        className: "rounded-lg bg-[var(--color-navy)] text-white text-sm font-medium px-4 py-2 hover:bg-[var(--color-navy-light)] transition-colors flex items-center gap-1.5 cursor-pointer",
        title: "Consultar números de reserva y gestionar estatus de materiales",
        children: [
          (0, U.jsx)("svg", {
            className: "w-4 h-4",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            viewBox: "0 0 24 24",
            children: (0, U.jsx)("path", {
              strokeLinecap: "round",
              strokeLinejoin: "round",
              d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
            }),
          }),
          "Consultar Reservas",
        ],
      }),
      abierto && (0, U.jsx)(ModalGestionReservas, {
        alCerrar: () => setAbierto(false),
        alActualizar,
      }),
    ],
  })
}

function ModalGestionReservas({ alCerrar, alActualizar }) {
  const [busqueda, setBusqueda] = S.useState("")
  const [reservaActual, setReservaActual] = S.useState("")
  const [materiales, setMateriales] = S.useState([])
  const [cargando, setCargando] = S.useState(false)
  const [guardandoId, setGuardandoId] = S.useState(null)
  const [mensaje, setMensaje] = S.useState(null)
  const [reservasRecientes, setReservasRecientes] = S.useState([])
  const [edicion, setEdicion] = S.useState({})

  S.useEffect(() => {
    resmodInyectarEstilos()
  }, [])

  const cargarRecientes = S.useCallback(async () => {
    try {
      const { data, error } = await H.from("solicitudes_refaccion")
        .select("numero_reserva, estado, sociedad, base, created_at")
        .not("numero_reserva", "is", null)
        .order("created_at", { ascending: false })
        .limit(300)
      if (error) throw error

      const mapa = new Map()
      for (const fila of data || []) {
        const num = fila.numero_reserva?.trim()
        if (!num) continue
        if (!mapa.has(num)) {
          mapa.set(num, {
            numero: num,
            total: 0,
            sociedad: fila.sociedad || "-",
            base: fila.base || "-",
            estados: new Set(),
          })
        }
        const item = mapa.get(num)
        item.total++
        if (fila.estado) item.estados.add(fila.estado)
      }
      setReservasRecientes(Array.from(mapa.values()))
    } catch (err) {
      console.error("Error al cargar reservas recientes:", err)
    }
  }, [])

  S.useEffect(() => {
    cargarRecientes()
  }, [cargarRecientes])

  S.useEffect(() => {
    function manejarTecla(e) {
      if (e.key === "Escape") alCerrar()
    }
    window.addEventListener("keydown", manejarTecla)
    return () => window.removeEventListener("keydown", manejarTecla)
  }, [alCerrar])

  async function ejecutarBusqueda(term) {
    const num = (term !== undefined ? term : busqueda).trim()
    if (!num) {
      setMensaje({ tipo: "error", texto: "Ingresa un número de reserva para consultar." })
      return
    }
    setCargando(true)
    setMensaje(null)
    setReservaActual(num)
    try {
      const { data, error } = await H.from("solicitudes_refaccion")
        .select(`
          id, folio, autobus_numero, sociedad, base, falla, estado, numero_reserva, created_at,
          catalogo_componentes ( nombre, clave_material )
        `)
        .eq("numero_reserva", num)
        .order("folio", { ascending: true })

      if (error) throw error

      setMateriales(data || [])
      const mapaEdicion = {}
      ;(data || []).forEach((m) => {
        mapaEdicion[m.id] = {
          nuevoEstado: m.estado,
          limpiarReserva: false,
        }
      })
      setEdicion(mapaEdicion)

      if (!data || data.length === 0) {
        setMensaje({ tipo: "info", texto: `No se encontraron materiales con el número de reserva "${num}".` })
      }
    } catch (err) {
      setMensaje({ tipo: "error", texto: "Error al consultar la reserva: " + err.message })
    } finally {
      setCargando(false)
    }
  }

  function actualizarEstadoItem(matId, estado) {
    setEdicion((prev) => {
      const prevVal = prev[matId] || {}
      const esReversion = ["Autorizada", "Pendiente por Autorizar", "Pendiente por Confirmar", "Rechazada", "No Procede"].includes(estado)
      return {
        ...prev,
        [matId]: {
          nuevoEstado: estado,
          limpiarReserva: esReversion ? true : prevVal.limpiarReserva,
        },
      }
    })
  }

  function actualizarLimpiarReservaItem(matId, valor) {
    setEdicion((prev) => ({
      ...prev,
      [matId]: {
        ...(prev[matId] || {}),
        limpiarReserva: valor,
      },
    }))
  }

  async function guardarCambioItem(mat) {
    const config = edicion[mat.id]
    if (!config) return
    const nuevoEstado = config.nuevoEstado
    const debeLimpiar = config.limpiarReserva

    if (nuevoEstado === mat.estado && !debeLimpiar) {
      setMensaje({ tipo: "info", texto: `El folio ${mat.folio} ya tiene el estatus "${mat.estado}".` })
      return
    }

    setGuardandoId(mat.id)
    setMensaje(null)
    try {
      const payload = { estado: nuevoEstado }
      if (debeLimpiar) {
        payload.numero_reserva = null
      }

      const { error } = await H.from("solicitudes_refaccion")
        .update(payload)
        .eq("id", mat.id)

      if (error) throw error

      setMensaje({
        tipo: "ok",
        texto: `Folio ${mat.folio} (Autobús ${mat.autobus_numero}) actualizado a "${nuevoEstado}"${debeLimpiar ? " y desvinculado de la reserva" : ""}.`,
      })

      if (alActualizar) alActualizar()
      await cargarRecientes()
      await ejecutarBusqueda(reservaActual)
    } catch (err) {
      setMensaje({ tipo: "error", texto: `Error al actualizar folio ${mat.folio}: ` + err.message })
    } finally {
      setGuardandoId(null)
    }
  }

  async function cancelarTodaLaReserva() {
    if (!materiales || materiales.length === 0) return
    const confirmar = window.confirm(
      `¿Deseas cancelar la reserva "${reservaActual}"?\n\n` +
      `Se revertirán los ${materiales.length} materiales a estado 'Autorizada' y se les removerá el número de reserva para que puedan volver a procesarse en Almacén.`
    )
    if (!confirmar) return

    setGuardandoId("todos")
    setMensaje(null)
    try {
      const ids = materiales.map((m) => m.id)
      const { error } = await H.from("solicitudes_refaccion")
        .update({
          estado: "Autorizada",
          numero_reserva: null,
        })
        .in("id", ids)

      if (error) throw error

      setMensaje({
        tipo: "ok",
        texto: `Reserva "${reservaActual}" cancelada exitosamente. ${materiales.length} materiales revertidos a 'Autorizada' y reserva liberada.`,
      })

      if (alActualizar) alActualizar()
      await cargarRecientes()
      await ejecutarBusqueda(reservaActual)
    } catch (err) {
      setMensaje({ tipo: "error", texto: "No se pudo cancelar la reserva completa: " + err.message })
    } finally {
      setGuardandoId(null)
    }
  }

  return (0, U.jsx)("div", {
    className: "resmod-backdrop",
    onClick: (e) => {
      if (e.target === e.currentTarget) alCerrar()
    },
    children: (0, U.jsxs)("div", {
      className: "resmod-dialog",
      children: [
        // Encabezado
        (0, U.jsxs)("div", {
          className: "resmod-header",
          children: [
            (0, U.jsxs)("div", {
              children: [
                (0, U.jsxs)("div", {
                  className: "resmod-title-row",
                  children: [
                    (0, U.jsx)("h3", { className: "resmod-title", children: "Consulta y Gestión de Reservas" }),
                    (0, U.jsx)("span", { className: "resmod-role-badge", children: "Jefe / Gerente" }),
                  ],
                }),
                (0, U.jsx)("p", {
                  className: "resmod-subtitle",
                  children: "Consulta el estatus de cada material por número de reserva y revierte manualmente sus estados si se cancela.",
                }),
              ],
            }),
            (0, U.jsx)("button", {
              type: "button",
              onClick: alCerrar,
              className: "resmod-close-btn",
              title: "Cerrar ventana",
              children: (0, U.jsx)("svg", {
                width: "18",
                height: "18",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                viewBox: "0 0 24 24",
                children: (0, U.jsx)("path", {
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  d: "M6 18L18 6M6 6l12 12",
                }),
              }),
            }),
          ],
        }),

        // Controles Superiores: Buscador + Reservas recientes + Alertas
        (0, U.jsxs)("div", {
          className: "resmod-controls",
          children: [
            (0, U.jsxs)("form", {
              onSubmit: (e) => {
                e.preventDefault()
                ejecutarBusqueda()
              },
              className: "resmod-search-row",
              children: [
                (0, U.jsx)("input", {
                  type: "text",
                  value: busqueda,
                  onChange: (e) => setBusqueda(e.target.value),
                  placeholder: "Captura o pega el número de reserva (ej. 435971)…",
                  autoFocus: true,
                  className: "resmod-input tabular",
                }),
                (0, U.jsx)("button", {
                  type: "submit",
                  disabled: cargando || !busqueda.trim(),
                  className: "resmod-btn resmod-btn-navy",
                  children: cargando ? "Buscando…" : "Buscar Reserva",
                }),
                reservaActual && (0, U.jsx)("button", {
                  type: "button",
                  onClick: () => {
                    setBusqueda("")
                    setReservaActual("")
                    setMateriales([])
                    setMensaje(null)
                  },
                  className: "resmod-btn",
                  children: "Limpiar",
                }),
              ],
            }),

            reservasRecientes.length > 0 && (0, U.jsxs)("div", {
              children: [
                (0, U.jsx)("p", { className: "resmod-recientes-label", children: "Reservas recientes registradas:" }),
                (0, U.jsx)("div", {
                  className: "resmod-chips-box",
                  children: reservasRecientes.slice(0, 15).map((r) => (
                    (0, U.jsxs)("button", {
                      key: r.numero,
                      type: "button",
                      onClick: () => {
                        setBusqueda(r.numero)
                        ejecutarBusqueda(r.numero)
                      },
                      className: `resmod-chip tabular ${reservaActual === r.numero ? "is-active" : ""}`,
                      children: [
                        (0, U.jsx)("span", { children: r.numero }),
                        (0, U.jsxs)("span", {
                          className: "resmod-chip-count",
                          children: [r.total, " mat."],
                        }),
                      ],
                    })
                  )),
                }),
              ],
            }),

            mensaje && (0, U.jsx)("div", {
              className: `resmod-alert ${
                mensaje.tipo === "ok"
                  ? "resmod-alert-ok"
                  : mensaje.tipo === "error"
                    ? "resmod-alert-error"
                    : "resmod-alert-info"
              }`,
              children: mensaje.texto,
            }),
          ],
        }),

        // Cuerpo principal con scroll
        (0, U.jsxs)("div", {
          className: "resmod-body",
          children: [
            cargando && (0, U.jsx)("div", {
              style: { padding: "3.5rem 1rem", textAlign: "center", fontSize: "0.88rem", color: "var(--color-text-muted)" },
              children: "Consultando materiales de la reserva en base de datos…",
            }),

            !cargando && !reservaActual && (0, U.jsxs)("div", {
              style: { padding: "3.5rem 1rem", textAlign: "center", color: "var(--color-text-muted)", display: "flex", flexDirection: "column", gap: "0.4rem" },
              children: [
                (0, U.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", fontWeight: 600, color: "var(--color-text)" }, children: "Selecciona una reserva reciente o ingresa un número arriba para consultar sus materiales." }),
                (0, U.jsx)("p", { style: { margin: 0, fontSize: "0.8rem" }, children: "Podrás cambiar el estatus de cada material individualmente o cancelar la reserva completa." }),
              ],
            }),

            !cargando && reservaActual && materiales.length > 0 && (0, U.jsxs)(S.Fragment, {
              children: [
                // Barra resumen de la reserva
                (0, U.jsxs)("div", {
                  className: "resmod-summary-bar",
                  children: [
                    (0, U.jsxs)("div", {
                      children: [
                        (0, U.jsxs)("div", {
                          style: { display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" },
                          children: [
                            (0, U.jsx)("span", { style: { fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--color-text-muted)" }, children: "Reserva:" }),
                            (0, U.jsx)("span", { className: "tabular", style: { fontSize: "1.05rem", fontWeight: 700 }, children: reservaActual }),
                            (0, U.jsxs)("span", {
                              className: "resmod-count-pill",
                              children: [materiales.length, " ", materiales.length === 1 ? "material" : "materiales"],
                            }),
                          ],
                        }),
                        (0, U.jsxs)("p", {
                          style: { margin: "0.3rem 0 0 0", fontSize: "0.79rem", color: "var(--color-text-muted)" },
                          children: [
                            "Sociedad: ",
                            materiales[0]?.sociedad || "-",
                            " · Base: ",
                            materiales[0]?.base || "-",
                          ],
                        }),
                      ],
                    }),
                    (0, U.jsxs)("button", {
                      type: "button",
                      onClick: cancelarTodaLaReserva,
                      disabled: guardandoId !== null,
                      className: "resmod-btn resmod-btn-danger-outline",
                      children: [
                        (0, U.jsx)("svg", {
                          width: "15",
                          height: "15",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          viewBox: "0 0 24 24",
                          children: (0, U.jsx)("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
                          }),
                        }),
                        guardandoId === "todos" ? "Cancelando reserva…" : "Cancelar Reserva Completa (Revertir todos a Autorizada)",
                      ],
                    }),
                  ],
                }),

                // Tabla de materiales
                (0, U.jsx)("div", {
                  className: "resmod-table-wrap",
                  children: (0, U.jsxs)("table", {
                    className: "resmod-table",
                    children: [
                      (0, U.jsx)("thead", {
                        children: (0, U.jsxs)("tr", {
                          children: [
                            (0, U.jsx)("th", { children: "Folio / Unidad" }),
                            (0, U.jsx)("th", { children: "Componente" }),
                            (0, U.jsx)("th", { children: "Estatus Actual" }),
                            (0, U.jsx)("th", { children: "Revertir / Cambiar Estatus" }),
                            (0, U.jsx)("th", { style: { textAlign: "right" }, children: "Acción" }),
                          ],
                        }),
                      }),
                      (0, U.jsx)("tbody", {
                        children: materiales.map((mat) => {
                          const config = edicion[mat.id] || { nuevoEstado: mat.estado, limpiarReserva: false }
                          const hayCambio = config.nuevoEstado !== mat.estado || config.limpiarReserva
                          const guardandoEste = guardandoId === mat.id

                          return (0, U.jsxs)("tr", {
                            key: mat.id,
                            children: [
                              (0, U.jsxs)("td", {
                                style: { whiteSpace: "nowrap" },
                                children: [
                                  (0, U.jsx)("div", { className: "tabular", style: { fontWeight: 700 }, children: mat.folio }),
                                  (0, U.jsxs)("div", { className: "tabular", style: { fontSize: "0.76rem", color: "var(--color-text-muted)", marginTop: "0.15rem" }, children: ["Unidad: ", mat.autobus_numero, mat.base ? ` · ${mat.base}` : ""] }),
                                ],
                              }),
                              (0, U.jsxs)("td", {
                                children: [
                                  (0, U.jsx)("div", { style: { fontWeight: 600 }, children: mat.catalogo_componentes?.nombre || "-" }),
                                  mat.catalogo_componentes?.clave_material && (0, U.jsxs)("div", {
                                    className: "tabular",
                                    style: { fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.15rem" },
                                    children: ["Clave: ", mat.catalogo_componentes.clave_material],
                                  }),
                                ],
                              }),
                              (0, U.jsx)("td", {
                                style: { whiteSpace: "nowrap" },
                                children: (0, U.jsx)(pG, { estado: mat.estado }),
                              }),
                              (0, U.jsxs)("td", {
                                children: [
                                  (0, U.jsx)("select", {
                                    value: config.nuevoEstado,
                                    onChange: (e) => actualizarEstadoItem(mat.id, e.target.value),
                                    disabled: guardandoEste || guardandoId === "todos",
                                    className: "resmod-select",
                                    children: LISTA_ESTADOS_RESERVA.map((est) => (
                                      (0, U.jsx)("option", { value: est, children: est }, est)
                                    )),
                                  }),
                                  (0, U.jsxs)("label", {
                                    style: { display: "flex", alignItems: "center", gap: "0.45rem", marginTop: "0.4rem", fontSize: "0.75rem", color: "var(--color-text-muted)", cursor: "pointer" },
                                    children: [
                                      (0, U.jsx)("input", {
                                        type: "checkbox",
                                        checked: config.limpiarReserva,
                                        onChange: (e) => actualizarLimpiarReservaItem(mat.id, e.target.checked),
                                        disabled: guardandoEste || guardandoId === "todos",
                                      }),
                                      (0, U.jsx)("span", { children: "Quitar número de reserva" }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, U.jsx)("td", {
                                style: { whiteSpace: "nowrap", textAlign: "right" },
                                children: (0, U.jsx)("button", {
                                  type: "button",
                                  onClick: () => guardarCambioItem(mat),
                                  disabled: !hayCambio || guardandoEste || guardandoId !== null,
                                  className: `resmod-apply-btn ${hayCambio ? "is-ready" : ""}`,
                                  children: guardandoEste ? "Guardando…" : "Aplicar",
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
            }),
          ],
        }),

        // Pie de modal
        (0, U.jsxs)("div", {
          className: "resmod-footer",
          children: [
            (0, U.jsx)("span", {
              children: "Al revertir un material a 'Autorizada' y quitar la reserva, volverá a estar disponible en Gestión de Almacén.",
            }),
            (0, U.jsx)("button", {
              type: "button",
              onClick: alCerrar,
              className: "resmod-btn",
              style: { minHeight: "2.15rem", padding: "0.4rem 1rem" },
              children: "Cerrar",
            }),
          ],
        }),
      ],
    }),
  })
}
