if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(() => console.log("Service worker registered"))
      .catch(err => console.log("Service worker failed:", err));
  });
}

const input = document.getElementById("description");
const submit = document.getElementById("submit");
const taskList = document.getElementById("taskList");

const tasks = [];

submit.addEventListener("click", function () {
    if (input.value.trim() === "") {
        return;
    }

    const task = {
        description: input.value,
        completed: false,
        date: selectedDate || null
    };
    tasks.push(task);

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task.description;
    li.appendChild(taskText);

    input.value = "";

    if (task.date) {
        const dateLabel = document.createElement("span");
        const formatted = new Date(task.date).toLocaleDateString('default', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
        dateLabel.textContent = formatted;
        dateLabel.classList.add("task-date");
        li.appendChild(dateLabel);
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    li.appendChild(checkbox);

    checkbox.addEventListener("change", function () {
        task.completed = checkbox.checked;
        taskText.classList.toggle("done");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    li.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    taskList.appendChild(li);
});

const calendarGrid = document.getElementById("calendarGrid");
const monthYear = document.getElementById("monthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null;

function renderCalendar() {
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  monthYear.textContent = new Date(currentYear, currentMonth).toLocaleString('default', {
    month: 'long',
    year: 'numeric'
  });

  calendarGrid.innerHTML = "";

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  weekdays.forEach(day => {
    const weekdayLabel = document.createElement("div");
    weekdayLabel.classList.add("calendar-weekday");
    weekdayLabel.textContent = day;
    calendarGrid.appendChild(weekdayLabel);
  });

  for (let i = 0; i < firstDayOfMonth; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.classList.add("calendar-cell", "empty");
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayCell = document.createElement("div");
    dayCell.classList.add("calendar-cell");
    dayCell.textContent = day;
    
    const cellDate = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  dayCell.addEventListener("click", () => {
    document.querySelectorAll(".calendar-cell.selected").forEach(cell => {
      cell.classList.remove("selected");
    });
    dayCell.classList.add("selected");
    selectedDate = cellDate;
  });

  calendarGrid.appendChild(dayCell);
  }
  
}

prevMonthBtn.addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar();
});

nextMonthBtn.addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
});

renderCalendar();