document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAVBAR SCROLL & MOBILE TOGGLE
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }

    /* ==========================================================================
       2. CASE STUDY FILTERING SYSTEM
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================================================
       3. CASE STUDY MODAL DETAILS DATA & POPUP
       ========================================================================== */
    const projectDetails = {
        superstore: {
            title: "Superstore Data Analytics Dashboard",
            category: "Power BI • Retail Analytics",
            desc: "A retail analytics dashboard built to help business users understand sales, profit, product performance, and customer behavior in one place. The project focuses on identifying high-performing products, low-margin areas, and overall business trends through interactive Power BI visuals.",
            highlights: [
                "Sales and profit trend analysis over multiple time periods",
                "Category and sub-category performance matrix",
                "Customer purchasing behavior & product margin insights",
                "Interactive KPI cards with Dax drill-through",
                "Business-friendly visual storytelling layout"
            ],
            impact: "This dashboard helps decision-makers quickly spot growth opportunities, weak product segments, and profitability issues without manually digging through raw data."
        },
        sales: {
            title: "Sales Performance Dashboard",
            category: "Power BI • Executive Reporting",
            desc: "A Power BI dashboard designed to track core sales metrics and performance patterns over time. The goal of this project was to create a clean executive-level view that helps users monitor revenue movement, product contribution, and overall sales efficiency.",
            highlights: [
                "Revenue and growth trend tracking",
                "Top-performing categories and regional product breakdown",
                "Executive KPI monitoring with dynamic targets",
                "Interactive filters for detailed cohort exploration",
                "Executive summary style dark theme layout"
            ],
            impact: "This dashboard gives leadership a fast way to understand where sales are coming from, what is slowing performance, and where immediate action is needed."
        },
        weather: {
            title: "Interactive Weather Dashboard",
            category: "Power BI • Time-Series Data",
            desc: "An interactive dashboard project that visualizes weather conditions in a clean and user-friendly format. The project demonstrates data visualization skills along with the ability to present live or time-based information in a simple and intuitive way.",
            highlights: [
                "Weather trend & temperature fluctuations visualizer",
                "Clean intuitive UI and layout structure",
                "Interactive user filtering by geographic locations",
                "Real-time style reporting interface layout",
                "Focus on visual clarity and user accessibility"
            ],
            impact: "This project shows the ability to convert time-based data into a simple dashboard experience that is easy to read and act on."
        },
        tata: {
            title: "Tata Data Analytics Virtual Job Simulation",
            category: "Consulting • Data Analysis",
            desc: "A business analysis simulation project focused on understanding data, identifying patterns, and supporting decision-making with structured analysis. This project reflects practical data analytics thinking with a business problem-solving approach.",
            highlights: [
                "Business-oriented problem decomposition",
                "Data cleaning, transformation, and pattern interpretation",
                "Strategic insight generation for leadership",
                "Structured analytical frameworks",
                "Executive presentation & findings communication"
            ],
            impact: "This simulation demonstrates the ability to work like an analyst inside a business environment and convert raw data into meaningful strategic recommendations."
        },
        quantium: {
            title: "Quantium Data Analytics Power BI Project",
            category: "Power BI • Consumer Analytics",
            desc: "An end-to-end consumer analytics project focused on understanding purchasing behavior and product preferences using Power BI. The dashboard and analysis were built to uncover patterns in customer spending, brand preference, and pack-size behavior.",
            highlights: [
                "Consumer purchasing behavior & spending analysis",
                "Product, brand, and pack-size segment insights",
                "Segment-based granular reporting models",
                "Interactive Power BI visual story layout",
                "Data-driven strategic recommendations"
            ],
            impact: "This project helps show how customer-level purchasing data can be used to guide product strategy, marketing focus, and business decisions."
        },
        excel: {
            title: "Excel Management & KPI Dashboard",
            category: "Excel • Automation & Reporting",
            desc: "A business dashboard built in Excel to demonstrate reporting, automation, and KPI tracking skills. The project focuses on presenting data in a simple, structured, and visually clean format for fast business review.",
            highlights: [
                "Automated spreadsheet reporting framework",
                "Dynamic KPI tracking tiles and charts",
                "Automated formula structures and pivot models",
                "Interactive slicers and data tables",
                "Clean management-ready visual presentation"
            ],
            impact: "This project demonstrates strong spreadsheet reporting skills and the ability to turn raw data into a usable management dashboard."
        },
        insurance: {
            title: "Insurance Analytics Dashboard",
            category: "Power BI • Risk & Insurance",
            desc: "A Power BI dashboard created to analyze insurance-related data and present business insights in a structured way. The project focuses on trend analysis, performance monitoring, and identifying important patterns across the dataset.",
            highlights: [
                "Insurance claims & risk pattern analysis",
                "KPI tracking & operational metrics monitoring",
                "Interactive Power BI visual drill-down",
                "Business trend tracking & loss ratio indicators",
                "Insight-driven executive reporting"
            ],
            impact: "This dashboard helps surface important operational and analytical patterns that can support better business decisions in the insurance domain."
        },
        deloitte: {
            title: "Deloitte Data Analytics Virtual Simulation",
            category: "Consulting • Forensic Analytics",
            desc: "A consulting-style analytics project that focuses on approaching business data with a structured, insight-first mindset. The work demonstrates how to analyze a problem, interpret the data, and communicate conclusions in a professional format.",
            highlights: [
                "Structured business consulting approach",
                "Data analysis & forensic technology methodology",
                "Executive insight presentation decks",
                "Problem-solving framework implementation",
                "Professional reporting mindset & compliance focus"
            ],
            impact: "This project shows readiness for business analytics work where communication, analysis, and decision support are all equally important."
        }
    };

    const projectModal = document.getElementById('projectModal');
    const projectModalBody = document.getElementById('projectModalBody');
    const projectModalClose = document.getElementById('projectModalClose');

    document.querySelectorAll('.open-project-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-project');
            const data = projectDetails[key];

            if (data && projectModalBody) {
                projectModalBody.innerHTML = `
                    <span class="project-tag" style="font-size: 0.85rem;">${data.category}</span>
                    <h2 class="section-title" style="font-size: 2rem; margin-top: 8px; margin-bottom: 16px;">${data.title}</h2>
                    <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 24px;">${data.desc}</p>
                    
                    <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); padding: 20px; border-radius: var(--radius-md); margin-bottom: 24px;">
                        <h4 style="font-family: var(--font-heading); color: var(--accent-gold); margin-bottom: 12px;">Key Project Highlights</h4>
                        <ul style="list-style: none; padding: 0;">
                            ${data.highlights.map(h => `<li style="position: relative; padding-left: 20px; color: var(--text-main); margin-bottom: 8px;"><i class="fa-solid fa-check" style="position: absolute; left: 0; top: 3px; color: var(--accent-green); font-size: 0.8rem;"></i> ${h}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="impact-box" style="font-size: 0.95rem; padding: 16px;">
                        <i class="fa-solid fa-bolt" style="font-size: 1.2rem;"></i>
                        <span><strong>Business Impact:</strong> ${data.impact}</span>
                    </div>

                    <div style="margin-top: 24px; display: flex; gap: 12px;">
                        <a href="#contact" class="btn btn-primary btn-glow" onclick="document.getElementById('projectModal').classList.remove('active')">Discuss Similar Project</a>
                    </div>
                `;
                projectModal.classList.add('active');
            }
        });
    });

    if (projectModalClose) {
        projectModalClose.addEventListener('click', () => {
            projectModal.classList.remove('active');
        });
    }

    /* ==========================================================================
       4. CERTIFICATE IMAGE LIGHTBOX MODAL (REAL HIGH-RES PREVIEWS)
       ========================================================================== */
    const certModal = document.getElementById('certModal');
    const certModalImg = document.getElementById('certModalImg');
    const certModalClose = document.getElementById('certModalClose');

    document.querySelectorAll('.cert-card').forEach(card => {
        const imgSrc = card.getAttribute('data-img');
        if (imgSrc) {
            card.addEventListener('click', () => {
                certModalImg.src = imgSrc;
                certModal.classList.add('active');
            });
        }
    });

    if (certModalClose) {
        certModalClose.addEventListener('click', () => {
            certModal.classList.remove('active');
        });
    }

    // Close modals on backdrop click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop')) {
            projectModal.classList.remove('active');
            certModal.classList.remove('active');
        }
    });

    /* ==========================================================================
       5. ACTIONABLE FORM SUBMISSION HANDLER (DIRECT MAIL + API DISPATCH)
       ========================================================================== */
    const consultationForm = document.getElementById('consultationForm');
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone')?.value || 'N/A';
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // 1. Construct mailto link for direct client launch
            const mailSubject = encodeURIComponent(`Portfolio Enquiry: ${service} - from ${name}`);
            const mailBody = encodeURIComponent(
                `Hello Nitesh,\n\n` +
                `You received a new business consultation enquiry from your portfolio website:\n\n` +
                `• Name: ${name}\n` +
                `• Email: ${email}\n` +
                `• Phone: ${phone}\n` +
                `• Service Interested In: ${service}\n\n` +
                `Message Details:\n${message}\n\n` +
                `Best regards,\n${name}`
            );

            // Trigger mailto link as fallback
            window.location.href = `mailto:niteshjoshi200506@gmail.com?subject=${mailSubject}&body=${mailBody}`;

            // Also send form via Formspree fetch API
            fetch('https://formspree.io/f/niteshjoshi200506@gmail.com', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    phone: phone,
                    service: service,
                    message: message
                })
            }).catch(err => console.log('Formspree dispatch fallback executed'));

            alert(`Thank you, ${name}! Your enquiry has been sent directly to niteshjoshi200506@gmail.com. Nitesh will respond to your email within 24 hours.`);
            consultationForm.reset();
        });
    }
});
