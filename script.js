$(document).ready(function() {
    
    // Interaction 1: Section 3 Button Alert
    $('#actionBtn').click(function() {
        alert("Hello! This is a JavaScript interaction added to webpage.");
    });

    // Interaction 2: Contact Form Submission Handling
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Use jQuery to fade the form out and show a success message
        $(this).fadeOut(400, function() {
            $(this).before('<div class="alert alert-success text-center">Thank you for your message! We will get back to you soon.</div>');
        });
    });

    // Interaction 3: Smooth scrolling for navbar links
    $('.nav-link').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 120
            }, 800);
        }
    });

});