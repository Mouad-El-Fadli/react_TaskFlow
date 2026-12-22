import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-mark">✓</span>
          <span>TaskFlow</span>
        </NavLink>
        <nav aria-label="Navigation principale">
          <NavLink to="/" end>
            Mes tâches
          </NavLink>
          <NavLink to="/ajouter">Ajouter une tâche</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Application de gestion de tâches — React & json-server made it by lean_moe</p>
      </footer>
    </div>
  )
}

export default Layout
