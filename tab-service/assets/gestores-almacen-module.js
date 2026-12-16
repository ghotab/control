let gestmodEstilosInyectados = false

function gestmodInyectarEstilos() {
  if (gestmodEstilosInyectados || typeof document === "undefined") return
  const existente = document.getElementById("gestmod-styles")
  const style = existente || document.createElement("style")
  style.id = "gestmod-styles"
  style.textContent = `
    .gestmod-backdrop {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(11, 18, 32, 0.54);
      backdrop-filter: blur(2px);
    }
    .gestmod-dialog {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 62;
      width: min(95vw, 56rem);
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      background: #ffffff;
      border: 1px solid var(--color-border, #e3e6eb);
      border-radius: 16px;
      box-shadow: 0 24px 48px -12px rgba(11, 18, 32, 0.34);
      overflow: hidden;
    }
    .gestmod-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 16px;
      padding: 18px 24px;
      background: var(--color-navy, #0b1220);
      color: #ffffff;
      flex-shrink: 0;
    }
    .gestmod-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 20px 24px;
      background: #f6f8fb;
      display: block;
    }
    .gestmod-body > * + * {
      margin-top: 16px;
    }
    .gestmod-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 24px;
      background: #ffffff;
      border-top: 1px solid var(--color-border, #e3e6eb);
      flex-shrink: 0;
    }
    .gestmod-card {
      background: #ffffff;
      border: 1px solid #dbe1ea;
      border-radius: 12px;
      padding: 16px 18px;
    }
    .gestmod-card-title {
      font-size: 0.925rem;
      font-weight: 700;
      color: var(--color-navy, #0b1220);
      margin: 0 0 4px 0;
    }
    .gestmod-hint {
      font-size: 0.8rem;
      color: var(--color-text-muted, #6b7280);
      margin: 0;
      line-height: 1.45;
    }
    .gestmod-alm-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .gestmod-alm-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 11px;
      border-radius: 9999px;
      background: #f1f5f9;
      border: 1px solid #dbe1ea;
      font-size: 0.78rem;
      font-weight: 600;
      color: #334155;
    }
    .gestmod-alm-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      border-radius: 9999px;
      background: var(--color-teal-bg, #e6f5f3);
      color: #085c52;
      font-size: 0.72rem;
      font-weight: 700;
    }
    .gestmod-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 16px;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
    }
    .gestmod-row + .gestmod-row {
      margin-top: 10px;
    }
    .gestmod-user-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-top: 4px;
    }
    .gestmod-badge {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 600;
      background: #e2e8f0;
      color: #334155;
    }
    .gestmod-badge.is-nivel {
      background: #e0f2fe;
      color: #0369a1;
      text-transform: capitalize;
    }
    .gestmod-checks {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .gestmod-check-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      font-size: 0.78rem;
      font-weight: 600;
      color: #334155;
      cursor: pointer;
      user-select: none;
      transition: all 0.14s ease;
    }
    .gestmod-check-chip.is-on {
      border-color: var(--color-teal, #0f9e8e);
      background: var(--color-teal-bg, #e6f5f3);
      color: #085c52;
    }
    .gestmod-check-chip input {
      width: 15px;
      height: 15px;
      accent-color: var(--color-teal, #0f9e8e);
      cursor: inherit;
    }
    .gestmod-input {
      width: 100%;
      min-height: 40px;
      padding: 8px 12px;
      border-radius: 9px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      font-size: 0.875rem;
      color: var(--color-text, #1a2332);
    }
    .gestmod-input:focus {
      outline: none;
      border-color: var(--color-teal, #0f9e8e);
      box-shadow: 0 0 0 3px rgba(15, 158, 142, 0.14);
    }
    .gestmod-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #334155;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.14s ease;
    }
    .gestmod-btn:hover:not(:disabled) {
      background: #f1f5f9;
    }
    .gestmod-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .gestmod-btn-primary {
      background: var(--color-teal, #0f9e8e);
      border-color: var(--color-teal, #0f9e8e);
      color: #ffffff;
    }
    .gestmod-btn-primary:hover:not(:disabled) {
      background: #0c8779;
    }
    .gestmod-btn-danger {
      background: var(--color-danger-bg, #fbe7e7);
      border-color: rgba(214, 59, 59, 0.35);
      color: #991b1b;
    }
    .gestmod-btn-danger:hover:not(:disabled) {
      background: #fee2e2;
    }
    .gestmod-user-list {
      max-height: 210px;
      overflow-y: auto;
      border: 1px solid #dbe1ea;
      border-radius: 10px;
      background: #ffffff;
      margin-top: 10px;
    }
    .gestmod-user-opt {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 12px;
      border: none;
      border-bottom: 1px solid #eef2f6;
      background: transparent;
      text-align: left;
      cursor: pointer;
      font-size: 0.84rem;
    }
    .gestmod-user-opt:last-child {
      border-bottom: none;
    }
    .gestmod-user-opt:hover {
      background: #f8fafc;
    }
    .gestmod-user-opt.is-selected {
      background: #f0fdfa;
    }
    .gestmod-alert {
      padding: 10px 14px;
      border-radius: 9px;
      font-size: 0.83rem;
      font-weight: 600;
    }
    .gestmod-alert-err {
      background: var(--color-danger-bg, #fbe7e7);
      color: var(--color-danger, #d63b3b);
    }
    .gestmod-alert-ok {
      background: var(--color-teal-bg, #e6f5f3);
      color: #085c52;
    }
  `
  if (!existente) document.head.appendChild(style)
  gestmodEstilosInyectados = true
}

function gestmodNormalizar(texto) {
  return String(texto ?? "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

function ModalAccesosGestion({ abierto, onCerrar }) {
  const [almacenes, setAlmacenes] = S.useState([])
  const [asignaciones, setAsignaciones] = S.useState([])
  const [usuarios, setUsuarios] = S.useState([])
  const [cargando, setCargando] = S.useState(false)
  const [guardandoId, setGuardandoId] = S.useState(null)
  const [error, setError] = S.useState("")
  const [aviso, setAviso] = S.useState("")

  // Sección para agregar nuevo colaborador a Gestión
  const [busquedaUsuario, setBusquedaUsuario] = S.useState("")
  const [usuarioSeleccionadoId, setUsuarioSeleccionadoId] = S.useState("")
  const [almacenesNuevos, setAlmacenesNuevos] = S.useState([])

  const cargar = S.useCallback(async () => {
    setCargando(true)
    setError("")
    try {
      const [almRes, gestRes, usrRes] = await Promise.all([
        H.from("almacenes").select("clave, nombre, activo").eq("activo", true).order("clave"),
        H.from("almacen_gestores").select("almacen_clave, usuario_id"),
        H.from("tbl_usuarios")
          .select('id_usuario, "Clave", "Empleado", "Nivel", "Base", "Bases", "Activo"')
          .eq("Activo", true)
          .order("Empleado"),
      ])
      if (almRes.error) throw almRes.error
      if (gestRes.error) throw gestRes.error
      if (usrRes.error) throw usrRes.error
      setAlmacenes(almRes.data ?? [])
      setAsignaciones(gestRes.data ?? [])
      setUsuarios((usrRes.data ?? []).filter((u) => u.Nivel && String(u.Nivel).trim() !== ""))
    } catch (err) {
      setError(err?.message || "No se pudo cargar la configuración de gestores de almacén.")
    } finally {
      setCargando(false)
    }
  }, [])

  S.useEffect(() => {
    gestmodInyectarEstilos()
    if (!abierto) return
    setAviso("")
    setError("")
    setBusquedaUsuario("")
    setUsuarioSeleccionadoId("")
    setAlmacenesNuevos([])
    cargar()
  }, [abierto, cargar])

  const mapaUsuarios = S.useMemo(
    () => new Map(usuarios.map((u) => [u.id_usuario, u])),
    [usuarios]
  )

  const gestoresAgrupados = S.useMemo(() => {
    const porUsuario = new Map()
    for (const row of asignaciones) {
      if (!porUsuario.has(row.usuario_id)) porUsuario.set(row.usuario_id, new Set())
      porUsuario.get(row.usuario_id).add(row.almacen_clave)
    }
    return Array.from(porUsuario.entries())
      .map(([usuario_id, setAlms]) => ({
        usuario_id,
        usuario: mapaUsuarios.get(usuario_id) || null,
        almacenes: Array.from(setAlms).sort(),
      }))
      .sort((a, b) =>
        String(a.usuario?.Empleado || a.usuario_id).localeCompare(String(b.usuario?.Empleado || b.usuario_id))
      )
  }, [asignaciones, mapaUsuarios])

  const idsConAcceso = S.useMemo(
    () => new Set(gestoresAgrupados.map((g) => g.usuario_id)),
    [gestoresAgrupados]
  )

  const conteoPorAlmacen = S.useMemo(() => {
    const mapa = new Map()
    for (const row of asignaciones) {
      mapa.set(row.almacen_clave, (mapa.get(row.almacen_clave) || 0) + 1)
    }
    return mapa
  }, [asignaciones])

  const candidatosFiltrados = S.useMemo(() => {
    const q = gestmodNormalizar(busquedaUsuario)
    return usuarios
      .filter((u) => !idsConAcceso.has(u.id_usuario))
      .filter((u) => {
        if (!q) return true
        const basesTxt = Array.isArray(u.Bases) ? u.Bases.join(" ") : ""
        return gestmodNormalizar(`${u.Empleado} ${u.Clave} ${u.Nivel} ${u.Base || ""} ${basesTxt}`).includes(q)
      })
      .slice(0, 40)
  }, [usuarios, idsConAcceso, busquedaUsuario])

  if (!abierto) return null

  function notificarCambioNavbar() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("tab-service:gestores-actualizado"))
    }
  }

  async function alternarAlmacenUsuario(usuarioId, almacenClave, habilitar) {
    setError("")
    setAviso("")
    setGuardandoId(`${usuarioId}:${almacenClave}`)
    try {
      if (habilitar) {
        const { error: err } = await H.from("almacen_gestores").insert({
          usuario_id: usuarioId,
          almacen_clave: almacenClave,
        })
        if (err && err.code !== "23505") throw err
        setAsignaciones((prev) => [
          ...prev,
          { usuario_id: usuarioId, almacen_clave: almacenClave },
        ])
      } else {
        const { error: err } = await H.from("almacen_gestores")
          .delete()
          .eq("usuario_id", usuarioId)
          .eq("almacen_clave", almacenClave)
        if (err) throw err
        setAsignaciones((prev) =>
          prev.filter((r) => !(r.usuario_id === usuarioId && r.almacen_clave === almacenClave))
        )
      }
      const usr = mapaUsuarios.get(usuarioId)
      setAviso(`Permiso de almacén ${almacenClave} ${habilitar ? "asignado" : "retirado"} para ${usr?.Empleado || "el colaborador"}.`)
      notificarCambioNavbar()
    } catch (err) {
      setError(err?.message || "No se pudo actualizar el permiso de almacén.")
    } finally {
      setGuardandoId(null)
    }
  }

  async function quitarTodosAlmacenes(usuarioId) {
    const usr = mapaUsuarios.get(usuarioId)
    setError("")
    setAviso("")
    setGuardandoId(`ALL:${usuarioId}`)
    try {
      const { error: err } = await H.from("almacen_gestores")
        .delete()
        .eq("usuario_id", usuarioId)
      if (err) throw err
      setAsignaciones((prev) => prev.filter((r) => r.usuario_id !== usuarioId))
      setAviso(`Se retiró el acceso a Gestión para ${usr?.Empleado || "el colaborador"}.`)
      notificarCambioNavbar()
    } catch (err) {
      setError(err?.message || "No se pudo retirar el acceso.")
    } finally {
      setGuardandoId(null)
    }
  }

  async function concederAccesoNuevo() {
    if (!usuarioSeleccionadoId) {
      setError("Selecciona primero un colaborador de la lista.")
      return
    }
    if (almacenesNuevos.length === 0) {
      setError("Marca al menos un almacén para conceder acceso a Gestión.")
      return
    }
    setError("")
    setAviso("")
    setGuardandoId("NUEVO")
    try {
      const filas = almacenesNuevos.map((clave) => ({
        usuario_id: usuarioSeleccionadoId,
        almacen_clave: clave,
      }))
      const { error: err } = await H.from("almacen_gestores").insert(filas)
      if (err) throw err
      setAsignaciones((prev) => [...prev, ...filas])
      const usr = mapaUsuarios.get(usuarioSeleccionadoId)
      setAviso(`Acceso a Gestión concedido a ${usr?.Empleado || "colaborador"} (${almacenesNuevos.join(", ")}).`)
      setUsuarioSeleccionadoId("")
      setAlmacenesNuevos([])
      setBusquedaUsuario("")
      notificarCambioNavbar()
    } catch (err) {
      setError(err?.message || "No se pudo conceder el acceso a Gestión.")
    } finally {
      setGuardandoId(null)
    }
  }

  function toggleAlmacenNuevo(clave) {
    setAlmacenesNuevos((prev) =>
      prev.includes(clave) ? prev.filter((c) => c !== clave) : [...prev, clave]
    )
  }

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("div", { className: "gestmod-backdrop", onClick: () => !guardandoId && onCerrar() }),
      (0, U.jsxs)("div", {
        role: "dialog",
        "aria-modal": true,
        className: "gestmod-dialog",
        onKeyDown: (e) => e.key === "Escape" && !guardandoId && onCerrar(),
        children: [
          (0, U.jsxs)("header", {
            className: "gestmod-header",
            children: [
              (0, U.jsxs)("div", {
                children: [
                  (0, U.jsx)("h3", { style: { fontFamily: "var(--font-display)", fontSize: "1.125rem", fontWeight: 700, margin: 0 }, children: "Accesos a Gestión (Almacenes)" }),
                  (0, U.jsx)("p", { style: { fontSize: "0.78rem", color: "rgba(255,255,255,0.74)", margin: "3px 0 0 0" }, children: "Asigna o retira acceso a la pestaña Gestión a cualquier nivel de usuario por almacén." }),
                ],
              }),
              (0, U.jsx)("button", {
                type: "button",
                disabled: Boolean(guardandoId),
                onClick: onCerrar,
                style: { padding: "6px 14px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.24)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "0.84rem", fontWeight: 600, cursor: "pointer" },
                children: "Cerrar",
              }),
            ],
          }),

          (0, U.jsxs)("div", {
            className: "gestmod-body",
            children: [
              error && (0, U.jsx)("div", { role: "alert", className: "gestmod-alert gestmod-alert-err", children: error }),
              aviso && (0, U.jsx)("div", { role: "status", className: "gestmod-alert gestmod-alert-ok", children: `✓ ${aviso}` }),

              // Resumen de almacenes
              (0, U.jsxs)("section", {
                className: "gestmod-card",
                children: [
                  (0, U.jsx)("h4", { className: "gestmod-card-title", children: "Almacenes activos" }),
                  (0, U.jsx)("p", { className: "gestmod-hint", children: "Los colaboradores con al menos un almacén asignado verán automáticamente la pestaña «Gestión» sin perder sus demás permisos." }),
                  (0, U.jsx)("div", {
                    className: "gestmod-alm-bar",
                    children: almacenes.map((a) => (0, U.jsxs)("span", {
                      className: "gestmod-alm-pill",
                      children: [
                        (0, U.jsx)("span", { className: "tabular", children: a.clave }),
                        (0, U.jsx)("span", { style: { fontWeight: 500, color: "#64748b" }, children: a.nombre }),
                        (0, U.jsx)("span", { className: "gestmod-alm-count", children: conteoPorAlmacen.get(a.clave) || 0 }),
                      ],
                    }, a.clave)),
                  }),
                ],
              }),

              // Usuarios con acceso actual
              (0, U.jsxs)("section", {
                className: "gestmod-card",
                children: [
                  (0, U.jsx)("h4", { className: "gestmod-card-title", children: `Colaboradores con acceso a Gestión (${gestoresAgrupados.length})` }),
                  (0, U.jsx)("p", { className: "gestmod-hint", style: { marginBottom: "12px" }, children: "Marca o desmarca almacenes para ajustar el alcance de cada usuario en tiempo real." }),
                  cargando
                    ? (0, U.jsx)("p", { className: "gestmod-hint", children: "Cargando asignaciones…" })
                    : gestoresAgrupados.length === 0
                      ? (0, U.jsx)("p", { className: "gestmod-hint", children: "Aún no hay usuarios asignados en almacen_gestores." })
                      : gestoresAgrupados.map((g) => (0, U.jsxs)("div", {
                          className: "gestmod-row",
                          children: [
                            (0, U.jsxs)("div", {
                              style: { flex: "1 1 220px", minWidth: 0 },
                              children: [
                                (0, U.jsx)("div", { style: { fontWeight: 700, fontSize: "0.88rem", color: "#0f172a" }, children: g.usuario?.Empleado || "Usuario sin ficha activa" }),
                                (0, U.jsxs)("div", {
                                  className: "gestmod-user-meta",
                                  children: [
                                    g.usuario?.Clave && (0, U.jsx)("span", { className: "gestmod-badge tabular", children: `Clave ${g.usuario.Clave}` }),
                                    g.usuario?.Nivel && (0, U.jsx)("span", { className: "gestmod-badge is-nivel", children: g.usuario.Nivel }),
                                    (g.usuario?.Base || (Array.isArray(g.usuario?.Bases) && g.usuario.Bases.length > 0)) && (0, U.jsx)("span", {
                                      className: "gestmod-badge",
                                      children: `Base: ${Array.isArray(g.usuario?.Bases) && g.usuario.Bases.length > 0 ? g.usuario.Bases.join(", ") : g.usuario.Base}`,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, U.jsxs)("div", {
                              className: "gestmod-checks",
                              children: [
                                ...almacenes.map((a) => {
                                  const activo = g.almacenes.includes(a.clave)
                                  const ocupado = guardandoId === `${g.usuario_id}:${a.clave}` || guardandoId === `ALL:${g.usuario_id}`
                                  return (0, U.jsxs)("label", {
                                    className: `gestmod-check-chip ${activo ? "is-on" : ""}`,
                                    style: ocupado ? { opacity: 0.6, cursor: "wait" } : undefined,
                                    children: [
                                      (0, U.jsx)("input", {
                                        type: "checkbox",
                                        checked: activo,
                                        disabled: ocupado,
                                        onChange: (e) => alternarAlmacenUsuario(g.usuario_id, a.clave, e.target.checked),
                                      }),
                                      (0, U.jsx)("span", { className: "tabular", children: a.clave }),
                                    ],
                                  }, a.clave)
                                }),
                                (0, U.jsx)("button", {
                                  type: "button",
                                  disabled: Boolean(guardandoId),
                                  onClick: () => quitarTodosAlmacenes(g.usuario_id),
                                  className: "gestmod-btn gestmod-btn-danger",
                                  children: "Quitar",
                                }),
                              ],
                            }),
                          ],
                        }, g.usuario_id)),
                ],
              }),

              // Conceder acceso a otro colaborador
              (0, U.jsxs)("section", {
                className: "gestmod-card",
                children: [
                  (0, U.jsx)("h4", { className: "gestmod-card-title", children: "Conceder acceso a Gestión a otro colaborador" }),
                  (0, U.jsx)("p", { className: "gestmod-hint", style: { marginBottom: "10px" }, children: "Busca cualquier colaborador activo (técnico, coordinador, jefe, gerente, auxiliar) y elige sus almacenes." }),
                  (0, U.jsx)("input", {
                    type: "text",
                    value: busquedaUsuario,
                    onChange: (e) => setBusquedaUsuario(e.target.value),
                    placeholder: "Buscar por nombre, clave, nivel o base…",
                    className: "gestmod-input",
                  }),
                  (0, U.jsx)("div", {
                    className: "gestmod-user-list",
                    children: candidatosFiltrados.length === 0
                      ? (0, U.jsx)("div", { style: { padding: "14px", textAlign: "center", fontSize: "0.82rem", color: "#64748b" }, children: "No hay colaboradores disponibles con ese filtro." })
                      : candidatosFiltrados.map((u) => {
                          const sel = usuarioSeleccionadoId === u.id_usuario
                          return (0, U.jsxs)("button", {
                            type: "button",
                            onClick: () => setUsuarioSeleccionadoId(u.id_usuario),
                            className: `gestmod-user-opt ${sel ? "is-selected" : ""}`,
                            children: [
                              (0, U.jsxs)("div", {
                                children: [
                                  (0, U.jsx)("span", { style: { fontWeight: 600, color: "#0f172a" }, children: u.Empleado }),
                                  (0, U.jsx)("span", { className: "tabular", style: { marginLeft: "8px", fontSize: "0.76rem", color: "#64748b" }, children: `#${u.Clave}` }),
                                ],
                              }),
                              (0, U.jsxs)("div", {
                                style: { display: "flex", alignItems: "center", gap: "6px" },
                                children: [
                                  (0, U.jsx)("span", { className: "gestmod-badge is-nivel", children: u.Nivel }),
                                  (u.Base || (Array.isArray(u.Bases) && u.Bases.length > 0)) && (0, U.jsx)("span", {
                                    className: "gestmod-badge",
                                    children: Array.isArray(u.Bases) && u.Bases.length > 0 ? u.Bases.join(", ") : u.Base,
                                  }),
                                  sel && (0, U.jsx)("span", { style: { color: "var(--color-teal)", fontWeight: 700, fontSize: "0.78rem" }, children: "✓ Seleccionado" }),
                                ],
                              }),
                            ],
                          }, u.id_usuario)
                        }),
                  }),

                  usuarioSeleccionadoId && (0, U.jsxs)("div", {
                    style: { marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #e2e8f0", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" },
                    children: [
                      (0, U.jsxs)("div", {
                        children: [
                          (0, U.jsx)("p", { style: { margin: "0 0 6px 0", fontSize: "0.8rem", fontWeight: 700, color: "#334155" }, children: `Almacenes para ${mapaUsuarios.get(usuarioSeleccionadoId)?.Empleado || "colaborador"}:` }),
                          (0, U.jsx)("div", {
                            className: "gestmod-checks",
                            children: almacenes.map((a) => {
                              const marcado = almacenesNuevos.includes(a.clave)
                              return (0, U.jsxs)("label", {
                                className: `gestmod-check-chip ${marcado ? "is-on" : ""}`,
                                children: [
                                  (0, U.jsx)("input", {
                                    type: "checkbox",
                                    checked: marcado,
                                    onChange: () => toggleAlmacenNuevo(a.clave),
                                  }),
                                  (0, U.jsx)("span", { className: "tabular", children: `${a.clave} — ${a.nombre}` }),
                                ],
                              }, a.clave)
                            }),
                          }),
                        ],
                      }),
                      (0, U.jsx)("button", {
                        type: "button",
                        disabled: guardandoId === "NUEVO" || almacenesNuevos.length === 0,
                        onClick: concederAccesoNuevo,
                        className: "gestmod-btn gestmod-btn-primary",
                        children: guardandoId === "NUEVO" ? "Guardando…" : "Conceder acceso",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          (0, U.jsxs)("footer", {
            className: "gestmod-footer",
            children: [
              (0, U.jsx)("span", { className: "gestmod-hint", children: "Los cambios se aplican inmediatamente en permisos RLS y en el menú superior." }),
              (0, U.jsx)("button", {
                type: "button",
                onClick: onCerrar,
                className: "gestmod-btn",
                children: "Listo",
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

function BotonGestionAccesosAlmacen() {
  const { usuario } = Uc()
  const [abierto, setAbierto] = S.useState(false)
  const nivel = gestmodNormalizar(usuario?.Nivel)
  const tieneBasesRestringidas = Array.isArray(usuario?.Bases) && usuario.Bases.length > 0
  const esJefeGlobal = ["jefe", "gerente"].includes(nivel) && !tieneBasesRestringidas

  if (!esJefeGlobal) return null

  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)("button", {
        type: "button",
        onClick: () => setAbierto(true),
        className: "rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-text)] text-sm font-medium px-4 py-2 hover:bg-[var(--color-bg)] transition-colors",
        children: "Accesos a Gestión",
      }),
      (0, U.jsx)(ModalAccesosGestion, {
        abierto,
        onCerrar: () => setAbierto(false),
      }),
    ],
  })
}
