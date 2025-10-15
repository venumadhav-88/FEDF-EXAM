import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ email: false, password: false })

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
  const emailValid = validateEmail(email)
  const passwordValid = password.length >= 6
  const formValid = emailValid && passwordValid

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formValid) return
    // In a real app you'd send to a server here
    alert(`Form submitted\nEmail: ${email}`)
  }

  return (
    <div id="root">
      <h1>Form Validation in React</h1>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          aria-describedby="email-error"
        />
        {!emailValid && touched.email && (
          <div id="email-error" className="error">Please enter a valid email.</div>
        )}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          aria-describedby="password-error"
        />
        {!passwordValid && touched.password && (
          <div id="password-error" className="error">Password must be at least 6 characters.</div>
        )}

        <button type="submit" disabled={!formValid}>Submit</button>
      </form>
    </div>
  )
}

export default App
