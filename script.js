// ========================================
// INTERACTIVE PORTFOLIO WEBSITE
// Week 3: JavaScript - Making Websites Interactive
// ========================================

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully! 🚀');
    
    // Initialize all features
    initThemeToggle();
    initNavigation();
    initScrollEffects();
    initSkillsAnimation();
    initProjectSlider();
    initTodoList();
    initContactForm();
    initReadMore();
    
    // Load saved preferences
    loadUserPreferences();
});

// ===== UTILITY FUNCTIONS =====

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 */
function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

/**
 * Get data from localStorage
 * @param {string} key - Storage key
 * @returns {any} Stored value or null
 */
function getFromLocalStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.error('Error reading from localStorage:', e);
        return null;
    }
}

/**
 * Load all user preferences from localStorage
 */
function loadUserPreferences() {
    // Load theme preference
    const savedTheme = getFromLocalStorage('theme');
    if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
    }
    
    // Load todo list
    const savedTodos = getFromLocalStorage('todos');
    if (savedTodos && Array.isArray(savedTodos)) {
        savedTodos.forEach(todo => {
            addTodoToDOM(todo.text, todo.completed);
        });
        updateTodoStats();
    }
}

// ===== DARK/LIGHT MODE TOGGLE =====

function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (!themeToggle) return;
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.setAttribute('data-theme', newTheme);
        saveToLocalStorage('theme', newTheme);
        
        // Add animation effect
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'rotate(0deg)';
        }, 300);
        
        console.log(`Theme switched to ${newTheme} mode`);
    });
}

// ===== NAVIGATION =====

function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for internal links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu if open
                    if (navMenu) navMenu.classList.remove('active');
                    if (hamburger) hamburger.classList.remove('active');
                }
            }
        });
    });
}

// ===== SCROLL EFFECTS =====

function initScrollEffects() {
    const scrollTopBtn = document.getElementById('scroll-top');
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn?.classList.remove('hidden');
        } else {
            scrollTopBtn?.classList.add('hidden');
        }
        
        // Animate navbar on scroll
        const navbar = document.querySelector('.navbar');
        if (window.pageYOffset > 100) {
            navbar?.style.setProperty('padding', '0.5rem 0');
        } else {
            navbar?.style.setProperty('padding', '1rem 0');
        }
    });
    
    // Scroll to top functionality
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== READ MORE FUNCTIONALITY =====

function initReadMore() {
    const readMoreBtn = document.getElementById('read-more-btn');
    const extraContent = document.getElementById('extra-content');
    
    if (!readMoreBtn || !extraContent) return;
    
    readMoreBtn.addEventListener('click', function() {
        if (extraContent.classList.contains('hidden')) {
            extraContent.classList.remove('hidden');
            readMoreBtn.textContent = 'Read Less';
        } else {
            extraContent.classList.add('hidden');
            readMoreBtn.textContent = 'Read More';
        }
    });
}

// ===== SKILLS ANIMATION =====

function initSkillsAnimation() {
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress');
    
    if (!skillsSection || progressBars.length === 0) return;
    
    // Intersection Observer for skills animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(skillsSection);
    
    function animateSkills() {
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
        });
    }
}

// ===== PROJECT SLIDER =====

function initProjectSlider() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (!slides.length || !prevBtn || !nextBtn || !dotsContainer) return;
    
    let currentSlide = 0;
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.dot');
    
    /**
     * Show specific slide
     * @param {number} n - Slide index
     */
    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (n >= slides.length) currentSlide = 0;
        if (n < 0) currentSlide = slides.length - 1;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    /**
     * Go to specific slide
     * @param {number} n - Slide index
     */
    function goToSlide(n) {
        currentSlide = n;
        showSlide(currentSlide);
    }
    
    /**
     * Move to next slide
     */
    function nextSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }
    
    /**
     * Move to previous slide
     */
    function prevSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }
    
    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Auto-play slider (optional)
    let autoPlay = setInterval(nextSlide, 5000);
    
    // Pause auto-play on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlay);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            autoPlay = setInterval(nextSlide, 5000);
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
}

// ===== TO-DO LIST FUNCTIONALITY =====

function initTodoList() {
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');
    const clearCompletedBtn = document.getElementById('clear-completed');
    
    if (!todoInput || !addTodoBtn || !todoList) return;
    
    /**
     * Add new todo item
     */
    function addTodo() {
        const todoText = todoInput.value.trim();
        
        if (todoText === '') {
            alert('Please enter a task!');
            return;
        }
        
        addTodoToDOM(todoText, false);
        saveTodos();
        updateTodoStats();
        
        // Clear input
        todoInput.value = '';
        todoInput.focus();
    }
    
    /**
     * Add todo item to DOM
     * @param {string} text - Todo text
     * @param {boolean} completed - Completion status
     */
    function addTodoToDOM(text, completed) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (completed) li.classList.add('completed');
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${completed ? 'checked' : ''}>
            <span class="todo-text">${escapeHtml(text)}</span>
            <button class="delete-btn">Delete</button>
        `;
        
        // Toggle completion
        const checkbox = li.querySelector('.todo-checkbox');
        checkbox.addEventListener('change', function() {
            li.classList.toggle('completed');
            saveTodos();
            updateTodoStats();
        });
        
        // Delete todo
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function() {
            li.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                li.remove();
                saveTodos();
                updateTodoStats();
            }, 300);
        });
        
        todoList.appendChild(li);
    }
    
    /**
     * Save todos to localStorage
     */
    function saveTodos() {
        const todos = [];
        document.querySelectorAll('.todo-item').forEach(item => {
            const text = item.querySelector('.todo-text').textContent;
            const completed = item.classList.contains('completed');
            todos.push({ text, completed });
        });
        saveToLocalStorage('todos', todos);
    }
    
    /**
     * Update todo statistics
     */
    function updateTodoStats() {
        const totalTasks = document.querySelectorAll('.todo-item').length;
        const completedTasks = document.querySelectorAll('.todo-item.completed').length;
        
        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
    }
    
    /**
     * Clear completed todos
     */
    function clearCompleted() {
        const completedItems = document.querySelectorAll('.todo-item.completed');
        completedItems.forEach(item => item.remove());
        saveTodos();
        updateTodoStats();
    }
    
    // Event listeners
    addTodoBtn.addEventListener('click', addTodo);
    
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    if (clearCompletedBtn) {
        clearCompletedBtn.addEventListener('click', clearCompleted);
    }
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== FORM VALIDATION =====

function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Real-time validation
    nameInput?.addEventListener('input', () => validateField(nameInput, validateName));
    emailInput?.addEventListener('input', () => validateField(emailInput, validateEmail));
    phoneInput?.addEventListener('input', () => validateField(phoneInput, validatePhone));
    subjectInput?.addEventListener('input', () => validateField(subjectInput, validateRequired));
    messageInput?.addEventListener('input', () => validateField(messageInput, validateMessage));
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateField(nameInput, validateName);
        const isEmailValid = validateField(emailInput, validateEmail);
        const isPhoneValid = validateField(phoneInput, validatePhone);
        const isSubjectValid = validateField(subjectInput, validateRequired);
        const isMessageValid = validateField(messageInput, validateMessage);
        
        // If all fields are valid, submit form
        if (isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid) {
            submitForm();
        } else {
            console.log('Form has errors. Please fix them.');
        }
    });
    
    /**
     * Validate individual field
     * @param {HTMLElement} field - Input field
     * @param {Function} validationFn - Validation function
     * @returns {boolean} Validation result
     */
    function validateField(field, validationFn) {
        const errorElement = document.getElementById(`${field.id}-error`);
        const errorMessage = validationFn(field.value);
        
        if (errorMessage) {
            field.classList.add('error');
            field.classList.remove('success');
            if (errorElement) errorElement.textContent = errorMessage;
            return false;
        } else {
            field.classList.remove('error');
            field.classList.add('success');
            if (errorElement) errorElement.textContent = '';
            return true;
        }
    }
    
    /**
     * Validate name field
     * @param {string} value - Field value
     * @returns {string} Error message or empty string
     */
    function validateName(value) {
        if (!value.trim()) {
            return 'Name is required';
        }
        if (value.trim().length < 2) {
            return 'Name must be at least 2 characters';
        }
        if (!/^[a-zA-Z\s]+$/.test(value)) {
            return 'Name can only contain letters and spaces';
        }
        return '';
    }
    
    /**
     * Validate email field
     * @param {string} value - Field value
     * @returns {string} Error message or empty string
     */
    function validateEmail(value) {
        if (!value.trim()) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return 'Please enter a valid email address';
        }
        return '';
    }
    
    /**
     * Validate phone field
     * @param {string} value - Field value
     * @returns {string} Error message or empty string
     */
    function validatePhone(value) {
        // Phone is optional, only validate if provided
        if (value.trim() === '') {
            return '';
        }
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
            return 'Please enter a valid phone number';
        }
        if (value.replace(/\D/g, '').length < 10) {
            return 'Phone number must be at least 10 digits';
        }
        return '';
    }
    
    /**
     * Validate required field
     * @param {string} value - Field value
     * @returns {string} Error message or empty string
     */
    function validateRequired(value) {
        if (!value.trim()) {
            return 'This field is required';
        }
        return '';
    }
    
    /**
     * Validate message field
     * @param {string} value - Field value
     * @returns {string} Error message or empty string
     */
    function validateMessage(value) {
        if (!value.trim()) {
            return 'Message is required';
        }
        if (value.trim().length < 10) {
            return 'Message must be at least 10 characters';
        }
        return '';
    }
    
    /**
     * Submit form data
     */
    function submitForm() {
        // Get form data
        const formData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            subject: subjectInput.value,
            message: messageInput.value,
            timestamp: new Date().toISOString()
        };
        
        console.log('Form submitted successfully:', formData);
        
        // Show success message
        const successMessage = document.getElementById('form-success');
        form.style.display = 'none';
        successMessage.classList.remove('hidden');
        
        // Save to localStorage (for demonstration)
        const submissions = getFromLocalStorage('form-submissions') || [];
        submissions.push(formData);
        saveToLocalStorage('form-submissions', submissions);
        
        // Reset form after 3 seconds
        setTimeout(() => {
            form.reset();
            form.style.display = 'block';
            successMessage.classList.add('hidden');
            
            // Remove validation classes
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.classList.remove('success', 'error');
            });
        }, 3000);
    }
}

// ===== ADDITIONAL INTERACTIVE FEATURES =====

// Add hover effects to skill cards
document.addEventListener('DOMContentLoaded', function() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });
});

// Log page visits
const pageVisits = getFromLocalStorage('page-visits') || 0;
saveToLocalStorage('page-visits', pageVisits + 1);
console.log(`This page has been visited ${pageVisits + 1} time(s)`);

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c🎨 Welcome to Rayudu Somi Setty\'s Portfolio! ', 'background: #6366f1; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%cBuilding the Future with Code 🚀', 'color: #14b8a6; font-size: 16px; font-weight: bold;');
console.log('%cB.Tech CSE | AIML Enthusiast | Web Developer | Data Analyst', 'color: #8b5cf6; font-size: 14px;');
console.log('%cFeatures:', 'font-weight: bold; font-size: 16px; margin-top: 10px;');
console.log('✓ Dark/Light Mode Toggle');
console.log('✓ Interactive Image Slider');
console.log('✓ Real-time Form Validation');
console.log('✓ To-Do List with Local Storage');
console.log('✓ Smooth Animations & Transitions');
console.log('✓ Responsive Design');
console.log('%cConnect with me:', 'font-weight: bold; font-size: 14px; margin-top: 10px;');
console.log('📧 somisetty2005@gmail.com');
console.log('🔗 https://www.linkedin.com/in/rayudusomisetty-d4912/');
console.log('💻 https://github.com/Rayudu-Somisetty');
