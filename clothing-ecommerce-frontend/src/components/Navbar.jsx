import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const logged = Boolean(localStorage.getItem('accessToken'))

  const logout = () => {
    localStorage.removeItem('accessToken')
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-bold text-xl">
            ClothCo
          </Link>
          <Link to="/" className="text-sm text-gray-600 hover:underline">
            Home
          </Link>
          <Link to="/cart" className="text-sm text-gray-600 hover:underline">
            Cart
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {logged ? (
            <button
              onClick={logout}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:from-green-600 hover:to-green-400 active:scale-95 transition-all duration-200"
        >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-gray-700 hover:underline"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm text-gray-700 hover:underline"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
