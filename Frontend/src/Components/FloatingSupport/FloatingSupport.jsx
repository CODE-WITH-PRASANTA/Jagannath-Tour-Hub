import React, { useEffect, useState } from "react";
import "./FloatingSupport.css";

const API_BASE_URL = "http://localhost:5000/api/need-help"; // Your backend URL

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  location: "Grand Road, Puri, Odisha",
  smsPhone: "+919861000000",
  displayPhone: "+91 98610 00000",
};

const FloatingSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: null, message: "" });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (!name || !phone || !message) {
      setSubmitStatus({ success: false, message: "Please fill out all fields." });
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitStatus({ success: null, message: "" });

      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone: `+91 ${phone}`,
          message,
          brand: BUSINESS.name,
          hub: BUSINESS.location,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to submit enquiry");
      }

      setSubmitStatus({
        success: true,
        message: "Your enquiry has been sent to Jagannath Tour & Hub!",
      });

      setFormData({ name: "", phone: "", message: "" });

      const smsMessage =
        `Hello ${BUSINESS.name} (${BUSINESS.location}), I need travel assistance.\n\n` +
        `Name: ${name}\n` +
        `Mobile: +91 ${phone}\n` +
        `Message: ${message}`;

      const smsUrl = `sms:${BUSINESS.smsPhone}?body=${encodeURIComponent(smsMessage)}`;

      setTimeout(() => {
        setIsOpen(false);
        setSubmitStatus({ success: null, message: "" });
        window.location.href = smsUrl;
      }, 1200);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus({
        success: false,
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setSubmitStatus({ success: null, message: "" });
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("FloatingSupport__body--locked");
    } else {
      document.body.classList.remove("FloatingSupport__body--locked");
    }

    return () => {
      document.body.classList.remove("FloatingSupport__body--locked");
    };
  }, [isOpen]);

  return (
    <>
      {/* FLOATING SUPPORT BUTTON */}
      {!isOpen && (
        <button
          type="button"
          className="FloatingSupport"
          onClick={() => setIsOpen(true)}
          aria-label={`Open ${BUSINESS.name} travel support`}
          title={`${BUSINESS.name} — Need Help?`}
        >
          <span className="FloatingSupport__pulse" />
          <span className="FloatingSupport__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M20 11.5C20 16.194 16.194 20 11.5 20C10.24 20 9.04 19.726 7.96 19.235L4 20L4.765 16.04C4.274 14.96 4 13.76 4 12.5C4 7.806 7.806 4 12.5 4C17.194 4 20 7.806 20 11.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M8 12H8.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M12 12H12.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M16 12H16.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      )}

      {/* POPUP BACKDROP */}
      {isOpen && (
        <div className="FloatingSupport__backdrop" onClick={handleClose}>
          <div className="FloatingSupport__popup" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="FloatingSupport__header">
              <div className="FloatingSupport__headerIcon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M20 11.5C20 16.194 16.194 20 11.5 20C10.24 20 9.04 19.726 7.96 19.235L4 20L4.765 16.04C4.274 14.96 4 13.76 4 12.5C4 7.806 7.806 4 12.5 4C17.194 4 20 7.806 20 11.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M8 12H8.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M12 12H12.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M16 12H16.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>

              <div className="FloatingSupport__headerContent">
                <h3>{BUSINESS.name}</h3>
                <p>Puri &amp; Odisha Travel Desk • Need Help?</p>
              </div>

              <button
                type="button"
                className="FloatingSupport__close"
                onClick={handleClose}
                aria-label="Close support form"
              >
                <span>&times;</span>
              </button>
            </div>

            {/* Notification Banner */}
            {submitStatus.message && (
              <div
                className={`FloatingSupport__status ${
                  submitStatus.success
                    ? "FloatingSupport__status--success"
                    : "FloatingSupport__status--error"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            {/* Form */}
            <form className="FloatingSupport__form" onSubmit={handleSubmit}>
              {/* Name */}
              <div className="FloatingSupport__field">
                <label htmlFor="support-name">Name</label>
                <div className="FloatingSupport__inputWrap">
                  <span className="FloatingSupport__inputIcon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                      <path
                        d="M5 20C5.8 16.8 8.1 15 12 15C15.9 15 18.2 16.8 19 20"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <input
                    id="support-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    disabled={isSubmitting}
                    required
                  />
                </div>
              </div>

              {/* Mobile */}
              <div className="FloatingSupport__field">
                <label htmlFor="support-phone">Mobile Number</label>
                <div className="FloatingSupport__inputWrap">
                  <span className="FloatingSupport__countryCode">+91</span>
                  <input
                    id="support-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10 digit mobile number"
                    autoComplete="tel"
                    inputMode="numeric"
                    maxLength="10"
                    pattern="[0-9]{10}"
                    disabled={isSubmitting}
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div className="FloatingSupport__field">
                <label htmlFor="support-message">Message</label>
                <div className="FloatingSupport__textareaWrap">
                  <textarea
                    id="support-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your Puri or Odisha trip..."
                    rows="4"
                    maxLength="500"
                    disabled={isSubmitting}
                    required
                  />
                </div>
                <div className="FloatingSupport__counter">{formData.message.length}/500</div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="FloatingSupport__submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22 2L11 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 2L15 22L11 13L2 9L22 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <p className="FloatingSupport__privacy">
                {BUSINESS.name} ({BUSINESS.location}) • {BUSINESS.displayPhone}.
                Your details are used only to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingSupport;