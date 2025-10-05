// Sample course data (same as in script.js)
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn how to structure web pages using HTML.",
    lessons: ["Introduction to HTML", "Tags and Elements", "Building a Web Page"],
  },
  {
    id: 2,
    title: "Intro to Python",
    description: "Get started with Python programming fundamentals.",
    lessons: ["Variables", "Loops", "Functions"],
  },
  {
    id: 3,
    title: "Cybersecurity 101",
    description: "Understand online safety and basic security principles.",
    lessons: ["Threats", "Encryption Basics", "Safe Browsing"],
  },
  {
    id: 4,
    title: "JavaScript Starter",
    description: "Learn the basics of web interactivity with JavaScript.",
    lessons: ["Syntax & Variables", "Functions", "DOM Manipulation"],
  },
];

// Extract course ID from URL (like ?id=2)
const urlParams = new URLSearchParams(window.location.search);
const courseId = parseInt(urlParams.get("id"));
const course = courses.find((c) => c.id === courseId);

// If no course found → redirect
if (!course) {
  document.body.innerHTML = "<h2 style='text-align:center;margin-top:3rem;'>Course not found!</h2>";
} else {
  document.getElementById("courseTitle").textContent = course.title;
  document.getElementById("courseDescription").textContent = course.description;

  // Populate lessons
  const lessonList = document.getElementById("lessonList");
  course.lessons.forEach((lesson, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${lesson}`;
    lessonList.appendChild(li);
  });

  // Load saved progress
  const saved = JSON.parse(localStorage.getItem("completedCourses")) || [];
  const isCompleted = saved.includes(courseId);
  const progressFill = document.getElementById("progressFill");
  const completeBtn = document.getElementById("completeBtn");
  const message = document.getElementById("completionMessage");

  if (isCompleted) {
    progressFill.style.width = "100%";
    completeBtn.disabled = true;
    message.classList.remove("hidden");
  }

  // Button functionality
  completeBtn.addEventListener("click", () => {
    progressFill.style.width = "100%";
    message.classList.remove("hidden");
    completeBtn.disabled = true;

    // Save completion to localStorage
    saved.push(courseId);
    localStorage.setItem("completedCourses", JSON.stringify(saved));
  });
}

// Back to home
function goHome() {
  window.location.href = "index.html";
}
