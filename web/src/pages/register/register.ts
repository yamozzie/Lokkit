
import template from './register.html?raw'
import { router } from '../../router';
import { authApi } from '../../api/auth';
import { session } from '../../store/session';
import { clearFieldError, clearFormErrors, setFieldError } from '../../components/validation/dom-errors';
import { validateEmail, validateName, validatePasswordConfirm } from '../../components/validation/rules';
import { initPasswordChecklist } from '../../components/validation/password-checklist';

export function renderRegister(): void {
    document.getElementById('app')!.innerHTML = template;

    const registerButton = document.querySelector('.submit-button') as HTMLButtonElement;
    registerButton?.addEventListener('click', handleRegistration)

    const loginButton = document.querySelector('.additional-button')
    loginButton?.addEventListener('click', () => router.navigate('/login'))

    const form = document.forms.namedItem('registration-form') as HTMLFormElement;
    const nameInput = form?.elements.namedItem('registration-form-name__input') as HTMLInputElement;
    const emailInput = form?.elements.namedItem('registration-form-email__input') as HTMLInputElement;
    const passwordInput = form?.elements.namedItem('registration-form-password__input') as HTMLInputElement;

    const confirmCheckbox = document.getElementById('registration-confirm-checkbox') as HTMLInputElement;

    if (nameInput) {
        nameInput.addEventListener('input', () => {
            const error = validateName(nameInput.value)
            if (error) {
                setFieldError(nameInput, error)
            } else {
                clearFieldError(nameInput)
            }
        })
    }

    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const error = validateEmail(emailInput.value)
            if (error) {
                setFieldError(emailInput, error)
            } else {
                clearFieldError(emailInput)
            }
        })
    }

    if (passwordInput) {
        initPasswordChecklist(passwordInput)
    }

    registerButton.disabled = !confirmCheckbox.checked;
    confirmCheckbox.addEventListener('change', () => registerButton.disabled = !confirmCheckbox.checked);
    
}

async function handleRegistration(): Promise<void> {
    const form = document.forms.namedItem('registration-form') as HTMLFormElement;
    const nameInput = form?.elements.namedItem('registration-form-name__input') as HTMLInputElement;
    const emailInput = form?.elements.namedItem('registration-form-email__input') as HTMLInputElement;
    const passwordInput = form?.elements.namedItem('registration-form-password__input') as HTMLInputElement;
    const passwordInputConfirm = form?.elements.namedItem('registration-form-password__input-confirm') as HTMLInputElement;

    const name = nameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirmPassword = passwordInputConfirm.value

    clearFormErrors(form)
    const nameError = validateName(name)
    if (nameError) setFieldError(nameInput, nameError)

    const emailError = validateEmail(email)
    if (emailError) setFieldError(emailInput, emailError)

    const confirmError = validatePasswordConfirm(password, confirmPassword)
    if(confirmError) setFieldError(passwordInputConfirm, confirmError)

    if (nameError || emailError || confirmError) {
        return
    }
    
    try {
        await authApi.register({ name, email, password });
        const loginResult = await authApi.login({ email, password })
        session.setUser(loginResult.user)
        router.navigate('/dashboard')
    } catch(e) {
        console.error('Ошибка регистрации')
    }
}