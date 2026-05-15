import template from './dashboard.html?raw'

export function renderDashboard(): void {
    document.getElementById('app')!.innerHTML = template
}