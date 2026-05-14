
import template from './register.html?raw'
import '../../styles/register.css'

export function renderRegister(): void {
    document.getElementById('app')!.innerHTML = template;
}