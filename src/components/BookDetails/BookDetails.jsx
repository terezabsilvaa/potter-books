import { useEffect, useState } from 'react';
import './BookDetails.css';

function getReleaseYear(releaseDate) {
  if (!releaseDate) return 'Não informado';

  const parsedDate = new Date(releaseDate);
  if (!Number.isNaN(parsedDate.getFullYear())) {
    return parsedDate.getFullYear();
  }

  const match = String(releaseDate).match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : releaseDate;
}

export default function BookDetails({ book }) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [book]);

  if (!book) {
    return (
      <p className="details-empty">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  const year = getReleaseYear(book.releaseDate);
  const hasValidCover = Boolean(book.cover) && !imageError;

  return (
    <article className="book-card">
      <div className="book-cover-wrapper">
        {hasValidCover ? (
          <img
            src={book.cover}
            alt={`Capa do livro ${book.title}`}
            className="book-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="book-cover-fallback" role="img" aria-label="Capa indisponível">
            Capa indisponível
          </div>
        )}
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="book-meta">
          <strong>Ano de publicação:</strong> {year}
        </p>
        <p className="book-meta">
          <strong>Número de páginas:</strong> {book.pages ?? 'Não informado'}
        </p>
        <p className="book-description">
          {book.description || 'Descrição não disponível.'}
        </p>
      </div>
    </article>
  );
}
