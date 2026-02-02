document.addEventListener('DOMContentLoaded', function () {

    const header = document.querySelector('header');
    const nav = document.querySelector('nav');

    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-toggle';
    menuButton.innerHTML = '☰';
    menuButton.setAttribute('aria-label', 'Toggle menu');
    header.insertBefore(menuButton, nav);

    menuButton.addEventListener('click', function () {
        nav.classList.toggle('active');
        menuButton.classList.toggle('active');
        menuButton.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
    });

    document.addEventListener('click', function (event) {
        if (!header.contains(event.target) && nav.classList.contains('active')) {
            nav.classList.remove('active');
            menuButton.classList.remove('active');
            menuButton.innerHTML = '☰';
        }
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const inputs = contactForm.querySelectorAll('input, textarea');
            let isValid = true;

            document.querySelectorAll('.error-message').forEach(msg => msg.remove());

            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    showError(input, 'Ce champ est requis');
                }

                if (input.type === 'email' && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        isValid = false;
                        showError(input, 'Email invalide');
                    }
                }

                if (input.type === 'tel' && input.value.trim()) {
                    const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
                    if (!phoneRegex.test(input.value)) {
                        isValid = false;
                        showError(input, 'Numéro de téléphone invalide');
                    }
                }
            });

            if (isValid) {
                showSuccessMessage();
                contactForm.reset();
            }
        });
    }

    function showError(input, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#d32f2f';
        errorDiv.style.fontSize = '0.85em';
        errorDiv.style.marginTop = '-8px';
        errorDiv.style.marginBottom = '10px';
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
        input.style.borderColor = '#d32f2f';
    }

    function showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = '✓ Message envoyé avec succès! Nous vous répondrons bientôt.';
        successDiv.style.cssText = `
            background: #4caf50;
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            margin: 20px auto;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;

        contactForm.appendChild(successDiv);

        setTimeout(() => {
            successDiv.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => successDiv.remove(), 300);
        }, 4000);
    }

    const testimonials = document.querySelectorAll('.testimonial');

    if (testimonials.length > 0) {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                        entry.target.style.opacity = '1';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        testimonials.forEach(testimonial => {
            testimonial.style.opacity = '0';
            observer.observe(testimonial);
        });
    }

    const menuItems = document.querySelectorAll('.item');

    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px) scale(1.03)';
            this.style.transition = 'all 0.3s ease';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-to-top';
    scrollButton.innerHTML = '↑';
    scrollButton.setAttribute('aria-label', 'Retour en haut');
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #6f4e37;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(scrollButton);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
            setTimeout(() => scrollButton.style.opacity = '1', 10);
        } else {
            scrollButton.style.opacity = '0';
            setTimeout(() => scrollButton.style.display = 'none', 300);
        }
    });

    scrollButton.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollButton.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#5a3e2b';
    });

    scrollButton.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.background = '#6f4e37';
    });

    const hoursTable = document.querySelector('.hours-table');

    if (hoursTable) {
        const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
        const today = days[new Date().getDay()];

        const rows = hoursTable.querySelectorAll('tr');
        rows.forEach(row => {
            const dayCell = row.querySelector('td:first-child');
            if (dayCell && dayCell.textContent.trim() === today) {
                row.style.background = '#fffbf0';
                row.style.fontWeight = 'bold';
                row.style.borderLeft = '4px solid #6f4e37';
            }
        });
    }

    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.addEventListener('error', function () {
            this.style.background = 'linear-gradient(135deg, #e0d5c7 0%, #d4c4b0 100%)';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.alt = '☕';
        });

        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';

        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', function () {
                this.style.opacity = '1';
            });
        }
    });

    const aboutSections = document.querySelectorAll('.about-section');

    if (aboutSections.length > 0) {
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
                    sectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        aboutSections.forEach(section => {
            section.style.opacity = '0';
            sectionObserver.observe(section);
        });
    }

    const heroImg = document.querySelector('.hero img');

    if (heroImg) {
        window.addEventListener('scroll', function () {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroImg.style.transform = `translateY(${rate}px)`;
        });
    }

    const inputs = document.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.style.borderColor = '#6f4e37';
            this.style.boxShadow = '0 0 0 3px rgba(111, 78, 55, 0.1)';
            this.style.outline = 'none';
            this.style.transition = 'all 0.3s ease';
        });

        input.addEventListener('blur', function () {
            this.style.borderColor = '#ccc';
            this.style.boxShadow = 'none';
        });
    });

    const showRegisterBtn = document.getElementById('showRegister');
    const showLoginBtn = document.getElementById('showLogin');
    const loginBox = document.getElementById('loginBox');
    const registerBox = document.getElementById('registerBox');

    if (showRegisterBtn && showLoginBtn) {
        showRegisterBtn.addEventListener('click', function (e) {
            e.preventDefault();
            loginBox.classList.add('hidden');
            registerBox.classList.remove('hidden');
            registerBox.style.animation = 'fadeIn 0.3s ease-out';
        });

        showLoginBtn.addEventListener('click', function (e) {
            e.preventDefault();
            registerBox.classList.add('hidden');
            loginBox.classList.remove('hidden');
            loginBox.style.animation = 'fadeIn 0.3s ease-out';
        });
    }

    const registerPassword = document.getElementById('registerPassword');

    if (registerPassword) {
        registerPassword.addEventListener('input', function () {
            const password = this.value;
            const strengthBar = document.querySelector('.strength-bar');

            if (strengthBar) {
                let strength = 0;
                if (password.length >= 8) strength += 25;
                if (password.match(/[a-z]+/)) strength += 25;
                if (password.match(/[A-Z]+/)) strength += 25;
                if (password.match(/[0-9]+/)) strength += 25;

                strengthBar.style.width = strength + '%';

                if (strength <= 25) {
                    strengthBar.style.background = '#ff6b6b';
                } else if (strength <= 50) {
                    strengthBar.style.background = '#ffa500';
                } else if (strength <= 75) {
                    strengthBar.style.background = '#ffeb3b';
                } else {
                    strengthBar.style.background = '#4caf50';
                }
            }
        });
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const category = this.getAttribute('data-category');

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.4s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            cartItems++;
            if (cartCount) {
                cartCount.textContent = cartItems;
                cartCount.style.animation = 'pulse 0.3s ease';

                setTimeout(() => {
                    cartCount.style.animation = '';
                }, 300);
            }

            this.innerHTML = '<span>✓ Ajouté</span>';
            this.style.background = '#4caf50';

            setTimeout(() => {
                this.innerHTML = '<span>Ajouter</span><span class="cart-icon">+</span>';
                this.style.background = '#6f4e37';
            }, 1500);

            showCartNotification();
        });
    });

    function showCartNotification() {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = '✓ Produit ajouté au panier';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4caf50;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    const reservationForm = document.getElementById('reservationForm');

    if (reservationForm) {
        const dateInput = document.getElementById('resDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        reservationForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = {
                firstName: document.getElementById('resFirstName').value,
                lastName: document.getElementById('resLastName').value,
                email: document.getElementById('resEmail').value,
                phone: document.getElementById('resPhone').value,
                date: document.getElementById('resDate').value,
                time: document.getElementById('resTime').value,
                guests: document.getElementById('resGuests').value,
                occasion: document.getElementById('resOccasion').value,
                preferences: document.getElementById('resPreferences').value,
                tableType: document.querySelector('input[name="tableType"]:checked').value
            };

            showReservationSuccess(formData);
        });
    }

    function showReservationSuccess(data) {
        const successDiv = document.createElement('div');
        successDiv.className = 'reservation-success-modal';
        successDiv.innerHTML = `
            <div class="success-modal-content">
                <div class="success-icon">✓</div>
                <h2>Réservation confirmée !</h2>
                <p>Merci ${data.firstName}, votre réservation a été enregistrée.</p>
                <div class="reservation-details">
                    <p><strong>📅 Date:</strong> ${new Date(data.date).toLocaleDateString('fr-FR')}</p>
                    <p><strong>🕐 Heure:</strong> ${data.time}</p>
                    <p><strong>👥 Personnes:</strong> ${data.guests}</p>
                </div>
                <p class="confirmation-note">Un email de confirmation a été envoyé à ${data.email}</p>
                <button class="close-modal-btn">Fermer</button>
            </div>
        `;
        successDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
        `;

        document.body.appendChild(successDiv);

        const closeBtn = successDiv.querySelector('.close-modal-btn');
        closeBtn.addEventListener('click', function () {
            successDiv.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                successDiv.remove();
                reservationForm.reset();
            }, 300);
        });
    }

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value;

            showLoginSuccess(email);
        });
    }

    function showLoginSuccess(email) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = '✓ Connexion réussie ! Bienvenue ' + email;
        successDiv.style.cssText = `
            background: #4caf50;
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            margin: 20px auto;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;

        loginForm.appendChild(successDiv);

        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    }

    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (password !== confirmPassword) {
                alert('Les mots de passe ne correspondent pas !');
                return;
            }

            const firstName = document.getElementById('firstName').value;

            showRegisterSuccess(firstName);
        });
    }

    function showRegisterSuccess(name) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = '✓ Compte créé avec succès ! Bienvenue ' + name;
        successDiv.style.cssText = `
            background: #4caf50;
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            margin: 20px auto;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;

        registerForm.appendChild(successDiv);

        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    }

});

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes slideIn {
        from {
            transform: translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(-20px);
            opacity: 0;
        }
    }

    .mobile-menu-toggle {
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 28px;
        cursor: pointer;
        padding: 5px 10px;
        transition: transform 0.3s ease;
    }

    .mobile-menu-toggle.active {
        transform: rotate(90deg);
    }

    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: block;
            position: absolute;
            right: 20px;
            top: 15px;
        }

        nav {
            display: none;
            flex-direction: column;
            width: 100%;
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid rgba(255,255,255,0.2);
        }

        nav.active {
            display: flex;
        }

        nav a {
            display: block;
            padding: 10px 0;
            margin: 5px 0;
        }
    }

    nav a.active {
        background: rgba(255,255,255,0.2);
        padding: 5px 15px;
        border-radius: 5px;
    }

    .contact-form input,
    .contact-form textarea {
        border: 2px solid #ddd;
        border-radius: 5px;
        font-family: Arial, sans-serif;
        transition: all 0.3s ease;
    }

    .contact-form input:focus,
    .contact-form textarea:focus {
        border-color: #6f4e37;
        box-shadow: 0 0 0 3px rgba(111, 78, 55, 0.1);
        outline: none;
    }

    .scroll-to-top {
        opacity: 0;
    }

    .scroll-to-top:active {
        transform: scale(0.95) !important;
    }

    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
    }

    .success-modal-content {
        background: white;
        padding: 40px;
        border-radius: 16px;
        text-align: center;
        max-width: 500px;
        animation: scaleIn 0.3s ease-out;
    }

    @keyframes scaleIn {
        from {
            transform: scale(0.9);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }

    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }

    .success-icon {
        width: 80px;
        height: 80px;
        background: #4caf50;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 40px;
        margin: 0 auto 20px;
    }

    .success-modal-content h2 {
        color: #6f4e37;
        margin-bottom: 15px;
    }

    .reservation-details {
        background: #f9f9f9;
        padding: 20px;
        border-radius: 8px;
        margin: 20px 0;
        text-align: left;
    }

    .reservation-details p {
        margin: 10px 0;
        color: #333;
    }

    .confirmation-note {
        color: #666;
        font-size: 0.9em;
        margin: 15px 0;
    }

    .close-modal-btn {
        background: #6f4e37;
        color: white;
        border: none;
        padding: 12px 30px;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 10px;
        transition: all 0.3s ease;
    }

    .close-modal-btn:hover {
        background: #5a3e2b;
        transform: scale(1.05);
    }
`;

document.head.appendChild(style);
