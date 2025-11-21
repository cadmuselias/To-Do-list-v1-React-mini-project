import "./App.css";

// const sampleNote = [
//   {
//     id: "1",
//     title: "Learn React",
//     content: "Practice hooks and build small projects.",
//     color: "yellow",
//     tags: ["coding", "react"],
//     pinned: true,
//     createdAt: "2025-01-20",
//   },
//   {
//     id: "2",
//     title: "Grocery List",
//     content: "Milk, eggs, bread, tomatoes.",
//     color: "green",
//     tags: ["shopping", "home"],
//     pinned: false,
//     createdAt: "2025-01-19",
//   },
//   {
//     id: "3",
//     title: "Gym Routine",
//     content: "Chest + triceps today. 1 hour workout.",
//     color: "blue",
//     tags: ["health", "fitness"],
//     pinned: false,
//     createdAt: "2025-01-18",
//   },
//   {
//     id: "4",
//     title: "Work Meeting",
//     content: "Prepare slides for Monday meeting.",
//     color: "pink",
//     tags: ["work"],
//     pinned: true,
//     createdAt: "2025-01-17",
//   },
//   {
//     id: "5",
//     title: "Arabic Practice",
//     content: "Study 20 new words. Review yesterday’s lesson.",
//     color: "yellow",
//     tags: ["language", "study"],
//     pinned: false,
//     createdAt: "2025-01-16",
//   },
// ];

export default function App() {
  return (
    <div className="App">
      <Header />
      <SearchBar />
      <AddNote />
      <PinnedNotes />
      <AllNotes />
      <AllNotesItem />
    </div>
  );
}

function Header() {
  return (
    <header>
      <h1>Notes App 📝</h1>
    </header>
  );
}

function SearchBar() {
  return (
    <section>
      <input type="text" placeholder="search ..." />
    </section>
  );
}

function AddNote() {
  return (
    <form action="">
      <div>
        <label htmlFor="">Title</label>
        <input type="text" placeholder="title ..." />
      </div>

      <div>
        <label htmlFor="">Content</label>
        <textarea type="text" placeholder="Note ..." />
      </div>

      <div>
        <label htmlFor="">Color</label>
        <select name="" id="">
          <option value="Yellow">Yellow</option>
          <option value="Green">Green</option>
          <option value="Blue">Blue</option>
          <option value="Pink">Pink</option>
        </select>
      </div>

      <div>
        <label htmlFor="">Tags</label>
        <input type="text" />
      </div>

      <button type="submit">Add Note</button>
    </form>
  );
}

function PinnedNotes() {
  return;
}

function PinnedNotesItem() {
  return;
}

function AllNotes() {
  return <ul></ul>;
}

const Note = {
  id: "5",
  title: "Arabic Practice",
  content: "Study 20 new words. Review yesterday’s lesson.",
  color: "yellow",
  tags: ["language", "study"],
  pinned: false,
  createdAt: "2025-01-16",
};

function AllNotesItem() {
  return (
    <li style={{ backgroundColor: Note.color }}>
      <div>
        <h3>{Note.title}</h3>
        <small>
          {new Date(Note.createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </small>
      </div>

      <p>{Note.content}</p>

      <div>
        {Note.tags.map((tag) => (
          <span key={tag} className="">
            {tag}
          </span>
        ))}
      </div>
      <div>
        <button>📌 Pin</button>
        <button>✏ Edit</button>
        <button>❌ Delete</button>
      </div>
    </li>
  );
}
