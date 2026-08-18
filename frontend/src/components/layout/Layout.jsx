import { Outlet, useLocation } from 'react-router-dom';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

function Layout() {
  const location = useLocation();

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="page-transition" key={location.pathname}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export default Layout;
