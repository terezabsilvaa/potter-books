import BookItem from '../BookItem/BookItem';
import './BookList.css';

export default function BookList({ books, selectedBook, onSelectBook }) {
  return (
    <ul className="book-list">
      {books.map((book) => {
        const stableKey = book.number ?? book.index ?? book.title;
        const isSelected =
          selectedBook &&
          (selectedBook.number ?? selectedBook.title) ===
            (book.number ?? book.title);

        return (
          <BookItem
            key={stableKey}
            book={book}
            isSelected={Boolean(isSelected)}
            onSelectBook={onSelectBook}
          />
        );
      })}
    </ul>
  );
}
