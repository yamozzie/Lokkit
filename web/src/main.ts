import './styles/main.css';
import { router } from './router';
import { session } from './store/session'
import { renderDashboard } from './pages/dashboard/dashboard';
import { renderLogin } from './pages/login/login';
import { renderRegister } from './pages/register/register';
import { authApi } from './api/auth';

function authGuard(handler: () => void): ()=> void {
  return () => {
    if (!session.isAuthenticated()) {
      router.navigate('/login')
      return
    }
    handler()
  }
}

async function bootstrap(): Promise<void> {
  if (!session.isAuthenticated()) {
    try {
      const user = await authApi.me()
      session.setUser(user)
    } catch {

    }
  }

  router.on('/dashboard', authGuard(renderDashboard));
  router.on('/register', renderRegister);
  router.on('/login', renderLogin);
  router.notFound(() => router.navigate('/login'));

  router.start();
}

bootstrap()