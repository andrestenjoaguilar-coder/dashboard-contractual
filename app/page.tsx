"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Alerta = {
  id?: string;
  numero: string;
  nombre: string;
  modalidad: string;
  responsable: string;
  fecha_asignacion: string;
  fecha_inicio_secop: string;
  fecha_limite: string;
  estado: string;
  prioridad: string;
  created_at?: string;
};

function calcularDiasRestantes(fecha: string) {
  const hoy = new Date();
  const limite = new Date(fecha);
  const diff = limite.getTime() - hoy.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function getAlerta(fecha: string) {
  const dias = calcularDiasRestantes(fecha);

  if (dias < 0) {
    return { texto: "Vencido", clase: "text-red-600 font-semibold" };
  }
  if (dias <= 3) {
    return { texto: `Faltan ${dias} días`, clase: "text-orange-500" };
  }
  return { texto: `Faltan ${dias} días`, clase: "text-green-600" };
}

export default function Home() {
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [loading, setLoading] = useState(true);

  const [nuevo, setNuevo] = useState({
    numero: "",
    nombre: "",
    modalidad: "",
    responsable: "",
    fecha_asignacion: "",
    fecha_inicio_secop: "",
    fecha_limite: "",
    estado: "",
    prioridad: "",
  });

  useEffect(() => {
    obtenerAlertas();
  }, []);

  async function obtenerAlertas() {
    setLoading(true);
    const { data, error } = await supabase
      .from("alertas")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setAlertas(data);
    }

    setLoading(false);
  }

  async function crearAlerta() {
    const valores = Object.values(nuevo);

    if (valores.some((v) => !v)) {
      alert("Completa todos los campos");
      return;
    }

    const { error } = await supabase.from("alertas").insert([nuevo]);

    if (!error) {
      obtenerAlertas();
      setNuevo({
        numero: "",
        nombre: "",
        modalidad: "",
        responsable: "",
        fecha_asignacion: "",
        fecha_inicio_secop: "",
        fecha_limite: "",
        estado: "",
        prioridad: "",
      });
    }
  }

  const totalProcesos = alertas.length;

  const procesosVencidos = alertas.filter(
    (p) => calcularDiasRestantes(p.fecha_limite) < 0
  ).length;

  const procesosPorVencer = alertas.filter((p) => {
    const d = calcularDiasRestantes(p.fecha_limite);
    return d >= 0 && d <= 3;
  }).length;

  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-xl font-semibold mb-4">
        Dashboard Contractual
      </h1>

      {/* CONTADORES */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow">
          Total: {totalProcesos}
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          Vencidos: {procesosVencidos}
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          Próximos: {procesosPorVencer}
        </div>
      </div>

      {/* FORMULARIO */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-3 gap-3">
        {Object.keys(nuevo).map((campo) => (
          <input
            key={campo}
            placeholder={campo.replaceAll("_", " ")}
            value={(nuevo as any)[campo]}
            onChange={(e) =>
              setNuevo({ ...nuevo, [campo]: e.target.value })
            }
            className="border p-2 rounded"
          />
        ))}

        <button
          onClick={crearAlerta}
          className="bg-blue-600 text-white p-2 rounded col-span-3"
        >
          Crear alerta
        </button>
      </div>

      {/* TABLA */}
      <div className="bg-white rounded-xl shadow p-4">
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th>Número</th>
                <th>Estado</th>
                <th>Alerta</th>
              </tr>
            </thead>
            <tbody>
              {alertas.map((p) => {
                const alerta = getAlerta(p.fecha_limite);

                return (
                  <tr key={p.numero} className="border-t">
                    <td>{p.numero}</td>
                    <td>{p.estado}</td>
                    <td className={alerta.clase}>
                      {alerta.texto}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}