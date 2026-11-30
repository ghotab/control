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

  const renderFila = (fila, grupo = null, seleccionarGrupo = false) =>
    (0, U.jsxs)("label", {
      className: `flex items-center gap-2 text-sm py-1.5 border-b border-[var(--color-border)] last:border-b-0 ${grupo ? "ml-6 pl-3 border-l-2 border-[var(--color-border)]" : ""}`,
      children: [
        (0, U.jsx)("input", {
          type: "checkbox",
          checked: seleccion.includes(fila.id),
          onChange: () => {
            if (!seleccionarGrupo) return alternar(fila.id)
            const marcado = !seleccion.includes(fila.id)
            grupo.forEach((item) => {
              if (seleccion.includes(item.id) !== marcado) alternar(item.id)
            })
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
      children: Array.from(grupos.entries()).map(([clave, items]) =>
        (0, U.jsxs)("div", {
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
              className: "mt-1 mb-1 flex items-center gap-2 text-xs text-[var(--color-text-muted)]",
              children: [
                (0, U.jsx)("input", {
                  type: "checkbox",
                  checked: items.every((item) => seleccion.includes(item.id)),
                  onChange: (event) => {
                    const marcado = event.target.checked
                    items.forEach((item) => {
                      if (seleccion.includes(item.id) !== marcado) alternar(item.id)
                    })
                  },
                }),
                (0, U.jsx)("span", {
                  children: agruparEnvio
                    ? "Seleccionar todas las refacciones de esta base"
                    : "Seleccionar todos los componentes del grupo",
                }),
              ],
            }),
            items.map((fila) => renderFila(fila, items, agruparExtraccion)),
          ],
        }, clave),
      ),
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
    const respuestaLogin = await fetch(new URL(`./login-screen.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaLogin.ok) throw new Error(`No se pudo cargar la vista de acceso (${respuestaLogin.status})`)
    const codigoLogin = await respuestaLogin.text()
    if (!codigoLogin.includes("function qc()")) throw new Error("No se encontró la vista de acceso esperada")

    const respuestaReserva = await fetch(new URL(`./reserva-modal.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaReserva.ok) throw new Error(`No se pudo cargar Gestión de Reservas (${respuestaReserva.status})`)
    const codigoReserva = await respuestaReserva.text()
    if (!codigoReserva.includes("function BotonGestionReservas(")) throw new Error("No se encontró el componente Gestión de Reservas esperado")

    const respuestaBandejas = await fetch(new URL(`./bandejas-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaBandejas.ok) throw new Error(`No se pudo cargar Bandejas (${respuestaBandejas.status})`)
    const codigoBandejas = await respuestaBandejas.text()
    if (!codigoBandejas.includes("function BandejasModulo()")) throw new Error("No se encontró el componente Bandejas esperado")

    const respuestaHerramientas = await fetch(new URL(`./herramientas-module.js?t=${Date.now()}`, import.meta.url))
    if (!respuestaHerramientas.ok) throw new Error(`No se pudo cargar Herramientas (${respuestaHerramientas.status})`)
    const codigoHerramientas = await respuestaHerramientas.text()
    if (!codigoHerramientas.includes("function HerramientasModulo()")) throw new Error("No se encontró el componente Herramientas esperado")

    const patronLogin = /function qc\(\)\{[\s\S]*?\}async function Jc\(/
    if (!patronLogin.test(codigo)) throw new Error("No se encontró el login esperado en el bundle")
    codigo = codigo.replace(patronLogin, `${codigoLogin.trim()}\nasync function Jc(`)

    const patron = /function kG\(\{titulo:e,ayuda:t,filas:n,seleccion:r,alternar:i,children:a\}\)\{[\s\S]*?\}function AG\(/
    if (!patron.test(codigo)) throw new Error("No se encontr\u00f3 el componente de gesti\u00f3n esperado")

    codigo = codigo.replace(patron, () => `${kG.toString()}function AG(`)

    const marcadorGestion = "_l={to:`/tecnico/gestor`,label:`Gestión`};function vl(){"
    if (!codigo.includes(marcadorGestion)) throw new Error("No se encontró la navegación de Gestión esperada")
    codigo = codigo.replace(marcadorGestion, "_l={to:`/tecnico/gestor`,label:`Gestión`},_i={to:`/tecnico/inventario`,label:`Inventario`},__navBandejas={to:`/tecnico/bandejas`,label:`Bandejas`},__navHerramientas={to:`/tecnico/herramientas`,label:`Herramientas`};function vl(){")

    const patronNavegacion = "let{usuario:e,alcance:t,logout:n}=Uc(),r=t===`gestor`?[...gl,_l]:gl;"
    const navegacionAuxiliar = "let{usuario:e,alcance:t,logout:n}=Uc(),r=e?.Nivel===`auxiliar`?[gl[0],__navBandejas,_l,_i,__navHerramientas]:t===`gestor`?[gl[0],gl[1],__navBandejas,gl[2],_l,...(e?.Nivel===`analista`?[]:[_i,__navHerramientas])]:e?.Nivel===`analista`?[gl[0],gl[1],__navBandejas,gl[2],__navHerramientas]:[gl[0],gl[1],__navBandejas,gl[2],_i,__navHerramientas];"
    if (!codigo.includes(patronNavegacion)) throw new Error("No se encontr\u00f3 la navegaci\u00f3n esperada")
    codigo = codigo.replace(patronNavegacion, navegacionAuxiliar)

    const opcionCertificaciones = ",{to:`/tecnico/certificaciones`,label:`Certificaciones`}"
    if (!codigo.includes(opcionCertificaciones)) throw new Error("No se encontr\u00f3 la opci\u00f3n Certificaciones esperada")
    codigo = codigo.replace(opcionCertificaciones, "")

    const marcadorRutaGestion = "(0,U.jsx)(zt,{path:`gestor`,element:(0,U.jsx)(AG,{})})"
    if (!codigo.includes(marcadorRutaGestion)) throw new Error("No se encontró la ruta de Gestión esperada")
    codigo = codigo.replace(marcadorRutaGestion, `${marcadorRutaGestion},(0,U.jsx)(zt,{path:\`inventario\`,element:(0,U.jsx)(InventarioEquipos,{})}),(0,U.jsx)(zt,{path:\`bandejas\`,element:(0,U.jsx)(BandejasModulo,{})}),(0,U.jsx)(zt,{path:\`herramientas\`,element:(0,U.jsx)(HerramientasModulo,{})})`)
    const marcadorRouter = "function NG(){"
    if (!codigo.includes(marcadorRouter)) throw new Error("No se encontró el inicio del router esperado")
    codigo = codigo.replace(marcadorRouter, () => `${codigoInventario}\n${codigoBandejas}\n${codigoHerramientas}\n${codigoReserva}\n${marcadorRouter}`)

    const patronBotonExportar = /r&&\(0,U\.jsx\)\(`button`,{onClick:F,disabled:j,className:`rounded-lg border border-\[var\(--color-border\)\] text-\[var\(--color-text\)\] text-sm font-medium px-4 py-2 disabled:opacity-50`,children:j\?`Exportando[\s\S]`:`Exportar CSV`}\)/
    if (!patronBotonExportar.test(codigo)) throw new Error("No se encontró el botón de exportación en Refacciones")
    codigo = codigo.replace(patronBotonExportar, (match) => `r&&(0,U.jsx)(BotonGestionReservas,{alActualizar:P}),${match}`)

    const patronExportacion = /async function qW\(\)\{[\s\S]*?\}async function JW\(/
    const consultaExportacion = codigo.match(patronExportacion)
    if (!consultaExportacion) throw new Error("No se encontr\u00f3 la consulta de exportaci\u00f3n esperada")

    const consultaAutorizadas = consultaExportacion[0].replace(
      /\.in\(`estado`,\[`Autorizada`,[^\]]+\]\)/,
      ".eq(`estado`,`Autorizada`)",
    )
    if (consultaAutorizadas === consultaExportacion[0]) {
      throw new Error("No se pudo limitar la exportaci\u00f3n a solicitudes autorizadas")
    }
    codigo = codigo.replace(consultaExportacion[0], consultaAutorizadas)

    const patronDemoAuth = "if(localStorage.getItem(Bc)===`true`){e&&n(`demo`);return}"
    if (codigo.includes(patronDemoAuth)) {
      codigo = codigo.replace(
        patronDemoAuth,
        "if(localStorage.getItem(`modo_demo_jefe`)===`true`){e&&(i({Nivel:`jefe`,Empleado:`Jefe Demostraci\u00f3n`,Nombre:`Jefe Demostraci\u00f3n`,Clave:`JEFE`,Base:`TOCC`}),n(`autenticado`));return}" + patronDemoAuth
      )
    }
    codigo = codigo.replace(
      "if(localStorage.getItem(Bc)!==`true`){",
      "if(localStorage.getItem(Bc)!==`true`&&localStorage.getItem(`modo_demo_jefe`)!==`true`){"
    )
    codigo = codigo.replace("localStorage.removeItem(Bc)", "localStorage.removeItem(Bc),localStorage.removeItem(`modo_demo_jefe`)")

    const urlOriginal = JSON.stringify(bundleUrl.href)
    codigo = codigo.replaceAll(
      "import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href",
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