function Course() {
  const role = localStorage.getItem("role")

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">
        React for Beginners
      </h2>

      <p className="mb-6 text-gray-600">
        Course Content and Modules will appear here.
      </p>

      {role === "student" && (
        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Submit Assignment
        </button>
      )}

      {role === "instructor" && (
        <button className="bg-purple-600 text-white px-4 py-2 rounded">
          Grade Assignments
        </button>
      )}

      {role === "admin" && (
        <button className="bg-red-600 text-white px-4 py-2 rounded">
          Edit Course
        </button>
      )}
    </div>
  )
}

export default Course
