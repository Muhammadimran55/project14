// src/app/components/DoctorCards.tsx
import Image from "next/image";

const doctors = [
  {
    name: "Dr. Daniel Smith",
    specialty: "Neurologist",
    img: "/doctor.jpg",
  },
  {
    name: "Dr. Emily Carter",
    specialty: "Pediatrician",
    img: "/hassan.jpg",
  },
  {
    name: "Dr. Michael Brown",
    specialty: "Orthopedic Surgeon",
    img: "/health.webp",
  },
];

const DoctorCards = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-100 to-blue-50">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Our <span className="text-blue-600">Specialists</span>
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {doctors.map((doc, i) => (
          <div
            key={i}
            className="group bg-white/70 backdrop-blur-lg border border-gray-200 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            {/* Image */}
            <div className="relative w-32 h-32 mx-auto mb-5">
              <Image
                src={doc.img}
                alt={doc.name}
                fill
                className="rounded-full object-cover border-4 border-blue-100 group-hover:border-blue-500 transition"
              />
            </div>

            {/* Info */}
            <h3 className="text-xl font-semibold text-gray-800">
              {doc.name}
            </h3>

            <p className="text-blue-600 text-sm font-medium mb-4">
              {doc.specialty}
            </p>

            {/* Button */}
            <button className="mt-2 px-5 py-2 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700 transition">
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DoctorCards;