import React from "react";
import doctorImg from "../assets/DoctorCardImage.svg"; 
import doctorAvatar from "../assets/DoctorImage.svg"; 
import profile from "../assets/Profile.svg"; 
import calender from "../assets/Calendar.svg"; 
import search from "../assets/Search.svg"; 
import star from "../assets/Star.svg"; 
import doctor from "../assets/DoctorImage2.svg";
import doctorAvatar2 from "../assets/DoctorCardImage2.svg";
import doctorAvatar3 from "../assets/DoctorCardImage3.svg";
import DoctorsMeetup from "../assets/DoctorsMeet.svg";
import Carousel from "../components/Carousel";

const Home = () => {
  return (
    <>
      <section className="w-full bg-white">
        <div className="container mx-auto px-6 lg:px-12 py-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              Medical Care Now <br /> Simplified For{" "}
              <span className="text-blue-600">Everyone</span>
            </h1>
            <p className="mt-6 text-gray-600 max-w-xl mx-auto lg:mx-0">
              Health carely is a new way to get health insurance quotes. We
              offer tools similar to those provided by insurance companies for
              free and prices are based on donations and not restrictive health
              plan networks.
            </p>
            <button className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition">
              Contact Us
            </button>
          </div>

          {/* Right Content */}
          <div className="relative">
            {/* Doctor Image */}
            <img
              src={doctorAvatar}
              alt="Doctor Avatar"
              className="w-[350px] md:w-[420px] lg:w-[480px] object-contain relative z-10"
            />

            {/* Blue Shape Background */}
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-blue-600 rounded-tl-[50%] rounded-tr-[50%] rounded-bl-[50%] -z-0"></div>

            {/* Floating Card */}
            <div className="absolute bottom-8 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3 w-56">
              <img
                src={doctorImg}
                alt="Doctor"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-900">Dr. Shimanta</h4>
                <p className="text-sm text-gray-500">Skin Specialist</p>
                <button className="mt-2 text-sm px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  Make Schedule
                </button>
              </div> 
            </div>
          </div>
        </div>{" "}
        <div className="relative flex-1 flex justify-center lg:justify-end"></div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          {/* Label + Heading (keep yours if already added) */}
          <p className="text-blue-600 text-sm font-medium mb-2">
            Fast Solutions
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
            step by step to get your solutions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="relative bg-white rounded-2xl p-6 h-full shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-lg transition flex flex-col items-center text-center">
              {/* Blue top accent */}
              <span className="absolute left-6 right-6 top-0 h-1 bg-blue-600 rounded-full" />
              <img
                src={search}
                alt="Search icon"
                className="w-12 h-12 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Check health complaints
              </h3>
              <p className="text-sm text-gray-500">
                Check the disease so you can easily choose the right specialist
              </p>
            </div>

            {/* Card 2 */}
            <div className="relative bg-white rounded-2xl p-6 h-full shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-lg transition flex flex-col items-center text-center">
              <span className="absolute left-6 right-6 top-0 h-1 bg-blue-600 rounded-full" />
              <img
                src={profile}
                alt="Profile icon"
                className="w-12 h-12 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Choose doctor Specialist
              </h3>
              <p className="text-sm text-gray-500">
                Choose a specialist according to your disease complaints
              </p>
            </div>

            {/* Card 3 */}
            <div className="relative bg-white rounded-2xl p-6 h-full shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-lg transition flex flex-col items-center text-center">
              <span className="absolute left-6 right-6 top-0 h-1 bg-blue-600 rounded-full" />
              <img
                src={calender}
                alt="Calendar icon"
                className="w-12 h-12 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Make a Schedule
              </h3>
              <p className="text-sm text-gray-500">
                Make a schedule with the doctor concerned so you can start the
                examination
              </p>
            </div>

            {/* Card 4 */}
            <div className="relative bg-white rounded-2xl p-6 h-full shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-lg transition flex flex-col items-center text-center">
              <span className="absolute left-6 right-6 top-0 h-1 bg-blue-600 rounded-full" />
              <img
                src={star}
                alt="Star icon"
                className="w-12 h-12 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Get your Solutions
              </h3>
              <p className="text-sm text-gray-500">
                After conducting an examination with a specialist we can help
                find the right healing method
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-blue-600 mb-3">
              Find Doctor
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-gray-900 mb-5">
              Find the right doctor according
              <br /> to your complaint
            </h2>

            <p className="text-gray-500 leading-relaxed mb-6">
              HealthCare.ly is a free, health app that goes beyond matching you
              with doctors. It actively helps you find the right doctor based on
              your medical and personal needs and connects you with your
              HealthCarely community for ongoing support throughout your journey
              to healthier living.
            </p>

            {/* Checklist */}
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white text-xs">
                  ✓
                </span>
                <p className="text-gray-800 font-medium">
                  100% free app designed to help you find the right doctor for
                  you.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white text-xs">
                  ✓
                </span>
                <p className="text-gray-800 font-medium">
                  Available 900 doctors specialist
                </p>
              </li>
            </ul>

            <button className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition">
              See the Doctors
            </button>
          </div>

          {/* Right: Image + Blue ellipse + Floating card */}
          <div className="relative flex-1">
            {/* Blue ellipse background */}
            <div className="absolute -bottom-8 right-0 w-[340px] h-[340px] md:w-[500px] md:h-[500px] bg-blue-600 rounded-full -z-10" />

            {/* Doctor image */}
            <img
              src={doctor}
              alt="Doctor"
              className="relative z-10 w-[260px] md:w-[360px] lg:w-[420px] object-contain ml-auto"
            />

            {/* Floating small card */}
            <div className="absolute top-6 left-3 md:left-6 bg-white/95 backdrop-blur-[2px] rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.12)] w-[202px] p-4 z-20">
              <div className="mb-3">
                <h4 className="text-gray-900 font-semibold text-sm">
                  Available Doctors
                </h4>
                <p className="text-xs text-gray-500">Select Doctors</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={doctorAvatar2}
                    alt="Dr. Adinda"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-gray-900">
                      Dr. Adinda
                    </p>
                    <p className="text-xs text-gray-500">Eye Specialist</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={doctorAvatar3}
                    alt="Dr. Jackson"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-gray-900">
                      Dr. Jackson
                    </p>
                    <p className="text-xs text-gray-500">Ear Specialist</p>
                  </div>
                </div>
              </div>

              <button className="mt-4 w-full rounded-lg bg-blue-100 text-blue-700 text-sm font-medium py-2 hover:bg-blue-200 transition">
                Find Doctor
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-20 py-12 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src={DoctorsMeetup} // replace with your actual image path
              alt="Doctor consultation"
              className="w-full max-w-lg rounded-[50%] border-4 border-blue-500 object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-5">
            <h4 className="text-blue-600 font-semibold">Make a Schedule</h4>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
              Make a schedule in advance with the available doctor
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Healthcare is a very painful process, especially if you’re not
              taking care of your health and having regular check-ups.
              HealthyCarely makes it easier for everyone to schedule a
              doctor&apos;s appointment.
            </p>

            {/* Features */}
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-600 text-white">
                  ✓
                </span>
                <span>Make a schedule online is easy</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-600 text-white">
                  ✓
                </span>
                <span>Easy to connect with doctor</span>
              </li>
            </ul>

            {/* Button */}
            <button className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition">
              Make Schedule Now!
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-20 py-16 bg-white text-center">
        {/* Top Content */}
        <h4 className="text-blue-600 font-semibold">Our Rating</h4>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-2">
          We’re employee benefit at <br className="hidden md:block" /> 7500+
          hospital
        </h2>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

        {/* Stats Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white shadow-md rounded-xl p-8 border-t-4 border-blue-600 hover:shadow-lg transition">
            <h3 className="text-3xl md:text-4xl font-bold">900+</h3>
            <p className="mt-2 font-medium">Verified Specialist</p>
            <p className="text-gray-500 text-sm">Highly Verified</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md rounded-xl p-8 border-t-4 border-blue-600 hover:shadow-lg transition">
            <h3 className="text-3xl md:text-4xl font-bold">45000+</h3>
            <p className="mt-2 font-medium">Happy Customers</p>
            <p className="text-gray-500 text-sm">Highly Performance</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md rounded-xl p-8 border-t-4 border-blue-600 hover:shadow-lg transition">
            <h3 className="text-3xl md:text-4xl font-bold">99.7%</h3>
            <p className="mt-2 font-medium">Positive Feedback</p>
            <p className="text-gray-500 text-sm">Customers Approve</p>
          </div>
        </div>
      </section>
      <Carousel />
    </>
  );
};

export default Home;
