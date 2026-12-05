import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, HardHat, ArrowRight, Phone } from 'lucide-react';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Carlos Alberto Álvarez Villar | Contratista en Construcción E.I.R.L.',
  description: 'Especialistas en enfierradura para obras de edificación, infraestructura, proyectos habitacionales, comerciales e industriales en la Región de Valparaíso y otras regiones.',
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F6F4] text-black">
      
      {/* Topbar en color secundario #172B36 con letras blancas */}
      <div className="bg-[#172B36] text-white text-xs py-2 px-6 border-b border-[#234050]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <HardHat className="w-3.5 h-3.5 text-[#FF9932]" />
              Más de 25 Años de Experiencia en Enfierradura
            </span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline text-slate-300">RUT 77.974.309-8 • Viña del Mar, Región de Valparaíso</span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="tel:+56942913255" 
              className="hover:text-[#FF9932] transition-colors hidden sm:flex items-center gap-1.5 text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF9932]" />
              <span>+56 9 4291 3255</span>
            </a>
            <span className="hidden md:inline text-slate-500">|</span>
            <a 
              href="mailto:ma.alvarezgonzalez@hotmail.com" 
              className="hover:text-[#FF9932] transition-colors flex items-center gap-1.5 text-white"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF9932]" />
              <span className="hidden md:inline">ma.alvarezgonzalez@hotmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Header en color principal #F1F6F4 con letras negras */}
      <header className="sticky top-0 z-40 w-full bg-[#F1F6F4]/95 backdrop-blur-md shadow-sm border-b border-slate-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-20 px-6 lg:px-8">
          
          {/* Logo y Razón Social */}
          <Link href="/" className="flex items-center space-x-3 group py-2">
            <div className="bg-white p-1 h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center shrink-0 rounded-xl border border-slate-300 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <img 
                src="/logo-alvarez.svg" 
                alt="Logo Álvarez Enfierradura" 
                className="max-h-full max-w-full object-contain"
              />
            </div>
            
            <div className="flex flex-col justify-center">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight leading-none text-black group-hover:text-[#FF9932] transition-colors">
                Carlos Alberto Álvarez Villar
              </span>
              <span className="text-xs font-semibold text-[#FF9932] mt-1 tracking-wide uppercase">
                Contratista en Construcción E.I.R.L. • Enfierradura
              </span>
            </div>
          </Link>

          {/* Menú Desktop con botón de contraste en color complementario #FF9932 */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold">
            <Link 
              href="/sobre_nosotros" 
              className="text-black hover:text-[#FF9932] transition-colors"
            >
              Sobre Nosotros
            </Link>
            <Link 
              href="/trabaja_con_nosotros" 
              className="text-black hover:text-[#FF9932] transition-colors"
            >
              Trabaja con Nosotros
            </Link>
            <Link 
              href="/contacto" 
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-[#FF9932] hover:bg-[#e08528] text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Cotizar Obra</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </nav>

        </div>
      </header>

      {/* Contenido en color principal #F1F6F4 con letras negras */}
      <main className="flex-grow bg-[#F1F6F4] text-black">{children}</main>

      {/* Footer en color secundario #172B36 con letras blancas */}
      <footer className="bg-[#172B36] text-white border-t-4 border-[#FF9932] py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF9932]" />
              <h2 className="text-xl font-extrabold text-white">
                Carlos Alberto Álvarez Villar E.I.R.L.
              </h2>
            </div>
            <p className="text-slate-300 text-sm max-w-md leading-relaxed">
              Especialistas en enfierradura con más de 25 años de experiencia en proyectos habitacionales, comerciales, industriales y de infraestructura.
            </p>
            <p className="text-xs text-[#FF9932] font-semibold">
              Adheridos a la Asociación Chilena de Seguridad (ACHS) • Viña del Mar, Región de Valparaíso y otras regiones.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#FF9932] transition-colors">Inicio</Link>
              </li>
              <li>
                <Link href="/sobre_nosotros" className="hover:text-[#FF9932] transition-colors">Sobre Nosotros y Maquinaria</Link>
              </li>
              <li>
                <Link href="/trabaja_con_nosotros" className="hover:text-[#FF9932] transition-colors">Trabaja con Nosotros</Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-[#FF9932] transition-colors">Contacto y Presupuestos</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Contacto Directo</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <a 
                href="tel:+56942913255" 
                className="hover:text-[#FF9932] transition-colors flex items-center space-x-2"
              >
                <Phone className="w-4 h-4 text-[#FF9932] shrink-0" />
                <span>+56 9 4291 3255</span>
              </a>
              <a 
                href="mailto:ma.alvarezgonzalez@hotmail.com" 
                className="hover:text-[#FF9932] transition-colors flex items-center space-x-2"
              >
                <Mail className="w-4 h-4 text-[#FF9932] shrink-0" />
                <span className="truncate">ma.alvarezgonzalez@hotmail.com</span>
              </a>
              <p className="text-xs text-slate-400 pt-1">
                Carlos Álvarez Villar • RUT 77.974.309-8 • Viña del Mar.
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-[#234050] flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Carlos Alberto Álvarez Villar Contratista en Construcción E.I.R.L. Todos los derechos reservados.</p>
          <p className="text-slate-300">Álvarez Enfierradura • RUT 77.974.309-8</p>
        </div>
      </footer>

    </div>
  );
}