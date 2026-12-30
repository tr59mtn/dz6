import type { Item } from '../types';

interface Props {
  items: Item[];
  loading: boolean;
  error: string;
  isSearching: boolean;
}

export function ItemList({ items, loading, error, isSearching }: Props) {
  if (loading) {
    return <p className="status">Загрузка списка...</p>;
  }

  if (error) {
    return <p className="error-msg">{error}</p>;
  }

  if (items.length === 0) {
    return (
      <p className="status">
        {isSearching
          ? 'По такому запросу ничего не найдено.'
          : 'Список пуст. Добавьте первый фильм!'}
      </p>
    );
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <span>{item.title}</span>
          <small>#{item.id}</small>
        </li>
      ))}
    </ul>
  );
}