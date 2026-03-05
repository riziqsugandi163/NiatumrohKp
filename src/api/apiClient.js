// Frontend (React/Angular/Vue)
fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
  credentials: 'include' // <-- INI PENTING
})

// Otomatis cookie akan dikirim ke semua request berikutnya
fetch('/api/auth/me', {
  credentials: 'include'
})
