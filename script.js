// Smooth scroll to contact
function scrollToContact() {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Handle contact form submission
function sendMessage(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  e.target.reset();
}