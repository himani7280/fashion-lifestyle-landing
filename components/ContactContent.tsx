"use client";

import React, { useState } from "react";
import Image from "next/image";
import { contactHero, contact, fonts } from "@/data/fashionData";
import ScrollReveal from "@/components/ScrollReveal";

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false);

  const categories = contact.categories;

  const initialFormState = {
    name: "",
    email: "",
    category: categories[0]?.label || "",
    subject: categories[0]?.subject || "",
    message: "",
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleSelectCategory = (cat: { label: string; subject: string }) => {
    setFormData((prev) => ({
      ...prev,
      category: cat.label,
      subject: cat.subject,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData(initialFormState);
    setSubmitted(true);
  };

  return (
    <div className={`${fonts.body} bg-[#0A0A0A] text-[#F5F0E8] font-normal overflow-x-hidden`}>
      
      {/* Section Heading */}
      <section className="w-full py-6 sm:py-8 md:py-10 px-3 sm:px-5 md:px-7 bg-[#0A0A0A]">
        <h1 className={`${fonts.heading} text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight`}>
              {contactHero.titleStart ? (
                <>
                  {contactHero.titleStart}
                  {contactHero.titleHighlight && (
                    <>
                      {" "}
                      <em className="font-normal italic bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] bg-clip-text text-transparent">
                        {contactHero.titleHighlight}
                      </em>
                    </>
                  )}
                </>
              ) : (
                contactHero.title
              )}
            </h1>
      </section>

      {/* Collaboration Form Section */}
      <section id="collaboration-form" className="pt-0 pb-6 md:pb-8 w-full px-2 sm:px-3 md:px-5 border-b border-[#1C1C1C] overflow-hidden">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          
          {/* Left Form */}
          <ScrollReveal variant="fade-left" className="lg:col-span-6 bg-[#111111] border border-[#222222] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-4">
            
            <div className="space-y-1 border-b border-[#1C1C1C] pb-3">
              <h3 className={`${fonts.heading} text-xl sm:text-2xl font-bold text-white`}>
                {contact.formTitle}
              </h3>
            </div>

            {/* Inquiry Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="block text-[14px] uppercase tracking-wider font-semibold text-[#D8CCA8]">
                    {contact.nameLabel} <span className="text-[#C9A96E]">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    placeholder={contact.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2B2B2B] focus:border-[#C9A96E] focus:bg-[#1A1A1A] outline-none text-[14px] text-white transition-all placeholder:text-[#555]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-email" className="block text-[14px] uppercase tracking-wider font-semibold text-[#D8CCA8]">
                    {contact.emailLabel} <span className="text-[#C9A96E]">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    placeholder={contact.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2B2B2B] focus:border-[#C9A96E] focus:bg-[#1A1A1A] outline-none text-[14px] text-white transition-all placeholder:text-[#555]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1">
                <label htmlFor="contact-subject" className="block text-[14px] uppercase tracking-wider font-semibold text-[#D8CCA8]">
                  {contact.subjectLabel} <span className="text-[#C9A96E]">*</span>
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  required
                  placeholder={contact.subjectPlaceholder}
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2B2B2B] focus:border-[#C9A96E] focus:bg-[#1A1A1A] outline-none text-[14px] text-white transition-all placeholder:text-[#555]"
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label htmlFor="contact-message" className="block text-[14px] uppercase tracking-wider font-semibold text-[#D8CCA8]">
                  {contact.messageLabel} <span className="text-[#C9A96E]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  placeholder={contact.messagePlaceholder}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2B2B2B] focus:border-[#C9A96E] focus:bg-[#1A1A1A] outline-none text-[14px] text-white transition-all resize-none placeholder:text-[#555]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] hover:from-[#DFC18A] hover:to-[#E5C583] text-[#0A0A0A] py-3.5 px-6 rounded-full text-[14px] uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-[0_4px_20px_rgba(201,169,110,0.3)] hover:shadow-[0_6px_30px_rgba(201,169,110,0.55)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <span>{contact.submitButtonText}</span>
                <span>→</span>
              </button>

              {submitted && (
                <div role="status" className="rounded-2xl border border-[#C9A96E]/40 bg-[#161616] px-4 py-3 text-center">
                  <p className="text-[#E5C583] font-semibold">{contact.successTitle}</p>
                  <p className="text-[14px] text-[#B0A696] font-light">{contact.successMessage}</p>
                </div>
              )}

            </form>

          </ScrollReveal>

          {/* Right Portrait */}
          <ScrollReveal variant="fade-right" delay={120} className="lg:col-span-6 relative group flex flex-col">
            <div className="relative w-full h-full min-h-[240px] sm:min-h-[380px] lg:min-h-0 rounded-3xl overflow-hidden border border-[#C9A96E]/40 bg-[#141414] shadow-2xl flex-1">
              <Image
                src={contact.contactImage}
                alt={contact.contactImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[50%_15%] filter brightness-[0.98] contrast-[1.02] group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/30 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          </ScrollReveal>

        </div>

      </section>


    </div>
  );
}
