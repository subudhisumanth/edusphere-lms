import { useNavigate } from "react-router-dom"

function CourseCard({ title, instructor }) {
  const navigate = useNavigate()

  return (
    <div className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-gray-800">
        {title}
      </h2>

      <p className="text-gray-500 mt-2">
        Instructor: {instructor}
      </p>

      <button
        onClick={() => navigate("/course")}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        View Course
      </button>
    </div>
  )
}

export default CourseCard

