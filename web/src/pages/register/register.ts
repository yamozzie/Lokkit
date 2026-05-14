
import template from './register.html?raw'
import '../../styles/register.css'
import { router } from '../../router';
import { authApi } from '../../api/auth';
import { session } from '../../store/session';
import { clearFieldError, clearFormErrors, setFieldError } from '../../components/validation/dom-errors';
import { validateEmail, validateName, validatePassword, validatePasswordConfirm } from '../../components/validation/rules';

export function renderRegister(): void {
    document.getElementById('app')!.innerHTML = template;

    const registerButton = document.querySelector('.submit-button')
    registerButton?.addEventListener('click', handleRegistration)

    const loginButton = document.querySelector('.additional-button')
    loginButton?.addEventListener('click', () => router.navigate('/login'))

    const form = document.forms.namedItem('registration-form') as HTMLFormElement;
    const nameInput = form?.elements.namedItem('registration-form-name__input') as HTMLInputElement;
    const emailInput = form?.elements.namedItem('registration-form-email__input') as HTMLInputElement;
    const passwordInput = form?.elements.namedItem('registration-form-password__input') as HTMLInputElement;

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
        passwordInput.addEventListener('input', () => {
            const error = validatePassword(passwordInput.value)
            if (error.length > 0) {
                setFieldError(passwordInput, error[0])
            } else {
                clearFieldError(passwordInput)
            }
        })
    }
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

    const passwordError = validatePassword(password)
    if(passwordError.length > 0) setFieldError(passwordInput, passwordError[0])

    const confirmError = validatePasswordConfirm(password, confirmPassword)
    if(confirmError) setFieldError(passwordInputConfirm, confirmError)

    if (nameError || emailError || passwordError.length > 0 || confirmError) {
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