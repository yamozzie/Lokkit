export class HttpError extends Error {
  public readonly status: number
  public readonly message: string

  constructor(status: number, message: string) {
    super(message)
    this.status = status
    this.message = message
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const res = await fetch(path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: body !== undefined ? JSON.stringify(body) : undefined
    })

    if (!res.ok) {
        const error = await res.json()
        throw new HttpError(res.status, error.message)
    }

    if (res.status === 204) {
        return undefined as T
    }

    return res.json()
}

export const http = {
    get:    <T>(path: string) => request<T>('GET', path),
    post:   <T>(path: string, body?: unknown) => request<T>('POST', path, body),
    patch:  <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
    delete: <T>(path: string) => request<T>('DELETE', path),
}