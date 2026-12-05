'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Building2, 
  Wrench, 
  ShieldCheck, 
  HardHat, 
  ArrowRight, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  X, 
  FileText,
  Hammer,
  FileSpreadsheet,
  Users,
  Phone,
  Mail
} from 'lucide-react';

interface ObraDestacada {
  id: number;
  titulo: string;
  categoria: string;
  cliente: string;
  ubicacion: string;
  periodo: string;
  partida: string;
  descripcion: string;
  detallesTecnicos: string[];
  imagen: string;
}

const OBRAS_EMBLEMATICAS: ObraDestacada[] = [
  {
    id: 1,
    titulo: 'Edificio Nativo Bellavista',
    categoria: 'Edificación en Altura',
    cliente: 'Construk SpA.',
    ubicacion: 'Reñaca, Viña del Mar',
    periodo: 'May 2025 – Abr 2026',
    partida: 'Habilitación y montaje integral de enfierradura estructural',
    descripcion: 'Ejecución completa de partidas de enfierradura para proyecto residencial en el sector de Reñaca, Viña del Mar, bajo estándares de calidad y normativa de subcontratación vigente.',
    detallesTecnicos: [
      'Corte y doblado industrial en acero estructural hasta Ø40 mm / Ø42 mm',
      'Armado en terreno con cuadrillas especializadas y supervisión técnica directa',
      'Cumplimiento normativo de seguridad laboral bajo adhesión ACHS'
    ],
    imagen: '/obras/nativo-bellavista.jpg' 
  },
  {
    id: 2,
    titulo: 'Planta Tratamiento Gases - Codelco',
    categoria: 'Infraestructura Industrial / Minera',
    cliente: 'NEXXO S.A.',
    ubicacion: 'Región de Valparaíso',
    periodo: 'Ene 2015 – Nov 2015',
    partida: 'Enfierradura estructural para instalaciones industriales de alta exigencia',
    descripcion: 'Desarrollo de armaduras de refuerzo para obras civiles e industriales vinculadas a la Planta de Tratamiento de Gases de Codelco junto a NEXXO S.A.',
    detallesTecnicos: [
      'Ejecución bajo estrictos protocolos industriales y control de calidad',
      'Maquinaria eléctrica trifásica (380V) para doblado y corte de precisión',
      'Dotación equipada con elementos de protección personal (EPP) certificados'
    ],
    imagen: '/obras/planta-gases-codelco.jpg' 
  },
  {
    id: 3,
    titulo: 'Edificio Viña Plaza 3 (Cencosud)',
    categoria: 'Proyecto Comercial y Habitacional',
    cliente: 'Icafal Ingeniería y Construcción S.A.',
    ubicacion: 'Viña del Mar',
    periodo: 'Ene 2010 – Dic 2010',
    partida: 'Enfierradura estructural en complejo comercial y torre urbana',
    descripcion: 'Participación en la ejecución de enfierradura para el proyecto Edificio Viña Plaza 3 (Cencosud) ejecutado junto a Icafal Ingeniería y Construcción S.A.',
    detallesTecnicos: [
      'Integración en proyecto de gran envergadura comercial y urbana en Viña del Mar',
      'Suministro continuo de acero cortado y doblado según planos estructurales',
      'Trayectoria sostenida con Icafal en más de 15 proyectos entre 2000 y 2014'
    ],
    imagen: '/obras/vina-plaza-cencosud.jpg' 
  }
];

const HISTORIAL_CURRICULAR = [
  { periodo: 'Sep 2026 - En curso', nombre: 'Faena Adriana Olguín', mandante: 'Constructora Londres para Conavicoop', categoria: 'Habitacional' },
  { periodo: 'May 2025 - Abr 2026', nombre: 'Edificio Nativo Bellavista', mandante: 'Construk SpA. - Reñaca, Viña del Mar', categoria: 'Edificación' },
  { periodo: 'Jul 2024 - Abr 2025', nombre: 'Obra Parque Norte', mandante: 'Ardac Inmobiliaria - Reñaca', categoria: 'Edificación' },
  { periodo: 'Feb 2022 - Jul 2023', nombre: 'Vista Golf II', mandante: 'Fortaleza Inmobiliaria - Maitencillo', categoria: 'Inmobiliario' },
  { periodo: 'Jun 2022 - Ago 2023', nombre: 'Obra Vista Cumming', mandante: 'Soc. Constructora Lota Ltda. - Quilpué', categoria: 'Edificación' },
  { periodo: 'May 2021 - Nov 2022', nombre: 'Paseo Dunas', mandante: 'Constructora Ardac Ltda. - Reñaca', categoria: 'Edificación' },
  { periodo: 'Feb 2021 - Abr 2022', nombre: 'Edificio Albamar II', mandante: 'Bezanilla Construcciones Ltda. - Reñaca', categoria: 'Edificación' },
  { periodo: 'Ene 2020 - Abr 2021', nombre: 'Casa Digna', mandante: 'Ingevalp - Serviu, Viña del Mar', categoria: 'Habitacional / Público' },
];

export default function HomePage() {
  const [obraSeleccionada, setObraSeleccionada] = useState<ObraDestacada | null>(null);

  return (
    <div className="bg-[#F1F6F4] text-black min-h-screen">
      
      {/* 1. HERO INSTITUCIONAL EN COLOR SECUNDARIO #172B36 */}
      <section className="relative bg-[#172B36] border-b border-[#234050] overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FF9932_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 relative h-[380px] sm:h-[480px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#234050] group">
              <Image 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
                alt="Especialistas en Enfierradura - Carlos Alberto Álvarez Villar E.I.R.L."
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172B36]/85 via-transparent to-transparent" />
            </div>

            <div className="lg:col-span-5 lg:-ml-16 z-20 bg-[#172B36] border border-[#FF9932]/50 p-8 sm:p-10 rounded-2xl shadow-2xl text-white space-y-6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="inline-flex items-center space-x-2 bg-[#FF9932]/20 border border-[#FF9932]/40 px-3.5 py-1 rounded-full text-[#FF9932] text-xs font-bold uppercase tracking-wider">
                <HardHat className="w-4 h-4 text-[#FF9932]" />
                <span>Álvarez Enfierradura • Viña del Mar</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-white">
                Especialistas en Enfierradura para Construcción e Infraestructura
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Carlos Alberto Álvarez Villar Contratista en Construcción E.I.R.L. (RUT: 77.974.309-8). Más de 25 años de experiencia en enfierradura para proyectos habitacionales, comerciales, industriales y de infraestructura en la Región de Valparaíso y otras regiones.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/contacto"
                  className="inline-flex justify-center items-center px-6 py-3.5 bg-[#FF9932] hover:bg-[#e08528] text-white font-extrabold rounded-lg transition-all duration-200 shadow-lg text-sm hover:-translate-y-0.5"
                >
                  <FileSpreadsheet className="w-4 h-4 mr-2 text-white" />
                  <span>Cotizar Proyecto</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link
                  href="/trabaja_con_nosotros"
                  className="inline-flex justify-center items-center px-6 py-3.5 bg-[#234050] hover:bg-[#2c4f63] text-white font-semibold rounded-lg transition-all duration-200 border border-slate-600 text-sm hover:-translate-y-0.5"
                >
                  <Users className="w-4 h-4 mr-2 text-[#FF9932]" />
                  <span>Trabaja con Nosotros</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. BARRA DE CREDENCIALES (100% RESPALDADA EN PORTADA Y PERFIL DEL CV) */}
      <section className="bg-white border-b border-slate-300 py-6 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: Clock, valor: 'Más de 25 Años', sub: 'Experiencia Comprobada' },
            { icon: Wrench, valor: 'Hasta 40 / 42 mm', sub: 'Doblado y Corte de Acero' },
            { icon: Building2, valor: 'Obras de Toda Escala', sub: 'Habitacional, Comercial e Industrial' },
            { icon: ShieldCheck, valor: 'Adhesión a ACHS', sub: 'Normativa de Subcontratación' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center space-x-3 group p-2 rounded-lg transition-transform duration-200 hover:-translate-y-1">
              <div className="p-2.5 rounded-xl bg-[#F1F6F4] border border-slate-300 text-[#FF9932] transition-colors duration-200 group-hover:bg-[#172B36] group-hover:text-[#FF9932]">
                <item.icon className="w-6 h-6 shrink-0" />
              </div>
              <div className="text-left">
                <p className="text-base font-extrabold text-black leading-snug">{item.valor}</p>
                <p className="text-xs text-slate-600 font-medium">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OBRAS EMBLEMÁTICAS DEL CURRÍCULUM (BLOQUE VISUAL DE 3 TARJETAS COMO REFERENCIA) */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-300 pb-6">
          <div>
            <span className="text-[#FF9932] font-bold text-xs uppercase tracking-wider">Proyectos Emblemáticos</span>
            <h2 className="text-3xl font-extrabold text-black mt-1">Obras Destacadas en Nuestra Trayectoria</h2>
            <p className="text-slate-700 text-sm mt-1">Selección de proyectos representativos consignados en los antecedentes históricos de la empresa.</p>
          </div>
          <Link href="/sobre_nosotros" className="text-sm font-bold text-black hover:text-[#FF9932] flex items-center space-x-1.5 transition-colors">
            <span>Ver perfil empresarial y maquinaria</span>
            <ArrowRight className="w-4 h-4 text-[#FF9932]" />
          </Link>
        </div>

        {/* Tira visual de 3 tarjetas inspirada en la referencia */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBRAS_EMBLEMATICAS.map((obra) => (
            <article 
              key={obra.id}
              onClick={() => setObraSeleccionada(obra)}
              className="group relative h-80 rounded-2xl overflow-hidden border border-slate-300 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer bg-[#172B36]"
            >
              <Image 
                src={obra.imagen} 
                alt={obra.titulo} 
                fill 
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172B36] via-[#172B36]/45 to-transparent" />

              <span className="absolute top-4 left-4 bg-[#172B36]/90 text-white text-[11px] font-bold px-3 py-1 rounded-full border border-[#FF9932]/50">
                {obra.categoria}
              </span>

              <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                <span className="text-xs font-mono font-bold text-[#FF9932] block">{obra.periodo}</span>
                <h3 className="text-xl font-extrabold leading-snug group-hover:text-[#FF9932] transition-colors">
                  {obra.titulo}
                </h3>
                <p className="text-xs text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FF9932] shrink-0" />
                  <span>{obra.cliente} • {obra.ubicacion}</span>
                </p>
                <div className="pt-2 flex items-center text-xs font-bold text-[#FF9932]">
                  <span>Ver detalle de obra</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. HISTORIAL TÉCNICO CURRICULAR (TABLA OFICIAL 2020 - 2026) */}
      <section className="bg-white border-y border-slate-300 py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#FF9932] uppercase tracking-widest">Currículum Empresarial</span>
            <h2 className="text-3xl font-extrabold text-black">Obras Recientes (2020 – 2026)</h2>
            <p className="text-sm text-slate-700">Relación de proyectos y mandantes consignados en los antecedentes de la empresa, ordenados del más reciente al más antiguo.</p>
          </div>

          <div className="bg-[#F1F6F4] rounded-2xl shadow-xs border border-slate-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#172B36] text-white text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="py-4 px-6">Período</th>
                    <th className="py-4 px-6">Obra / Proyecto</th>
                    <th className="py-4 px-6">Mandante / Constructora</th>
                    <th className="py-4 px-6">Tipo de Proyecto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300 text-black bg-white">
                  {HISTORIAL_CURRICULAR.map((item, idx) => (
                    <tr key={idx} className="hover:bg-[#F1F6F4] transition-colors duration-150">
                      <td className="py-3.5 px-6 font-bold text-[#FF9932] font-mono whitespace-nowrap">{item.periodo}</td>
                      <td className="py-3.5 px-6 font-semibold text-black">{item.nombre}</td>
                      <td className="py-3.5 px-6 text-slate-700">{item.mandante}</td>
                      <td className="py-3.5 px-6">
                        <span className="inline-flex items-center bg-[#F1F6F4] text-black border border-slate-300 px-2.5 py-0.5 rounded text-xs font-semibold">
                          {item.categoria}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/sobre_nosotros"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#172B36] hover:bg-[#234050] text-white text-xs font-bold rounded-lg transition-colors"
            >
              <span>Revisar trayectoria histórica completa (2000 – 2026) y maquinaria</span>
              <ArrowRight className="w-4 h-4 text-[#FF9932]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. INVENTARIO REAL DE MAQUINARIA PARA PROCESAMIENTO DE ACERO */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-8">
        <div className="border-b border-slate-300 pb-4">
          <span className="text-[#FF9932] font-bold text-xs uppercase tracking-wider">Equipamiento Técnico</span>
          <h2 className="text-3xl font-extrabold text-black mt-1">Maquinaria Eléctrica para Corte y Doblado de Acero</h2>
          <p className="text-slate-700 text-sm mt-1">Inventario técnico de equipos propios trifásicos (380 V) para habilitación de fierro estructural.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              nombre: 'Cortadora de Fierro BMTP · Modelo S 50',
              especialidad: 'Corte de Acero de Refuerzo',
              capacidad: 'Corte máx. Ø 42 mm • 5,5 HP / 4,1 kW • 420 kg • 380 V',
              foto: '/Cortadora_de_fierro_Modelo_S_50.jpg'
            },
            {
              nombre: 'Dobladora de Fierro BMTP · Modelo PS 45',
              especialidad: 'Doblado Industrial',
              capacidad: 'Doblado máx. Ø 36 mm • 5 HP / 3,7 kW • 6/12 rpm • 540 kg • 380 V',
              foto: '/Dobladora_de_fierro_Modelo_PS_45.jpg'
            },
            {
              nombre: 'Dobladora de Fierro BMTP · Modelo PS 50',
              especialidad: 'Doblado de Alta Capacidad',
              capacidad: 'Doblado máx. Ø 40 mm • 5 HP / 3,7 kW • 4/7 rpm • 580 kg • 380 V',
              foto: '/Dobladora_de_fierro_Modelo_PS_50.jpg'
            },
            {
              nombre: 'Dobladora de Fierro · Modelo GW-50C',
              especialidad: 'Doblado de Precisión',
              capacidad: 'Doblado máx. Ø 40 mm • 4 kW • 11 rpm • 580 kg • 380 V',
              foto: '/Dobladora_de_fierro_Modelo_GW-50C.avif'
            }
          ].map((maq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-300 overflow-hidden shadow-xs flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden p-3">
                <Image 
                  src={maq.foto} 
                  alt={maq.nombre} 
                  fill 
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-105 p-2" 
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-2 border-t border-slate-200">
                <div>
                  <span className="text-[11px] font-bold text-[#FF9932] uppercase tracking-wider">{maq.especialidad}</span>
                  <h4 className="font-bold text-black text-sm mt-1 group-hover:text-[#FF9932] transition-colors">{maq.nombre}</h4>
                </div>
                <p className="text-xs text-slate-700 bg-[#F1F6F4] p-2.5 rounded-lg border border-slate-300 font-medium">
                  {maq.capacidad}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Datos directos de contacto del CV */}
        <div className="bg-[#172B36] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#234050]">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-extrabold text-white">Contacto Directo para Presupuestos y Licitaciones</h3>
            <p className="text-xs text-slate-300">Carlos Alberto Álvarez Villar • Viña del Mar, Región de Valparaíso</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
            <a href="tel:+56942913255" className="inline-flex items-center gap-2 bg-[#234050] hover:bg-[#2c4f63] px-4 py-2.5 rounded-lg border border-slate-600 transition-colors">
              <Phone className="w-4 h-4 text-[#FF9932]" />
              <span>+56 9 4291 3255</span>
            </a>
            <a href="mailto:ma.alvarezgonzalez@hotmail.com" className="inline-flex items-center gap-2 bg-[#234050] hover:bg-[#2c4f63] px-4 py-2.5 rounded-lg border border-slate-600 transition-colors">
              <Mail className="w-4 h-4 text-[#FF9932]" />
              <span>ma.alvarezgonzalez@hotmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. MODAL INTERACTIVO DE FICHA DE OBRA */}
      {obraSeleccionada && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B36]/80 backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setObraSeleccionada(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full bg-[#172B36]">
              <Image 
                src={obraSeleccionada.imagen} 
                alt={obraSeleccionada.titulo} 
                fill 
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover" 
              />
              <button 
                onClick={() => setObraSeleccionada(null)} 
                className="absolute top-4 right-4 bg-[#172B36]/90 hover:bg-black text-white p-2 rounded-full transition-transform hover:scale-110 cursor-pointer"
                aria-label="Cerrar ficha"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 bg-[#FF9932] text-white font-extrabold text-xs px-3 py-1 rounded shadow-xs">
                {obraSeleccionada.categoria}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-[#FF9932]">{obraSeleccionada.periodo}</span>
                <h3 className="text-2xl font-extrabold text-black mt-0.5">{obraSeleccionada.titulo}</h3>
                <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#FF9932] shrink-0" />
                  <span>{obraSeleccionada.ubicacion} • Mandante: <strong className="text-black">{obraSeleccionada.cliente}</strong></span>
                </p>
              </div>

              <div className="bg-[#F1F6F4] border-l-4 border-[#FF9932] p-4 rounded-r-lg">
                <span className="text-xs font-bold uppercase text-[#FF9932] tracking-wider block">Especialidad Ejecutada:</span>
                <p className="text-sm font-semibold text-black mt-0.5">{obraSeleccionada.partida}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-black uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#FF9932]" />
                  <span>Antecedentes del Proyecto</span>
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {obraSeleccionada.descripcion}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-sm font-bold text-black uppercase tracking-wider flex items-center gap-1.5">
                  <Hammer className="w-4 h-4 text-[#FF9932]" />
                  <span>Respaldo Técnico y Operativo</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-800">
                  {obraSeleccionada.detallesTecnicos.map((det, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF9932] shrink-0 mt-0.5" />
                      <span>{det}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-300 flex justify-end">
                <button
                  type="button"
                  onClick={() => setObraSeleccionada(null)}
                  className="px-6 py-2.5 bg-[#FF9932] hover:bg-[#e08528] text-white font-bold rounded-lg text-sm transition-all cursor-pointer"
                >
                  Cerrar Ficha
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}