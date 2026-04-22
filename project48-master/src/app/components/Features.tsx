// src/app/components/Features.tsx
const Features = () => {
  const data = [
    { title: '24/7 Access', desc: 'Get care anytime from anywhere.' },
    { title: 'Certified Doctors', desc: 'Only verified professionals on board.' },
    { title: 'Secure Records', desc: 'Your health data is private and safe.' },
  ]

  return (
    <section className="py-12 text-center">
      <h2 className="text-3xl font-bold mb-8">Why Choose CareConnect?</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {data.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
