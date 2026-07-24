import { useState } from "react";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";

const MAX_MESSAGE_LEN = 500;

/**
 * Contact
 * Split-panel layout: info on the left, form on the right, with a live
 * character counter on the message field. Uses local React state only,
 * so it has no extra dependency (e.g. Formspree) — wire handleSubmit up
 * to your own email service or backend endpoint.
 */
const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MAX_MESSAGE_LEN) return;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: replace with your own submission logic (API call, email service, etc.)
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[#01191d]">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-200">
          Get In <span className="text-teal-400">Touch</span>
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Have an opportunity or project in mind? I'd love to hear about it.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info panel */}
          <div className="lg:col-span-2 bg-linear-to-br from-teal-900/30 to-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <HiOutlineMail className="text-teal-400 mt-1" size={20} />
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white font-medium">you@example.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HiOutlinePhone className="text-teal-400 mt-1" size={20} />
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <p className="text-white font-medium">+91 00000 00000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HiOutlineLocationMarker className="text-teal-400 mt-1" size={20} />
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white font-medium">Vadodara, Gujarat, India</p>
                </div>
              </div>
            </div>
            <p className="text-teal-400 text-sm mt-8">Open to internships & full-time roles</p>
          </div>

          {/* Form panel */}
          <div className="lg:col-span-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <h3 className="text-2xl font-bold text-green-400 mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-400">
                  Thanks for reaching out — I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/10 text-white outline-none focus:border-teal-500"
                />
                <input
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/10 text-white outline-none focus:border-teal-500"
                />
                <div>
                  <textarea
                    required
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    className="w-full p-3 rounded-lg bg-white/10 border border-white/10 text-white outline-none focus:border-teal-500 resize-none"
                  ></textarea>
                  <p className="text-right text-xs text-gray-500 mt-1">
                    {form.message.length}/{MAX_MESSAGE_LEN}
                  </p>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-linear-to-r from-teal-500 to-teal-700 text-white font-medium hover:opacity-90 transition"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
