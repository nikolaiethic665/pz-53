import { useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const displayName = name.trim() || "Гость";
  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Настройки профиля</h1>
      <section className={darkMode ? "panel profile dark" : "panel profile"}>
        <h2>Здравствуйте, {displayName}!</h2>
        <div className="field">
          <label htmlFor="name">Ваше имя</label>
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>
        <div className="toolbar">
          <button onClick={() => setDarkMode((current) => !current)} aria-pressed={darkMode}>Сменить тему</button>
          <button className="secondary" onClick={() => setShowDetails((current) => !current)} aria-expanded={showDetails}>
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
        </div>
        {showDetails && <p>Профиль используется для настройки приветствия и оформления.</p>}
        <p className="muted">Тема: {darkMode ? "тёмная" : "светлая"}</p>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(event) => setNotifications(event.target.checked)}
          />
          {" "}Получать уведомления
        </label>
        <p>{notifications ? "Включены" : "Выключены"}</p>
      </section>
    </main>
  );
}
