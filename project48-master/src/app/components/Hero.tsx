// src/app/components/Hero.tsx
import Image from 'next/image'

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center py-16 gap-10">
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold mb-4">Connect with the Best Doctors — Anytime, Anywhere</h1>
        <p className="text-lg text-gray-600 mb-6">
          Schedule consultations, manage prescriptions, and access healthcare right from your phone.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
          Find a Doctor
        </button>
      </div>
      <div className="md:w-1/2">
        <Image src="/medical.jpg" alt="Hero" width={500} height={400} className="rounded-lg shadow-md" />
      </div>
    </section>
  )
}

export default Hero
