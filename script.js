const habitForm = document.getElementById("habit-form");
const habitInput = document.getElementById("habit-input");
const habitList = document.getElementById("habit-list");
const ctx = document.getElementById("progressChart");

let habits = JSON.parse(localStorage.getItem("habits")) || [];
let chart;

// Add new habit
habitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const habitName = habitInput.value.trim();
  if (!habitName) return;

  const newHabit = {
    id: Date.now(),
    name: habitName,
    streak: 0,
    doneToday: false
  };

  habits.push(newHabit);
  habitInput.value = "";
  saveAndRender();
});

// Toggle habit done
function toggleHabit(id) {
  habits = habits.map(habit =>
    habit.id === id
      ? { ...habit, doneToday: !habit.doneToday, streak: habit.doneToday ? habit.streak - 1 : habit.streak + 1 }
      : habit
  );
  saveAndRender();
}

// Render habits
function renderHabits() {
  habitList.innerHTML = "";
  habits.forEach(habit => {
    const div = document.createElement("div");
    div.className = "habit-card";

    div.innerHTML = `
      <span>${habit.name} 🔥 ${habit.streak} days</span>
      <button class="${habit.doneToday ? 'done' : ''}" onclick="toggleHabit(${habit.id})">
        ${habit.doneToday ? "Done" : "Mark Done"}
      </button>
    `;

    habitList.appendChild(div);
  });
}

// Progress Chart
function renderChart() {
  const data = habits.map(h => ({ name: h.name, streak: h.streak }));

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.name),
      datasets: [{
        label: 'Streak (days)',
        data: data.map(d => d.streak),
        backgroundColor: '#2563eb'
      }]
    }
  });
}

// Save and Render
function saveAndRender() {
  localStorage.setItem("habits", JSON.stringify(habits));
  renderHabits();
  renderChart();
}

// Initial render
saveAndRender();