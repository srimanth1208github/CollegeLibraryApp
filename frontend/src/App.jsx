import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadBooks() {
      try {
        const response = await fetch('/api/books', { signal: controller.signal })
        if (!response.ok) throw new Error()
        setBooks(await response.json())
      } catch (err) {
        if (err.name !== 'AbortError') setError('Could not load books. Check that the backend is running.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadBooks()
    return () => controller.abort()
  }, [])

  async function addBook(event) {
    event.preventDefault()
    if (!title.trim() || !author.trim()) {
      setError('Enter both a title and an author.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), author: author.trim() }),
      })
      if (!response.ok) throw new Error()
      const book = await response.json()
      setBooks(current => [...current, book])
      setTitle('')
      setAuthor('')
    } catch {
      setError('Could not add the book. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function removeBook(id) {
    setError('')
    try {
      const response = await fetch(`/api/books/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error()
      setBooks(current => current.filter(book => book.id !== id))
    } catch {
      setError('Could not remove the book. Please try again.')
    }
  }

  return (
    <main>
      <header>
        <p className="eyebrow">CollegeLibraryApp</p>
        <h1>Library catalog</h1>
        <p>Keep track of the books in your college library.</p>
      </header>

      <section aria-labelledby="add-heading">
        <h2 id="add-heading">Add a book</h2>
        <form onSubmit={addBook}>
          <label>Title<input value={title} onChange={event => setTitle(event.target.value)} maxLength={255} required /></label>
          <label>Author<input value={author} onChange={event => setAuthor(event.target.value)} maxLength={255} required /></label>
          <button type="submit" disabled={loading || saving}>{saving ? 'Adding…' : 'Add book'}</button>
        </form>
      </section>

      <section aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">Books</h2>
        {error && <p role="alert" className="error">{error}</p>}
        {loading ? <p>Loading books…</p> : books.length === 0 ? <p>No books in the catalog yet.</p> : (
          <ul>
            {books.map(book => (
              <li key={book.id}>
                <div><strong>{book.title}</strong><span>{book.author}</span></div>
                <button type="button" className="remove" onClick={() => removeBook(book.id)} aria-label={`Remove ${book.title}`}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
