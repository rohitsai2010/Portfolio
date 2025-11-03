
import React, { useState } from "react";
import { sendContact } from "../api/api";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await sendContact(form);
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("failed");
    }
  };

  return (
    <div className="max-w-2xl">
      {/* Contact Info */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">Get In Touch</h3>
        <div className="bg-white shadow-lg rounded-lg p-6 max-w-md mx-auto">
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-lg font-medium text-gray-700 w-16">Name:</span>
              <span className="text-gray-900">K rohit Sai</span>
            </div>
            <div className="flex items-center">
              <span className="text-lg font-medium text-gray-700 w-16">Email:</span>
              <span className="text-gray-900">rohitsai20102004@gmail.com</span>
            </div>
            <div className="flex items-center">
              <span className="text-lg font-medium text-gray-700 w-16">Phone:</span>
              <span className="text-gray-900">9959250096</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="w-full border p-2 rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="w-full border p-2 rounded" />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className="w-full border p-2 rounded h-32" />
        <button type="submit" className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 transition duration-300">
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
        {status === "sent" && <div className="text-green-600">Message sent!</div>}
        {status === "failed" && <div className="text-red-600">Failed: {error}</div>}
      </form>
    </div>
  );
}
