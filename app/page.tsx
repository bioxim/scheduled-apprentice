'use client';
import React, { useState } from 'react';
import { CheckCircle2, Circle, Target, Trophy, ExternalLink, Calendar, Code, Shield } from 'lucide-react';

export default function TrackerDashboard() {
  // Estado para el progreso de las tareas
  const [tasks, setTasks] = useState([
    { id: 1, category: 'Frontend', title: 'Empaquetar código del WalletContextProvider en GitHub', done: false },
    { id: 2, category: 'Frontend', title: 'Armar párrafo de presentación profesional', done: false },
    { id: 3, category: 'Frontend', title: 'Aplicar al primer bounty de UI/UX', done: false },
    { id: 4, category: 'Seguridad', title: 'Leer mi primer contrato en Solidity (Fase 1)', done: false },
    { id: 5, category: 'Seguridad', title: 'Comprender el ataque de Reentrancy', done: false },
    { id: 6, category: 'Seguridad', title: 'Resolver el primer nivel de Ethernaut', done: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
  };

  const progress = Math.round((tasks.filter(t => t.done).length / tasks.length) * 100);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 font-sans">
      <header className="mb-10 border-b border-slate-800 pb-6">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
          Centro de Comando Web3
        </h1>
        <p className="text-slate-400 mt-2 text-lg">Ruta dual: Monetización Frontend + Auditoría de Contratos</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* COLUMNA IZQUIERDA: Progreso y Tareas */}
        <div className="lg:col-span-2 space-y-8">

          {/* Tarjeta de Progreso General */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Target className="text-cyan-400" /> Progreso del Sprint
              </h2>
              <span className="text-xl font-bold text-emerald-400">{progress}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
              <div
                className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Lista de Tareas Interactivas */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="text-emerald-400" /> Plan de Acción
            </h2>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all duration-200 border ${task.done ? 'bg-slate-800/50 border-emerald-500/30' : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                    }`}
                >
                  <div className="flex items-center gap-4">
                    {task.done ? (
                      <CheckCircle2 className="text-emerald-400 w-6 h-6" />
                    ) : (
                      <Circle className="text-slate-500 w-6 h-6" />
                    )}
                    <span className={`${task.done ? 'line-through text-slate-500' : 'text-slate-200'} text-lg`}>
                      {task.title}
                    </span>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border ${task.category === 'Frontend' ? 'border-cyan-500/50 text-cyan-400 bg-cyan-500/10' : 'border-purple-500/50 text-purple-400 bg-purple-500/10'
                    }`}>
                    {task.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: Directorio y Resultados */}
        <div className="space-y-8">

          {/* Directorio de Oportunidades */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <ExternalLink className="text-purple-400" /> Directorio Oficial
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Code size={16} /> Bounties Frontend / UI
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="https://earn.superteam.fun/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 group">
                      <span>Superteam Earn (Solana)</span>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-cyan-400" />
                    </a>
                  </li>
                  <li>
                    <a href="https://bountycaster.xyz/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 group">
                      <span>Bountycaster (Base)</span>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-cyan-400" />
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Shield size={16} /> Seguridad y Auditoría
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="https://immunefi.com/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 group">
                      <span>Immunefi (Bug Bounties)</span>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-purple-400" />
                    </a>
                  </li>
                  <li>
                    <a href="https://code4rena.com/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 group">
                      <span>Code4rena (Auditorías)</span>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-purple-400" />
                    </a>
                  </li>
                  <li>
                    <a href="https://ethernaut.openzeppelin.com/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-slate-200 group">
                      <span>Ethernaut (Wargames)</span>
                      <ExternalLink size={16} className="text-slate-500 group-hover:text-purple-400" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Registro de Resultados */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-yellow-400">
              <Trophy /> Registro de Victorias
            </h2>
            <p className="text-slate-400 text-sm mb-4">Acá vas a ir anotando cada dólar ganado y cada bug encontrado para ver crecer tu pozo hacia el departamento.</p>
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 text-center">
              <span className="text-3xl font-black text-white">$ 0.00</span>
              <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Facturado este mes</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}