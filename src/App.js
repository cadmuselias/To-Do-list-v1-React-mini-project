import { useEffect, useState } from "react";
import "./App.css";

const initialNotes = [
  {
    id: "1",
    title: "Learn React",
    content: "Practice hooks and build small projects.",
    color: "yellow",
    tag: "coding",
    pinned: true,
    createdAt: "2025-01-20",
  },
  {
    id: "2",
    title: "Grocery List",
    content: "Milk, eggs, bread, tomatoes.",
    color: "green",
    tag: "shopping",
    pinned: false,
    createdAt: "2025-01-19",
  },
  {
    id: "3",
    title: "Gym Routine",
    content: "Chest + triceps today. 1 hour workout.",
    color: "blue",
    tag: "health",
    pinned: false,
    createdAt: "2025-01-18",
  },
  {
    id: "4",
    title: "Work Meeting",
    content: "Prepare slides for Monday meeting.",
    color: "pink",
    tag: "work",
    pinned: true,
    createdAt: "2025-01-17",
  },
  {
    id: "5",
    title: "Arabic Practice",
    content: "Study 20 new words. Review yesterday's lesson.",
    color: "yellow",
    tag: "study",
    pinned: false,
    createdAt: "2025-01-16",
  },
];

export default function App() {
  const [notes, setNotes] = useState(() => {
    const storedValue = localStorage.getItem("notes");
    return storedValue ? JSON.parse(storedValue) : [];
  });
  const [searchQuery, setSearchQuery] = useState("");

  function handleEditNote(obj) {
    setNotes(notes.map((note) => (note.id === obj.id ? obj : note)));
  }

  function handleAddnewNote(note) {
    setNotes((notes) => [...notes, note]);
  }

  function handleDeleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  function togglePin(id) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  }

  const searchedNotes = searchQuery
    ? notes.filter((note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : notes;

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="app-container">
      <div className="sidebar">
        <Header />
        <SearchBar searchQuery={searchQuery} onSearch={setSearchQuery} />
        <AddNote
          onAddnewNote={handleAddnewNote}
          onDeleteNote={handleDeleteNote}
        />
      </div>
      <main className="main-content">
        <h2 className="section-title">My Notes</h2>
        <AllNotes
          notes={searchedNotes}
          togglePin={togglePin}
          onDeleteNote={handleDeleteNote}
          onEditNote={handleEditNote}
        />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="app-header">
      <h1>Notes App 📝</h1>
      <p className="subtitle">Keep track of your day</p>
    </header>
  );
}

function SearchBar({ searchQuery, onSearch }) {
  return (
    <section className="search-section">
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Search notes..."
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
      />
    </section>
  );
}

function AddNote({ onAddnewNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("Yellow");
  const [tag, setTag] = useState("");

  function handleFormSUbmit(e) {
    e.preventDefault();

    const newNote = {
      id: crypto.randomUUID(),
      title: title,
      content: content,
      color: color,
      tag: tag,
      pinned: false,
      createdAt: new Date().toISOString().split("T")[0],
    };

    onAddnewNote(newNote);
    console.log(newNote);
    setTitle("");
    setContent("");
    setColor("Yellow");
    setTag("");
  }

  return (
    <form className="add-note-form" onSubmit={handleFormSUbmit}>
      <h3>Create New Note</h3>
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter title..."
          className="form-input"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Content</label>
        <textarea
          placeholder="Write your note here..."
          className="form-textarea"
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group half">
          <label>Color</label>
          <select
            className="form-select"
            onChange={(e) => setColor(e.target.value)}
          >
            <option value="yellow">Yellow</option>
            <option value="green">Green</option>
            <option value="blue">Blue</option>
            <option value="pink">Pink</option>
          </select>
        </div>

        <div className="form-group half">
          <label>Tags</label>
          <input
            type="text"
            placeholder="e.g. work"
            className="form-input"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Add Note
      </button>
    </form>
  );
}

function AllNotes({ notes, togglePin, onDeleteNote, onEditNote }) {
  const sortedNotes = [...notes].sort((a, b) => b.pinned - a.pinned);

  return (
    <ul className="notes-grid">
      {sortedNotes.map((note) => {
        return (
          <AllNotesItem
            note={note}
            key={note.id}
            togglePin={togglePin}
            onDeleteNote={onDeleteNote}
            onEditNote={onEditNote}
          />
        );
      })}
    </ul>
  );
}

function AllNotesItem({ note, togglePin, onDeleteNote, onEditNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const cardColorClass = `note-card--${note.color.toLowerCase()}`;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [color, setColor] = useState(note.color);
  const [tag, setTag] = useState(note.tag);

  function handleEditNote(e) {
    e.preventDefault();
    const editNote = {
      id: note.id,
      title: title,
      content: content,
      color: color.toLowerCase(),
      tag: tag,
      pinned: note.pinned,
      createdAt: new Date().toISOString().split("T")[0],
    };

    onEditNote(editNote);
    setIsEditing((isEditing) => !isEditing);
  }

  if (!isEditing)
    return (
      <li className={`note-card ${cardColorClass}`}>
        <div className="note-header">
          <h3 className="note-title">{note.title}</h3>
          {note.pinned && (
            <button className="pin-icon" onClick={() => togglePin(note.id)}>
              📌
            </button>
          )}
        </div>

        <small className="note-date">{note.createdAt}</small>

        <p className="note-content">{note.content}</p>

        <div className="note-tags">
          <span className="tag-pill">{note.tag}</span>
        </div>
        <div className="note-footer">
          <div className="action-buttons">
            <button
              className="btn-icon"
              title="Edit"
              onClick={() => setIsEditing((isEditing) => !isEditing)}
            >
              ✏️
            </button>
            <button
              className="btn-icon delete"
              title="Delete"
              onClick={() => onDeleteNote(note.id)}
            >
              🗑️
            </button>
            {/* Add pin button for unpinned notes */}
            {!note.pinned && (
              <button
                className="btn-icon pin-button"
                title="Pin Note"
                onClick={() => togglePin(note.id)}
              >
                📍
              </button>
            )}
          </div>
        </div>
      </li>
    );

  return (
    <li className={`note-card ${cardColorClass}`}>
      <form className="edit-note-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter title..."
            className="form-input"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            placeholder="Write your note here..."
            className="form-textarea"
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group half">
            <label>Color</label>
            <select
              className="form-select"
              onChange={(e) => setColor(e.target.value)}
            >
              <option value="yellow">Yellow</option>
              <option value="green">Green</option>
              <option value="blue">Blue</option>
              <option value="pink">Pink</option>
            </select>
          </div>

          <div className="form-group half">
            <label>Tag</label>
            <input
              type="text"
              placeholder="e.g. work"
              className="form-input"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            />
          </div>
        </div>

        <div className="note-footer">
          <div className="action-buttons">
            <button
              type="button"
              className="btn-icon"
              title="Cancel"
              onClick={() => setIsEditing(false)}
            >
              ✖️
            </button>
            <button
              type="submit"
              className="btn-icon"
              title="Save"
              onClick={handleEditNote}
            >
              💾
            </button>
          </div>
        </div>
      </form>
    </li>
  );
}
