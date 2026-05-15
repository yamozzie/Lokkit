import { getPasswordChecklist } from "./rules"

export function initPasswordChecklist(input: HTMLInputElement): void {
    const existing = input.parentElement?.querySelector('.password-checklist')
    if (existing) {
        existing.remove()
    }

    const checklist = document.createElement('ul')
    checklist.className = 'password-checklist is-hidden'

    const items = getPasswordChecklist(input.value).map(rule => {
        const li = document.createElement('li')
        li.className = `password-checklist__item ${rule.valid ? 'is-valid': 'is-invalid'}`
        li.dataset.ruleId = rule.id
        li.textContent = rule.label
        checklist.appendChild(li)
        return li
    })

    input.insertAdjacentElement('afterend', checklist)

    const update = () => {
        const status = getPasswordChecklist(input.value)
        status.forEach((rule, idx) => {
            const li = items[idx]
            if (!li) return
            li.classList.toggle('is-valid', rule.valid)
            li.classList.toggle('is-invalid', !rule.valid)
        })
    }

    input.addEventListener('focus', () => {
        checklist.classList.remove('is-hidden')
        update()
    })

    input.addEventListener('blur', () => {
        checklist.classList.add('is-hidden')
    })

    input.addEventListener('input', update)
    update()
}