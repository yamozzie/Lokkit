import { authApi } from '../../api/auth';
import { clearFormErrors, setFieldError } from '../../components/validation/dom-errors';
import { validateEmail, validatePassword } from '../../components/validation/rules';
import { router } from '../../router';
import { session } from '../../store/session';
import { deriveKey, hexToBytes } from '../../crypto';
import template from './login.html?raw'

export function renderLogin(): void {
    document.getElementById('app')!.innerHTML = template;

    const loginButton = document.querySelector('.submit-button')
    loginButton?.addEventListener('click', handleLogin)
    const registerButton = document.querySelector('.additional-button')
    registerButton?.addEventListener('click', () => router.navigate('/register'))

}

async function handleLogin(): Promise<void> {
    const form = document.forms.namedItem('login-form') as HTMLFormElement;
    const emailInput = form?.elements.namedItem('login-form-email__input') as HTMLInputElement;
    const passwordInput = form?.elements.namedItem('login-form-password__input') as HTMLInputElement;

    const email = emailInput.value;
    const password = passwordInput.value;

    clearFormErrors(form)

    const emailError = validateEmail(email)
    if (emailError) {
        setFieldError(emailInput, emailError)
    }

    const passwordError = validatePassword(password)
    if (passwordError.length > 0) {
        setFieldError(passwordInput, passwordError[0])
    }

    if (emailError || passwordError.length > 0) {
        return
    }

    try {
        const result = await authApi.login({ email, password })
        const masterKey = await deriveKey(password, hexToBytes(result.encryptionSalt))
        session.setUser(result.user)
        session.setMasterKey(masterKey)
        router.navigate('/dashboard')
    } catch (e) {
        console.error('Неверный email или пароль')
    }
}