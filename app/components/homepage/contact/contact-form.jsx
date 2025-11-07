"use client";
// @flow strict
import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { FiUser, FiMail, FiMessageSquare } from "react-icons/fi";
import { toast } from "react-toastify";

function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    };

    try {
      setIsLoading(true);
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/contact`,
        userInput
      );

      toast.success("Message sent successfully!");
      setUserInput({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setIsLoading(false);
    };
  };

  const nameHasError = error.required && !userInput.name;
  const emailHasError = (error.required && !userInput.email) || error.email;
  const messageHasError = error.required && !userInput.message;

  return (
    <div>
      <div className="max-w-3xl text-white rounded-xl border border-[#464c6a] p-4 lg:p-6 bg-[#0b1221]/60 backdrop-blur-md relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]">
          <div className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-gradient-to-br from-pink-500/40 to-violet-600/40 blur-3xl" />
        </div>

        <div className="relative">
          <h3 className="text-lg md:text-xl font-semibold tracking-tight">Let’s work together</h3>
          <p className="mt-1 text-sm text-[#d3d8e8]">{"Have a question or a project in mind? Send a message and I’ll get back to you soon."}</p>

          <form onSubmit={handleSendMail} className="mt-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm">Your Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b98a5]" size={18} />
                  <input
                    id="name"
                    className={`bg-[#10172d] w-full border rounded-md ${nameHasError ? "border-red-500 focus:border-red-500" : "border-[#353a52] focus:border-[#16f2b3]"} ring-0 outline-0 transition-all duration-300 pl-10 pr-3 py-2`}
                    type="text"
                    maxLength="100"
                    required={true}
                    placeholder="John Doe"
                    aria-invalid={nameHasError}
                    onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
                    onBlur={checkRequired}
                    value={userInput.name}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm">Your Email</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b98a5]" size={18} />
                  <input
                    id="email"
                    className={`bg-[#10172d] w-full border rounded-md ${emailHasError ? "border-red-500 focus:border-red-500" : "border-[#353a52] focus:border-[#16f2b3]"} ring-0 outline-0 transition-all duration-300 pl-10 pr-3 py-2`}
                    type="email"
                    maxLength="100"
                    required={true}
                    placeholder="name@example.com"
                    aria-invalid={emailHasError}
                    value={userInput.email}
                    onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
                    onBlur={() => {
                      checkRequired();
                      setError({ ...error, email: !isValidEmail(userInput.email) });
                    }}
                  />
                </div>
                {error.email && <p className="text-xs text-red-400">Please provide a valid email.</p>}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm">Your Message</label>
              <div className="relative">
                <FiMessageSquare className="absolute left-3 top-3 text-[#8b98a5]" size={18} />
                <textarea
                  id="message"
                  className={`bg-[#10172d] w-full border rounded-md ${messageHasError ? "border-red-500 focus:border-red-500" : "border-[#353a52] focus:border-[#16f2b3]"} ring-0 outline-0 transition-all duration-300 pl-10 pr-3 py-2`}
                  maxLength="500"
                  name="message"
                  required={true}
                  placeholder="Write your message..."
                  aria-invalid={messageHasError}
                  onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
                  onBlur={checkRequired}
                  rows="5"
                  value={userInput.message}
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              {error.required && <p className="text-sm text-red-400">All fields are required.</p>}
              <button
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 md:px-12 py-2.5 md:py-3 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white transition-all duration-200 ease-out hover:opacity-95 disabled:opacity-60"
                role="button"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message
                    <TbMailForward size={20} />
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;