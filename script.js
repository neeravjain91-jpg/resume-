const resumeData = {
  name: "Neerav Jain",
  title: "B.Tech CSE (AI & ML) Student",
  contact: [
    { label: "ABES Engineering College", href: null },
    { label: "Ghaziabad, Uttar Pradesh", href: null },
    { label: "github.com/neeravjain91-jpg", href: "https://github.com/neeravjain91-jpg" }
  ],
  objective:
    "Motivated Computer Science student specializing in Artificial Intelligence and Machine Learning, seeking opportunities to apply programming fundamentals, learn from real-world projects, and build practical software.",
  education: [
    {
      title: "B.Tech in Computer Science Engineering (AI & ML)",
      subtitle: "ABES Engineering College",
      meta: "Currently pursuing",
      details: ["Building a foundation in programming, data structures, web development, and AI/ML concepts."]
    }
  ],
  skills: ["JavaScript", "HTML", "CSS", "Java", "Python", "C++", "DOM Manipulation", "Git & GitHub"],
  projects: [
    {
      title: "Personal Resume Website",
      subtitle: "JavaScript DOM Project",
      meta: "Academic / Personal",
      details: [
        "Created a responsive single-page resume using plain HTML, CSS, and JavaScript.",
        "Generated all visible resume sections dynamically with createElement(), textContent, and appendChild()."
      ]
    },
    {
      title: "Learning Projects",
      subtitle: "Programming Practice",
      meta: "Ongoing",
      details: [
        "Developing small practice projects to strengthen problem-solving, programming, and web-development skills."
      ]
    }
  ],
  interests: ["Artificial Intelligence", "Machine Learning", "Web Development", "Problem Solving"]
};

const resume = document.querySelector("#resume");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function createItem(item) {
  const article = makeElement("article", "item");
  const header = makeElement("div", "item-header");
  const heading = makeElement("div");

  heading.append(makeElement("h3", "", item.title));
  heading.append(makeElement("p", "", item.subtitle));
  header.append(heading, makeElement("span", "item-meta", item.meta));
  article.append(header);

  if (item.details) {
    const list = document.createElement("ul");
    item.details.forEach((detail) => list.append(makeElement("li", "", detail)));
    article.append(list);
  }

  return article;
}

function createSection(title) {
  const section = makeElement("section", "resume-section");
  section.append(makeElement("h2", "", title));
  return section;
}

const loadButton = document.querySelector("#load-resume");

function loadResume() {
  resume.replaceChildren();

const hero = makeElement("header", "hero");
hero.append(makeElement("h1", "", resumeData.name));
hero.append(makeElement("p", "role", resumeData.title));

const contact = makeElement("div", "contact");
resumeData.contact.forEach((item) => {
  const contactItem = item.href ? document.createElement("a") : document.createElement("span");
  contactItem.textContent = item.label;
  if (item.href) {
    contactItem.href = item.href;
    contactItem.target = "_blank";
    contactItem.rel = "noreferrer";
  }
  contact.append(contactItem);
});
hero.append(contact);
resume.append(hero);

const objectiveSection = createSection("Career Objective");
objectiveSection.append(makeElement("p", "", resumeData.objective));
resume.append(objectiveSection);

const educationSection = createSection("Education");
resumeData.education.forEach((item) => educationSection.append(createItem(item)));
resume.append(educationSection);

const skillsSection = createSection("Technical Skills");
const skillsList = makeElement("ul", "skills");
resumeData.skills.forEach((skill) => skillsList.append(makeElement("li", "", skill)));
skillsSection.append(skillsList);
resume.append(skillsSection);

const projectsSection = createSection("Projects");
resumeData.projects.forEach((item) => projectsSection.append(createItem(item)));
resume.append(projectsSection);

const interestsSection = createSection("Areas of Interest");
const interestsList = makeElement("ul", "skills");
resumeData.interests.forEach((interest) => interestsList.append(makeElement("li", "", interest)));
interestsSection.append(interestsList);
resume.append(interestsSection);

  loadButton.textContent = "Resume Loaded";
  loadButton.disabled = true;
}

loadButton.addEventListener("click", loadResume);
