import { authApi } from '../../api/auth';
import { router } from '../../router';
import { session } from '../../store/session';
import '../../styles/login.css'
import template from './login.html?raw'

export function renderLogin(): void {
    document.getElementById('app')!.innerHTML = template;

    const registerButton = document.querySelector('.register-button')
    registerButton?.addEventListener('click', () => router.navigate('/register'))
    const loginButton = document.querySelector('.login-button')
    loginButton?.addEventListener('click', handleLogin)
}

    async function handleLogin(): Promise<void> {
        const form = document.forms.namedItem('login-form') as HTMLFormElement | null;
        const emailInput = form?.elements.namedItem('login-form-email__input') as HTMLInputElement;
        const passwordInput = form?.elements.namedItem('login-form-password__input') as HTMLInputElement;
        const email = emailInput.value;
        const password = passwordInput.value;

        if (!email || !password) {
            console.error('Заполните все поля') // нужна функция для обработки ошибок
            return
            }
        try {
            const result = await authApi.login({ email, password })
            session.setUser(result.user)
            router.navigate('/dashboard')
        } catch (e) {
            console.error('Неверный email или пароль')
        }
}