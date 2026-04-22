// src/app/components/Navbar.tsx
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4">
        <h1 className="text-2xl font-bold text-blue-700">CareConnect</h1>
        <div className="space-x-6 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/doctors">Doctors</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
