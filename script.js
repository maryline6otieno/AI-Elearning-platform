const courses = [
  {
    id: 1,
    title: "Introduction to AI",
    description: "Learn the basics of Artificial Intelligence and how it works."
  },
  {
    id: 2,
    title: "Web Development",
    description: "Understand HTML, CSS, and JavaScript to build modern websites."
  },
  {
    id: 3,
    title: "Python for Beginners",
    description: "Start coding in Python from scratch and build simple programs."
  }
];

const courseList = document.getElementById("course-list");
const courseDetails = document.getElementById("course-details");
const courseTitle = document.getElementById("course-title");
const courseDescription = document.getElementById("course-description");
const completeBtn = document.getElementById("complete-btn");
const backBtn = document.getElementById("back-btn");

let selectedCourse = null;

// Render courses
courses.forEach(course => {
  const div = document.createElement("div");
  div.classList.add("course-card");

  div.innerHTML = `
    <h3>${course.title}</h3>
    <p style="opacity:0.6; margin-top:10px;">Click to view details →</p>
  `;

  div.addEventListener("click", () => showDetails(course));
  courseList.appendChild(div);
});

// Show course details
function showDetails(course) {
  selectedCourse = course;
  courseTitle.textContent = course.title;
  courseDescription.textContent = course.description;

  courseList.classList.add("hidden");
  courseDetails.classList.remove("hidden");

  // Reset button style
  completeBtn.textContent = "Mark as Completed";
  completeBtn.style.background = "";
  completeBtn.style.color = "";
}


completeBtn.addEventListener("click", () => {
  if (!selectedCourse) return;

  alert(`Course completed: ${selectedCourse.title}`);
  completeBtn.textContent = "Completed";
  completeBtn.style.background = "linear-gradient(135deg, gold, orange)";
  completeBtn.style.color = "#1f1300";
});

// Back to list
backBtn.addEventListener("click", () => {
  courseDetails.classList.add("hidden");
  courseList.classList.remove("hidden");
});
