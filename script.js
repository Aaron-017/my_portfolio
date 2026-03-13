document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate movement for the main dot
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    // Smooth follower movement
    function animateCursor() {
        // Easing factor
        const ease = 0.15;
        
        followerX += (mouseX - followerX) * ease;
        followerY += (mouseY - followerY) * ease;
        
        follower.style.transform = `translate3d(${followerX - 20}px, ${followerY - 20}px, 0)`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Interactive Elements Hover
    const interactiveElements = document.querySelectorAll('a, button, .project-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-active');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-active');
        });
    });

    // Project Data
    const projects = [
        { id: "01", title: "LUMIX BANKING", category: "FINTECH SOLUTIONS", image: "lumix.png" },
        { id: "02", title: "ZENITH STUDIO", category: "EDITORIAL DESIGN", image: "zenith.png" },
        { id: "03", title: "ARCADE UI", category: "GAMING INTERFACE", image: "arcade.png" },
        { id: "04", title: "VIVID BLOOM", category: "E-COMMERCE", image: "vivid.png" }
    ];

    const projectList = document.getElementById('project-list');
    
    // Create floating image container
    const floatImageContainer = document.createElement('div');
    floatImageContainer.className = 'hover-image-container';
    const floatImage = document.createElement('img');
    floatImage.className = 'hover-image';
    floatImageContainer.appendChild(floatImage);
    document.body.appendChild(floatImageContainer);

    let floatTargetX = 0;
    let floatTargetY = 0;
    
    document.addEventListener('mousemove', (e) => {
        floatTargetX = e.clientX;
        floatTargetY = e.clientY;
        // The container follows the mouse almost instantly
        floatImageContainer.style.left = floatTargetX + 'px';
        floatImageContainer.style.top = floatTargetY + 'px';
    });
    
    projects.forEach(project => {
        const item = document.createElement('div');
        item.className = 'project-item';
        item.innerHTML = `
            <div class="project-num">${project.id}</div>
            <div class="project-title">
                <h3 class="glitch-text" data-text="${project.title}">${project.title}</h3>
            </div>
            <div class="project-category">${project.category}</div>
        `;
        
        item.addEventListener('mouseenter', () => {
            floatImage.src = project.image;
            floatImageContainer.classList.add('visible');
        });
        
        item.addEventListener('mouseleave', () => {
            floatImageContainer.classList.remove('visible');
        });

        projectList.appendChild(item);
    });

    // Random Glitch Trigger
    const glitchTexts = document.querySelectorAll('.glitch-text');
    
    function triggerRandomGlitch() {
        const randomElement = glitchTexts[Math.floor(Math.random() * glitchTexts.length)];
        randomElement.style.animation = 'none';
        void randomElement.offsetWidth; // trigger reflow
        
        // This is a professional subtle jitter
        const jitter = (Math.random() * 2 - 1) + 'px';
        randomElement.style.transform = `translate(${jitter}, 0)`;
        
        setTimeout(() => {
            randomElement.style.transform = 'none';
        }, 50);

        setTimeout(triggerRandomGlitch, Math.random() * 3000 + 2000);
    }
    triggerRandomGlitch();

    // Section entry animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(40px)';
        section.style.transition = 'all 1s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(section);
    });
});
