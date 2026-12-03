import { useState } from 'react'
import type { User } from './graphql/users'
import LoginForm from './users/LoginForm'
import UserRegistrationForm from './users/UserRegistrationForm'
import UserProfile from './users/UserProfile'
import './App.css'

function App() {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const [showRegister, setShowRegister] = useState(false)

  function handleLogin(user: User) {
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  function handleLogout() {
    localStorage.removeItem('user')
    setUser(null)
  }

  if (user) {
    return (
      <section id="center">
        <UserProfile userId={user._id} onLogout={handleLogout} />
      </section>
    )
  }

  return (
    <section id="center">
      {showRegister ? <UserRegistrationForm /> : <LoginForm onLogin={handleLogin} />}

      <button className="link" onClick={() => setShowRegister(!showRegister)}>
        {showRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
      </button>
    </section>
  )
}

export default App
