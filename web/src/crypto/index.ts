export async function deriveKey(password: string, salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
    const encoder = new TextEncoder()
    
    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveKey']
    )

    return crypto.subtle.deriveKey(
        {
            name: 'PBKDF2',
            salt,
            iterations: 100000,
            hash: 'SHA-256',
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    )
}

export function hexToBytes(value: string): Uint8Array<ArrayBuffer> {
    if (value.length % 2 !== 0) {
        throw new Error('Invalid hex length')
    }

    const bytes = new Uint8Array(new ArrayBuffer(value.length / 2))
    for (let i = 0; i < value.length; i += 2) {
        const byte = Number.parseInt(value.slice(i, i + 2), 16)
        if (Number.isNaN(byte)) {
            throw new Error('Invalid hex value')
        }
        bytes[i / 2] = byte
    }

    return bytes
}

export async function encrypt(data: string, key: CryptoKey): Promise<{ encryptedData: string; iv: string }> {
    const encoder = new TextEncoder()
    const iv = crypto.getRandomValues(new Uint8Array(12))
    
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        encoder.encode(data)
    )

    return {
        encryptedData: btoa(String.fromCharCode(...new Uint8Array(encrypted))),
        iv: btoa(String.fromCharCode(...iv))
    }
}

export async function decrypt(encryptedData: string, iv: string, key: CryptoKey): Promise<string> {
    const decoder = new TextDecoder()
    
    const encryptedBytes = Uint8Array.from(atob(encryptedData), c => c.charCodeAt(0))
    const ivBytes = Uint8Array.from(atob(iv), c => c.charCodeAt(0))

    const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: ivBytes },
        key,
        encryptedBytes
    )

    return decoder.decode(decrypted)
}