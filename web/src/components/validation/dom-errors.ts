export function clearFormErrors(form: HTMLFormElement): void {
    form.querySelectorAll('.form-error').forEach((el) => el.remove())
    form.querySelectorAll('input').forEach((input) => {
        input.removeAttribute('aria-invalid')
    })
}

export function clearFieldError(input: HTMLInputElement): void {
    const key = input.name || input.id
    if (!key) return
    const existing = input.parentElement?.querySelector(`.form-error[data-error-for="${key}"]`)
    existing?.remove()
    input.removeAttribute('aria-invalid')
}

export function setFieldError(input: HTMLInputElement, message: string): void {
    clearFieldError(input)

    const key = input.name || input.id
    const error = document.createElement('div')
    error.className = 'form-error'
    if (key) error.dataset.errorFor = key
    error.textContent = message

    input.setAttribute('aria-invalid', 'true')
    input.insertAdjacentElement('afterend', error)
}