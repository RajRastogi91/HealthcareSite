import React from "react";
import {
  CheckCircle,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Clock,
  Heart,
  Monitor,
} from "lucide-react";
import HappyPatient from "../assets/HappyPatient.jpg";
import Logo1 from "../assets/Logo1.jpeg";
import Logo2 from "../assets/Logo2.png";
import Logo3 from "../assets/Logo3.png";
import Logo4 from "../assets/Logo4.png";
import Logo5 from "../assets/Logo5.jpg";


const Feature = ({ Icon, title, children }) => (
  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start">
    <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 p-2 text-white">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <h4 className="text-sm font-semibold text-white/95">{title}</h4>
      <p className="mt-1 max-w-xs text-xs leading-5 text-white/80">{children}</p>
    </div>
  </div>
);

export default function AboutSection() {
  const features = [
    { Icon: ShieldCheck, title: "Medical Privacy", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: Monitor, title: "Modern Equipment", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: CheckCircle, title: "Quality & Safety", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: UserCheck, title: "Qualified Doctors", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: Heart, title: "Emergency Help", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: Stethoscope, title: "Individual Approach", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: Clock, title: "Personalized Treatment", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { Icon: CheckCircle, title: "Modern Treatment", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  ];

  const logos = [
    Logo1,
    Logo2,
    Logo3,
    Logo4,
    Logo5,
  ];

  return (
    <section className="w-full">
      {/* Top header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-300">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
          <h2 className="text-3xl font-extrabold uppercase tracking-wider text-white sm:text-4xl">About</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-white/80" />
        </div>
      </div>

      {/* Content card */}
      <div className="mx-auto -mt-8 w-full max-w-6xl px-4 pb-12 sm:-mt-12 sm:pb-16">
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8 md:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
            {/* Left: about text */}
            <div className="flex flex-col justify-center gap-6">
              <p className="text-sm font-medium text-blue-600">A Few Words</p>
              <h3 className="text-2xl font-bold text-slate-900">About Our Clinic</h3>
              <p className="max-w-xl text-sm leading-7 text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
              </p>
              <p className="text-sm text-slate-500">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>

            {/* Right: promo/testimonial card with background image */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 p-6 text-white shadow-lg">
                {/* Background image (replace path with actual) */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('/images/doctor-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }} />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase opacity-90">We Are Always</p>
                    <h4 className="mt-2 text-xl font-bold">Glad to Help</h4>
                    <p className="mt-3 text-sm text-white/90">Etil sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold">Daniel Hanson</span>
                      <small className="text-xs opacity-90">/ Surgeon</small>
                    </div>
                    <div className="ml-auto hidden h-8 w-20 items-end justify-end text-xs opacity-90 md:flex">{/* signature placeholder */}
                      <svg viewBox="0 0 100 20" className="h-full w-full opacity-80"><path d="M2 15 Q20 0 40 12 T98 15" stroke="white" strokeWidth="1" fill="none"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 'Why Choose Us' gradient band */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-300 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 text-center text-white">
            <p className="text-sm font-medium opacity-90">Individual Approach</p>
            <h3 className="mt-2 text-2xl font-bold">Why Choose Us</h3>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-white/30" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, idx) => (
              <div key={idx} className="rounded-lg p-4">
                <Feature Icon={f.Icon} title={f.title}>{f.body}</Feature>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial + logos */}
      <div className="mx-auto -mt-8 w-full max-w-6xl px-4 pb-20 sm:pb-28">
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8 md:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            <div className="flex items-center justify-center">
              <img src={HappyPatient} alt="happy patient" className="h-56 w-full max-w-sm rounded-lg object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-4">
              <p className="text-sm font-medium text-blue-600">Healthy and Happy Patients</p>
              <h3 className="text-2xl font-bold text-slate-900">Our Satisfied Patients</h3>
              <p className="max-w-xl text-sm leading-7 text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
              </p>

              {/* logos carousel / horizontal scroll */}
              <div className="mt-6">
                <div className="-mx-2 flex w-full gap-4 overflow-x-auto py-3">
                  {logos.map((l, i) => (
                    <div key={i} className="mx-2 flex min-w-[90px] items-center justify-center rounded-md bg-slate-50 px-4 py-3 shadow-sm">
                      <img src={l} alt={`partner-${i}`} className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
