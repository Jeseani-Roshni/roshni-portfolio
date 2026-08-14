import React, { useRef, useState } from "react";
import SectionTitle from "../UI/SectionTitle";
import MagneticButton from "../UI/MagneticButton";
import useGsap from "../../hooks/useGsap";
import { animateSection } from "../../animations/scrollAnimations";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  Globe,
  Share2,
  ExternalLink,
} from "lucide-react";
import "./Contact.css";

export const Contact = () => {
  const sectionRef = useRef(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useGsap(() => {
    animateSection(sectionRef);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) return;

    const subject =
      formData.subject || `Portfolio Contact from ${formData.name}`;

    const body = `Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`;

    const mailtoLink = `mailto:rjeswani169@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 4000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-[#161822] relative overflow-hidden border-t-2 border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          eyebrow="LET'S CONNECT"
          title="Get In Touch"
          subtitle="Have a project in mind or interested in hiring? Send a message and let's create something extraordinary together."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          {/* Left Column: Direct Info & Social Links */}
          <div className="lg:col-span-5 space-y-6 gsap-reveal text-left">
            <div className="p-8 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] shadow-xl space-y-6">
              <h3 className="text-2xl font-extrabold text-white font-serif">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ffe600] border-2 border-black flex items-center justify-center text-[#0a0a0c] shadow-[2px_2px_0px_0px_#0a0a0c]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-300 uppercase">
                      Email Address
                    </p>
                    <a
                      href="mailto:rjeswani169@gmail.com"
                      className="text-base font-bold text-white hover:text-[#ffe600] transition-colors"
                    >
                      rjeswani169@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ffe600] border-2 border-black flex items-center justify-center text-[#0a0a0c] shadow-[2px_2px_0px_0px_#0a0a0c]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-300 uppercase">
                      Current Location
                    </p>
                    <p className="text-base font-bold text-white">
                      Kolhapur, Maharashtra, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ffe600] border-2 border-black flex items-center justify-center text-[#0a0a0c] shadow-[2px_2px_0px_0px_#0a0a0c]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-300 uppercase">
                      Institutional Campus
                    </p>
                    <p className="text-base font-bold text-white">
                      Sanjay Ghodawat University
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t-2 border-[#2d3345]">
                <p className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3">
                  Let's Connect
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#232736] text-white hover:bg-[#ffe600] hover:text-[#0a0a0c] border border-slate-700 hover:border-black transition-all flex items-center gap-2 text-xs font-bold"
                  >
                    <Globe className="w-4 h-4" /> LinkedIn
                  </a>

                  {/* <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#232736] text-white hover:bg-[#ffe600] hover:text-[#0a0a0c] border border-slate-700 hover:border-black transition-all flex items-center gap-2 text-xs font-bold"
                  >
                    <ExternalLink className="w-4 h-4" /> GitHub
                  </a>

                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#232736] text-white hover:bg-[#ffe600] hover:text-[#0a0a0c] border border-slate-700 hover:border-black transition-all flex items-center gap-2 text-xs font-bold"
                  >
                    <Share2 className="w-4 h-4" /> Dribbble
                  </a> */}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 gsap-reveal">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] shadow-xl">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#ffe600] border-2 border-black text-[#0a0a0c] flex items-center justify-center mx-auto animate-bounce shadow-[3px_3px_0px_0px_#0a0a0c]">
                    <CheckCircle2 className="w-8 h-8 text-black" />
                  </div>

                  <h4 className="text-2xl font-extrabold text-white font-serif">
                    Message Sent Successfully!
                  </h4>

                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you for reaching out, Roshni will respond to your
                    query shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-[#232736] border-2 border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffe600] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            email: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-[#232736] border-2 border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffe600] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-2">
                      Subject
                    </label>

                    <input
                      type="text"
                      placeholder="Project Inquiry / Graphic Design Job"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          subject: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-2xl bg-[#232736] border-2 border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffe600] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-2">
                      Your Message *
                    </label>

                    <textarea
                      rows={5}
                      required
                      placeholder="Describe your design or development requirement..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          message: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-2xl bg-[#232736] border-2 border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffe600] transition-all resize-none"
                    />
                  </div>

                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-2xl bg-[#ffe600] text-[#0a0a0c] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-black shadow-[4px_4px_0px_0px_#0a0a0c] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-black" /> Send Message
                    </button>
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;