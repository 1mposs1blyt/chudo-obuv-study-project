import { useEffect, useState } from 'react'
import type { User } from '../../../shared/types'

interface LoginPageProps {
  onLogin: (user: User) => void
  onGuestEnter: () => void
}

function LoginPage({ onLogin, onGuestEnter }: LoginPageProps): React.JSX.Element {
  const [login, setLogin] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    document.title = 'Чудо Обувь — вход в систему'
  }, [])

  async function handleSubmit(event: React.FormEvent): Promise<void> {
    event.preventDefault()
    if (login.trim() === '') {
      setErrorMessage('Введите логин.')
      return
    }
    try {
      const user = await window.api.login(login)
      if (user) {
        onLogin(user)
      } else {
        setErrorMessage('Пользователь с таким логином не найден. Проверьте логин.')
      }
    } catch {
      setErrorMessage('Не удалось войти. Проверьте базу данных и перезапустите приложение.')
    }
  }

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <img className="login-form__logo" src="./logo.png" alt="Логотип «Чудо Обувь»" />
        <h1>Вход в систему</h1>
        <label>
          Логин
          <input autoFocus value={login} onChange={(event) => setLogin(event.target.value)} />
        </label>
        {errorMessage && (
          <p className="message message--error" role="alert">
            {errorMessage}
          </p>
        )}
        <button type="submit" className="button--accent">
          Войти
        </button>
        <button type="button" onClick={onGuestEnter}>
          Смотреть каталог как гость
        </button>
      </form>
    </main>
  )
}

export default LoginPage