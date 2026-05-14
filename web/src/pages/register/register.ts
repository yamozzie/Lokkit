
import template from './register.html?raw'
import '../../styles/register.css'
import { router } from '../../router';

export function renderRegister(): void {
    document.getElementById('app')!.innerHTML = template;

    const loginButton = document.querySelector('.additional-button')
    loginButton?.addEventListener('click', () => router.navigate('/login'))
}

async function handleRegistration(): Promise<void> {
    const form = document.forms.namedItem('registration-form') as HTMLFormElement;
}