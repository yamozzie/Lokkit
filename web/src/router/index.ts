import { closeModal } from "../components/modals/modal";

class AppRouter {
    private routes: Array<{ path: string; handler: () => void }> = [];
    private notFoundHandler: () => void = () => this.navigate('/login')

    on(path: string, handler: () => void): this {
        this.routes.push({ path, handler })
        return this
    }

    navigate(path: string) {
        closeModal()
        history.pushState(null, '', path)
        this.resolve()
    }

    notFound(handler: () => void): this {
        this.notFoundHandler = handler
        return this
    }

    private resolve(): void {
        const path = window.location.pathname || '/'
        const route = this.routes.find(r => r.path === path)

        if (route) {
            route.handler()
        } else {
            this.notFoundHandler()
        }
    }

    start(): void {
        window.addEventListener('popstate', () => this.resolve())
        this.resolve()
    }
}

export const router = new AppRouter()