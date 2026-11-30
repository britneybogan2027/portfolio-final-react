
import { useState } from "react";


import { Link } from "react-router-dom";


function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contactReason: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState("");

  // Update form values whenever the user types.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    // Clear the error for the edited field.
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: ""
    }));

    setFormMessage("");
  }

  // Check the form before accepting submission.
  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.contactReason) {
      newErrors.contactReason =
        "Please select a reason for contacting me.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter a message.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setFormMessage("Please correct the errors below.");

      // Focus on the first invalid field.
      const firstInvalidField = Object.keys(newErrors)[0];

      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    // The prototype validates input but does not send data.
    setFormMessage(
      "Your form was validated successfully! " +
      "This is a demonstration, so your message " +
      "was not sent or stored."
    );

    // Reset the form.
    setFormData({
      fullName: "",
      email: "",
      contactReason: "",
      message: ""
    });

    setErrors({});
  }

  return (
    <main id="main-content">

      {/* Page Introduction */}
      <section className="page-header">
        <div className="container">
          <h1>Contact Me</h1>
          <p>
            Interested in connecting, discussing technology,
            or learning more about my professional interests?
            I would love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section">
        <div className="container">

          <h2>Let's Connect!</h2>

          <p>
            I am interested in networking with professionals,
            learning about opportunities in Information
            Technology and Cybersecurity, and connecting
            with individuals who share my passion for technology.
          </p>

          <p>
            Whether you would like to discuss a professional
            opportunity, ask a question, or simply connect,
            please complete the form below.
          </p>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <p>Fields marked with an asterisk (*) are required.</p>

            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>

              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby="name-error"
                required
              />

              <p id="name-error" className="form-error">
                {errors.fullName}
              </p>
            </div>

            {/* Email Address */}
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="Enter your email address"
                aria-invalid={Boolean(errors.email)}
                aria-describedby="email-error"
                required
              />

              <p id="email-error" className="form-error">
                {errors.email}
              </p>
            </div>

            {/* Contact Reason */}
            <div className="form-group">
              <label htmlFor="contactReason">
                Reason for Contact *
              </label>

              <select
                id="contactReason"
                name="contactReason"
                value={formData.contactReason}
                onChange={handleChange}
                aria-invalid={Boolean(errors.contactReason)}
                aria-describedby="reason-error"
                required
              >
                <option value="">Select a reason</option>
                <option value="networking">
                  Professional Networking
                </option>
                <option value="internship">
                  Internship or Career Opportunity
                </option>
                <option value="cybersecurity">
                  IT or Cybersecurity Discussion
                </option>
                <option value="collaboration">
                  Project Collaboration
                </option>
                <option value="other">Other</option>
              </select>

              <p id="reason-error" className="form-error">
                {errors.contactReason}
              </p>
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">Your Message *</label>

              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby="message-error"
                required
              ></textarea>

              <p id="message-error" className="form-error">
                {errors.message}
              </p>
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-button">
              Submit Message
            </button>

            {/* Submission Feedback */}
            <p
              className={
                "form-message " +
                (formMessage.startsWith("Your form")
                  ? "success"
                  : "error")
              }
              role="status"
              aria-live="polite"
            >
              {formMessage}
            </p>
          </form>

          <p>
            <strong>Prototype Notice:</strong> This form is
            for demonstration purposes only. It does not
            send or store messages.
          </p>

        </div>
      </section>

      {/* Professional Interests */}
      <section className="section highlights">
        <div className="container">
          <h2>Professional Interests</h2>

          <p>
            I am currently exploring opportunities in
            Information Technology, Cybersecurity,
            and software development.
          </p>

          <p>
            I look forward to gaining practical experience,
            expanding my technical knowledge, and connecting
            with professionals in the technology industry.
          </p>

          
         <Link to="/projects" className="btn">
            Explore My Projects
         </Link>

        </div>
      </section>

    </main>
  );
}

export default Contact;
