export function validateEmail(email: string): string | null {
    const value = email.trim()
    if (!value) return 'Email обязателен'
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    return isValid ? null : 'Введите корректный email'
}

export function validateName(name: string): string | null {
    const value = name.trim()
    if (!value) return 'Имя обязательно'
    if (value.length < 2) return 'Имя должно быть не короче 2 символов'
    if (value.length > 50) return 'Имя должно быть не длиннее 50 символов'
    return null
}

export function validatePassword(password: string): string[] {
    const value = password.trim()
    const errors: string[] = []

    if (!value) {
        errors.push('Пароль обязателен')
        return errors
    }

    if (value.length < 10) {
        errors.push('Минимум 10 символов')
    }

    if (value.length > 64) {
        errors.push('Пароль должен быть не больше 64 символов')
    }

    if (!/[a-z]/.test(value)) {
        errors.push('Нужна хотя бы 1 строчная буква')
    }

    if (!/[A-Z]/.test(value)) {
        errors.push('Нужна хотя бы 1 заглавная буква')
    }

    if(!/\d/.test(value)) {
        errors.push('Нужна хотя бы 1 цифра')
    }

    if (!/[^A-Za-z0-9]/.test(value)) {
        errors.push('Нужен хотя бы 1 спецсимвол')
    }

    if (/(.)\1\1/.test(value)) {
        errors.push('Нельзя повторять один символ 3 раза подряд')
    }

    return errors
}

export function validatePasswordConfirm(password: string, confirm: string): string | null {
    if (!confirm.trim()) return 'Подтверждение пароля обязательно'
    if (password !== confirm) return 'Пароли не совпадают'
    return null
}