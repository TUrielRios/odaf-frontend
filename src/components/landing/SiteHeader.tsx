import React, { useState } from 'react'
import { ArrowUpRight, CalendarDays, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { dentalColors } from '../../config/colors'
import { siteNavItems, useSiteNavigation } from './siteNavigation'

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { goToSection, goHome, goToTurnos, isTurnos } = useSiteNavigation()

  // Envuelve cada acción para cerrar el menú móvil antes de navegar
  const withMenuClose = (action: () => void) => () => {
    setMobileMenuOpen(false)
    action()
  }

  return (
    <>
      {/* Contacto inmediato */}
      <div className="hidden border-b border-white/10 text-white sm:block" style={{ backgroundColor: dentalColors.primaryDark }}>
        <div className="mx-auto flex h-10 max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
            Odontología integral en Lanús Oeste · 33 años de trayectoria
          </p>
          <div className="flex items-center gap-7 text-xs font-medium text-white/85">
            <a href="tel:01177115716" className="flex items-center gap-2 transition-all duration-200 hover:text-white" title="Llamar a ODAF">
              <Phone className="h-3.5 w-3.5" />
              (011) 7711-5716
            </a>
            <a
              href="https://wa.me/5491140483693"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-all duration-200 hover:text-white"
              title="Enviar WhatsApp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              11 4048-3693
            </a>
            <span className="hidden items-center gap-2 xl:flex">
              <MapPin className="h-3.5 w-3.5" />
              2 de Mayo 2930
            </span>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[88px] max-w-[1400px] items-center justify-between px-5 sm:px-6 lg:px-10">
          <button
            type="button"
            onClick={withMenuClose(goHome)}
            className="flex shrink-0 items-center transition-all duration-200 hover:opacity-80"
            aria-label="Volver al inicio"
          >
            <img
              src="/assets/odaf-logo.png"
              alt="ODAF Odontología"
              className="h-12 w-auto object-contain sm:h-14"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
          </button>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Navegación principal">
            {siteNavItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSection(item.id)}
                className="relative py-3 text-[13px] font-semibold text-slate-600 transition-all duration-200 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-dental-primary after:transition-transform after:duration-200 hover:text-slate-950 hover:after:scale-x-100"
              >
                {item.label}
              </button>
            ))}
            {/* Pestaña de turnos: página dedicada a la reserva online */}
            <button
              type="button"
              onClick={goToTurnos}
              aria-current={isTurnos ? 'page' : undefined}
              className={`relative flex items-center gap-1.5 py-3 text-[13px] font-semibold transition-all duration-200 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-dental-primary after:transition-transform after:duration-200 hover:after:scale-x-100 ${isTurnos ? 'after:scale-x-100' : 'after:scale-x-0 hover:opacity-80'}`}
              style={{ color: dentalColors.primary }}
            >
              <CalendarDays className="h-4 w-4" />
              Turnos
            </button>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/paciente"
              className="rounded-full px-4 py-3 text-xs font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-950"
            >
              Portal paciente
            </a>
            <button
              type="button"
              onClick={goToTurnos}
              className="group flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg active:translate-y-0"
              style={{ backgroundColor: dentalColors.primary }}
            >
              Reservar turno
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={withMenuClose(goToTurnos)}
              className="rounded-full px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: dentalColors.primary }}
            >
              Turnos
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
              className="rounded-full p-2.5 text-slate-700 transition-all duration-200 hover:bg-slate-100"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-3 shadow-xl md:hidden">
            <nav className="mx-auto max-w-lg" aria-label="Navegación móvil">
              {siteNavItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={withMenuClose(() => goToSection(item.id))}
                  className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left text-sm font-semibold text-slate-800 transition-all duration-200 hover:pl-1"
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] font-bold text-slate-400">0{index + 1}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={withMenuClose(goToTurnos)}
                className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left text-sm font-bold transition-all duration-200 hover:pl-1"
                style={{ color: dentalColors.primary }}
              >
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  Turnos
                </span>
                <span className="text-[10px] font-bold">0{siteNavItems.length + 1}</span>
              </button>
              <div className="grid grid-cols-2 gap-3 pt-5">
                <a href="/paciente" className="rounded-full border border-slate-200 px-4 py-3 text-center text-xs font-semibold text-slate-700">
                  Portal paciente
                </a>
                <a href="/admin" className="rounded-full border border-slate-200 px-4 py-3 text-center text-xs font-semibold text-slate-500">
                  Acceso personal
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
