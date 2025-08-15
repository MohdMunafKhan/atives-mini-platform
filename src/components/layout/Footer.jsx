export default function Footer(){
  return (
    <footer className="bg-white border-top mt-5">
      <div className="container py-4 d-flex flex-wrap justify-content-between align-items-center">
        <p className="mb-0 muted">© {new Date().getFullYear()} Atives — mini demo</p>
        <div>
          <a href="https://example.com" className="text-decoration-none me-3 muted">Privacy</a>
          <a href="https://example.com" className="text-decoration-none muted">Terms</a>
        </div>
      </div>
    </footer>
  )
}
