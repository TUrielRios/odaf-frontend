import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Import components and apps
import { LandingPage } from './landing/LandingPage'
import { LegalPage } from './landing/LegalPage'
import { TurnosPage } from './booking/TurnosPage'
import { AdminApp } from './admin/AdminApp'
import { PatientApp } from './patient-portal/PatientApp'

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      {/* La landing es la raíz; /turnos queda como página dedicada solo para reservar */}
      <Route path="/" element={<LandingPage />} />
      {/* /inicio se mantiene como alias para no romper links ya compartidos */}
      <Route path="/inicio" element={<Navigate to="/" replace />} />
      <Route path="/turnos" element={<TurnosPage />} />
      <Route path="/politica-de-privacidad" element={<LegalPage type="privacy" />} />
      <Route path="/terminos-de-uso" element={<LegalPage type="terms" />} />
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="/paciente/*" element={<PatientApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
