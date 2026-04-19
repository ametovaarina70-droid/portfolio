import React from "react";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";

const ContactPage = () => {
  return (
    <div className="contact-container">
      <h2>Contact</h2>
      <ContactInfo />
      <ContactForm />
    </div>
  );
};

export default ContactPage; 