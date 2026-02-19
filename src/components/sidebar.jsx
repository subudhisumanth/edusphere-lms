function Sidebar() {
  const role = localStorage.getItem("role")

  return (
    <div className="w-64 bg-blue-600 text-white min-h-screen p-6">
      <h2 className="text-xl font-bold mb-6 capitalize">
        {role} Panel
      </h2>

      <ul className="space-y-4">
        <li className="hover:bg-blue-500 p-2 rounded cursor-pointer">
          Dashboard
        </li>

        {role === "admin" && (
          <li className="hover:bg-blue-500 p-2 rounded">
            Manage Users
          </li>
        )}

        {role === "instructor" && (
          <li className="hover:bg-blue-500 p-2 rounded">
            Create Course
          </li>
        )}

        {role === "student" && (
          <li className="hover:bg-blue-500 p-2 rounded">
            My Enrollments
          </li>
        )}

        {role === "content" && (
          <li className="hover:bg-blue-500 p-2 rounded">
            Manage Content
          </li>
        )}
      </ul>
    </div>
  )
}

export default Sidebar
