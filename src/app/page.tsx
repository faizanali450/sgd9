"use client";
import React from "react";


const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4 text-red-600">Welcome to Faizan's Hollywood World</h2>
      <p className="mb-6 text-gray-600">Explore the glamour and stories of Hollywood.</p>
      <div className="flex justify-center">
        <img
          src="hollywood.jpg"
          alt="Hollywood"
          width={600}
          height={400}
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default HomePage;
