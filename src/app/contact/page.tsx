"use client";
import React from "react";

const ContactPage = () => {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4 text-red-600">Contact Us</h2>
      <p className="text-gray-600 mb-6">Reach us at hollywood@faizan.com</p>
      <form className="max-w-md mx-auto bg-white shadow p-6 rounded-xl space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Your Message" className="w-full border p-2 rounded"></textarea>
        <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">Send</button>
      </form>
    </section>
  );
};

export default ContactPage;
