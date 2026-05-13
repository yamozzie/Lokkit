
import template from './register.html?raw'

export function renderRegister(): void {
    document.getElementById('app')!.innerHTML = template;
}