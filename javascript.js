/* Biodata Interactivity */

document.addEventListener("DOMContentLoaded", function () {

    const planets = document.querySelectorAll(".planet-card");

    const title = document.getElementById("info-title");
    const description = document.getElementById("info-description");
    const profileCard = document.getElementById("profile-flip");
    
    profileCard.addEventListener("click", function () {
    profileCard.classList.toggle("flipped");});

    const biodata = {

        personality: {
            title: "✨ MY PERSONALITY",
            description:   
            ` 
            <ul class="me-list">
            <li><strong> MBTI:</strong> ENFP </li>
            <li><strong> Enneagram:</strong> 7w6 </li>
            <li><strong> Traits:</strong> Imaginative, curious and adaptable </li>
            <li><strong> Strengths:</strong> Creative, resourceful and determined </li>
            <li><strong> Mindset:</strong> Growth-oriented and improvement-driven </li>
            </ul>

            ` },

        interests: {
            title: "🩷 MY INTERESTS & HOBBIES",
            description: ` 
            <ul class="me-list">
            <li><strong> Animation :</strong> Animation in all forms (2D, 3D, stop-motion, etc.) captivates me. It's fascinating watching things come to life to spark emotion and engagement. </li>
            <br>
            <li><strong> Video Editing:</strong> I enjoy making fan edits in my spare time and studying other people's editing styles for inspiration. </li>
            <br>
            <li><strong> Gaming:</strong> Would love a good gaming session after a long day. I also explore and play various games from time to time. </li>
            <br>
            <li><strong> Music:</strong> Listening to music helps me immerse myself in my own imaginative scenarios and I'm actively discovering new songs to get hooked on.</li>
            <br>
            <li><strong> Psychology:</strong> Exploring human behavior and personalities sparks my curiosity, giving me deeper insight into both other people and myself. </li>
            <br>
            <li><strong> Exploring Diverse Subjects:</strong> Everyday is a mental adventure for me. I naturally gravitate toward new ideas, concepts, and creative rabbit holes. </li>
            </ul>

            `},

        skills: {
            title: "🧩 MY SKILLS",
            description: 
            ` 
           <ul class="me-list">
            <li><strong>Video Editing:</strong> I'm familiar with Sony Vegas Pro & Adobe After Effects.</li>
            <br>
            <li><strong>3D Animation:</strong> Started with MikuMikuDance (MMD) and currently on my Blender journey.</li>
            <br>
            <li><strong>Programming:</strong> I've learned to create a website using HTML, CSS, and JavaScript, as well as mini programs using C++, Java, and OpenGL for graphics. </li>
            <br>
            <li><strong>Graphic Design:</strong> I've had my fair share of designing posters and e-books using Canva and Photoshop. </li>
            <br>
            <li><strong>Audio Editing:</strong> I know a thing or two about audio enhancement and editing. (Note: You can hear them through the videos I made in the 'My Videos' page.) </li>
            <br>
            <li><strong>Project Management:</strong> I'm quite good in planning and organising tasks to keep multi-step projects on track. </li>
            <br>
            <li><strong>Communication:</strong> I'm all about communication when it comes to teamwork and collaboration. It's something I'm naturally good at and genuinely proud of. </li>
            <br>
            <li><strong>Problem-Solving:</strong> I enjoy questioning things and evaluating them critically, and I'm surprisingly good at adapting whenever situations change. </li>
            </ul>

            ` },

        education: {
            title: "🎓 MY EDUCATION",
            description:    
            ` 
            <ul class="me-list">
            <li><strong> Universiti Malaysia Sabah :</strong> Foundation in IT, 1 year (2023 - 2024) </li>
            <li><strong> Sekolah Menengah All Saints:</strong> Science Stream (SPM), 5 years (2018 - 2023) </li>
            <li><strong> SJK(C) Lok Yuk Likas:</strong> UPSR, 6 years (2012 - 2018) </li>
            </ul>
            `}

    };
    

    console.log("Planets detected:", planets.length);

    planets.forEach(function (planet) {

        planet.addEventListener("click", function () {

            const topic = planet.dataset.topic;
            const selected = biodata[topic];

            if (!selected) {
                console.log("Topic not found:", topic);
                return;
            }

            title.textContent = selected.title;
            description.innerHTML = selected.description;

            planets.forEach(function (p) {
                p.classList.remove("active");
            });

            planet.classList.add("active");

            console.log("Selected planet:", topic);

        });

    });
});


/* Portfolio Interactivity */

document.addEventListener("DOMContentLoaded", function () {

    const portfolioPage = document.querySelector(".portfolio-page");

    if (!portfolioPage) return;

    /* Scroll to Reveal */

    const revealElements = document.querySelectorAll(
        ".portfolio-introduction, .project-card"
    );

    if ("IntersectionObserver" in window) {

        // Activate reveal styling
        document.body.classList.add("reveal-ready");

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.08,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("revealed");

        });

    }


    /* Image Lightbox */
    const lightbox = document.createElement("div");

    lightbox.className = "image-lightbox";

    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image preview");

    lightbox.innerHTML = `
        <button
            class="lightbox-close"
            type="button"
            aria-label="Close image preview">
            &times;
        </button>

        <img
            src=""
            alt="Enlarged portfolio image">
    `;

    document.body.appendChild(lightbox);


    const lightboxImage = lightbox.querySelector("img");

    const closeButton = lightbox.querySelector(".lightbox-close");

    let previousOverflow = "";


    /* Click Image */

portfolioPage.addEventListener("click", function (event) {

    const clickedImage = event.target.closest(".gallery-item img");

    if (!clickedImage) return;

    // Load the selected image
    lightboxImage.src = clickedImage.src;
    lightboxImage.alt = clickedImage.alt;

    // Open lightbox
    lightbox.classList.add("active");

    // Prevent background scrolling
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button
    closeButton.focus();

});

    /* Close Image Viewer */

    function closeLightbox() {

        if (!lightbox.classList.contains("active")) return;

        lightbox.classList.remove("active");

        document.body.style.overflow = previousOverflow;

        window.setTimeout(function () {

            if (!lightbox.classList.contains("active")) {

                lightboxImage.src = "";

            }

        }, 300);

    }


    closeButton.addEventListener("click", function () {

        closeLightbox();

    });


    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();

        }

    });

    /* Category Filtering */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    function filterProjects(category) {

        projectCards.forEach(function (card) {

            const matches =
                category === "all" ||
                card.dataset.category === category;

            card.hidden = !matches;

            if (matches) {
                card.classList.add("revealed");
            }

            card.classList.remove("random-spotlight");

        });

    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Display matching projects
            filterProjects(selectedCategory);

        });

    });


    filterButtons.forEach(function (button) {

        button.setAttribute(
            "aria-pressed",
            button.classList.contains("active") ? "true" : "false"
        );

    });


    /* Random Project Spotlight Effect */

    const spotlightButton = document.getElementById("random-spotlight");

    let spotlightTimeout;


    if (spotlightButton) {

        spotlightButton.addEventListener("click", function () {

            // Get all available project cards
            const availableProjects = Array.from(projectCards);

            if (availableProjects.length === 0) return;


            projectCards.forEach(function (card) {

                card.classList.remove("random-spotlight");

            });

            window.clearTimeout(spotlightTimeout);


            // Randomly select a project
            const randomIndex = Math.floor(
                Math.random() * availableProjects.length
            );

            const selectedProject = availableProjects[randomIndex];


            // Reset filters to show every project
            filterButtons.forEach(function (button) {

                button.classList.remove("active");

                button.setAttribute("aria-pressed", "false");

                if (button.dataset.filter === "all") {

                    button.classList.add("active");
                    button.setAttribute("aria-pressed", "true");

                }

            });

            filterProjects("all");


            selectedProject.hidden = false;
            selectedProject.classList.add("revealed");


            selectedProject.scrollIntoView({

                behavior: "smooth",
                block: "center"

            });


            window.setTimeout(function () {

                selectedProject.classList.add("random-spotlight");

            }, 500);


            spotlightTimeout = window.setTimeout(function () {

                selectedProject.classList.remove("random-spotlight");

            }, 4000);

        });

    }

/* Introduction Card Light Sweep Effect Interactivity */

const introduction = document.querySelector(".portfolio-introduction");

if (introduction) {

    introduction.addEventListener("click", function () {

        introduction.classList.remove("sweep-again");

        introduction.classList.add("clicked");

        void introduction.offsetWidth;

        introduction.classList.add("sweep-again");

    });

}
    console.log("Portfolio Loaded Successfully!");

});

/* Video Interactivity  */


document.addEventListener("DOMContentLoaded", () => {


    const filterButtons = document.querySelectorAll(".video-filter-btn");

    const videoSections = document.querySelectorAll(
        "main > section[data-category]"
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;


            filterButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");


            videoSections.forEach(section => {

                const category = section.dataset.category;

                if (
                    selectedFilter === "all" ||
                    category === selectedFilter
                ) {

                    section.hidden = false;

                } else {

                    section.hidden = true;

                }

            });

        });

    });



    const revealElements = document.querySelectorAll(
        ".video-card, .video-item"
    );

    document.body.classList.add("reveal-ready");


    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.10,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {



        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }

});


/* Comment Interactivity */

document.addEventListener("DOMContentLoaded", function () {

    const commentPage = document.querySelector(".comment-page");

    if (!commentPage) return;

    const commentForm = document.querySelector(
        ".comment-form-section form"
    );

    if (!commentForm) return;


    /* Form Submission */

    commentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!commentForm.checkValidity()) {

            commentForm.reportValidity();

            return;

        }

        alert("✨ Thank you for reaching out! Your message has been received.");

        commentForm.reset();

    });


    /* Clear Form Confirmation */

    commentForm.addEventListener("reset", function (event) {

        const confirmClear = confirm(
            "Are you sure you want to clear your message?"
        );

        if (!confirmClear) {

            event.preventDefault();

        }

    });


    console.log("Comment Page Loaded Successfully!");

});


