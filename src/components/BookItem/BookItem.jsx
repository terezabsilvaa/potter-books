import './BookItem.css';

function getReleaseYear(releaseDate) {
  if (!releaseDate) return 'Ano não informado';

  const parsedDate = new Date(releaseDate);
  if (!Number.isNaN(parsedDate.getFullYear())) {
    return parsedDate.getFullYear();
  }

  const match = String(releaseDate).match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : releaseDate;
}

export default function BookItem({ book, isSelected, onSelectBook }) {
  const year = getReleaseYear(book.releaseDate);

  return (
    <li className="book-item">
      <button
        type="button"
        className={`book-item-button ${isSelected ? 'selected' : ''}`}
        onClick={() => onSelectBook(book)}
      >
        <strong className="book-item-title">{book.title}</strong>
        <span className="book-item-year">{year}</span>
      </button>
    </li>
  );
}
