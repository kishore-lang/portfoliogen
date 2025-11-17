export default function Home() {
  const userJson = localStorage.getItem('authUser')
  const user = userJson ? JSON.parse(userJson) : null
  return (
    <main style={{ padding: 16 }}>
      <h1>Home</h1>
      {user ? (
        <div>
          <p>Welcome, {user.firstName} {user.lastName}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <a href="/portfolio-editor" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Open Portfolio Editor</a>
            <a href={`/preview/${user.id}`} style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Open Public Preview</a>
            <a href="/about" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>About</a>
            <a href="/skills" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Skills</a>
            <a href="/projects" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Projects</a>
            <a href="/contact" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Contact</a>
          </div>
        </div>
      ) : (
        <div>
          <p>You are not logged in.</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <a href="/login" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Login</a>
            <a href="/signup" style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Signup</a>
          </div>
        </div>
      )}
    </main>
  )
}
