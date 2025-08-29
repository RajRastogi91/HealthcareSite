import React from "react";
import Cardiology from "../assets/Cardiology.jpg";
import Ophthalmology from "../assets/Opthalmology.jpg";
import Pulmonary from "../assets/Pulmonary.jpg";
import Dental from "../assets/Dental.jpg";
import Diagnosis from "../assets/Diagnosis.jpg";
import Disabled from "../assets/Disabled.jpg";
import Traumatology from "../assets/Traumatology.jpg";
import Pediatrics from "../assets/Pediatrics.jpg";
import Laboratory from "../assets/Laboratory.jpg";
export default function Departments() {
  const desc =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.";

  const departments = [
    {
      title: "Cardiology",
      img: Cardiology,
      alt: "Doctor with stethoscope",
    },
    {
      title: "Ophthalmology",
      img: Ophthalmology,
      alt: "Doctor examining eyes",
    },
    {
      title: "Pulmonary",
      img: Pulmonary,
      alt: "Doctors looking at chest x-ray",
    },
    {
      title: "Dental",
      img: Dental,
      alt: "Dentists performing procedure",
    },
    {
      title: "Diagnostics",
      img: Diagnosis,
      alt: "Diagnostic tools and reports",
    },
    {
      title: "For disabled",
      img: Disabled,
      alt: "Nurse assisting patient",
    },
    {
      title: "Traumatology",
      img: Traumatology,
      alt: "Surgery team in operating room",
    },
    {
      title: "Laboratory",
      img: Laboratory,
      alt: "Scientist using microscope",
    },
    {
      title: "Pediatrics",
      img: Pediatrics,
      alt: "Doctor with child patient",
    },
  ];

  return (
    <section className="relative">
      {/* Gradient header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            DEPARTMENTS
          </h2>
          <div className="mt-4 h-1 w-24 md:w-28 mx-auto bg-white/90 rounded-full" />
        </div>
      </div>

      {/* Content card that overlaps the gradient */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 md:-mt-12 pb-14 md:pb-20">
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl ring-1 ring-black/5 p-5 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {departments.map((d, idx) => (
              <article
                key={d.title}
                className="group rounded-xl border border-slate-100 bg-white p-3 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={d.img}
                    alt={d.alt}
                    // loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
                    <span className="inline-block size-2.5 rounded-full bg-teal-500" />
                    <span>{d.title}</span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
