"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/FadeIn";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

const variants = ["Skyland", "Woodland", "Dreamland", "Bundle"];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    variant: "",
    quantity: 1,
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Nama wajib diisi.";
    if (!form.phone.trim()) errs.phone = "Nomor HP wajib diisi.";
    if (!form.variant) errs.variant = "Silakan pilih varian parfum.";
    if (form.quantity < 1) errs.quantity = "Jumlah minimal 1.";
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const url = generateWhatsAppUrl({
      variant: form.variant,
      quantity: form.quantity,
      name: form.name,
      phone: form.phone,
      message: form.message,
    });
    window.open(url, "_blank");
  }

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-mist/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-5 md:px-8 text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-5 font-medium">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-pearl font-medium leading-tight mb-6">
              Contact & Order
            </h1>
            <p className="text-silver/60 text-base md:text-lg leading-relaxed">
              Ready to experience AQUALITHIA? Send us a message or fill out the
              order form below.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-pearl">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn>
              <div>
                <h2 className="font-serif text-2xl text-navy mb-6">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-navy/80 mb-1.5">
                      Nama *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-navy/10 text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                      placeholder="Nama lengkap"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy/80 mb-1.5">
                      No HP *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-navy/10 text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                      placeholder="08xxxxxxxxxx"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy/80 mb-1.5">
                      Varian *
                    </label>
                    <select
                      value={form.variant}
                      onChange={(e) =>
                        setForm({ ...form, variant: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-navy/10 text-navy focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Pilih varian parfum</option>
                      {variants.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                    {errors.variant && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.variant}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy/80 mb-1.5">
                      Jumlah *
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={form.quantity}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          quantity: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-navy/10 text-navy focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                    />
                    {errors.quantity && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.quantity}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy/80 mb-1.5">
                      Catatan
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-white/70 border border-navy/10 text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all resize-none"
                      placeholder="Pesan atau pertanyaan tambahan (opsional)"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gold text-navy font-medium tracking-wide hover:bg-gold-light transition-all shadow-lg hover:shadow-gold/20 cursor-pointer"
                  >
                    Kirim via WhatsApp
                  </button>
                </form>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl text-navy mb-6">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/60 border border-white/60 hover:border-gold/20 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                        <span className="text-green-600 text-lg">W</span>
                      </div>
                      <div>
                        <p className="font-medium text-navy group-hover:text-gold transition-colors">
                          WhatsApp
                        </p>
                        <p className="text-sm text-navy/50">
                          {siteConfig.whatsapp.phone}
                        </p>
                      </div>
                    </a>

                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/60 border border-white/60 hover:border-gold/20 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center">
                        <span className="text-pink-600 text-lg">I</span>
                      </div>
                      <div>
                        <p className="font-medium text-navy group-hover:text-gold transition-colors">
                          Instagram
                        </p>
                        <p className="text-sm text-navy/50">@aqualithia</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${siteConfig.social.email}`}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/60 border border-white/60 hover:border-gold/20 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                        <span className="text-blue-600 text-lg">E</span>
                      </div>
                      <div>
                        <p className="font-medium text-navy group-hover:text-gold transition-colors">
                          Email
                        </p>
                        <p className="text-sm text-navy/50">
                          {siteConfig.social.email}
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-navy p-8">
                  <h3 className="font-serif text-lg text-pearl mb-3">
                    Quick Order
                  </h3>
                  <p className="text-silver/60 text-sm mb-5 leading-relaxed">
                    Prefer to order directly? Tap the button below to send us a
                    quick WhatsApp message.
                  </p>
                  <a
                    href={generateWhatsAppUrl({})}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full py-3 rounded-full bg-gold text-navy font-medium tracking-wide hover:bg-gold-light transition-all"
                  >
                    Order via WhatsApp
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
