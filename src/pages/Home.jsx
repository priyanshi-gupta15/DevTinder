// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <div className="hero bg-base-100">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.DZAd36PzKWO33CwYWJrT-AHaHa"
            alt="DevTinder illustration"
            className="max-w-sm rounded-lg shadow-2xl h-14"
          />
          <div>
            <h1 className="text-5xl font-bold">Welcome to DevTinder</h1>
            <p className="py-6 max-w-lg">
              Find and connect with like-minded developers for projects,
              mentorship, or just to chat. Swipe right on collaboration!
            </p>
            <Link to="/login" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Why DevTinder?</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h3 className="card-title">Match by Skills</h3>
              <p>
                Filter developers by languages, frameworks, or specific
                interests.
              </p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h3 className="card-title">Real-time Chat</h3>
              <p>
                Built-in messaging makes it easy to discuss projects instantly.
              </p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h3 className="card-title">Project Showcase</h3>
              <p>
                Share your portfolio and attract teammates for open-source or
                startup ideas.
              </p>
            </div>
          </div>
        </div>
      </section>
      

      {/* Call to Action */}
      <section className="bg-primary text-primary-content text-center py-12">
        <h2 className="text-3xl font-bold mb-4">
          Ready to find your next coding partner?
        </h2>
        <Link to="/login" className="btn btn-secondary">
          Join DevTinder Now
        </Link>
      </section>
    </div>
  );
}
