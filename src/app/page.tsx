import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100  ">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">Attendance</h1>
      <p className="text-lg text-gray-600 mb-8">
        Multi-tenant Student Attendance Management System
      </p>
      <div>
        <Link
          href="/login"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </Link>
        <Link
          href="/signup/teacher"
          className="px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition"
        >
          Signup as Teacher
        </Link>
      </div>
    </main>
  );
}
