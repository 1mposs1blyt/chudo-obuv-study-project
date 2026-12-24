function BrowserNotice(): React.JSX.Element {
  return (
    <p className="message message--error" role="alert">
      Страница открыта в обычном браузере, поэтому базы данных здесь нет. Откройте окно приложения
      Electron.
    </p>
  )
}

export default BrowserNotice