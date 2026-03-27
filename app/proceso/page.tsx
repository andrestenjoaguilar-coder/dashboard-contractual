const etapas = [
  {
    nombre: "Publicación aviso",
    fecha: "2026-03-20",
    estado: "completo",
    alerta: false,
  },
  {
    nombre: "Estudios previos",
    fecha: "2026-03-21",
    estado: "completo",
    alerta: false,
  },
  {
    nombre: "Proyecto de pliego",
    fecha: "2026-03-24",
    estado: "actual",
    alerta: false,
  },
  {
    nombre: "Observaciones",
    fecha: "2026-03-27",
    estado: "pendiente",
    alerta: true,
  },
  {
    nombre: "Pliego definitivo",
    fecha: "2026-03-30",
    estado: "pendiente",
    alerta: false,
  },
  {
    nombre: "Apertura",
    fecha: "2026-04-02",
    estado: "pendiente",
    alerta: false,
  },
];

const documentos = [
  { nombre: "Estudios previos", estado: true },
  { nombre: "Aviso convocatoria", estado: true },
  { nombre: "Pliego de condiciones", estado: false },
  { nombre: "Acto de apertura", estado: false },
  { nombre: "Informe de evaluación", estado: false },
  { nombre: "Acto de adjudicación", estado: false },
];

function getEstadoClasses(estado: string) {
  switch (estado) {
    case "completo":
      return {
        punto: "bg-emerald-500",
        linea: "bg-emerald-500",
        texto: "text-emerald-700",
        fondo: "bg-emerald-50 border-emerald-200",
      };
    case "actual":
      return {
        punto: "bg-amber-500",
        linea: "bg-gray-200",
        texto: "text-amber-700",
        fondo: "bg-amber-50 border-amber-200",
      };
    case "pendiente":
      return {
        punto: "bg-gray-300",
        linea: "bg-gray-200",
        texto: "text-gray-500",
        fondo: "bg-white border-gray-200",
      };
    default:
      return {
        punto: "bg-gray-300",
        linea: "bg-gray-200",
        texto: "text-gray-500",
        fondo: "bg-white border-gray-200",
      };
  }
}

export default function ProcesoDetalle() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 text-gray-900 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                Detalle del proceso
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                FDLSUBA-LP-001-2026
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Fortalecimiento de estrategias de convivencia escolar
              </p>
            </div>

            <div className="flex gap-2">
              <button className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50">
                Volver
              </button>
              <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800">
                Editar proceso
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">Modalidad</p>
              <p className="mt-1 text-sm font-medium">Licitación pública</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">Responsable</p>
              <p className="mt-1 text-sm font-medium">Andrés</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">Estado</p>
              <p className="mt-1 text-sm font-medium">En revisión</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">Prioridad</p>
              <p className="mt-1 text-sm font-medium">Alta</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs text-gray-500">Inicio SECOP</p>
              <p className="mt-1 text-sm font-medium">2026-03-22</p>
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-3">
          <section className="xl:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  Timeline del proceso
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Seguimiento visual de etapas según la modalidad del proceso.
                </p>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto">
              <div className="flex min-w-max items-start">
                {etapas.map((etapa, index) => {
                  const estilos = getEstadoClasses(etapa.estado);
                  const ultima = index === etapas.length - 1;

                  return (
                    <div
                      key={index}
                      className="flex min-w-[220px] flex-col items-start"
                    >
                      <div className="flex w-full items-center">
                        <div
                          className={`h-4 w-4 rounded-full ${estilos.punto}`}
                        />
                        {!ultima && (
                          <div
                            className={`h-1 flex-1 ${estilos.linea}`}
                          />
                        )}
                      </div>

                      <div
                        className={`mt-4 w-[200px] rounded-2xl border p-4 shadow-sm ${estilos.fondo}`}
                      >
                        <p className="text-sm font-medium text-gray-800">
                          {etapa.nombre}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Fecha objetivo: {etapa.fecha}
                        </p>
                        <p className={`mt-3 text-xs font-medium ${estilos.texto}`}>
                          {etapa.estado === "completo" && "Completado"}
                          {etapa.estado === "actual" && "En curso"}
                          {etapa.estado === "pendiente" && "Pendiente"}
                        </p>

                        {etapa.alerta && (
                          <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2">
                            <p className="text-xs font-medium text-rose-700">
                              Alerta: etapa próxima a vencer
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold tracking-tight">
                Alertas del proceso
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Elementos críticos para seguimiento inmediato.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
                  <p className="text-sm font-medium text-rose-700">
                    Observaciones próximas
                  </p>
                  <p className="mt-1 text-sm text-rose-600">
                    La etapa de observaciones vence el 2026-03-27.
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm font-medium text-amber-700">
                    Etapa actual en curso
                  </p>
                  <p className="mt-1 text-sm text-amber-600">
                    El proyecto de pliego aún está en revisión.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold tracking-tight">
                Checklist documental
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Estado de cargue de documentos mínimos.
              </p>

              <div className="mt-6 space-y-3">
                {documentos.map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3"
                  >
                    <p className="text-sm text-gray-700">{doc.nombre}</p>
                    <span
                      className={`text-xs font-medium ${
                        doc.estado ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {doc.estado ? "Cargado" : "Pendiente"}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}