import { foldersApi, type Folder } from '../../api/folders'
import { vaultItemsApi, type VaultItem, type VaultItemType } from '../../api/vault-items'
import { openModal, closeModal } from '../../components/modals/modal'
import { decrypt, encrypt } from '../../crypto'
import { session } from '../../store/session'
import template from './dashboard.html?raw'

type RecordType = 'login' | 'note'

export function renderDashboard(): void {
    document.getElementById('app')!.innerHTML = template

    const createButton = document.getElementById('create-record-button')
    createButton?.addEventListener('click', () => {
        void openCreateRecordModal().catch((error) => console.error(error))
    })

    void refreshDashboard().catch((error) => console.error(error))
}

async function refreshDashboard(): Promise<void> {
    const [folders, items] = await Promise.all([
        foldersApi.list(),
        vaultItemsApi.list(),
    ])

    renderCounts(items)
    renderFolders(folders, items)
    await renderItems(items)
}

function renderCounts(items: VaultItem[]): void {
    setCount('all', items.length)
    setCount('login', items.filter((item) => item.type === 'login').length)
    setCount('note', items.filter((item) => item.type === 'note').length)
    setCount('card', items.filter((item) => item.type === 'card').length)
    setCount('file', items.filter((item) => item.type === 'file').length)
}

function setCount(type: string, value: number): void {
    const el = document.querySelector(`[data-count="${type}"]`)
    if (el) {
        el.textContent = String(value)
    }
}

function renderFolders(folders: Folder[], items: VaultItem[]): void {
    const container = document.getElementById('sidebar-folders')
    const templateEl = document.getElementById('sidebar-folder-template') as HTMLTemplateElement | null

    if (!container || !templateEl) {
        return
    }

    container.innerHTML = ''

    folders.forEach((folder) => {
        const fragment = templateEl.content.cloneNode(true) as DocumentFragment
        const text = fragment.querySelector('.sidebar-text')
        const count = fragment.querySelector('.sidebar-count')

        if (text) {
            text.textContent = folder.name
        }

        if (count) {
            count.textContent = String(items.filter((item) => item.folderId === folder.id).length)
        }

        container.appendChild(fragment)
    })
}

async function renderItems(items: VaultItem[]): Promise<void> {
    const container = document.getElementById('vault-grid')
    const templateEl = document.getElementById('vault-card-template') as HTMLTemplateElement | null

    if (!container || !templateEl) {
        return
    }

    container.innerHTML = ''

    if (items.length === 0) {
        const empty = document.createElement('p')
        empty.className = 'vault-grid__empty'
        empty.textContent = 'Пока нет записей'
        container.appendChild(empty)
        return
    }

    const masterKey = session.getMasterKey()

    for (const item of items) {
        const fragment = templateEl.content.cloneNode(true) as DocumentFragment
        const card = fragment.querySelector('.vault-card') as HTMLElement | null
        const title = fragment.querySelector('.card-name')
        const tag = fragment.querySelector('.card-tag')
        const icon = fragment.querySelector('.card-icon')
        const fields = fragment.querySelectorAll('.card-field')

        if (!card || !title || !tag || !icon || fields.length < 2) {
            continue
        }

        title.textContent = item.title
        tag.textContent = typeLabel(item.type)
        icon.textContent = typeIcon(item.type)

        const details = await decryptItemFields(item, masterKey)

        const firstLabel = fields[0].querySelector('.field-label')
        const firstValue = fields[0].querySelector('.field-value')
        const secondLabel = fields[1].querySelector('.field-label')
        const secondValue = fields[1].querySelector('.field-value')

        if (firstLabel && firstValue && secondLabel && secondValue) {
            firstLabel.textContent = details[0]?.label ?? ''
            firstValue.textContent = details[0]?.value ?? ''
            secondLabel.textContent = details[1]?.label ?? ''
            secondValue.textContent = details[1]?.value ?? ''
        }

        container.appendChild(fragment)
    }
}

async function decryptItemFields(item: VaultItem, masterKey: CryptoKey | null): Promise<Array<{ label: string; value: string }>> {
    if (!masterKey) {
        return [{ label: 'Статус', value: 'Требуется повторный вход' }]
    }

    try {
        const decrypted = await decrypt(item.encryptedData, item.iv, masterKey)
        const payload = JSON.parse(decrypted) as Record<string, string>

        if (item.type === 'login') {
            return [
                { label: 'Логин', value: payload.login ?? '' },
                { label: 'URL', value: payload.url ?? '' },
            ]
        }

        if (item.type === 'note') {
            return [
                { label: 'Текст', value: payload.text ?? '' },
                { label: 'Тип', value: 'Заметка' },
            ]
        }
    } catch {
        return [{ label: 'Статус', value: 'Не удалось расшифровать' }]
    }

    return [{ label: 'Тип', value: typeLabel(item.type) }]
}

async function openCreateRecordModal(): Promise<void> {
    const folders = await foldersApi.list()

    openModal({
        contentHtml: getCreateRecordModalHtml(folders),
        onMount: (modalEl) => {
            modalEl.querySelector('.modal__dialog')?.classList.add('modal__dialog--record')
            bindCreateRecordModal(modalEl)
        },
    })
}

function getCreateRecordModalHtml(folders: Folder[]): string {
    const options = folders
        .map((folder) => `<option value="${folder.id}">${escapeHtml(folder.name)}</option>`)
        .join('')

    return `
        <div class="record-modal">
            <form class="record-form" name="record-form">
                <div class="record-modal__body">
                    <div class="form-group">
                        <label class="form-label" for="record-title">Название</label>
                        <input class="form-input" id="record-title" name="title" type="text" required>
                    </div>

                    <div class="form-group">
                        <span class="form-label">Тип записи</span>
                        <div class="type-selector">
                            <button class="type-button active" type="button" data-type="login">Логин</button>
                            <button class="type-button" type="button" data-type="note">Заметка</button>
                        </div>
                    </div>

                    <input type="hidden" name="type" value="login">

                    <div class="form-group" data-field="login">
                        <label class="form-label" for="record-login">Логин</label>
                        <input class="form-input" id="record-login" name="login" type="text">
                    </div>

                    <div class="form-group" data-field="password">
                        <label class="form-label" for="record-password">Пароль</label>
                        <input class="form-input" id="record-password" name="password" type="password">
                    </div>

                    <div class="form-group" data-field="url">
                        <label class="form-label" for="record-url">URL</label>
                        <input class="form-input" id="record-url" name="url" type="text">
                    </div>

                    <div class="form-group record-modal__note-field record-modal__hidden" data-field="text">
                        <label class="form-label" for="record-text">Текст заметки</label>
                        <textarea class="form-input record-modal__textarea" id="record-text" name="text"></textarea>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="record-folder">Папка</label>
                        <select class="form-input" id="record-folder" name="folderId">
                            <option value="">Без папки</option>
                            ${options}
                        </select>
                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn-cancel" type="button" data-action="cancel">Отмена</button>
                    <button class="btn-primary" type="submit">Создать</button>
                </div>
            </form>
        </div>
    `
}

function bindCreateRecordModal(modalEl: HTMLElement): void {
    const form = modalEl.querySelector('form[name="record-form"]') as HTMLFormElement | null
    if (!form) {
        return
    }

    const typeInput = form.elements.namedItem('type') as HTMLInputElement | null
    const noteField = form.querySelector('[data-field="text"]') as HTMLElement | null
    const loginFields = [
        form.querySelector('[data-field="login"]') as HTMLElement | null,
        form.querySelector('[data-field="password"]') as HTMLElement | null,
        form.querySelector('[data-field="url"]') as HTMLElement | null,
    ]

    form.querySelector('[data-action="cancel"]')?.addEventListener('click', () => closeModal())

    form.querySelectorAll<HTMLButtonElement>('.type-button').forEach((button) => {
        button.addEventListener('click', () => {
            const type = button.dataset.type as RecordType
            if (!typeInput) {
                return
            }

            typeInput.value = type

            form.querySelectorAll<HTMLButtonElement>('.type-button').forEach((el) => {
                el.classList.toggle('active', el === button)
            })

            const showNote = type === 'note'
            noteField?.classList.toggle('record-modal__hidden', !showNote)
            loginFields.forEach((field) => field?.classList.toggle('record-modal__hidden', showNote))
        })
    })

    form.addEventListener('submit', (event) => {
        event.preventDefault()
        void submitCreateRecord(form).catch((error) => console.error(error))
    })
}

async function submitCreateRecord(form: HTMLFormElement): Promise<void> {
    const type = (form.elements.namedItem('type') as HTMLInputElement).value as RecordType
    const title = (form.elements.namedItem('title') as HTMLInputElement).value.trim()
    const folderId = (form.elements.namedItem('folderId') as HTMLSelectElement).value
    const masterKey = session.getMasterKey()

    if (!masterKey) {
        return
    }

    let payload: Record<string, string>
    if (type === 'note') {
        payload = {
            text: (form.elements.namedItem('text') as HTMLTextAreaElement).value,
        }
    } else if (type === 'login') {
        payload = {
            login: (form.elements.namedItem('login') as HTMLInputElement).value,
            password: (form.elements.namedItem('password') as HTMLInputElement).value,
            url: (form.elements.namedItem('url') as HTMLInputElement).value,
        }
    } else {
        return
    }

    const encrypted = await encrypt(JSON.stringify(payload), masterKey)

    await vaultItemsApi.create({
        type,
        title,
        encryptedData: encrypted.encryptedData,
        iv: encrypted.iv,
        folderId: folderId || undefined,
    })

    closeModal()
    await refreshDashboard()
}

function typeLabel(type: VaultItemType): string {
    switch (type) {
        case 'login':
            return 'Пароль'
        case 'note':
            return 'Заметка'
        case 'card':
            return 'Карта'
        case 'file':
            return 'Файл'
        default:
            return type
    }
}

function typeIcon(type: VaultItemType): string {
    switch (type) {
        case 'login':
            return '🔐'
        case 'note':
            return '📝'
        case 'card':
            return '💳'
        case 'file':
            return '📄'
        default:
            return '📌'
    }
}

function escapeHtml(value: string): string {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')
}
