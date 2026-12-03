import projects from "./projects.js";

function portfolioProjects() {
  const eachProject = projects.map(
    (project) =>
      `<div class="project">
            <div class="project-image">
                <img src="${project.image}" alt="${project.name}" />
            </div>
            <div class="project-info">
                <h3 class="name">${project.name}</h3>
                <p class="project-description">${project.description}</p>
                <p class="project-role"><strong>Role:</strong> ${project.role}</p>
                <div class="project-buttons">
                    ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-btn" aria-label="View ${project.name} live site"><span>Live Site</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                    </a>` : ''}
                    ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-secondary" aria-label="View ${project.name} source code on GitHub"><span>Code</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                    </a>` : ''}
                </div>
                <ul class="project-tools">
                    ${project.tools.map(skill => `<li>${skill}</li>`).join("")}
                </ul>
            </div>
      </div>`
  );
  const allProjects = eachProject.join("");
  document.getElementById("PortfolioProjects").innerHTML = allProjects;
}

document.addEventListener("DOMContentLoaded", portfolioProjects);

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const closeBtn = document.getElementById("close-btn");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

closeBtn.addEventListener("click", () => {
  hamburger.classList.remove("active");
  mobileMenu.classList.remove("active");
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
  });
});

mobileMenu.addEventListener("click", (e) => {
  if (e.target === mobileMenu) {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
  }
});

function downloadResume() {
  const resumeUrl = "/assets/Boluwatife Omotayo fullstack resume.pdf";

  const link = document.createElement("a");
  link.href = resumeUrl;
  link.download = "Boluwatife_Omotayo_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Alternative: Open in new tab if direct download doesn't work
  // window.open(resumeUrl, '_blank');
}

window.downloadResume = downloadResume;

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
