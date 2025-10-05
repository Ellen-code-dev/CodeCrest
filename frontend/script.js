// Course data
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn how to structure web pages using HTML.",
  },
  {
    id: 2,
    title: "Intro to Python",
    description: "Get started with Python programming fundamentals.",
  },
  {
    id: 3,
    title: "Cybersecurity 101",
    description: "Understand online safety and basic security principles.",
  },
  {
    id: 4,
    title: "JavaScript Starter",
    description: "Learn the basics of web interactivity with JavaScript.",
  }
];

// Function to display courses
function displayCourses(filteredCourses = courses) {
  const container = document.getElementById("coursesContainer");
  container.innerHTML = "";

  filteredCourses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");

    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button onclick="viewDetails(${course.id})">View Details</button>
    `;

    container.appendChild(card);
  });
}

// Function to simulate viewing course details
function viewDetails(courseId) {
  window.location.href = `course.html?id=${courseId}`;
}


// Search functionality
document.getElementById("searchInput").addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm)
  );
  displayCourses(filtered);
});

// Initialize page
displayCourses();
