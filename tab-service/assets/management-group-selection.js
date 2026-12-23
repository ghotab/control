const bundleUrl = new URL("./index-DQKexbvX.js", import.meta.url)

function kG({ titulo, ayuda, filas, seleccion, alternar, children }) {
  const agruparExtraccion = filas.length > 0 && filas.every((fila) => fila.estado === "En Proceso de Extracci\u00f3n")
  const agruparEnvio = filas.length > 0 && filas.every((fila) => fila.estado === "Preparando Env\u00edo")
  const agrupar = agruparExtraccion || agruparEnvio
  const grupos = new Map()

  if (agrupar) {
    for (const fila of filas) {
      const clave = agruparEnvio
        ? JSON.stringify([fila.base ?? ""])
        : JSON.stringify([fila.numero_reserva ?? "", fila.sociedad ?? ""])
      if (!grupos.has(clave)) grupos.set(clave, [])
      grupos.get(clave).push(fila)
    }
  }

  let claveReservaActiva = null
  if (agruparExtraccion && seleccion.length > 0) {
    for (const [clave, items] of grupos.entries()) {
      if (items.some((item) => seleccion.includes(item.id))) {
        claveReservaActiva = clave
        break
      }
    }
  }

  const renderFila = (fila, enGrupo = false, bloqueado = false) =>
    (0, U.jsxs)("label", {
      style: { cursor: bloqueado ? "not-allowed" : "pointer" },
      className: `flex items-center gap-2 text-sm py-1.5 border-b border-[var(--color-border)] last:border-b-0 ${enGrupo ? "ml-6 pl-3 border-l-2 border-[var(--color-border)]" : ""}`,
      children: [
        (0, U.jsx)("input", {
          type: "checkbox",
          disabled: bloqueado,
          checked: seleccion.includes(fila.id),
          onChange: () => {
            if (bloqueado) return
            alternar(fila.id)
          },
        }),
        (0, U.jsx)("span", { className: "tabular font-medium", children: fila.folio }),
        (0, U.jsx)("span", { className: "tabular", children: fila.autobus_numero }),
        (0, U.jsx)("span", { className: "flex-1 truncate", children: fila.catalogo_componentes?.nombre }),
        (0, U.jsxs)("span", {
          className: "text-xs text-[var(--color-text-muted)] whitespace-nowrap",
          children: [fila.base, " \u00b7 ", fila.sociedad],
        }),
      ],
    }, fila.id)

  const lista = agrupar
    ? (0, U.jsx)("div", {
      className: "space-y-3 mb-3",
      children: Array.from(grupos.entries()).map(([clave, items]) => {
        const bloqueadoPorOtraReserva = Boolean(
          agruparExtraccion && claveReservaActiva !== null && claveReservaActiva !== clave
        )
        return (0, U.jsxs)("div", {
          style: bloqueadoPorOtraReserva ? { opacity: 0.45, transition: "opacity 0.15s ease" } : { transition: "opacity 0.15s ease" },
          className: "border-b border-[var(--color-border)] pb-3 last:border-b-0",
          children: [
            (0, U.jsx)("p", {
              className: "text-sm font-semibold",
              children: agruparEnvio
                ? ["Base: ", items[0].base || "Sin base"]
                : [
                  "Sociedad: ",
                  items[0].sociedad || "-",
                  " | N\u00famero de reserva: ",
                  items[0].numero_reserva || "Sin reserva asignada",
                ],
            }),
            (0, U.jsxs)("label", {
              style: { cursor: bloqueadoPorOtraReserva ? "not-allowed" : "pointer" },
              className: "mt-1 mb-1 flex items-center gap-2 text-xs text-[var(--color-text-muted)]",
              children: [
                (0, U.jsx)("input", {
                  type: "checkbox",
                  disabled: bloqueadoPorOtraReserva,
                  checked: items.every((item) => seleccion.includes(item.id)),
                  onChange: (event) => {
                    if (bloqueadoPorOtraReserva) return
                    const marcado = event.target.checked
                    items.forEach((item) => {
                      if (seleccion.includes(item.id) !== marcado) alternar(item.id)
                    })
                  },
                }),
                (0, U.jsx)("span", {
                  children: agruparEnvio
                    ? "Seleccionar todas las refacciones de esta base"
                    : bloqueadoPorOtraReserva
                      ? "Seleccionar todos los componentes del grupo (desmarca la reserva activa para cambiar)"
                      : "Seleccionar todos los componentes del grupo",
                }),
              ],
            }),
            items.map((fila) => renderFila(fila, true, bloqueadoPorOtraReserva)),
          ],
        }, clave)
      }),
    })
    : (0, U.jsx)("div", {
      className: "space-y-1 mb-3",
      children: filas.map((fila) => renderFila(fila)),
    })

  return (0, U.jsxs)("div", {
    className: "bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-4 mb-5",
    children: [
      (0, U.jsx)("h3", { className: "text-sm font-semibold text-[var(--color-text)]", children: titulo }),
      (0, U.jsx)("p", { className: "text-xs text-[var(--color-text-muted)] mb-3", children: ayuda }),
      filas.length === 0
        ? (0, U.jsx)("p", {
          className: "text-sm text-[var(--color-text-muted)] py-4 text-center",
          children: "Sin solicitudes aqu\u00ed.",
        })
        : lista,
      filas.length > 0 && children,
    ],
  })
}

void (async () => {
  let moduloUrl

  try {
    const respuesta = await fetch(bundleUrl)
    if (!respuesta.ok) throw new Error(`No se pudo cargar la aplicaci\u00f3n (${respuesta.status})`)

    let codigo = await respuesta.text()
    const respuestaInventario = await fetch(new URL(`./inventario-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaInventario.ok) throw new Error(`No se pudo cargar Inventario (${respuestaInventario.status})`)
    const codigoInventario = await respuestaInventario.text()
    if (!codigoInventario.includes("function InventarioEquipos()")) throw new Error("No se encontró el componente Inventario esperado")

    const respuestaMovInventario = await fetch(new URL(`./movimientos-inventario-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaMovInventario.ok) throw new Error(`No se pudo cargar Movimientos de Inventario (${respuestaMovInventario.status})`)
    const codigoMovInventario = await respuestaMovInventario.text()
    if (!codigoMovInventario.includes("function ModalIniciarMovimientoEquipo(")) throw new Error("No se encontró el componente Movimientos de Inventario esperado")
    const respuestaLogin = await fetch(new URL(`./login-screen.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaLogin.ok) throw new Error(`No se pudo cargar la vista de acceso (${respuestaLogin.status})`)
    const codigoLogin = await respuestaLogin.text()
    if (!codigoLogin.includes("function qc()")) throw new Error("No se encontró la vista de acceso esperada")

    const respuestaReserva = await fetch(new URL(`./reserva-modal.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaReserva.ok) throw new Error(`No se pudo cargar Gestión de Reservas (${respuestaReserva.status})`)
    const codigoReserva = await respuestaReserva.text()
    if (!codigoReserva.includes("function BotonGestionReservas(")) throw new Error("No se encontró el componente Gestión de Reservas esperado")

    const respuestaAuditoriaRef = await fetch(new URL(`./auditoria-refacciones-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaAuditoriaRef.ok) throw new Error(`No se pudo cargar Auditoría de Refacciones (${respuestaAuditoriaRef.status})`)
    const codigoAuditoriaRef = await respuestaAuditoriaRef.text()
    if (!codigoAuditoriaRef.includes("function BotonAuditoriaRefacciones(")) throw new Error("No se encontró el componente Auditoría de Refacciones esperado")

    const respuestaBandejas = await fetch(new URL(`./bandejas-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaBandejas.ok) throw new Error(`No se pudo cargar Bandejas (${respuestaBandejas.status})`)
    const codigoBandejas = await respuestaBandejas.text()
    if (!codigoBandejas.includes("function BandejasModulo()")) throw new Error("No se encontró el componente Bandejas esperado")

    const respuestaHerramientas = await fetch(new URL(`./herramientas-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaHerramientas.ok) throw new Error(`No se pudo cargar Herramientas (${respuestaHerramientas.status})`)
    const codigoHerramientas = await respuestaHerramientas.text()
    if (!codigoHerramientas.includes("function HerramientasModulo()")) throw new Error("No se encontró el componente Herramientas esperado")

    const respuestaGestores = await fetch(new URL(`./gestores-almacen-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaGestores.ok) throw new Error(`No se pudo cargar Accesos a Gestión (${respuestaGestores.status})`)
    const codigoGestores = await respuestaGestores.text()
    if (!codigoGestores.includes("function BotonGestionAccesosAlmacen()")) throw new Error("No se encontró el componente Accesos a Gestión esperado")

    const patronLogin = /function\s+qc\(\)\s*\{[\s\S]*?\}\s*async\s+function\s+Jc\(/
    if (!patronLogin.test(codigo)) throw new Error("No se encontró el login esperado en el bundle")
    codigo = codigo.replace(patronLogin, `${codigoLogin.trim()}\nasync function Jc(`)

    const patron = /function\s+kG\(\{\s*titulo:\s*e,\s*ayuda:\s*t,\s*filas:\s*n,\s*seleccion:\s*r,\s*alternar:\s*i,\s*children:\s*a\s*\}\)\s*\{[\s\S]*?\}\s*function\s+AG\(/
    if (!patron.test(codigo)) throw new Error("No se encontr\u00f3 el componente de gesti\u00f3n esperado")

    codigo = codigo.replace(patron, () => `${kG.toString()}\nfunction AG(`)

    const patronMarcadorGestion = /_l\s*=\s*\{\s*to:\s*`\/tecnico\/gestor`,\s*label:\s*`Gestión`\s*\};\s*function\s+vl\(\)\s*\{/
    if (!patronMarcadorGestion.test(codigo)) throw new Error("No se encontró la navegación de Gestión esperada")
    codigo = codigo.replace(patronMarcadorGestion, "_l={to:`/tecnico/gestor`,label:`Gestión`},_i={to:`/tecnico/inventario`,label:`Inventario`},__navBandejas={to:`/tecnico/bandejas`,label:`Bandejas`},__navHerramientas={to:`/tecnico/herramientas`,label:`Herramientas`};function vl(){")

    const patronNavegacion = /let\s*\{\s*usuario:\s*e,\s*alcance:\s*t,\s*logout:\s*n\s*\}\s*=\s*Uc\(\),\s*r\s*=\s*t\s*===\s*`gestor`\s*\?\s*\[\.\.\.gl,\s*_l\]\s*:\s*gl;/
    const navegacionAuxiliar = "let{usuario:e,alcance:t,logout:n}=Uc(),[__esGestorDinamico,__setEsGestorDinamico]=S.useState(!1);S.useEffect(()=>{let a=!0;async function r(){if(!e?.id_usuario||localStorage.getItem(`modo_demo_jefe`)===`true`){a&&__setEsGestorDinamico(!1);return}try{let{data:o,error:s}=await H.rpc(`fn_es_gestor`);!s&&a&&__setEsGestorDinamico(o===!0)}catch{}}return r(),window.addEventListener(`tab-service:gestores-actualizado`,r),()=>{a=!1,window.removeEventListener(`tab-service:gestores-actualizado`,r)}},[e?.id_usuario]);let __esGestorEfectivo=t===`gestor`||__esGestorDinamico,r=e?.Nivel===`auxiliar`?[gl[0],__navBandejas,_l,_i,__navHerramientas]:__esGestorEfectivo?[gl[0],gl[1],__navBandejas,gl[2],_l,...(e?.Nivel===`analista`?[]:[_i,__navHerramientas])]:e?.Nivel===`analista`?[gl[0],gl[1],__navBandejas,gl[2],__navHerramientas]:[gl[0],gl[1],__navBandejas,gl[2],_i,__navHerramientas];"
    if (!patronNavegacion.test(codigo)) throw new Error("No se encontr\u00f3 la navegaci\u00f3n esperada")
    codigo = codigo.replace(patronNavegacion, navegacionAuxiliar)

    const opcionCertificaciones = /,\s*\{\s*to:\s*`\/tecnico\/certificaciones`,\s*label:\s*`Certificaciones`\s*\}/
    if (!opcionCertificaciones.test(codigo)) throw new Error("No se encontr\u00f3 la opci\u00f3n Certificaciones esperada")
    codigo = codigo.replace(opcionCertificaciones, "")

    const patronRutaGestion = /\(0,\s*U\.jsx\)\(zt,\s*\{\s*path:\s*`gestor`,\s*element:\s*\(0,\s*U\.jsx\)\(AG,\s*\{\}\)\s*\}\)/
    if (!patronRutaGestion.test(codigo)) throw new Error("No se encontró la ruta de Gestión esperada")
    codigo = codigo.replace(patronRutaGestion, (match) => `${match},(0,U.jsx)(zt,{path:\`inventario\`,element:(0,U.jsx)(InventarioEquipos,{})}),(0,U.jsx)(zt,{path:\`bandejas\`,element:(0,U.jsx)(BandejasModulo,{})}),(0,U.jsx)(zt,{path:\`herramientas\`,element:(0,U.jsx)(HerramientasModulo,{})})`)

    const patronMarcadorRouter = /function\s+NG\(\)\s*\{/
    if (!patronMarcadorRouter.test(codigo)) throw new Error("No se encontró el inicio del router esperado")
    codigo = codigo.replace(patronMarcadorRouter, (match) => `${codigoMovInventario}\n${codigoInventario}\n${codigoBandejas}\n${codigoHerramientas}\n${codigoReserva}\n${codigoAuditoriaRef}\n${codigoGestores}\n${match}`)

    const patronBotonExportar = /r\s*&&\s*\(0,\s*U\.jsx\)\(`button`,\s*\{\s*onClick:\s*F,\s*disabled:\s*j,\s*className:\s*`rounded-lg border border-\[var\(--color-border\)\] text-\[var\(--color-text\)\] text-sm font-medium px-4 py-2 disabled:opacity-50`,\s*children:\s*j\s*\?\s*`Exportando[\s\S]`\s*:\s*`Exportar CSV`\s*\}\)/
    if (!patronBotonExportar.test(codigo)) throw new Error("No se encontró el botón de exportación en Refacciones")
    codigo = codigo.replace(patronBotonExportar, (match) => `r&&(0,U.jsx)(BotonAuditoriaRefacciones,{}),r&&(0,U.jsx)(BotonGestionReservas,{alActualizar:P}),r&&(0,U.jsx)(BotonGestionAccesosAlmacen,{}),${match}`)

    const patronAlertasRef = /\(0,\s*U\.jsx\)\(gG,\s*\{\}\)/
    if (!patronAlertasRef.test(codigo)) throw new Error("No se encontró el bloque de alertas en Refacciones")
    codigo = codigo.replace(patronAlertasRef, (match) => `r&&(0,U.jsx)(BannerAlertaExtraidosSinEnviar,{}),${match}`)

    const patronDetalleAcciones = /DG\.includes\(r\.estado\)\s*\?\s*`Esto lo gestiona el almacén — no requiere acción tuya\.`\s*:\s*`Sin acciones pendientes para tu rol en este momento\.`\s*\}\)\]\s*\}\)/
    if (patronDetalleAcciones.test(codigo)) {
      codigo = codigo.replace(
        patronDetalleAcciones,
        (match) => `${match},[\`jefe\`,\`gerente\`].includes(n?.Nivel)&&(0,U.jsx)(BloqueCicloIndividualRefaccion,{solicitudId:r.id})`
      )
    }

    const patronExportacion = /async\s+function\s+qW\(\)\s*\{[\s\S]*?\}\s*async\s+function\s+JW\(/
    const consultaExportacion = codigo.match(patronExportacion)
    if (!consultaExportacion) throw new Error("No se encontr\u00f3 la consulta de exportaci\u00f3n esperada")

    const consultaAutorizadas = consultaExportacion[0].replace(
      /\.in\(`estado`,\s*\[`Autorizada`,[^\]]+\]\)/,
      ".eq(`estado`,`Autorizada`)",
    )
    if (consultaAutorizadas === consultaExportacion[0]) {
      throw new Error("No se pudo limitar la exportación a solicitudes autorizadas")
    }
    codigo = codigo.replace(consultaExportacion[0], consultaAutorizadas)

    // Permitir que las solicitudes de refacción creadas por Coordinador pasen directo a Pendiente por Autorizar
    const patronInsertSolref = /async\s+function\s+oG\(e\)\s*\{\s*let\s*\{\s*data:\s*t,\s*error:\s*n\s*\}\s*=\s*await\s+H\.from\(`solicitudes_refaccion`\)\.insert\(e\)\.select\(`folio`\)\.single\(\);\s*if\s*\(n\)\s*throw\s+n;\s*return\s+t\s*\}/
    if (!patronInsertSolref.test(codigo)) throw new Error("No se encontró oG() de solicitudes_refaccion")
    codigo = codigo.replace(
      patronInsertSolref,
      "async function oG(e){let{data:t,error:n}=await H.from(`solicitudes_refaccion`).insert(e).select(`folio, estado`).single();if(n)throw n;return t}"
    )

    const patronPayloadSolref = /canje_metodo:\s*m\.enviaCanje\s*\?\s*m\.canjeMetodo\s*:\s*null\s*\}\);\s*w\(\{\s*tipo:\s*`ok`,\s*texto:\s*`Solicitud creada — folio \$\{a\.folio\}`\s*\}\),\s*h\(cG\),\s*d\(\[\]\)/
    if (!patronPayloadSolref.test(codigo)) throw new Error("No se encontró el envío de nueva solicitud de refacción")
    codigo = codigo.replace(
      patronPayloadSolref,
      "canje_metodo:m.enviaCanje?m.canjeMetodo:null,...(e?.Nivel===`coordinador`?{estado:`Pendiente por Autorizar`,coordinador_id:e.id_usuario,coordinador_fecha:new Date().toISOString(),...(m.urgencia?{urgencia:m.urgencia}:{})}:{})});w({tipo:`ok`,texto:`Solicitud creada — folio ${a.folio}${a.estado===`Pendiente por Autorizar`?` (enviada directo a Pendiente por Autorizar)`:``}`}),h(cG),d([])"
    )

    const patronBotonCrearSolref = /\(0,\s*U\.jsx\)\(`button`,\s*\{\s*type:\s*`submit`,\s*disabled:\s*b,\s*className:\s*`w-full rounded-lg bg-\[var\(--color-navy\)\] text-white font-medium py-3\.5 text-base hover:bg-\[var\(--color-navy-light\)\] transition-colors disabled:opacity-50`,\s*children:\s*b\s*\?\s*`Guardando…`\s*:\s*`Crear solicitud`\s*\}\)/
    if (!patronBotonCrearSolref.test(codigo)) throw new Error("No se encontró el botón Crear solicitud en Refacciones")
    codigo = codigo.replace(
      patronBotonCrearSolref,
      (match) => `e?.Nivel===\`coordinador\`&&(0,U.jsxs)(\`div\`,{className:\`bg-[var(--color-bg)] rounded-xl p-4 space-y-2\`,children:[(0,U.jsx)(\`p\`,{className:\`text-sm font-medium text-[var(--color-text)]\`,children:\`Urgencia de la solicitud (pasa directo a Pendiente por Autorizar)\`}),(0,U.jsx)(\`div\`,{className:\`flex gap-2\`,children:[\`Ordinaria\`,\`Urgente\`,\`Cr\\u00edtica\`].map(t=>{let n=m.urgencia||(u.find(e=>e.id===m.componenteId)?.urgencia_sugerida||\`Ordinaria\`);return(0,U.jsx)(\`button\`,{type:\`button\`,onClick:()=>O(\`urgencia\`,t),className:\`flex-1 rounded-lg py-2.5 text-sm font-medium border \${n===t?\`bg-[var(--color-navy)] text-white border-[var(--color-navy)]\`:\`border-[var(--color-border)] text-[var(--color-text)] bg-white\`}\`,children:t},t)})})]}),${match}`
    )

    // Separar alcance de Refacciones (solo bases propias del usuario) vs Gestión (almacenes asignados en almacen_gestores)
    const patronGW = /async\s+function\s+GW\(\{\s*autobus:\s*e\s*=\s*``,\s*base:\s*t\s*=\s*``,\s*tecnicoId:\s*n\s*=\s*``,\s*estado:\s*r\s*=\s*``,\s*urgencia:\s*i\s*=\s*``,\s*anio:\s*a\s*=\s*null,\s*mes:\s*o\s*=\s*null,\s*pagina:\s*s\s*=\s*0,\s*porPagina:\s*c\s*=\s*20\s*\}\s*=\s*\{\}\)\s*\{\s*let\s+l\s*=\s*H\.from\(`solicitudes_refaccion`\)\.select\(UW,\s*\{\s*count:\s*`exact`\s*\}\)\.order\(`created_at`,\s*\{\s*ascending:\s*!1\s*\}\);/
    if (!patronGW.test(codigo)) throw new Error("No se encontró GW() en Refacciones")
    codigo = codigo.replace(
      patronGW,
      "async function GW({autobus:e=``,base:t=``,tecnicoId:n=``,estado:r=``,urgencia:i=``,anio:a=null,mes:o=null,pagina:s=0,porPagina:c=20,basesPermitidas:bp=null}={}){let l=H.from(`solicitudes_refaccion`).select(UW,{count:`exact`}).order(`created_at`,{ascending:!1});if(Array.isArray(bp)&&bp.length>0)l=l.in(`base`,bp);"
    )

    const patronBG = /let\s+N\s*=\s*\{\s*autobus:\s*f,\s*estado:\s*m,\s*urgencia:\s*g,\s*tecnicoId:\s*r\s*\?\s*``\s*:\s*v,\s*base:\s*r\s*\?\s*b\s*:\s*``\s*\}/
    if (!patronBG.test(codigo)) throw new Error("No se encontró el filtro N de bG() en Refacciones")
    codigo = codigo.replace(
      patronBG,
      "let __basesAlcanceRef=(r&&!(t?.Bases?.length))?null:(t?.Bases?.length?t.Bases:t?.Base?[t.Base]:[]),N={autobus:f,estado:m,urgencia:g,tecnicoId:r?``:v,base:r?b:``,basesPermitidas:__basesAlcanceRef}"
    )

    const patronKW = /async\s+function\s+KW\(\)\s*\{\s*let\s*\{\s*data:\s*e,\s*error:\s*t\s*\}\s*=\s*await\s+H\.from\(`solicitudes_refaccion`\)\.select\(`tecnico_id, tecnico:tbl_usuarios!tecnico_id \( Empleado \)`\)\.limit\(300\);/
    if (patronKW.test(codigo)) {
      codigo = codigo.replace(
        patronKW,
        "async function KW(bp=null){let q=H.from(`solicitudes_refaccion`).select(`tecnico_id, tecnico:tbl_usuarios!tecnico_id ( Empleado )`).limit(300);if(Array.isArray(bp)&&bp.length>0)q=q.in(`base`,bp);let{data:e,error:t}=await q;"
      )
      codigo = codigo.replace(
        /r\s*\|\|\s*KW\(\)\.then\(O\)/,
        "r||KW(t?.Bases?.length?t.Bases:t?.Base?[t.Base]:null).then(O)"
      )
    }

    const patronDemoAuth = /if\s*\(localStorage\.getItem\(Bc\)\s*===\s*`true`\)\s*\{\s*e\s*&&\s*n\(`demo`\);\s*return\s*\}/
    if (patronDemoAuth.test(codigo)) {
      codigo = codigo.replace(
        patronDemoAuth,
        (match) => `if(localStorage.getItem(\`modo_demo_jefe\`)===\`true\`){e&&(i({Nivel:\`jefe\`,Empleado:\`Jefe Demostraci\\u00f3n\`,Nombre:\`Jefe Demostraci\\u00f3n\`,Clave:\`JEFE\`,Base:\`TOCC\`}),n(\`autenticado\`));return}${match}`
      )
    }
    codigo = codigo.replace(
      /if\s*\(localStorage\.getItem\(Bc\)\s*!==\s*`true`\)\s*\{/,
      "if(localStorage.getItem(Bc)!==`true`&&localStorage.getItem(`modo_demo_jefe`)!==`true`){"
    )
    codigo = codigo.replace("localStorage.removeItem(Bc)", "localStorage.removeItem(Bc),localStorage.removeItem(`modo_demo_jefe`)")

    // Jefe / Gerente con "Bases" asignadas: el filtro de bases en Refacciones solo muestra sus bases
    codigo = codigo.replace(
      /r\s*&&\s*Jc\(\)\.then\(A\)/,
      "r&&Jc().then(x=>A(t?.Bases?.length?x.filter(b=>t.Bases.includes(b.clave)):x))"
    )

    // Overview: etiqueta de alcance para jefatura restringida
    codigo = codigo.replace(
      /t\s*\?\s*s\s*\?\s*`Base: \$\{g\s*\?\?\s*s\}`\s*:\s*`Todas las bases`/,
      "t?s?`Base: ${g??s}`:(e?.Bases?.length?`Bases asignadas: ${e.Bases.join(`, `)}`:`Todas las bases`)"
    )

    const urlOriginal = JSON.stringify(bundleUrl.href)
    codigo = codigo.replace(
      /import\.meta\.resolve\s*\?\s*import\.meta\.resolve\(e\)\s*:\s*new\s+URL\(e,\s*import\.meta\.url\)\.href/g,
      `new URL(e,${urlOriginal}).href`,
    )
    codigo = codigo.replaceAll("import.meta.url", urlOriginal)
    codigo = codigo.replaceAll("import(e.module)", `import(new URL(e.module,${urlOriginal}).href)`)

    moduloUrl = URL.createObjectURL(new Blob([codigo], { type: "text/javascript" }))
    await import(moduloUrl)
  } catch (error) {
    console.error("Error al iniciar la aplicaci\u00f3n:", error)
    const raiz = document.getElementById("root")
    if (raiz) raiz.textContent = "No se pudo iniciar la aplicaci\u00f3n. Recarga la página o revisa la conexión."
  } finally {
    if (moduloUrl) URL.revokeObjectURL(moduloUrl)
  }
})()