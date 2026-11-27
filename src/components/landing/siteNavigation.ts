import { useLocation, useNavigate } from 'react-router-dom'

export interface SiteNavItem {
  label: string
  id: string
}

// Secciones de la landing; se comparten con el footer de LandingPage
export const siteNavItems: SiteNavItem[] = [
  { label: 'Nosotros', id: 'quienes-somos' },
  { label: 'Especialidades', id: 'especialidades' },
  { label: 'Tecnología', id: 'tecnologia' },
  { label: 'Coberturas', id: 'coberturas' },
  { label: 'Contacto', id: 'contacto' },
]

export const TURNOS_PATH = '/turnos'

/**
 * Hook de navegación del sitio público: dentro de la landing hace scroll suave a la sección;
 * desde otra página (ej. /turnos) vuelve a la landing con el hash y LandingPage hace el scroll.
 */
export const useSiteNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const isLanding = location.pathname === '/'

  const goToSection = (id: string) => {
    if (isLanding) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigate(`/#${id}`)
  }

  const goHome = () => {
    if (isLanding) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate('/')
  }

  const goToTurnos = () => {
    navigate(TURNOS_PATH)
    window.scrollTo({ top: 0 })
  }

  return { goToSection, goHome, goToTurnos, isTurnos: location.pathname === TURNOS_PATH }
}
