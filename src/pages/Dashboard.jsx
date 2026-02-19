import CourseCard from "../components/CourseCard"

function Dashboard() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">My Courses</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CourseCard title="React for Beginners" instructor="John Doe" />
        <CourseCard title="Advanced JavaScript" instructor="Jane Smith" />
        <CourseCard title="UI/UX Design Basics" instructor="David Lee" />
      </div>
    </div>
  )
}

export default Dashboard
