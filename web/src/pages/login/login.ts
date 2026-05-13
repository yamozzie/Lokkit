import '../../styles/login.css'

export function renderLogin(): void {
    document.getElementById('app')!.innerHTML = `
        <div class="login-page">
            <div class="login-modal modal">
                <header class="login-header">
                    <div class="logo">
                        <div class="logo-icon">
                            <img src="../web/public/images/lokkit-logo.svg" alt="">
                        </div>
                        <h1 class="logo-text">Lokkit</h1>
                    </div>
                    <h2 class="header__heading">Вход в хранилище</h2>
                    <p class="header__description">Доступ к вашим зашифрованным данным.</p>
                </header>
                <main class="login-main">
                    <div class="login-form">
                        <label class="login-form__label">Email</label>
                        <input type="text" class="login-form__input" placeholder="user@example.com">
                    </div>
                    <div class="login-form">
                        <label class="login-form__label">Пароль</label>
                        <input type="password" class="login-form__input" placeholder="Password123">
                    </div>
                </main>
                <footer class="login-footer">
                    <button class="login-button auth-button">Войти в Lokkit</button>
                    <div class="divider">
                    <span>или</span>
                    </div>
                    <button class="register-button auth-button">Зарегистрироваться</button>
                </footer>
            </div>
        </div>
    `
}