import { useEffect, useState } from 'react';
import { ItemForm } from './components/ItemForm';
import { ItemList } from './components/ItemList';
import type { Item } from './types';
import './App.css';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const loadItems = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error(`Ошибка сервера: ${res.status}`);
      }
      const data = (await res.json()) as Item[];
      setItems(data);
    } catch {
      setError('Сервер недоступен. Проверьте, запущен ли NestJS на порту 3000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadItems();
  }, []);

  const handleAdd = async (title: string) => {
    let res: Response;
    try {
      res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
    } catch {
      throw new Error('Нет связи с сервером. Запустите NestJS и повторите.');
    }

    if (!res.ok) {
      let msg = 'Ошибка при создании записи';
      try {
        const errBody = (await res.json()) as { message?: string | string[] };
        if (Array.isArray(errBody?.message)) {
          msg = errBody.message.join(', ');
        } else if (errBody?.message) {
          msg = errBody.message;
        }
      } catch {
        // игнорируем не-JSON ответ
      }
      throw new Error(msg);
    }

    const created = (await res.json()) as Item;
    setItems((prev) => [...prev, created]);
  };

  // Дополнение 2 (базовый поиск на клиенте без дебаунса)
  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Фильмы к просмотру</h1>
      <p className="subtitle">React + NestJS, данные в памяти сервера</p>

      <ItemForm onAdd={handleAdd} />

      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Поиск по названию..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="counter">Всего: {items.length}</span>
      </div>

      <ItemList
        items={filteredItems}
        loading={loading}
        error={error}
        isSearching={search.trim().length > 0}
      />
    </div>
  );
}

export default App;