// Function for Smoothly Scrolling to a Section
function scrollToSection(sectionId)
{
  const section = document.getElementById(sectionId);
  
  if (section)
  {
    window.scrollTo({top:section.offsetTop, behavior:'smooth'});
  }
}


// For the filling up bars in the skills section
document.addEventListener("DOMContentLoaded", () => {
  const skills = document.querySelectorAll(".skill");

  skills.forEach(skill => {
    const fill = skill.querySelector(".skill-fill");
    const percentText = skill.querySelector(".percent");
    const percent = parseInt(skill.getAttribute("data-percent"));
    let current = 0;

    const interval = setInterval(() => {
      if (current >= percent) {
        clearInterval(interval);
      } else {
        current++;
        fill.style.width = current + "%";
        percentText.textContent = current + "%";
      }
    }, 10);
  });
});


// Function to handle a contact form
function setupContactForm(formId) {
    const contactForm = document.getElementById(formId);

    if (!contactForm) {
        console.error(`Form with ID '${formId}' not found.`);
        return;
    }

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent page reload on submit

        // You can access form values if needed
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        console.log('Form submitted:', { name, email, message });

        // Show a confirmation message inside the form
        let confirmation = document.createElement('div');
        confirmation.textContent = "✅ Message Sent! I will get back to you soon.";
        confirmation.style.color = "rgb(252, 253, 173)";
        confirmation.style.fontWeight = "bold";
        confirmation.style.marginTop = "15px";
        contactForm.appendChild(confirmation);

        // Clear the form fields
        contactForm.reset();
    });
}

// Call the function for your contact form
setupContactForm('contactForm');
