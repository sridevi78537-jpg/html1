/**
 * Shahi Darbar Restaurant - Homepage Script
 * Contains: Header Scroll, Mobile Menu, Art of Dum Tabs, Menu Filters, 
 * Cart Drawer System, Reservation validation/submission, Testimonial Slider, 
 * and Scroll-Reveal effects.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & SCROLL STATE
       ========================================================================== */
    const mainHeader = document.getElementById('mainHeader');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on load

    /* ==========================================================================
       2. MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const navMenu = document.getElementById('navMenu');
    const drawerOverlay = document.getElementById('drawerOverlay');

    const toggleMobileMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        drawerOverlay.classList.toggle('open', isOpen);
        
        // Toggle icon representation (Burger to X)
        if (isOpen) {
            menuToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
        } else {
            menuToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather menu-icon"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
        }
    };

    const closeMobileMenu = () => {
        navMenu.classList.remove('open');
        drawerOverlay.classList.remove('open');
        menuToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather menu-icon"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    };

    menuToggleBtn.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking a nav link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active from all links, add to clicked
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            closeMobileMenu();
            
            // Allow smooth scroll to anchor
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                const targetSec = document.querySelector(targetId);
                if (targetSec) {
                    const headerHeight = mainHeader.offsetHeight;
                    const targetPos = targetSec.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPos,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* ==========================================================================
       3. THE ART OF DUM (Interactive Timeline Tabs)
       ========================================================================== */
    const dumTabBtns = document.querySelectorAll('.dum-tab-btn');
    const dumTabPanes = document.querySelectorAll('.dum-tab-pane');

    dumTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const stepNum = btn.getAttribute('data-step');
            
            // Toggle active state on buttons
            dumTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle active state on panes with transition
            dumTabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `dum-step-${stepNum}`) {
                    pane.classList.add('active');
                }
            });
        });
    });

    /* ==========================================================================
       4. SIGNATURE MENU CATEGORY FILTERS
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            // Toggle active state on filter buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter menu grid items
            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Add scale out transition effect
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hidden');
                    // Force reflow for CSS transitions to work
                    void item.offsetWidth;
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0) scale(1)';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    // Delay hiding item from DOM layout to let opacity transition finish
                    setTimeout(() => {
                        if (btn.getAttribute('data-filter') !== 'all' && category !== btn.getAttribute('data-filter')) {
                            item.classList.add('hidden');
                        }
                    }, 200);
                }
            });
        });
    });

    /* ==========================================================================
       5. SHOPPING CART DRAWER SYSTEM (State & DOM Render)
       ========================================================================== */
    let cart = JSON.parse(localStorage.getItem('shahi_cart')) || [];
    
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartEmptyState = document.getElementById('cartEmptyState');
    const cartDrawerFooter = document.getElementById('cartDrawerFooter');
    
    const cartCount = document.getElementById('cartCount');
    const cartBadge = document.getElementById('cartBadge');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTax = document.getElementById('cartTax');
    const cartTotal = document.getElementById('cartTotal');
    
    // Toggle Cart Drawer Open/Close
    const toggleCartDrawer = () => {
        closeMobileMenu(); // close mobile menu if open
        const isOpen = cartDrawer.classList.toggle('open');
        drawerOverlay.classList.toggle('open', isOpen);
    };

    const closeCartDrawer = () => {
        cartDrawer.classList.remove('open');
        if (!navMenu.classList.contains('open')) {
            drawerOverlay.classList.remove('open');
        }
    };

    cartToggleBtn.addEventListener('click', toggleCartDrawer);
    cartCloseBtn.addEventListener('click', closeCartDrawer);
    document.getElementById('shopNowBtn').addEventListener('click', closeCartDrawer);
    
    // Clicking backdrop overlay closes open panels
    drawerOverlay.addEventListener('click', () => {
        closeMobileMenu();
        closeCartDrawer();
    });

    // Save cart state
    const saveCart = () => {
        localStorage.setItem('shahi_cart', JSON.stringify(cart));
        updateCartDOM();
    };

    // Add Item to Cart
    const addToCart = (id, name, price, img) => {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ id, name, price: parseFloat(price), img, qty: 1 });
        }
        
        saveCart();
        
        // Micro-animation for cart badge
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);

        // Open cart drawer so user sees their item added
        setTimeout(() => {
            if (!cartDrawer.classList.contains('open')) {
                toggleCartDrawer();
            }
        }, 300);
    };

    // Update Quantity
    const updateQty = (id, change) => {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.qty += change;
            if (item.qty <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            saveCart();
        }
    };

    // Remove Item
    const removeItem = (id) => {
        cart = cart.filter(item => item.id !== id);
        saveCart();
    };

    // Update Cart UI elements
    const updateCartDOM = () => {
        // Calculate Totals
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        const subtotalVal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const taxVal = subtotalVal * 0.1; // 10% Royal Tax
        const totalVal = subtotalVal + taxVal;
        
        // Update header badges
        cartCount.textContent = totalItems;
        cartBadge.textContent = totalItems;
        
        // Update summary figures
        cartSubtotal.textContent = `$${subtotalVal.toFixed(2)}`;
        cartTax.textContent = `$${taxVal.toFixed(2)}`;
        cartTotal.textContent = `$${totalVal.toFixed(2)}`;
        
        // Check state
        if (cart.length === 0) {
            cartEmptyState.style.display = 'flex';
            cartItemsList.style.display = 'none';
            cartDrawerFooter.style.display = 'none';
        } else {
            cartEmptyState.style.display = 'none';
            cartItemsList.style.display = 'flex';
            cartDrawerFooter.style.display = 'block';
            
            // Build cart list elements
            cartItemsList.innerHTML = '';
            cart.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                        <div class="cart-item-qty">
                            <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
                            <span class="qty-val">${item.qty}</span>
                            <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                `;
                cartItemsList.appendChild(itemEl);
            });
            
            // Attach event listeners to items quantity and remove buttons
            cartItemsList.querySelectorAll('.dec-qty').forEach(btn => {
                btn.addEventListener('click', () => updateQty(btn.getAttribute('data-id'), -1));
            });
            
            cartItemsList.querySelectorAll('.inc-qty').forEach(btn => {
                btn.addEventListener('click', () => updateQty(btn.getAttribute('data-id'), 1));
            });

            cartItemsList.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', () => removeItem(btn.getAttribute('data-id')));
            });
        }
    };

    // Cart Button Listeners (dynamic delegation for menu items)
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            const img = btn.getAttribute('data-img');
            addToCart(id, name, price, img);
        });
    });

    // Initialize cart layout
    updateCartDOM();

    // Checkout Alert Demo
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for ordering your royal feast from Shahi Darbar! This is a demo; checkout flow is not connected to a backend payment gateway.');
        cart = [];
        saveCart();
        closeCartDrawer();
    });

    /* ==========================================================================
       6. TABLE RESERVATION FORM VALIDATION & MODAL SUBMISSION
       ========================================================================== */
    const bookingForm = document.getElementById('bookingForm');
    const bookingModal = document.getElementById('bookingModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const formSpinner = document.getElementById('formSpinner');
    
    // Field Selectors
    const nameInput = document.getElementById('bookingName');
    const emailInput = document.getElementById('bookingEmail');
    const phoneInput = document.getElementById('bookingPhone');
    const guestsSelect = document.getElementById('bookingGuests');
    const dateInput = document.getElementById('bookingDate');
    const timeSelect = document.getElementById('bookingTime');
    const seatingSelect = document.getElementById('seatingPreference');
    
    // Error spans
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const guestsError = document.getElementById('guestsError');
    const dateError = document.getElementById('dateError');
    const timeError = document.getElementById('timeError');

    // Prevent past dates
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;

    // Helper functions
    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const validatePhone = (phone) => {
        // checks general phone pattern (at least 7 numbers)
        const re = /^[+]?[0-9\s-]{7,15}$/;
        return re.test(phone);
    };

    const markValid = (field, errEl) => {
        field.parentElement.classList.remove('invalid');
    };

    const markInvalid = (field, errEl) => {
        field.parentElement.classList.add('invalid');
    };

    // Live validation triggers
    nameInput.addEventListener('input', () => {
        if(nameInput.value.trim().length > 0) markValid(nameInput, nameError);
    });

    emailInput.addEventListener('input', () => {
        if(validateEmail(emailInput.value.trim())) markValid(emailInput, emailError);
    });

    phoneInput.addEventListener('input', () => {
        if(validatePhone(phoneInput.value.trim())) markValid(phoneInput, phoneError);
    });

    guestsSelect.addEventListener('change', () => {
        if(guestsSelect.value !== '') markValid(guestsSelect, guestsError);
    });

    dateInput.addEventListener('change', () => {
        if(dateInput.value !== '') markValid(dateInput, dateError);
    });

    timeSelect.addEventListener('change', () => {
        if(timeSelect.value !== '') markValid(timeSelect, timeError);
    });

    // Form Submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Name Validation
        if (nameInput.value.trim() === '') {
            markInvalid(nameInput, nameError);
            isValid = false;
        } else {
            markValid(nameInput, nameError);
        }
        
        // Email Validation
        if (!validateEmail(emailInput.value.trim())) {
            markInvalid(emailInput, emailError);
            isValid = false;
        } else {
            markValid(emailInput, emailError);
        }
        
        // Phone Validation
        if (!validatePhone(phoneInput.value.trim())) {
            markInvalid(phoneInput, phoneError);
            isValid = false;
        } else {
            markValid(phoneInput, phoneError);
        }
        
        // Guests Validation
        if (guestsSelect.value === '') {
            markInvalid(guestsSelect, guestsError);
            isValid = false;
        } else {
            markValid(guestsSelect, guestsError);
        }
        
        // Date Validation
        if (dateInput.value === '') {
            markInvalid(dateInput, dateError);
            isValid = false;
        } else {
            markValid(dateInput, dateError);
        }
        
        // Time Validation
        if (timeSelect.value === '') {
            markInvalid(timeSelect, timeError);
            isValid = false;
        } else {
            markValid(timeSelect, timeError);
        }
        
        if (isValid) {
            // Show loading state
            const submitBtn = bookingForm.querySelector('.form-submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            
            submitBtn.disabled = true;
            btnText.textContent = 'Verifying Royal Chambers...';
            formSpinner.style.display = 'block';
            
            // Simulate API Request duration
            setTimeout(() => {
                // Populate Confirmation Modal Details
                document.getElementById('confName').textContent = nameInput.value.trim();
                document.getElementById('confGuests').textContent = guestsSelect.options[guestsSelect.selectedIndex].text;
                document.getElementById('confDate').textContent = dateInput.value;
                document.getElementById('confTime').textContent = timeSelect.options[timeSelect.selectedIndex].text;
                document.getElementById('confSeating').textContent = seatingSelect.options[seatingSelect.selectedIndex].text;
                
                // Reset loading button states
                submitBtn.disabled = false;
                btnText.textContent = 'Confirm Royal Booking';
                formSpinner.style.display = 'none';
                
                // Show modal overlay
                bookingModal.classList.add('open');
                drawerOverlay.classList.add('open');
                
                // Reset Form
                bookingForm.reset();
            }, 1500);
        }
    });

    // Close Confirmation Modal
    const closeModal = () => {
        bookingModal.classList.remove('open');
        drawerOverlay.classList.remove('open');
    };

    closeModalBtn.addEventListener('click', closeModal);

    /* ==========================================================================
       7. TESTIMONIALS SLIDER / CAROUSEL
       ========================================================================== */
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevSlideBtn = document.getElementById('prevSlideBtn');
    const nextSlideBtn = document.getElementById('nextSlideBtn');
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (index) => {
        // Reset bounds
        if (index >= testimonialSlides.length) currentSlide = 0;
        else if (index < 0) currentSlide = testimonialSlides.length - 1;
        else currentSlide = index;
        
        // Toggle slides
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialSlides[currentSlide].classList.add('active');
        
        // Toggle dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    };

    const nextTestimonial = () => {
        showSlide(currentSlide + 1);
    };

    const prevTestimonial = () => {
        showSlide(currentSlide - 1);
    };

    // Auto Rotation setup
    const startSliderInterval = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextTestimonial, 6000);
    };

    // Click controls
    nextSlideBtn.addEventListener('click', () => {
        nextTestimonial();
        startSliderInterval(); // Reset interval timer
    });

    prevSlideBtn.addEventListener('click', () => {
        prevTestimonial();
        startSliderInterval(); // Reset interval timer
    });

    // Dot indicators
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            showSlide(index);
            startSliderInterval();
        });
    });

    // Start auto slide
    startSliderInterval();

    /* ==========================================================================
       8. SCROLL REVEAL (Intersection Observer API)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters center
        });
        
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    /* ==========================================================================
       9. NEWSLETTER SUBSCRIPTION FORM
       ========================================================================== */
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const submitBtn = newsletterForm.querySelector('button');
        
        if (validateEmail(emailInput.value.trim())) {
            submitBtn.disabled = true;
            emailInput.disabled = true;
            
            // Fake animation
            submitBtn.textContent = '...';
            setTimeout(() => {
                newsletterSuccess.style.display = 'block';
                submitBtn.textContent = 'Subbed';
                newsletterForm.reset();
            }, 1000);
        }
    });
});
