        // Add smooth entrance animation
        const cards = document.querySelectorAll('.service-card');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, observerOptions);
        
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
        
        // Add click interaction for mobile devices
        const halfCircleContainers = document.querySelectorAll('.half-circle-container');
        
        halfCircleContainers.forEach(container => {
            container.addEventListener('click', function(e) {
                e.preventDefault();
                const image = this.querySelector('.circle-image');
                const trigger = this.querySelector('.hover-trigger');
                
                if (image.style.opacity === '1') {
                    image.style.opacity = '0';
                    trigger.style.opacity = '1';
                } else {
                    // Close all other images
                    document.querySelectorAll('.circle-image').forEach(img => {
                        img.style.opacity = '0';
                    });
                    document.querySelectorAll('.hover-trigger').forEach(trig => {
                        trig.style.opacity = '1';
                    });
                    
                    image.style.opacity = '1';
                    trigger.style.opacity = '0';
                }
            });
        });