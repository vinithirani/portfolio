$(document).ready(function() {
    // Animated Typing Effect
    const typedText = $('#typed-text');
    const roles = ['Web Developer'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typedText.text(currentRole.substring(0, charIndex - 1));
            charIndex--;
        } else {
            typedText.text(currentRole.substring(0, charIndex + 1));
            charIndex++;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // End of typing the single role, just blink cursor or stop
            return; // Stop the animation
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeWriter, 500); // Pause before next word
        } else {
            setTimeout(typeWriter, isDeleting ? 100 : 150);
        }
    }

    // Start typing animation after a delay
    setTimeout(typeWriter, 1000);

    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // Sticky navigation with background change
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('navbar-shrink');
        } else {
            $('.navbar').removeClass('navbar-shrink');
        }
    });

    // Scroll to top button
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#scroll-to-top').fadeIn();
        } else {
            $('#scroll-to-top').fadeOut();
        }
    });

    $('#scroll-to-top').click(function() {
        $('html, body').animate({scrollTop: 0}, 800);
        return false;
    });

    // Animate skill bars on scroll
    function animateSkillBars() {
        $('.progress-bar').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).css('width', $(this).attr('aria-valuenow') + '%');
            }
        });
    }

    $(window).on('scroll', animateSkillBars);
    animateSkillBars(); // Trigger on page load

    // Section reveal animations
    function revealSections() {
        $('.fade-in-up, .fade-in-left, .fade-in-right').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom - 100) {
                $(this).addClass('animated');
            }
        });
    }

    $(window).on('scroll', revealSections);
    revealSections(); // Trigger on page load

    // Project filtering
    $('.filter-btn').click(function() {
        var filter = $(this).data('filter');

        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        if (filter === 'all') {
            $('.project-card').fadeIn();
        } else {
            $('.project-card').fadeOut();
            $('.' + filter).fadeIn();
        }
    });

    // Contact form validation and submission
    $('#contact-form').submit(function(e) {
        e.preventDefault();

        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var message = $('#message').val().trim();
        var formMessage = $('#form-message');

        var isValid = true;
        var errors = [];

        // Name validation
        if (name === '') {
            isValid = false;
            errors.push('Name is required');
        } else if (name.length < 2) {
            isValid = false;
            errors.push('Name must be at least 2 characters long');
        }

        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            isValid = false;
            errors.push('Email is required');
        } else if (!emailRegex.test(email)) {
            isValid = false;
            errors.push('Please enter a valid email address');
        }

        // Message validation
        if (message === '') {
            isValid = false;
            errors.push('Message is required');
        } else if (message.length < 10) {
            isValid = false;
            errors.push('Message must be at least 10 characters long');
        }

        if (isValid) {
            // Simulate form submission
            formMessage.removeClass('alert-danger').addClass('alert alert-success')
                .html('<i class="fas fa-check-circle"></i> Thank you for your message! I will get back to you soon.');
            $('#contact-form')[0].reset();

            // Hide success message after 5 seconds
            setTimeout(function() {
                formMessage.fadeOut();
            }, 5000);
        } else {
            formMessage.removeClass('alert-success').addClass('alert alert-danger')
                .html('<i class="fas fa-exclamation-triangle"></i> Please correct the following errors:<br>' + errors.join('<br>'));
        }
    });

    // Add animation classes to sections
    $('#about').addClass('fade-in-up');
    $('#skills').addClass('fade-in-left');
    $('#projects').addClass('fade-in-right');
    $('#contact').addClass('fade-in-up');

    // Navbar active link on scroll
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop();

        $('section').each(function(i) {
            if ($(this).position().top <= scrollDistance + 100) {
                $('.navbar-nav .nav-link.active').removeClass('active');
                $('.navbar-nav .nav-link').eq(i).addClass('active');
            }
        });
    });

    // Image hover zoom effect
    $('.card-img-container').hover(
        function() {
            $(this).find('.card-img-top').css('transform', 'scale(1.1)');
        },
        function() {
            $(this).find('.card-img-top').css('transform', 'scale(1)');
        }
    );

    // Smooth hover effects for cards
    $('.card').hover(
        function() {
            $(this).find('.card-body').css('transform', 'translateY(-5px)');
        },
        function() {
            $(this).find('.card-body').css('transform', 'translateY(0)');
        }
    );

    // Add loading animation for page load
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });
});