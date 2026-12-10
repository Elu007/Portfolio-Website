import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Loader2,
} from "lucide-react";

import "./Contact.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (feedback) {
      setFeedback(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    const formElement = event.currentTarget;

    // Hidden honeypot field used to catch basic spam bots.
    const website = String(
      new FormData(formElement).get("website") || ""
    );

    const payload = {
      ...formData,
      website,
    };

    setIsSending(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to send your message. Please try again."
        );
      }

      setFeedback({
        type: "success",
        message: result.message || "Your message was sent successfully.",
      });

      setFormData(INITIAL_FORM);
      formElement.reset();
    } catch (error) {
      console.error("Contact form submission error:", error);

      setFeedback({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="contact-page page-shell" id="contact">
      <div className="contact-background-grid" aria-hidden="true" />
      <div className="contact-glow contact-glow-one" aria-hidden="true" />
      <div className="contact-glow contact-glow-two" aria-hidden="true" />

      <div className="contact-container">
        {/* Page heading */}
        <header className="contact-header">
          <div className="contact-eyebrow">
            <span className="contact-eyebrow-dot" />
            GET IN TOUCH
          </div>

          <h1>
            Let's build something
            <span> meaningful.</span>
          </h1>

          <p>
            Have a project, an opportunity, or just an interesting idea?
            Send me a message. I'd be glad to connect.
          </p>
        </header>

        {/* Main content */}
        <section className="contact-layout">
          {/* Left section */}
          <div className="contact-information">
            <div className="contact-illustration-card">
              <div className="contact-illustration-top">
                <span className="contact-terminal-dot red" />
                <span className="contact-terminal-dot yellow" />
                <span className="contact-terminal-dot green" />

                <span className="contact-terminal-label">
                  connection.init()
                </span>
              </div>

              <div className="contact-illustration">
                <img
                  src="/images/contact.svg"
                  alt="Illustration representing communication and collaboration"
                />
              </div>

              <div className="contact-illustration-caption">
                <span className="contact-caption-indicator" />
                Open to meaningful conversations
              </div>
            </div>

            <div className="contact-details">
              <h2>Contact information</h2>

              <p className="contact-details-description">
                Choose a channel or use the form to get in touch.
              </p>

              {/* Email */}
              <a
                className="contact-detail-item"
                href="https://mail.google.com/mail/?view=cm&fs=1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-detail-icon">
                  <Mail size={19} />
                </span>

                <span className="contact-detail-content">
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">
                    Open Gmail composer
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className="contact-detail-arrow"
                />
              </a>

              {/* Phone */}
              <a
                className="contact-detail-item"
                href="#contact-phone"
                onClick={(event) => {
                  event.preventDefault();

                  const phoneField = document.getElementById("contact-phone");

                  phoneField?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });

                  phoneField?.focus({ preventScroll: true });
                }}
              >
                <span className="contact-detail-icon">
                  <Phone size={19} />
                </span>

                <span className="contact-detail-content">
                  <span className="contact-detail-label">Phone</span>
                  <span className="contact-detail-value">
                    Include your number in the form
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className="contact-detail-arrow"
                />
              </a>

              {/* Location */}
              <div className="contact-detail-item contact-detail-static">
                <span className="contact-detail-icon">
                  <MapPin size={19} />
                </span>

                <span className="contact-detail-content">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">
                    Kolkata, India
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Right section: Form */}
          <div className="contact-form-card">
            <div className="contact-form-heading">
              <div className="contact-form-heading-icon">
                <MessageSquare size={21} />
              </div>

              <div>
                <h2>Send me a message</h2>
                <p>I'll get back to you after reviewing your message.</p>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              {/* Honeypot: keep empty */}
              <div
                className="contact-honeypot"
                aria-hidden="true"
              >
                <label htmlFor="contact-website">
                  Leave this field empty
                </label>

                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">
                    Your name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">
                    Email address <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={254}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">
                  Phone number <span>*</span>
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={30}
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">
                  Your message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project, idea, or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  maxLength={5000}
                  required
                />

                <div className="contact-character-count">
                  {formData.message.length}/5000
                </div>
              </div>

              {/* Submission feedback */}
              {feedback && (
                <div
                  className={`contact-feedback ${
                    feedback.type === "success"
                      ? "contact-feedback-success"
                      : "contact-feedback-error"
                  }`}
                  role={feedback.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 size={19} />
                  ) : (
                    <MessageSquare size={19} />
                  )}

                  <span>{feedback.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-button"
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    <Loader2 className="contact-spinner" size={18} />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <Send size={17} />
                  </>
                )}
              </button>

              <p className="contact-form-note">
                <span className="contact-required">*</span> Required fields
              </p>
            </form>
          </div>
        </section>

        {/* Bottom note */}
        <div className="contact-bottom-note">
          <span className="contact-bottom-line" />
          <p>
            <span className="contact-bottom-prompt">root@elaf:~$</span>{" "}
            echo "Looking forward to connecting."
          </p>
          <span className="contact-bottom-cursor" />
        </div>
      </div>
    </main>
  );
}