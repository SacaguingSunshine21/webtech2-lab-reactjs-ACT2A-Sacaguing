import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="text-center mt-4">
      <h2>About Page</h2>
      <p className="lead">This page demonstrates internal navigation using React Router.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="text-center mt-4">
      <h2>Contact Page</h2>
      <p className="lead">You can reach us at <strong>lab@example.com</strong></p>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center">
      <h2 className="mb-4">Welcome to the Home Page</h2>

      {/* External and PDF links as buttons */}
      <p>
        <a 
          href="https://react.dev" 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-primary me-2"
        >
          Go to React Docs
        </a>

        <a 
          href="/files/guide.pdf" 
          target="_blank" 
          className="btn btn-success"
        >
          Download Guide (PDF)
        </a>
      </p>

      {/* Jump to sections */}
      <p>
        <a href="#section1" className="btn btn-outline-info me-2">Jump to Section 1</a>
        <a href="#section2" className="btn btn-outline-warning">Jump to Section 2</a>
      </p>

      {/* Alert */}
      <div className="alert alert-secondary mt-4">
        Scroll down to see specific sections of the page.
      </div>

      {/* Sections */}
      <div style={{ marginTop: "200px" }} id="section1" className="p-4 border rounded mb-5">
        <h3 className="text-primary">Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>

      <div style={{ marginTop: "200px" }} id="section2" className="p-4 border rounded">
        <h3 className="text-success">Section 2</h3>
        <p>This is a specific point in the page.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
	      <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
