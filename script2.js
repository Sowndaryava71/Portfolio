const container = document.getElementById("projects-container");
const loader = document.getElementById("loader");

let projectCount = 0;
const projectsPerLoad = 6;

const projects = [
  {
    title: "Emoji Game",
    description:
      "An interactive emoji-based memory game with multiple difficulty levels, score tracking, and a timer.Built using HTML, CSS, and JavaScript, it enhances focus and memory through fun gameplay.",
    tech_stack: ["HTML", "CSS", "Bootstrap"],
    link: "https://sowndemojigame.ccbp.tech/",
  },
  {
    title: "Simple chatbot",
    description:
      "A simple chatbot interface created with HTML, CSS, and JavaScript for user-friendly conversations.It features a modern gradient design and real-time input/output message display.",
    tech_stack: ["HTML", "CSS", "Javascript"],
    link: "https://sowndchatbot.ccbp.tech/",
  },
  {
    title: "Todo List",
    description:
      "A clean and interactive Todo List application where users can add, manage, and save tasks.It uses JavaScript for dynamic task handling with a responsive design for better usability.",
    tech_stack: ["HTML", "CSS", "Javascript"],
    link: "https://sowndtodolist.ccbp.tech/",
  },
  {
    title: "TMovie Registration Form",
    description:
      "A multi-step movie registration form built with HTML, CSS, and JavaScript that validates inputs like email, phone, and username.It features all standard input types with a modern UI and smooth navigation for a complete form-filling experience.",
    tech_stack: ["HTML", "CSS", "Javascript"],
    link: "https://movieform6.ccbp.tech/",
  },
  {
    title: "Personal Portfolio",
    description:
      "This is a movie booking application built using HTML, CSS, and JavaScript. It allows users to select a movie, choose seats, and book tickets with real-time seat availability updates.",
    tech_stack: ["HTML", "CSS", "Javascript", "PHP"],
    link: "https://snekakiruthika-k.github.io/Movie-Booking-Application/",
  },
];

function createProjectCard(project) {
  const card = document.createElement("div");
  card.className = "project-card hidden";
  card.innerHTML = `
    <h3>${project.title}</h3>
    <p class="project-description">${project.description}</p>
    <p class="project-tech">Tool/Tech Stack: ${project.tech_stack}</p>
    <a href="${project.link}" class="project-link" target="_blank">View Project</a>
  `;
  return card;
}


function revealCard(card, delay) {
  setTimeout(() => {
    card.classList.remove("hidden");
  }, delay);
}

function loadProjects() {
  loader.style.display = "block";
  setTimeout(() => {
    for (let i = 0; i < projectsPerLoad; i++) {
      if (projectCount >= projects.length) break;

      const project = projects[projectCount];
      const card = createProjectCard(project);
      container.appendChild(card);
      revealCard(card, i * 200);
      projectCount++;
    }
    loader.style.display = "none";
  }, 800);
}


// Scroll trigger
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    loadProjects();
  }
});

loadProjects();