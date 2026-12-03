import { useState } from 'react'
import type { User } from './graphql/users'
import LoginForm from './users/LoginForm'
import UserRegistrationForm from './users/UserRegistrationForm'
import UserProfile from './users/UserProfile'
import EditProfileForm from './users/EditProfileForm'
import ChangePasswordForm from './users/ChangePasswordForm'
import './App.css'

function App() {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('user')
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      localStorage.removeItem('user')
      return null
    }
  })
  const [showRegister, setShowRegister] = useState(false)
  const [screen, setScreen] = useState<'profile' | 'edit' | 'password'>('profile')

  function handleLogin(user: User) {
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  function handleLogout() {
    localStorage.removeItem('user')
    setUser(null)
    setScreen('profile')
  }

  function handleProfileSaved(user: User) {
    handleLogin(user)
    setScreen('profile')
  }

  if (user) {
    return (
      <section id="center">
        {screen === 'profile' && (
          <UserProfile
            userId={user._id}
            onEdit={() => setScreen('edit')}
            onChangePassword={() => setScreen('password')}
            onLogout={handleLogout}
          />
        )}
        {screen === 'edit' && (
          <EditProfileForm user={user} onSaved={handleProfileSaved} onCancel={() => setScreen('profile')} />
        )}
        {screen === 'password' && (
          <ChangePasswordForm userId={user._id} onCancel={() => setScreen('profile')} />
        )}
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
