import { useState } from 'react';
import type { FormEvent } from 'react';

interface Props {
  onAdd: (title: string) => Promise<void>;
}

export function ItemForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim() === '') {
      setError('Введите название фильма (пробелы не считаются)');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await onAdd(title);
      setTitle('');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Не удалось добавить запись';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <input
        type="text"
        placeholder="Например: Начало"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Добавляю...' : 'Добавить'}
      </button>
      {error && <p className="error-msg">{error}</p>}
    </form>
  );
}