import React from "react";
import "./ContactForm.css";


export default function ContactForm() {
return (
<section className="contact">
<h2>Contact Us</h2>
<form className="form">
<input type="text" placeholder="Your Name" />
<input type="email" placeholder="Email" />
<textarea placeholder="Message"></textarea>
<button>Send</button>
</form>
</section>
);
}