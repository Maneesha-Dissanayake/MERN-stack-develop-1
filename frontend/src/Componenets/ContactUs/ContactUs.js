import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import Nav from '../Nav/nav'


function ContactUs() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_an087cs', 'template_zwg1v68', form.current, {
        publicKey: '24hO_b8Qp6bSO0dOW',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          alert('Your message has been sent successfully!');
          form.current.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert('Failed to send the message. Please try again later.');
        },
      );
  }

  return (
    <div>
      <Nav />
      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-green-700">
          Contact Us
        </h2>
        <p className="text-center text-gray-500">
          We'd love to hear from you! Send us a message.
        </p>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="user_name"
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="user_email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            name="message"
            rows="5"
            placeholder="Write your message..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition resize-none"
            required
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-emerald-600 transition duration-300 shadow-lg"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default ContactUs;
