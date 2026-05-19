// ═══════════════════════════════════════
// CerviLum AI — script.js
// Dashboard funcional
// ═══════════════════════════════════════

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // FECHA ACTUAL
  // =========================================
  const currentDate = document.getElementById("currentDate");

  const today = new Date();

  currentDate.textContent =
    today.toLocaleDateString("es-CO", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });

  // =========================================
  // SIDEBAR
  // =========================================
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");

  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
  });

  // =========================================
  // NAVEGACIÓN ENTRE SECCIONES
  // =========================================
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".content-section");
  const currentSection = document.getElementById("currentSection");

  window.switchSection = function(sectionName) {

    sections.forEach(section => {
      section.classList.remove("active");
    });

    navItems.forEach(item => {
      item.classList.remove("active");
    });

    const target = document.getElementById(`sec-${sectionName}`);

    if (target) {
      target.classList.add("active");
    }

    const activeNav = document.querySelector(`[data-section="${sectionName}"]`);

    if (activeNav) {
      activeNav.classList.add("active");
    }

    currentSection.textContent =
      sectionName.charAt(0).toUpperCase() + sectionName.slice(1);
  };

  navItems.forEach(item => {

    const section = item.dataset.section;

    if (!section) return;

    item.addEventListener("click", () => {
      switchSection(section);
    });
  });

  // =========================================
  // EDITAR PACIENTE
  // =========================================
  const editBtn = document.getElementById("editPatientBtn");
  const saveBtn = document.getElementById("savePatientBtn");
  const cancelBtn = document.getElementById("cancelPatientBtn");

  const displayBox = document.getElementById("patientInfoDisplay");
  const formBox = document.getElementById("patientEditForm");

  editBtn.addEventListener("click", () => {
    displayBox.classList.add("hidden");
    formBox.classList.remove("hidden");
  });

  cancelBtn.addEventListener("click", () => {
    formBox.classList.add("hidden");
    displayBox.classList.remove("hidden");
  });

  saveBtn.addEventListener("click", () => {

    document.getElementById("disp-name").textContent =
      document.getElementById("edit-name").value;

    document.getElementById("disp-age").textContent =
      document.getElementById("edit-age").value;

    document.getElementById("disp-sex").textContent =
      document.getElementById("edit-sex").value;

    document.getElementById("disp-diag").textContent =
      document.getElementById("edit-diag").value;

    document.getElementById("disp-eva").textContent =
      document.getElementById("edit-eva").value;

    document.getElementById("disp-activity").textContent =
      document.getElementById("edit-activity").value;

    document.getElementById("disp-status").textContent =
      document.getElementById("edit-status").value;

    document.getElementById("sidebarPatientName").textContent =
      document.getElementById("edit-name").value;

    formBox.classList.add("hidden");
    displayBox.classList.remove("hidden");
  });

  // =========================================
  // SLIDERS
  // =========================================
  const sliders = document.querySelectorAll(".prog-slider");

  sliders.forEach(slider => {

    slider.addEventListener("input", () => {

      const target = slider.dataset.target;
      const value = slider.value;

      document.getElementById(`bar-${target}`).style.width = `${value}%`;
      document.getElementById(`val-${target}`).textContent = `${value}%`;

      if (target === "movilidad") {
        document.getElementById("kpiMobility").textContent = `${value}%`;
      }

      if (target === "fuerza") {
        document.getElementById("kpiStrength").textContent = `${value}%`;
      }
    });
  });

  // =========================================
  // OBSERVACIONES
  // =========================================
  const saveObsBtn = document.getElementById("saveObsBtn");
  const clearObsBtn = document.getElementById("clearObsBtn");
  const saveIndicator = document.getElementById("saveIndicator");
  const lastSaved = document.getElementById("lastSaved");
  const obsTextarea = document.getElementById("obsTextarea");

  saveObsBtn.addEventListener("click", () => {

    const now = new Date();

    lastSaved.textContent =
      now.toLocaleTimeString("es-CO");

    saveIndicator.classList.add("visible");

    setTimeout(() => {
      saveIndicator.classList.remove("visible");
    }, 2000);

    localStorage.setItem("observaciones", obsTextarea.value);
  });

  clearObsBtn.addEventListener("click", () => {
    obsTextarea.value = "";
  });

  const savedObs = localStorage.getItem("observaciones");

  if (savedObs) {
    obsTextarea.value = savedObs;
  }

  // =========================================
  // EJERCICIOS
  // =========================================
  const exerciseData = [
    {
      name: "Puente lumbar",
      series: 3,
      reps: 12,
      status: "activo"
    },
    {
      name: "Bird Dog",
      series: 4,
      reps: 10,
      status: "completado"
    },
    {
      name: "Plancha isométrica",
      series: 3,
      reps: 30,
      status: "pendiente"
    }
  ];

  const tbody = document.getElementById("exerciseTbody");

  function renderExercises() {

    tbody.innerHTML = "";

    exerciseData.forEach((exercise, index) => {

      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${index + 1}</td>

        <td class="ex-name-cell">
          <input type="text" value="${exercise.name}">
        </td>

        <td>
          <input type="number"
                 class="ex-num-input"
                 value="${exercise.series}">
        </td>

        <td>
          <input type="number"
                 class="ex-num-input"
                 value="${exercise.reps}">
        </td>

        <td>
          <span class="badge-status ${exercise.status}">
            ${exercise.status}
          </span>
        </td>

        <td>
          <button class="btn-delete-ex">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      `;

      row.querySelector(".btn-delete-ex")
        .addEventListener("click", () => {

          exerciseData.splice(index, 1);
          renderExercises();
        });

      tbody.appendChild(row);
    });
  }

  renderExercises();

  // =========================================
  // MODAL EJERCICIO
  // =========================================
  const exerciseModal = document.getElementById("exerciseModal");

  document.getElementById("addExerciseBtn")
    .addEventListener("click", () => {

      exerciseModal.classList.remove("hidden");
    });

  document.getElementById("closeExerciseModal")
    .addEventListener("click", () => {

      exerciseModal.classList.add("hidden");
    });

  document.getElementById("cancelExerciseBtn")
    .addEventListener("click", () => {

      exerciseModal.classList.add("hidden");
    });

  document.getElementById("saveExerciseBtn")
    .addEventListener("click", () => {

      const name = document.getElementById("newExName").value;

      const series = document.getElementById("newExSeries").value;

      const reps = document.getElementById("newExReps").value;

      const status = document.getElementById("newExStatus").value;

      if (name.trim() === "") {
        alert("Ingrese un ejercicio");
        return;
      }

      exerciseData.push({
        name,
        series,
        reps,
        status
      });

      renderExercises();

      exerciseModal.classList.add("hidden");
    });

  // =========================================
  // GRÁFICA EVA
  // =========================================
  const evaCtx = document.getElementById("chartEVA");

  const evaChart = new Chart(evaCtx, {

    type: "line",

    data: {
      labels: ["S1", "S2", "S3", "S4", "S5", "S6"],

      datasets: [{
        label: "Dolor EVA",

        data: [8, 7, 7, 6, 5, 4],

        borderColor: "#00c3ff",

        backgroundColor: "rgba(0,195,255,0.2)",

        tension: 0.4,

        fill: true
      }]
    },

    options: {
      responsive: true,

      maintainAspectRatio: false,

      plugins: {
        legend: {
          labels: {
            color: "#ffffff"
          }
        }
      },

      scales: {
        y: {
          ticks: {
            color: "#ffffff"
          }
        },

        x: {
          ticks: {
            color: "#ffffff"
          }
        }
      }
    }
  });

  // =========================================
  // AGREGAR EVA
  // =========================================
  const evaModal = document.getElementById("evaModal");

  document.getElementById("addEvaBtn")
    .addEventListener("click", () => {

      evaModal.classList.remove("hidden");
    });

  document.getElementById("closeEvaModal")
    .addEventListener("click", () => {

      evaModal.classList.add("hidden");
    });

  document.getElementById("cancelEvaBtn")
    .addEventListener("click", () => {

      evaModal.classList.add("hidden");
    });

  document.getElementById("saveEvaBtn")
    .addEventListener("click", () => {

      const label = document.getElementById("newEvaLabel").value;

      const value = document.getElementById("newEvaValue").value;

      if (label.trim() === "") {
        alert("Ingrese una etiqueta");
        return;
      }

      evaChart.data.labels.push(label);
      evaChart.data.datasets[0].data.push(value);

      evaChart.update();

      document.getElementById("kpiEVA").textContent = value;

      evaModal.classList.add("hidden");
    });

  // =========================================
  // GRÁFICA FUERZA
  // =========================================
  new Chart(document.getElementById("chartStrength"), {

    type: "bar",

    data: {

      labels: [
        "Lumbar",
        "Core",
        "Glúteos",
        "Isquios"
      ],

      datasets: [{
        data: [70, 82, 65, 58],
        backgroundColor: [
          "#00c3ff",
          "#00e5a0",
          "#3b82f6",
          "#a78bfa"
        ]
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false
        }
      },

      scales: {
        y: {
          ticks: { color: "#fff" }
        },
        x: {
          ticks: { color: "#fff" }
        }
      }
    }
  });

  // =========================================
  // GRÁFICA SEMANAL
  // =========================================
  new Chart(document.getElementById("chartWeekly"), {

    type: "radar",

    data: {

      labels: [
        "Dolor",
        "Movilidad",
        "Fuerza",
        "Postura",
        "Balance"
      ],

      datasets: [{
        label: "Progreso",

        data: [75, 72, 68, 60, 55],

        borderColor: "#00c3ff",

        backgroundColor: "rgba(0,195,255,0.2)"
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          labels: {
            color: "#fff"
          }
        }
      },

      scales: {
        r: {
          pointLabels: {
            color: "#fff"
          },

          ticks: {
            color: "#fff",
            backdropColor: "transparent"
          },

          grid: {
            color: "rgba(255,255,255,0.1)"
          }
        }
      }
    }
  });

  // =========================================
  // GRÁFICA MOVILIDAD
  // =========================================
  new Chart(document.getElementById("chartMobility"), {

    type: "doughnut",

    data: {

      labels: [
        "Cervical",
        "Lumbar"
      ],

      datasets: [{
        data: [80, 65],

        backgroundColor: [
          "#00c3ff",
          "#3b82f6"
        ]
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          labels: {
            color: "#fff"
          }
        }
      }
    }
  });

  // =========================================
  // EXPORTAR
  // =========================================
  document.getElementById("exportBtn")
    .addEventListener("click", () => {

      alert("Exportación simulada correctamente");
    });

  // =========================================
  // IMPRIMIR
  // =========================================
  document.getElementById("printBtn")
    .addEventListener("click", () => {

      window.print();
    });

});