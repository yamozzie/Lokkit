import { router } from '../../router';
import '../../styles/login.css'
import template from './login.html?raw'

export function renderLogin(): void {
    document.getElementById('app')!.innerHTML = template;

    const registerButton = document.querySelector('.register-button')
    registerButton?.addEventListener('click', () => router.navigate('/register'))
}

function handleLogin(): void {
    const form = document.forms.namedItem('login-form') as HTMLFormElement | null;
    const emailInput = form?.elements.namedItem('login-form-email__input');
    const passwordInput = form?.elements.namedItem('login-form-password__input');

    const submitButton = document.querySelector('login-button');
}