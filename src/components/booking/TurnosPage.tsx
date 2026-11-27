import React from 'react'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { dentalColors } from '../../config/colors'
import { SiteHeader } from '../landing/SiteHeader'
import { BookingForm } from './BookingForm'

// Página dedicada a la reserva online (/turnos), con la misma navegación y estética que la landing
export const TurnosPage: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-900 antialiased selection:bg-dental-primary selection:text-white">
      <SiteHeader />

      <main>
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: dentalColors.primary }}>
                  Agenda online
                </p>
                <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">
                  Tu próximo turno empieza acá.
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="max-w-lg text-base leading-7 text-slate-600 lg:ml-auto">
                  Elegí el servicio, el profesional y el horario que mejor se adapte a vos. La disponibilidad se actualiza en tiempo real.
                </p>
              </div>
            </div>

            <div className="mt-10 border border-slate-200 bg-slate-50 p-3 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.28)] sm:mt-12 sm:p-6 lg:p-8">
              <div className="border border-slate-200 bg-white p-2 sm:p-5">
                <BookingForm />
              </div>
            </div>

            {/* Alternativas de contacto para quien prefiera no reservar online */}
            <div className="mt-10 grid gap-4 border-t border-slate-200 pt-8 text-sm text-slate-600 sm:grid-cols-3">
              <a href="tel:01177115716" className="flex items-center gap-3 transition-all duration-200 hover:opacity-70">
                <Phone className="h-5 w-5 shrink-0" style={{ color: dentalColors.primary }} />
                <span className="font-semibold">(011) 7711-5716</span>
              </a>
              <a
                href="https://wa.me/5491140483693?text=Hola%20ODAF%20Odontolog%C3%ADa,%20quisiera%20consultar%20por%20un%20turno"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-all duration-200 hover:opacity-70"
              >
                <MessageCircle className="h-5 w-5 shrink-0" style={{ color: dentalColors.primary }} />
                <span className="font-semibold">Consultar por WhatsApp</span>
              </a>
              <span className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0" style={{ color: dentalColors.primary }} />
                <span className="font-semibold">2 de Mayo 2930 · Lanús Oeste</span>
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
