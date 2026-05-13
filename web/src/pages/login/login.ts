import '../../styles/login.css'
import template from './login.html?raw'

export function renderLogin(): void {
    document.getElementById('app')!.innerHTML = template
}