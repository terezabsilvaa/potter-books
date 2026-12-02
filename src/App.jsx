import { useState } from 'react';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';
import './App.css';

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch('https://potterapi-fedeperin.vercel.app/en/books');

      if (!response.ok) {
        throw new Error('Não foi possível consultar os livros.');
      }

      const data = await response.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Ocorreu um erro inesperado ao buscar os livros.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Catálogo de Livros Harry Potter</h1>
        <button
          type="button"
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar Livros'}
        </button>
      </header>

      {loading && (
        <p className="status-message loading" role="status">
          Carregando livros...
        </p>
      )}

      {error && (
        <p className="status-message error" role="alert">
          {error}
        </p>
      )}

      <main className="catalog-layout">
        <section className="list-area" aria-label="Lista de livros">
          <h2>Livros</h2>
          {!searched && !loading && (
            <p className="area-placeholder">
              Clique em &ldquo;Buscar Livros&rdquo; para carregar o catálogo.
            </p>
          )}
          {searched && !loading && !error && books.length === 0 && (
            <p className="area-placeholder">Nenhum livro encontrado.</p>
          )}
          {books.length > 0 && (
            <BookList
              books={books}
              selectedBook={selectedBook}
              onSelectBook={setSelectedBook}
            />
          )}
        </section>

        <section className="details-area" aria-label="Detalhes do livro">
          <h2>Detalhes</h2>
          <BookDetails book={selectedBook} />
        </section>
      </main>
    </div>
  );
}
