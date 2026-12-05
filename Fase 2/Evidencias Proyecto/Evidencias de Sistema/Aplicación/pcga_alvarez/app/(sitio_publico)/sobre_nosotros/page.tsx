import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Users, 
  MapPin, 
  CheckCircle2, 
  History,
  FileSpreadsheet,
  ArrowRight,
  Wrench,
  Hammer,
  Building2,
  Phone,
  Mail
} from 'lucide-react';

const TRAYECTORIA_POR_ETAPA = [
  {
    etapa: 'Obras Recientes (2020 – 2026)',
    obras: [
      { periodo: 'Sep 2026 - En curso', proyecto: 'Faena Adriana Olguín', mandante: 'Constructora Londres para Conavicoop' },
      { periodo: 'May 2025 - Abr 2026', proyecto: 'Edificio Nativo Bellavista', mandante: 'Construk SpA. - Reñaca, Viña del Mar' },
      { periodo: 'Jul 2024 - Abr 2025', proyecto: 'Obra Parque Norte', mandante: 'Ardac Inmobiliaria - Reñaca' },
      { periodo: 'Feb 2022 - Jul 2023', proyecto: 'Vista Golf II', mandante: 'Fortaleza Inmobiliaria - Maitencillo' },
      { periodo: 'Jun 2022 - Ago 2023', proyecto: 'Obra Vista Cumming', mandante: 'Soc. Constructora Lota Ltda. - Quilpué' },
      { periodo: 'May 2021 - Nov 2022', proyecto: 'Paseo Dunas', mandante: 'Constructora Ardac Ltda. - Reñaca' },
      { periodo: 'Feb 2021 - Abr 2022', proyecto: 'Edificio Albamar II', mandante: 'Bezanilla Construcciones Ltda. - Reñaca' },
      { periodo: 'Ene 2020 - Abr 2021', proyecto: 'Casa Digna', mandante: 'Ingevalp - Serviu, Viña del Mar' },
    ]
  },
  {
    etapa: 'Trayectoria (2014 – 2019)',
    obras: [
      { periodo: 'Mar 2019 - Abr 2020', proyecto: 'Local 4 Norte', mandante: 'Bezanilla Construcciones Ltda. - Viña del Mar' },
      { periodo: 'May 2018 - Nov 2019', proyecto: 'Edificio Albamar I', mandante: 'Bezanilla Construcciones Ltda. - Reñaca' },
      { periodo: 'Feb 2018 - Dic 2018', proyecto: 'Supermercado Tottus Curauma', mandante: 'DPC Constructora Ltda.' },
      { periodo: 'Feb 2016 - Ago 2017', proyecto: 'Edificio Alto Lilenes', mandante: 'Constructora Ardac Ltda. - Concón' },
      { periodo: 'Feb 2016 - Jul 2017', proyecto: 'Edificio Vista Verde', mandante: 'Constructora Chiavari Ltda. - Quilpué' },
      { periodo: 'Mar 2016 - Jun 2017', proyecto: 'Edif. Jardines de Thompson', mandante: 'Constructora Lota Ltda. - Quilpué' },
      { periodo: 'Ene 2016 - Dic 2016', proyecto: 'Sub-Estación Carrera Pinto', mandante: 'Soluc. Integ. Codasol SpA. - Copiapó' },
      { periodo: 'Ene 2016 - Nov 2016', proyecto: 'Jardín Infantil Ventisca (JUNJI)', mandante: 'Constructora Visión SpA. - Quilpué' },
      { periodo: 'Mar 2015 - Jun 2016', proyecto: 'Edificio Viana', mandante: 'Constructora Ardac Ltda. - Viña del Mar' },
      { periodo: 'Mar 2015 - Dic 2015', proyecto: 'Storage Center', mandante: 'DPC Constructora Ltda.' },
      { periodo: 'Abr 2015 - Dic 2015', proyecto: 'Comisaría Carabineros', mandante: 'Constructora B y C Ltda. - Concón' },
      { periodo: 'Ene 2015 - Nov 2015', proyecto: 'Planta Tratamiento Gases - Codelco', mandante: 'NEXXO S.A.' },
      { periodo: 'Jul 2014 - Oct 2015', proyecto: 'Super Bodega Acuenta Casablanca', mandante: 'DPC Constructora Ltda.' },
      { periodo: 'Feb 2014 - Ene 2015', proyecto: 'Planta Tresmontes Casablanca', mandante: 'DPC Constructora Ltda.' },
      { periodo: 'Feb 2014 - Dic 2014', proyecto: 'Planta Té Supremo Placilla', mandante: 'DPC Constructora Ltda.' },
      { periodo: 'Ene 2014 - Dic 2014', proyecto: 'Hiper Tottus Reñaca', mandante: 'DPC Constructora Ltda.' },
      { periodo: 'Mar 2014 - Nov 2014', proyecto: 'Sede Social El Sauce', mandante: 'Icafal S.A.' },
      { periodo: 'Feb 2014 - Oct 2014', proyecto: 'Centro Comercial Reñaca', mandante: 'Desarrollo de Proyectos y Construcción Ltda.' },
      { periodo: 'Ene 2014 - Ago 2014', proyecto: 'Locales Viña del Mar', mandante: 'Constructora Tierra' },
    ]
  },
  {
    etapa: 'Trayectoria (2000 – 2013)',
    obras: [
      { periodo: 'Abr 2013 - Dic 2013', proyecto: 'Obra P.F. Concón', mandante: 'MK Construcción Ingeniería e Inmobiliaria Ltda.' },
      { periodo: 'Ene 2013 - Dic 2013', proyecto: 'Edificio Viña Plaza 6', mandante: 'Icafal VEI Construcción Ltda.' },
      { periodo: 'Mar 2012 - Nov 2012', proyecto: 'Estacionamiento Colegio Alemán', mandante: 'Icafal VEI Construcción Ltda.' },
      { periodo: 'Ene 2012 - Dic 2012', proyecto: 'Edificio Viña Plaza 5', mandante: 'Icafal VEI Construcción' },
      { periodo: 'Oct 2011 - Sep 2012', proyecto: 'Edificio Cerro Paraíso 2', mandante: 'Icafal VEI Construcción Valparaíso Ltda.' },
      { periodo: 'Feb 2011 - Nov 2012', proyecto: 'Edificio Cerro Paraíso', mandante: 'Icafal VEI Construcción Ltda.' },
      { periodo: 'Ene 2011 - Nov 2011', proyecto: 'Hites La Serena', mandante: 'Icafal Ingeniería y Construcción S.A.' },
      { periodo: 'Abr 2010 - Jul 2011', proyecto: 'Edificios La Foresta de Montemar', mandante: 'Constructora Alborada Ltda.' },
      { periodo: 'Feb 2010 - Mar 2011', proyecto: 'Edificio Viña Plaza 4', mandante: 'Icafal Ingeniería y Construcción S.A.' },
      { periodo: 'Ene 2010 - Dic 2010', proyecto: 'Edificio Parque Portales', mandante: 'Icafal Ingeniería y Construcción S.A. - Valparaíso' },
      { periodo: 'Ene 2010 - Dic 2010', proyecto: 'Edificio Viña Plaza 3 (Cencosud)', mandante: 'Icafal Ingeniería y Construcción S.A.' },
      { periodo: 'Mar 2009 - Jul 2010', proyecto: 'Edificios Parcelas X8', mandante: 'Icafal Ingeniería y Construcción S.A. - Reñaca' },
      { periodo: 'Mar 2009 - Dic 2009', proyecto: 'Restaurant Tierra de Fuego', mandante: 'Icafal Ingeniería y Construcción S.A.' },
      { periodo: 'Nov 2008 - Jul 2009', proyecto: 'Edificios Parcelas X-Y', mandante: 'Icafal Ingeniería y Construcción S.A. - Reñaca' },
      { periodo: 'Mar 2007 - Jun 2008', proyecto: 'Edificio Suncity', mandante: 'PazCorp S.A. - Viña del Mar' },
      { periodo: 'Feb 2007 - May 2008', proyecto: 'Edificio Playa Paraíso', mandante: 'Icafal Ingeniería y Construcción S.A. - Valparaíso' },
      { periodo: 'Feb 2006 - Dic 2006', proyecto: 'Edificio Stgodowntown 5', mandante: 'Icafal Ingeniería y Construcción S.A. - Santiago' },
      { periodo: 'Mar 2005 - Ene 2006', proyecto: 'Edificios Viña Plaza 1-2', mandante: 'Icafal Ingeniería y Construcción S.A.' },
      { periodo: 'Feb 2004 - Dic 2004', proyecto: 'La Polar', mandante: 'Icafal Ingeniería y Construcción S.A. - Valparaíso' },
      { periodo: 'Jul 2003 - Dic 2004', proyecto: 'Edificio Foresta Plaza E1 (Gran Av.)', mandante: 'Icafal Ingeniería y Construcción S.A.' },
      { periodo: 'Mar 2002 - Dic 2003', proyecto: 'Edificios Vista Paraíso', mandante: 'Icafal Ingeniería y Construcción S.A. - Valparaíso' },
      { periodo: 'Abr 2001 - Jul 2002', proyecto: 'Barrio Los Bosques Chicureo', mandante: 'Constructora Consorcio Chicureo Ltda.' },
      { periodo: 'May 2000 - Nov 2001', proyecto: 'Edificios Bahía Paraíso A-B / Plaza Paraíso A-B / Casas Parcelas X6-X7 / Edificio La Portada de Reñaca / Conjunto Normandie / Edificio Colonial de Valparaíso', mandante: 'Ingeniería y Construcción Icafal Ltda. (Valparaíso, Reñaca, Quintero)' },
    ]
  }
];

export default function SobreNosotrosPage() {
  return (
    <div className="bg-[#F1F6F4] text-black min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-14">
        
        {/* 1. HERO INSTITUCIONAL DE TRAYECTORIA */}
        <section className="bg-[#172B36] text-white rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden border border-[#234050]">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FF9932_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center space-x-2 bg-[#FF9932]/20 border border-[#FF9932]/40 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#FF9932]">
                <History className="w-4 h-4 text-[#FF9932]" />
                <span>Carlos Alberto Álvarez Villar Contratista en Construcción E.I.R.L. • RUT: 77.974.309-8</span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Especialistas en Enfierradura con Más de 25 Años de Experiencia
              </h1>
              
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                Empresa especializada en trabajos de enfierradura en el sector de la construcción. Nuestra trayectoria comprende proyectos habitacionales, comerciales, industriales y de infraestructura, principalmente en la Región de Valparaíso y otras regiones del país.
              </p>
            </div>

          </div>
        </section>

        {/* 2. BASE OPERATIVA Y DATOS DE LA EMPRESA (EXACTOS DEL CV) */}
        <section className="bg-white border border-slate-300 rounded-2xl p-8 shadow-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2.5 text-black font-bold text-xl">
                <MapPin className="w-6 h-6 text-[#FF9932] shrink-0" />
                <h2>Ubicación y Cobertura Operativa</h2>
              </div>
              <p className="text-slate-800 text-sm font-semibold">
                Base Central: Viña del Mar, Región de Valparaíso, Chile.
              </p>
              <p className="text-slate-600 text-xs max-w-2xl">
                Ejecución de trabajos de enfierradura para distintas escalas de obra en la Región de Valparaíso (Viña del Mar, Reñaca, Valparaíso, Concón, Quilpué, Maitencillo, Quintero, Casablanca, Placilla) y proyectos en Santiago, La Serena y Copiapó.
              </p>
            </div>
            
            <div className="bg-[#F1F6F4] px-8 py-5 rounded-xl border border-slate-300 text-center min-w-[220px] shrink-0">
              <span className="block text-3xl font-extrabold text-black">+25 Años</span>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Trayectoria en Enfierradura</span>
            </div>
          </div>
        </section>

        {/* 3. CAPACIDADES Y COMPROMISO (TEXTUALES DEL CV - PÁG. 2) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { titulo: 'Todas las Escalas', sub: 'Proyectos habitacionales, comerciales e industriales', icono: Building2 },
            { titulo: '40 mm / 42 mm', sub: 'Doblado hasta 40 mm y corte hasta 42 mm', icono: Wrench },
            { titulo: 'Adhesión a ACHS', sub: 'Asociación Chilena de Seguridad', icono: ShieldCheck },
            { titulo: 'Normativa Vigente', sub: 'Cumplimiento en subcontratación y EPP', icono: CheckCircle2 },
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-300 rounded-xl p-6 text-center space-y-3 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#F1F6F4] text-[#FF9932] flex items-center justify-center border border-slate-300">
                <item.icono className="w-6 h-6 text-[#FF9932]" />
              </div>
              <h3 className="text-xl font-extrabold text-black">{item.titulo}</h3>
              <p className="text-xs text-slate-600 font-medium">{item.sub}</p>
            </div>
          ))}
        </section>

        {/* 4. EQUIPAMIENTO ESPECIALIZADO PARA PROCESAMIENTO DE ACERO (INVENTARIO OFICIAL PÁGS. 3-4) */}
        <section className="space-y-6">
          <div className="border-b border-slate-300 pb-4">
            <span className="text-[#FF9932] font-bold text-xs uppercase tracking-wider">Maquinaria y Equipamiento</span>
            <h2 className="text-2xl font-extrabold text-black flex items-center space-x-2 mt-1">
              <Wrench className="w-6 h-6 text-[#FF9932]" />
              <span>Equipos Eléctricos Trifásicos para Corte y Doblado de Fierro</span>
            </h2>
            <p className="text-slate-700 text-sm mt-1">
              Capacidades técnicas correspondientes al inventario oficial de la empresa. Todos los equipos operan con alimentación eléctrica trifásica de 380 V.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                titulo: 'Cortadora de Fierro BMTP · Modelo S 50',
                detalles: [
                  'Cantidad: 1 unidad • Capacidad de corte máximo: Ø 42 mm.',
                  'Potencia del motor: 5,5 HP / 4,1 kW • Peso operativo: 420 kg.',
                  'Alimentación eléctrica trifásica: 380 V.'
                ],
                imagen: '/Cortadora_de_fierro_Modelo_S_50.jpg'
              },
              {
                titulo: 'Dobladora de Fierro BMTP · Modelo PS 45',
                detalles: [
                  'Cantidad: 1 unidad • Capacidad de doblado máximo: Ø 36 mm.',
                  'Potencia: 5 HP / 3,7 kW • Velocidad: 6/12 rpm • Peso: 540 kg.',
                  'Alimentación eléctrica trifásica: 380 V.'
                ],
                imagen: '/Dobladora_de_fierro_Modelo_PS_45.jpg'
              },
              {
                titulo: 'Dobladora de Fierro BMTP · Modelo PS 50',
                detalles: [
                  'Cantidad: 1 unidad • Capacidad de doblado máximo: Ø 40 mm.',
                  'Potencia: 5 HP / 3,7 kW • Velocidad: 4/7 rpm • Peso: 580 kg.',
                  'Alimentación eléctrica trifásica: 380 V.'
                ],
                imagen: '/Dobladora_de_fierro_Modelo_PS_50.jpg'
              },
              {
                titulo: 'Dobladora de Fierro · Modelo GW-50C',
                detalles: [
                  'Cantidad: 1 unidad • Capacidad de doblado máximo: Ø 40 mm.',
                  'Potencia: 4 kW • Velocidad: 11 rpm • Peso: 580 kg.',
                  'Alimentación eléctrica trifásica: 380 V.'
                ],
                imagen: '/Dobladora_de_fierro_Modelo_GW-50C.avif'
              }
            ].map((eq, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between group hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-64 w-full bg-slate-100 overflow-hidden flex items-center justify-center p-4">
                  <Image 
                    src={eq.imagen} 
                    alt={eq.titulo} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-105 p-2" 
                  />
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between border-t border-slate-200">
                  <h3 className="font-bold text-black text-base group-hover:text-[#FF9932] transition-colors">{eq.titulo}</h3>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {eq.detalles.map((det, dIdx) => (
                      <li key={dIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9932] shrink-0 mt-0.5" />
                        <span>{det}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Equipamiento Complementario exacto del CV */}
          <div className="bg-white border border-slate-300 rounded-2xl p-6 space-y-3 shadow-xs">
            <h3 className="text-base font-extrabold text-black flex items-center gap-2">
              <Hammer className="w-5 h-5 text-[#FF9932]" />
              <span>Equipamiento Complementario</span>
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Esmeriles angulares; dobladoras manuales; grifas, machinas, chotas y herramientas menores; elementos de protección personal (EPP).
            </p>
          </div>
        </section>

        {/* 5. EQUIPO CAPACITADO Y SEGURIDAD LABORAL */}
        <section className="bg-white border border-slate-300 rounded-2xl p-8 space-y-6 shadow-xs">
          <div className="flex items-center space-x-3 border-b border-slate-300 pb-4">
            <Users className="w-6 h-6 text-[#FF9932]" />
            <h2 className="text-2xl font-extrabold text-black">Equipo Capacitado y Cumplimiento Laboral</h2>
          </div>
          
          <p className="text-slate-700 text-sm leading-relaxed max-w-4xl">
            Contamos con personal capacitado para la ejecución de trabajos de enfierradura en distintas escalas de obra, operando con compromiso, calidad, seguridad y estricto cumplimiento de la normativa de subcontratación vigente.
          </p>

          <div className="border-t border-slate-300 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">Organismo Administrador de Seguridad Laboral</p>
              <p className="text-sm font-semibold text-black mt-1">
                Empresa adherida a la <strong className="text-[#FF9932]">Asociación Chilena de Seguridad (ACHS)</strong> con dotación equipada con implementos de protección personal (EPP).
              </p>
            </div>
          </div>
        </section>

        {/* 6. TRAYECTORIA COMPLETA DE PROYECTOS (2000 – 2026) */}
        <section className="space-y-8">
          <div className="border-b border-slate-300 pb-4">
            <span className="text-[#FF9932] font-bold text-xs uppercase tracking-wider">Antecedentes Verificables</span>
            <h2 className="text-2xl font-extrabold text-black mt-1">Historial Completo de Obras y Mandantes (2000 – 2026)</h2>
            <p className="text-slate-700 text-sm mt-1">Relación íntegra de proyectos ejecutados y mandantes consignados en el currículum oficial de la empresa.</p>
          </div>

          <div className="space-y-8">
            {TRAYECTORIA_POR_ETAPA.map((bloque, bIdx) => (
              <div key={bIdx} className="bg-white rounded-2xl border border-slate-300 overflow-hidden shadow-xs">
                <div className="bg-[#172B36] px-6 py-3.5 text-white font-bold text-sm flex items-center justify-between">
                  <span>{bloque.etapa}</span>
                  <span className="text-xs font-mono text-[#FF9932]">{bloque.obras.length} registros</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F1F6F4] text-slate-700 uppercase font-bold text-xs border-b border-slate-300">
                      <tr>
                        <th className="py-3 px-6 w-48">Período</th>
                        <th className="py-3 px-6">Obra / Proyecto</th>
                        <th className="py-3 px-6">Mandante / Constructora</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {bloque.obras.map((o, oIdx) => (
                        <tr key={oIdx} className="hover:bg-[#F1F6F4]/70 transition-colors">
                          <td className="py-3 px-6 font-mono font-bold text-[#FF9932] whitespace-nowrap">{o.periodo}</td>
                          <td className="py-3 px-6 font-semibold text-black">{o.proyecto}</td>
                          <td className="py-3 px-6 text-slate-700">{o.mandante}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. CTA Y CONTACTO DIRECTO */}
        <section className="bg-white border border-slate-300 rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 text-center lg:text-left">
            <h3 className="text-lg font-bold text-black">¿Necesitas cotizar partidas de enfierradura para tu obra?</h3>
            <p className="text-xs text-slate-700">
              Contacto directo: <strong>Carlos Álvarez Villar</strong> • <Phone className="w-3.5 h-3.5 inline text-[#FF9932]" /> +56 9 4291 3255 • <Mail className="w-3.5 h-3.5 inline text-[#FF9932]" /> ma.alvarezgonzalez@hotmail.com
            </p>
          </div>
          <Link
            href="/contacto"
            className="px-6 py-3 bg-[#FF9932] hover:bg-[#e08528] text-white font-bold rounded-lg text-xs shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4 text-white" />
            <span>Solicitar Cotización</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </section>

      </div>
    </div>
  );
}