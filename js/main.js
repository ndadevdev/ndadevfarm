(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Page Transition
    $(document).on('click', '.navbar-nav a, .dropdown-item, .navbar .btn-primary', function (e) {
        var href = $(this).attr('href');
        if (href && href !== '#' && href.indexOf('#') !== 0) {
            e.preventDefault();
            $('#page-transition').addClass('active');
            setTimeout(function () {
                window.location = href;
            }, 350);
        }
    });
    
    
    // Reveal on scroll — Intersection Observer
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var delay = entry.target.getAttribute('data-delay');
                if (delay) {
                    entry.target.style.transitionDelay = delay + 's';
                }
                setTimeout(function () {
                    entry.target.classList.add('visible');
                }, 50);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
    });


    // About slider auto-play
    (function () {
        var slider = document.querySelector('.about-slides');
        var dots = document.querySelectorAll('.about-dot');
        if (!slider || !dots.length) return;
        var current = 0;
        var total = dots.length;
        var interval;

        function goTo(index) {
            if (index === current) return;
            slider.style.transform = 'translateX(-' + (index * 100) + '%)';
            dots.forEach(function (d) { 
                d.style.width = '12px';
                d.style.background = '#dee2e6';
            });
            dots[index].style.width = '28px';
            dots[index].style.background = 'var(--primary)';
            current = index;
        }

        function next() {
            goTo((current + 1) % total);
        }

        function startAuto() {
            interval = setInterval(next, 4000);
        }

        function stopAuto() {
            clearInterval(interval);
        }

        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                stopAuto();
                goTo(parseInt(this.getAttribute('data-slide')));
                startAuto();
            });
        });

        startAuto();
    })();


    // Carousel controls — show on click/tap, hide after 3s
    var carousel = document.getElementById('header-carousel');
    var hideTimer;
    if (carousel) {
        carousel.addEventListener('click', function () {
            carousel.classList.add('show-controls');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(function () {
                carousel.classList.remove('show-controls');
            }, 3000);
        });
        carousel.addEventListener('touchstart', function () {
            carousel.classList.add('show-controls');
            clearTimeout(hideTimer);
            hideTimer = setTimeout(function () {
                carousel.classList.remove('show-controls');
            }, 3000);
        });
    }


    // Top feature popup toggle on mobile (≤768px)
    if (window.innerWidth <= 768) {
    document.querySelectorAll('.top-feature-card').forEach(function (card) {
        var popup = card.querySelector('.top-feature-popup');
        var close = popup ? popup.querySelector('.popup-close') : null;

        card.addEventListener('click', function (e) {
            if (e.target.closest('.popup-close') || e.target.closest('.top-feature-popup')) return;
            var isOpen = popup.classList.contains('show');
            document.querySelectorAll('.top-feature-popup.show').forEach(function (p) {
                p.classList.remove('show');
            });
            if (!isOpen) {
                popup.classList.add('show');
            }
        });

        if (close) {
            close.addEventListener('click', function (e) {
                e.stopPropagation();
                popup.classList.remove('show');
            });
        }
    });
    }


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });

    
})(jQuery);

