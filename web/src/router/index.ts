class AppRouter {
    private routes: Array<{ path: string; handler: () => void }> = [];
    private notFoundHandler: () => void = () => this.navigate('/login')

    on(path: string, handler: () => void): this {
        this.routes.push({ path, handler })
        return this
    }

    navigate(path: string) {
        window.location.hash = path
    }

    notFound(handler: () => void): this {
        this.notFoundHandler = handler
        return this
    }

    private resolve(): void {
        const hash = window.location.hash.slice(1) || '/'
        const route = this.routes.find(r => r.path === hash)

        if (route) {
            route.handler()
        } else {
            this.notFoundHandler()
        }
    }

    start(): void {
        window.addEventListener('hashchange', () => this.resolve())
        this.resolve()
    }
}

export const router = new AppRouter()