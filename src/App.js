import "./App.css";

const Notes = [
  {
    id: "1",
    title: "Learn React",
    content: "Practice hooks and build small projects.",
    color: "yellow",
    tags: ["coding", "react"],
    pinned: true,
    createdAt: "2025-01-20",
  },
  {
    id: "2",
    title: "Grocery List",
    content: "Milk, eggs, bread, tomatoes.",
    color: "green",
    tags: ["shopping", "home"],
    pinned: false,
    createdAt: "2025-01-19",
  },
  {
    id: "3",
    title: "Gym Routine",
    content: "Chest + triceps today. 1 hour workout.",
    color: "blue",
    tags: ["health", "fitness"],
    pinned: false,
    createdAt: "2025-01-18",
  },
  {
    id: "4",
    title: "Work Meeting",
    content: "Prepare slides for Monday meeting.",
    color: "pink",
    tags: ["work"],
    pinned: true,
    createdAt: "2025-01-17",
  },
  {
    id: "5",
    title: "Arabic Practice",
    content: "Study 20 new words. Review yesterday’s lesson.",
    color: "yellow",
    tags: ["language", "study"],
    pinned: false,
    createdAt: "2025-01-16",
  },
];

export default function App() {
  return (
    <div className="app-container">
      <div className="sidebar">
        <Header />
        <SearchBar />
        <AddNote />
      </div>
      <main className="main-content">
        <h2 className="section-title">My Notes</h2>
        <AllNotes />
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

function SearchBar() {
  return (
    <section className="search-section">
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Search notes..."
      />
    </section>
  );
}

function AddNote() {
  return (
    <form className="add-note-form">
      <h3>Create New Note</h3>
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter title..."
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label>Content</label>
        <textarea
          placeholder="Write your note here..."
          className="form-textarea"
        />
      </div>

      <div className="form-row">
        <div className="form-group half">
          <label>Color</label>
          <select className="form-select">
            <option value="yellow">Yellow</option>
            <option value="green">Green</option>
            <option value="blue">Blue</option>
            <option value="pink">Pink</option>
          </select>
        </div>

        <div className="form-group half">
          <label>Tags</label>
          <input type="text" placeholder="e.g. work" className="form-input" />
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Add Note
      </button>
    </form>
  );
}

function AllNotes() {
  return (
    <ul className="notes-grid">
      {Notes.map((Note) => {
        return <AllNotesItem Note={Note} key={Note.id} />;
      })}
    </ul>
  );
}

function AllNotesItem({ Note }) {
  // This helper class makes the card yellow, blue, etc.
  const cardColorClass = `note-card--${Note.color.toLowerCase()}`;

  return (
    <li className={`note-card ${cardColorClass}`}>
      <div className="note-header">
        <h3 className="note-title">{Note.title}</h3>
        {Note.pinned && <span className="pin-icon">📌</span>}
      </div>

      <small className="note-date">{Note.createdAt}</small>

      <p className="note-content">{Note.content}</p>

      <div className="note-tags">
        {Note.tags.map((tag) => (
          <span key={tag} className="tag-pill">
            #{tag}
          </span>
        ))}
      </div>

      <div className="note-footer">
        <div className="action-buttons">
          <button className="btn-icon" title="Edit">
            ✏️
          </button>
          <button className="btn-icon delete" title="Delete">
            🗑️
          </button>
        </div>
      </div>
    </li>
  );
}
