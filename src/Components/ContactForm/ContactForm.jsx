import React, { useState } from "react";
import { useForm } from "react-hook-form";
import "./ContactForm.css";

const ContactForm = () => {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({ mode: "onChange" });

  const onSubmit = (data) => {
    console.log(data);
    setSuccess(true);
  };

  return (
    <div className="contact-container">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Contact Us</h2>

        {/* //===============================================
                       Full Name 
        //=============================================== */}
        <label htmlFor="fullName">Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          {...register("fullName", {
            required: "Full Name is required",
            minLength: { value: 3, message: "Must be at least 3 characters" },
          })}
        />
        <small>{errors.fullName?.message}</small>

        

        {/* //===============================================
                       Email 
        //=============================================== */}
        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email address",
            },
          })}
        />
        <small>{errors.email?.message}</small>

        {/* //===============================================
                      Pwd
        //=============================================== */}
        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "Minimum 8 characters" },
          })}
        />
        <small>{errors.password?.message}</small>

        {/* //===============================================
                      Confirm pwd 
        //=============================================== */}
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          {...register("confirmPassword", {
            required: "Confirm Password is required",
            validate: (value) =>
              value === watch("password") || "Passwords do not match",
          })}
        />
        <small>{errors.confirmPassword?.message}</small>

        {/* //===============================================
                       subject
        //=============================================== */}
        <label htmlFor="subject">Subject</label>
        <select {...register("subject", { required: "Subject is required" })}>
          <option value="">Select a subject</option>
          <option value="support">Support</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
        <small>{errors.subject?.message}</small>

        {/* //===============================================
                     msg 
        //=============================================== */}
        <label htmlFor="message">Message</label>
        <textarea
          placeholder="Write your message..."
          {...register("message", {
            required: "Message is required",
            minLength: { value: 10, message: "Minimum 10 characters" },
          })}
        />
        <small>{errors.message?.message}</small>

        {/* //===============================================
                       Phone Number 
        //=============================================== */}
        <label htmlFor="phone">Phone Number (Optional)</label>
        <input
          type="text"
          placeholder="Enter 11-digit phone number"
          {...register("phone", {
            pattern: {
              value: /^\d{11}$/,
              message: "Phone number must be 11 digits",
            },
          })}
        />
        <small>{errors.phone?.message}</small>

        <button type="submit">Submit</button>

        {success && <p className="success-msg">Form submitted successfully!</p>}
      </form>
    </div>
  );
};

export default ContactForm;
