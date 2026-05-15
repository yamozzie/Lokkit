export type PasswordRule = {
    id: string
    label: string
    test: (value: string) => boolean
}

export const passwordRules: PasswordRule[] = [
    {
        id: 'min-length',
        label: 'Минимум 10 символов',
        test: (value) => value.length >= 10,
    },
    {
        id: 'max-length',
        label: 'Максимум 64 символа',
        test: (value) => value.length <= 64,
    },
    {
        id: 'no-spaces',
        label: 'Без пробелов',
        test: (value) => !/\s/.test(value),
    },
    {
        id: 'lowercase',
        label: 'Хотя бы 1 строчная буква',
        test: (value) => /[a-z]/.test(value),
    },
    {
        id: 'uppercase',
        label: 'Хотя бы 1 заглавная буква',
        test: (value) => /[A-Z]/.test(value),
    },
    {
        id: 'digit',
        label: 'Хотя бы 1 цифра',
        test: (value) => /\d/.test(value),
    },
    {
        id: 'special',
        label: 'Хотя бы 1 спецсимвол',
        test: (value) => /[^A-Za-z0-9]/.test(value),
    },
    {
        id: 'no-triple-repeat',
        label: 'Нельзя повторять один символ 3 раза подряд',
        test: (value) => !/(.)\1\1/.test(value),
    },
]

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

    for (const rule of passwordRules) {
        if (!rule.test(value)) {
            errors.push(rule.label)
        }
    }

    return errors
}

export function getPasswordChecklist(password: string) {
    return passwordRules.map(rule => ({
        id: rule.id,
        label: rule.label,
        valid: rule.test(password)
    }))
}

export function validatePasswordConfirm(password: string, confirm: string): string | null {
    if (!confirm.trim()) return 'Подтверждение пароля обязательно'
    if (password !== confirm) return 'Пароли не совпадают'
    return null
}