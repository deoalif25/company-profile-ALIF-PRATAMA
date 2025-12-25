// PT BAROKAH ALUMUNIUM - Company Profile Website

class BarokahAluminium {
    constructor() {
        this.currentFilter = 'all';
        this.products = [];
        this.services = [];
        this.projects = [];
        this.initialize();
    }

    initialize() {
        document.addEventListener('DOMContentLoaded', () => {
            this.initLoadingScreen();
            this.createParticles();
            this.loadData();
            this.setupEventListeners();
            this.initAOS();
            this.setupScrollSpy();
            this.setupCounterAnimation();
            this.animateOnScroll();
        });
    }

    initLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 2000);
    }

    createParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random properties
            const size = Math.random() * 5 + 1;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(209, 213, 219, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${posX}%;
                top: ${posY}%;
                animation: floatParticle ${duration}s linear infinite ${delay}s;
            `;
            
            container.appendChild(particle);
        }

        // Add CSS for particle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0) translateX(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    loadData() {
        // Load products data
        this.products = [
            {
                id: 1,
                title: "Kusen Aluminium Standar",
                description: "Kusen aluminium berkualitas tinggi dengan berbagai ukuran dan warna",
                icon: "fas fa-window-maximize",
                features: ["Ketebalan 1.2mm - 2.0mm", "Warna powder coating", "Tahan karat", "Garansi 5 tahun"],
                image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop"
            },
            {
                id: 2,
                title: "Pintu Sliding Aluminium",
                description: "Pintu geser aluminium untuk ruangan indoor dan outdoor",
                icon: "fas fa-door-open",
                features: ["Sistem sliding smooth", "Kaca tempered 5-12mm", "Pengunci ganda", "Anti karat"],
                image: "https://images.unsplash.com/photo-1487956382158-bb926046304a?w=600&h=400&fit=crop"
            },
            {
                id: 3,
                title: "Jendela Minimalis",
                description: "Jendela aluminium model minimalis dengan sistem casement",
                icon: "fas fa-window-restore",
                features: ["Sistem bukaan casement", "Waterproof seal", "Kaca double glazing", "Low maintenance"],
                image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop"
            },
            {
                id: 4,
                title: "Kanopi & Atap Aluminium",
                description: "Struktur kanopi dan atap aluminium untuk teras dan carport",
                icon: "fas fa-archway",
                features: ["Bahan aluminium alloy", "Desain custom", "Tahan cuaca ekstrim", "Instalasi cepat"],
                image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop"
            },
            {
                id: 5,
                title: "Partisi Kantor",
                description: "Partisi aluminium untuk ruang kantor dan komersial",
                icon: "fas fa-border-all",
                features: ["Modular system", "Sound proofing", "Easy installation", "Modern design"],
                image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop"
            },
            {
                id: 6,
                title: "Railing Tangga & Balkon",
                description: "Railing aluminium untuk keamanan dan estetika",
                icon: "fas fa-hand-holding",
                features: ["Kekuatan tinggi", "Desain custom", "Finishing premium", "Safety standard"],
                image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=600&h=400&fit=crop"
            }
        ];

        // Load services data
        this.services = [
            {
                id: 1,
                title: "Konsultasi Teknis",
                description: "Konsultasi gratis untuk solusi aluminium terbaik",
                icon: "fas fa-comments",
                features: ["Site survey", "Technical drawing", "Budget planning", "Material selection"]
            },
            {
                id: 2,
                title: "Fabrikasi Custom",
                description: "Produksi custom sesuai desain dan spesifikasi klien",
                icon: "fas fa-industry",
                features: ["CNC machining", "Bending & cutting", "Welding precision", "Quality control"]
            },
            {
                id: 3,
                title: "Instalasi Profesional",
                description: "Tim instalasi berpengalaman dengan alat lengkap",
                icon: "fas fa-tools",
                features: ["Instalasi cepat", "Workmanship guarantee", "Clean installation", "Final inspection"]
            },
            {
                id: 4,
                title: "Maintenance Service",
                description: "Perawatan dan perbaikan produk aluminium",
                icon: "fas fa-clipboard-check",
                features: ["Regular checkup", "Cleaning service", "Part replacement", "Emergency repair"]
            },
            {
                id: 5,
                title: "Powder Coating",
                description: "Finishing dengan powder coating berbagai warna",
                icon: "fas fa-spray-can",
                features: ["Color matching", "UV resistance", "Anti scratch", "Durable finish"]
            },
            {
                id: 6,
                title: "Delivery & Logistics",
                description: "Pengiriman aman ke seluruh Indonesia",
                icon: "fas fa-truck",
                features: ["On-time delivery", "Safe packaging", "Nationwide coverage", "Tracking system"]
            }
        ];

        // Load projects data
        this.projects = [
            {
                id: 1,
                title: "Gedung Perkantoran CBD",
                category: "commercial",
                description: "Instalasi kaca dan aluminium untuk gedung 20 lantai",
                image: "https://tse2.mm.bing.net/th/id/OIP.n8RdzKoE75ScUxYzex9NVAHaJL?pid=Api&P=0&h=220",
                location: "Jakarta"
            },
            {
                id: 2,
                title: "Rumah Mewah Pondok Indah",
                category: "residential",
                description: "Kusen dan pintu aluminium untuk rumah mewah",
                image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop",
                location: "Bekasi Selatan"
            },
            {
                id: 3,
                title: "Mall Superblok",
                category: "commercial",
                description: "Front toko dan display aluminium",
                image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&w=1000&q=80",
                location: "Palembang"
            },
            {
                id: 4,
                title: "Pabrik Industri",
                category: "industrial",
                description: "Struktur aluminium untuk pabrik",
                image: "https://jasalumindo.com/wp-content/uploads/2025/04/5-Tips-Memilih-Pabrik-Kusen-Aluminium-di-Jakarta-Terbaik-dan-Terpercaya.jpg",
                location: "Cikarang"
            },
            {
                id: 5,
                title: "Apartemen Premium",
                category: "residential",
                description: "Pintu dan jendela apartemen high-rise",
                image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
                location: "Bandung"
            },
            {
                id: 6,
                title: "Gedung Pemerintah",
                category: "government",
                description: "Renovasi kaca dan aluminium gedung negara",
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
                location: "Jakarta Pusat"
            }
        ];

        // Render data
        this.renderProducts();
        this.renderServices();
        this.renderProjects();
    }

    renderProducts() {
        const container = document.getElementById('productsContainer');
        if (!container) return;

        container.innerHTML = '';
        
        this.products.forEach(product => {
            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6 mb-4 animate-on-scroll';
            
            col.innerHTML = `
                <div class="product-card">
                    <div class="product-icon">
                        <i class="${product.icon}"></i>
                    </div>
                    <h4 class="fw-bold">${product.title}</h4>
                    <p class="text-muted mb-3">${product.description}</p>
                    <ul class="product-features">
                        ${product.features.map(feature => `<li><i class="fas fa-check text-success me-2"></i>${feature}</li>`).join('')}
                    </ul>
                    <button class="btn btn-outline-primary w-100 mt-3" onclick="barokah.showProductDetail(${product.id})">
                        <i class="fas fa-info-circle me-2"></i>Detail Produk
                    </button>
                </div>
            `;
            
            container.appendChild(col);
        });
    }

    renderServices() {
        const container = document.getElementById('servicesContainer');
        if (!container) return;

        container.innerHTML = '';
        
        this.services.forEach(service => {
            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6 mb-4 animate-on-scroll';
            
            col.innerHTML = `
                <div class="service-card">
                    <div class="service-icon">
                        <i class="${service.icon}"></i>
                    </div>
                    <h4 class="fw-bold">${service.title}</h4>
                    <p class="text-muted mb-3">${service.description}</p>
                    <ul class="service-features">
                        ${service.features.map(feature => `<li><i class="fas fa-check text-primary me-2"></i>${feature}</li>`).join('')}
                    </ul>
                    <button class="btn btn-primary w-100 mt-3" onclick="barokah.requestService(${service.id})">
                        <i class="fas fa-phone-alt me-2"></i>Hubungi Kami
                    </button>
                </div>
            `;
            
            container.appendChild(col);
        });
    }

    renderProjects() {
        const container = document.getElementById('projectsContainer');
        if (!container) return;

        container.innerHTML = '';
        
        const filteredProjects = this.currentFilter === 'all' 
            ? this.projects 
            : this.projects.filter(project => project.category === this.currentFilter);
        
        filteredProjects.forEach(project => {
            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6 mb-4 animate-on-scroll';
            
            col.innerHTML = `
                <div class="project-item">
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}" class="img-fluid">
                    </div>
                    <div class="project-overlay">
                        <span class="project-category">${this.getCategoryLabel(project.category)}</span>
                        <h4 class="text-white fw-bold">${project.title}</h4>
                        <p class="text-white-50 text-center">${project.description}</p>
                        <p class="text-white"><i class="fas fa-map-marker-alt me-2"></i>${project.location}</p>
                    </div>
                </div>
            `;
            
            container.appendChild(col);
        });

        // Trigger animation
        setTimeout(() => {
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                el.classList.add('animated');
            });
        }, 100);
    }

    getCategoryLabel(category) {
        const labels = {
            'commercial': 'Komersial',
            'residential': 'Residensial',
            'industrial': 'Industri',
            'government': 'Pemerintah'
        };
        return labels[category] || category;
    }

    setupEventListeners() {
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('mainNav');
            const progress = document.getElementById('navProgress');
            const backToTop = document.getElementById('backToTop');
            
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                backToTop.style.display = 'block';
            } else {
                navbar.classList.remove('scrolled');
                backToTop.style.display = 'none';
            }
            
            // Progress indicator
            const winHeight = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;
            const scrolled = window.scrollY;
            const progressPercent = (scrolled / (docHeight - winHeight)) * 100;
            
            if (progress) {
                progress.style.width = `${progressPercent}%`;
            }
        });

        // Back to top button
        const backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const navbarHeight = document.querySelector('#mainNav').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const toggleButton = document.querySelector('.navbar-toggler');
                        toggleButton.click();
                    }
                }
            });
        });

        // Contact form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm();
            });
        }

        // Newsletter form
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletter();
            });
        }

        // Quote form
        const quoteForm = document.getElementById('quoteForm');
        if (quoteForm) {
            quoteForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleQuoteForm();
            });
        }

        // Project filters
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.filterProjects(filter);
                
                // Update active button
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                e.target.classList.add('active');
            });
        });

        // Get quote button
        const quoteBtn = document.getElementById('getQuoteBtn');
        if (quoteBtn) {
            quoteBtn.addEventListener('click', () => {
                this.showNotification('Silakan isi form untuk mendapatkan quote', 'info');
            });
        }

        // Whatsapp float button
        const whatsappBtn = document.querySelector('.whatsapp-float');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openWhatsApp();
            });
        }
    }

    initAOS() {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    setupScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('#navbarContent .nav-link');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                const navbarHeight = document.querySelector('#mainNav').offsetHeight;
                
                if (window.scrollY >= sectionTop - navbarHeight - 100) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    setupCounterAnimation() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const target = parseInt(element.getAttribute('data-count'));
                    this.animateCounter(element, target);
                    observer.unobserve(element);
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        });

        statNumbers.forEach(number => {
            observer.observe(number);
        });
    }

    animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const duration = 2000;
        const stepTime = Math.abs(Math.floor(duration / target));
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    
                    // Animate progress bars
                    if (entry.target.querySelector('.progress-bar-animated')) {
                        const progressBars = entry.target.querySelectorAll('.progress-bar-animated');
                        progressBars.forEach(bar => {
                            const width = bar.getAttribute('data-width');
                            bar.style.width = `${width}%`;
                        });
                        
                        const progressValues = entry.target.querySelectorAll('.progress-value');
                        progressValues.forEach(value => {
                            const target = value.getAttribute('data-value');
                            this.animateCounter(value, target);
                        });
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    handleContactForm() {
        const form = document.getElementById('contactForm');
        const formData = new FormData(form);
        
        // Validation
        const requiredFields = ['name', 'email', 'phone', 'message'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!formData.get(field)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            this.showNotification('Harap lengkapi semua field yang wajib diisi!', 'warning');
            return;
        }

        // Simulate form submission
        this.showNotification('Terima kasih! Pesan Anda telah berhasil dikirim. Tim kami akan menghubungi Anda dalam waktu 1x24 jam.', 'success');
        
        // Reset form
        form.reset();
    }

    handleNewsletter() {
        this.showNotification('Terima kasih telah berlangganan newsletter kami!', 'success');
        document.querySelector('#newsletterForm input').value = '';
    }

    handleQuoteForm() {
        this.showNotification('Permintaan quote Anda telah dikirim. Kami akan mengirimkan detail harga dalam waktu 2x24 jam.', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('quoteModal'));
        if (modal) {
            modal.hide();
        }
    }

    filterProjects(category) {
        this.currentFilter = category;
        this.renderProjects();
    }

    showProductDetail(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            this.showNotification(`Detail produk: ${product.title}. Silakan hubungi kami untuk informasi lebih lanjut.`, 'info');
        }
    }

    requestService(serviceId) {
        const service = this.services.find(s => s.id === serviceId);
        if (service) {
            this.showNotification(`Layanan: ${service.title}. Tim kami akan segera menghubungi Anda.`, 'info');
        }
    }

    openWhatsApp() {
        const phone = '6281234567890';
        const message = 'Halo, saya tertarik dengan produk dan layanan PT BAROKAH ALUMUNIUM. Bisa minta informasi lebih lanjut?';
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    }

    showNotification(message, type = 'info') {
        // Create toast element
        const toastEl = document.getElementById('notificationToast');
        const toastTitle = document.getElementById('toastTitle');
        const toastBody = document.getElementById('toastMessage');
        
        if (!toastEl || !toastTitle || !toastBody) return;
        
        const titleMap = {
            'success': 'Sukses!',
            'warning': 'Peringatan',
            'info': 'Informasi',
            'error': 'Error'
        };
        
        toastTitle.textContent = titleMap[type] || 'Notifikasi';
        toastBody.textContent = message;
        
        // Set toast style based on type
        toastEl.className = 'toast';
        switch(type) {
            case 'success':
                toastEl.classList.add('bg-success', 'text-white');
                break;
            case 'warning':
                toastEl.classList.add('bg-warning');
                break;
            case 'error':
                toastEl.classList.add('bg-danger', 'text-white');
                break;
            default:
                toastEl.classList.add('bg-primary', 'text-white');
        }
        
        // Show toast using Bootstrap
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
    }
}

// Initialize the application
const barokah = new BarokahAluminium();

// Make some methods available globally for HTML onclick
window.showProductDetail = (id) => barokah.showProductDetail(id);
window.requestService = (id) => barokah.requestService(id);
window.filterProjects = (category) => barokah.filterProjects(category);

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BarokahAluminium;
}
