"use client"

import { Mail, MapPin, Send } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = (await response.json()) as { error?: string }

      if (response.ok) {
        toast.success("Message sent successfully! I'll get back to you soon.")
        // Reset form
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
      } else {
        toast.error(data.error || "Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error("Error:", error)
      toast.error("Failed to send message. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Contact Info */}
      <div className="space-y-6">
        <div>
          <h2 className="mb-4 font-mono text-2xl font-black tracking-tight uppercase">
            Get in Touch
          </h2>
          <p className="font-mono text-sm text-muted-foreground">
            Open to AI engineering roles, agent builds, and technical
            collaborations. Tell me what you&apos;re working on.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="mt-1 size-5 shrink-0 text-foreground" />
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Email
              </span>
              <a
                href="mailto:prathameshmedage7@gmail.com"
                className="font-mono text-sm text-foreground underline decoration-muted-foreground underline-offset-4 transition-colors hover:text-[var(--hover-accent)] hover:decoration-[var(--hover-accent)]"
              >
                prathameshmedage7@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-foreground" />
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Location
              </span>
              <span className="font-mono text-sm text-foreground">
                Pune, Maharashtra, India
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block font-mono text-xs font-bold tracking-wider text-foreground uppercase"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border-2 border-foreground bg-card px-3 py-2 font-mono text-sm text-foreground shadow-[3px_3px_0_0_var(--shadow-ink)] transition-[background-color,box-shadow,translate] placeholder:text-muted-foreground focus:-translate-x-px focus:-translate-y-px focus:shadow-[4px_4px_0_0_var(--shadow-ink)] focus:outline-none"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-mono text-xs font-bold tracking-wider text-foreground uppercase"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border-2 border-foreground bg-card px-3 py-2 font-mono text-sm text-foreground shadow-[3px_3px_0_0_var(--shadow-ink)] transition-[background-color,box-shadow,translate] placeholder:text-muted-foreground focus:-translate-x-px focus:-translate-y-px focus:shadow-[4px_4px_0_0_var(--shadow-ink)] focus:outline-none"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-2 block font-mono text-xs font-bold tracking-wider text-foreground uppercase"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full border-2 border-foreground bg-card px-3 py-2 font-mono text-sm text-foreground shadow-[3px_3px_0_0_var(--shadow-ink)] transition-[background-color,box-shadow,translate] placeholder:text-muted-foreground focus:-translate-x-px focus:-translate-y-px focus:shadow-[4px_4px_0_0_var(--shadow-ink)] focus:outline-none"
            placeholder="What's this about?"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block font-mono text-xs font-bold tracking-wider text-foreground uppercase"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full resize-none border-2 border-foreground bg-card px-3 py-2 font-mono text-sm text-foreground shadow-[3px_3px_0_0_var(--shadow-ink)] transition-[background-color,box-shadow,translate] placeholder:text-muted-foreground focus:-translate-x-px focus:-translate-y-px focus:shadow-[4px_4px_0_0_var(--shadow-ink)] focus:outline-none"
            placeholder="Your message..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 border-2 border-foreground bg-primary px-4 py-2 font-mono text-sm font-bold tracking-wider text-primary-foreground uppercase shadow-[3px_3px_0_0_var(--shadow-ink)] transition-[background-color,box-shadow,translate] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_0_var(--shadow-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="size-4" />
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  )
}
