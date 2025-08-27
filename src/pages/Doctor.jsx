import React from "react";
import Doctor1 from "../assets/Doctor1.jpg"
import Doctor2 from "../assets/Doctor2.jpg"
import Doctor3 from "../assets/Doctor3.jpg"
import Doctor4 from "../assets/Doctor4.jpg"
import Doctor5 from "../assets/Doctor5.jpg"
import Doctor6 from "../assets/Doctor6.jpg"

export default function DoctorsSection() {
  const doctors = [
    {
      name: "Dr. Bella James",
      dept: "Cardiology",
      phone: "+1 910-626-85555",
      img: Doctor1,
    },
    {
      name: "Dr. Victor Patel",
      dept: "Pulmonary",
      phone: "+1 910-626-85555",
      img: Doctor2,
    },
    {
      name: "Dr. Olivia Ramos",
      dept: "Dental",
      phone: "+1 910-626-85555",
      img: Doctor3,
    },
    {
      name: "Dr. Alina Banks",
      dept: "Pediatrics",
      phone: "+1 910-626-85266",
      img: Doctor4,
    },
    {
      name: "Dr. Grace Taylor",
      dept: "Pulmonary",
      phone: "+1 910-626-85333",
      img: Doctor5,
    },
    {
      name: "Dr. Sarah Sanders",
      dept: "Laboratory",
      phone: "+1 910-626-85268",
      img: Doctor6,
    },
  ];

  return (
    <section className="relative">
      {/* Gradient header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            DOCTORS
          </h2>
          <div className="mt-4 h-1 w-24 md:w-28 mx-auto bg-white/90 rounded-full" />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 md:-mt-12 pb-14 md:pb-20">
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl ring-1 ring-black/5 p-5 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {doctors.map((doc) => (
              <div
                key={doc.name}
                className="group rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-lg transition overflow-hidden text-center"
              >
                <div className="overflow-hidden">
                  <img
                    src={doc.img}
                    alt={doc.name}
                    loading="lazy"
                    className="w-full h-[320px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600 transition">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-sm text-blue-600 font-medium group-hover:text-slate-800 transition">
                    {doc.dept}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{doc.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
