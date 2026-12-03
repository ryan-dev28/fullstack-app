import { useState } from 'react'
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router'
import type { User } from './graphql/users'
import LoginForm from './users/LoginForm'
import UserRegistrationForm from './users/UserRegistrationForm'
import UserProfile from './users/UserProfile'
import EditProfileForm from './users/EditProfileForm'
import ChangePasswordForm from './users/ChangePasswordForm'
import ProtectedRoute from './routes/ProtectedRoute'
import PublicRoute from './routes/PublicRoute'
import './App.css'

function App() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('user')
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      localStorage.removeItem('user')
      return null
    }
  })

  function saveUser(user: User) {
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  function handleLogin(user: User) {
    saveUser(user)
    navigate('/profile')
  }

  function handleLogout() {
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  function handleProfileSaved(user: User) {
    saveUser(user)
    navigate('/profile')
  }

  return (
    <section id="center">
      <Routes>
        <Route element={<PublicRoute user={user} />}>
          <Route path="/login" element={<>
            <LoginForm onLogin={handleLogin} />
            <Link className="link" to="/register">Don't have an account? Register</Link>
          </>} />
          <Route path="/register" element={<>
            <UserRegistrationForm />
            <Link className="link" to="/login">Already have an account? Login</Link>
          </>} />
        </Route>

        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/profile" element={user && (
            <UserProfile
              userId={user._id}
              onEdit={() => navigate('/profile/edit')}
              onChangePassword={() => navigate('/profile/password')}
              onLogout={handleLogout}
            />
          )} />
          <Route path="/profile/edit" element={user && (
            <EditProfileForm user={user} onSaved={handleProfileSaved} onCancel={() => navigate('/profile')} />
          )} />
          <Route path="/profile/password" element={user && (
            <ChangePasswordForm userId={user._id} onCancel={() => navigate('/profile')} />
          )} />
        </Route>

        <Route path="*" element={<Navigate to={user ? '/profile' : '/login'} replace />} />
      </Routes>
    </section>
  )
}

export default App
