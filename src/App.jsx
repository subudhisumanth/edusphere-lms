import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Course from "./pages/Course"

function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        {children}
      </div>
    </div>
  )
}

function ProtectedRoute({ children }) {
  const role = localStorage.getItem("role")

  if (!role) {
    return <Login />
  }

  return children
}

function App() {
  return (
    <Router>
      <Routes>

        {/* Login Route */}
        <Route path="/" element={<Login />} />

        {/* Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Course Route */}
        <Route
          path="/course"
          element={
            <ProtectedRoute>
              <Layout>
                <Course />
              </Layout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  )
}

export default App
