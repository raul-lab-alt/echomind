document.addEventListener('DOMContentLoaded', () => {
  // Landing Page Scroll Animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .price-card, .hero h1, .hero p').forEach(el => {
    // Only if it doesn't already have styles
    if (!el.style.transition) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(el);
    }
  });

  // Demo Page Logic
  const micBtn = document.querySelector('.mic-btn');
  if (micBtn) {
    initDemo(micBtn);
    // Init checkbox interactions
    const todoList = document.querySelector('.todo-list');
    if (todoList) {
      todoList.addEventListener('click', (e) => {
        if (e.target.closest('.custom-checkbox')) {
          const box = e.target.closest('.custom-checkbox');
          box.classList.toggle('checked');
          const text = box.nextElementSibling;
          if (box.classList.contains('checked')) {
            text.style.textDecoration = 'line-through';
            text.style.opacity = '0.5';
          } else {
            text.style.textDecoration = 'none';
            text.style.opacity = '1';
          }
        }
      });
    }

    // Init Calendar Interactions
    const calendarGrid = document.querySelector('.calendar-grid');
    if (calendarGrid) {
      calendarGrid.addEventListener('click', (e) => {
        const day = e.target;
        if (day.classList.contains('cal-day')) {
          // Toggle states: Normal -> Energy -> Burnout -> Normal
          if (day.classList.contains('energy')) {
            day.classList.remove('energy');
            day.classList.add('burnout');
          } else if (day.classList.contains('burnout')) {
            day.classList.remove('burnout');
          } else {
            day.classList.add('energy');
          }
        }
      });
    }
  }
});

function initDemo(micBtn) {
  const visualizerIcon = document.querySelector('.visualizer-circle i');
  const visualizerCircle = document.querySelector('.visualizer-circle');
  const insightsContainer = document.getElementById('insights-feed');
  const todoContainer = document.getElementById('todo-container');
  const statusText = document.getElementById('rec-status');
  const barAnxiety = document.getElementById('bar-anxiety');
  const valAnxiety = document.getElementById('val-anxiety');
  const barCreativity = document.getElementById('bar-creativity');
  const valCreativity = document.getElementById('val-creativity');

  let isRecording = false;
  let recordingInterval;

  micBtn.addEventListener('click', () => {
    isRecording = !isRecording;

    if (isRecording) {
      startSimulation();
    } else {
      stopSimulation();
    }
  });

  function startSimulation() {
    micBtn.innerHTML = '<i class="fas fa-stop"></i>';
    micBtn.style.background = '#ff4444';
    micBtn.style.borderColor = '#ff4444';
    micBtn.style.animation = 'pulse-glow 1s infinite';
    statusText.innerText = "Receiving Neural Stream";
    statusText.style.color = '#ff4444';

    visualizerCircle.style.animation = 'pulse-glow 0.5s infinite alternate';
    visualizerIcon.style.color = '#00f3ff';

    // Elements for telemetry
    const alphaVal = document.getElementById('val-alpha');
    const betaVal = document.getElementById('val-beta');
    const cohVal = document.getElementById('val-coherence');

    recordingInterval = setInterval(() => {
      // Update emotions
      const anx = Math.floor(Math.random() * 80) + 10;
      const crea = Math.floor(Math.random() * 90) + 10;

      if (barAnxiety) {
        barAnxiety.style.width = `${anx}%`;
        valAnxiety.innerText = `${anx}%`;
      }

      if (barCreativity) {
        barCreativity.style.width = `${crea}%`;
        valCreativity.innerText = `${crea}%`;
      }

      // Update Telemetry
      if (alphaVal) alphaVal.innerText = (Math.random() * 4 + 8).toFixed(1) + ' Hz';
      if (betaVal) betaVal.innerText = (Math.random() * 10 + 12).toFixed(1) + ' Hz';
      if (cohVal) cohVal.innerText = Math.floor(Math.random() * 15 + 80) + '%';

      // Random triggers
      const rand = Math.random();
      if (rand > 0.6) addMockInsight();
      if (rand > 0.85) addMockTodo();

    }, 800);
  }

  function stopSimulation() {
    clearInterval(recordingInterval);
    micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    micBtn.style.background = '';
    micBtn.style.borderColor = '';
    micBtn.style.animation = 'none';
    statusText.innerText = "Processing Complete";
    statusText.style.color = 'var(--accent-success)';

    visualizerCircle.style.animation = 'none';
    visualizerIcon.style.color = 'rgba(255,255,255,0.8)';

    setTimeout(() => {
      statusText.innerText = "Ready to Listen";
      statusText.style.color = 'var(--text-main)';
    }, 3000);
  }

  function addMockInsight() {
    if (!insightsContainer) return;
    const insights = [
      { text: "Detected hint of hesitation.", type: "warning", time: "Now" },
      { text: "Beta waves spiking (Deep Focus).", type: "success", time: "Now" },
      { text: "Keyword 'Project Alpha' tagged.", type: "info", time: "1m ago" },
      { text: "Cortisol levels indicating stress.", type: "danger", time: "Now" },
      { text: "Memory recalled: Meeting info.", type: "success", time: "Now" },
      { text: "Suggestion: Breathe deeply.", type: "info", time: "2m ago" }
    ];
    const item = insights[Math.floor(Math.random() * insights.length)];

    const div = document.createElement('div');
    div.className = 'insight-item glass-panel';
    div.style.padding = '10px';
    div.style.marginBottom = '10px';
    div.style.borderLeft = `3px solid ${getColor(item.type)}`;
    div.style.fontSize = '0.85rem';

    // Simulating a real timestamp
    const now = new Date();
    const timeString = now.getHours() + ":" + String(now.getMinutes()).padStart(2, '0');

    div.innerHTML = `
            <div style="display:flex; justify-content:space-between; color: var(--text-muted); font-size: 0.7rem; margin-bottom: 4px;">
                <span>${item.type.toUpperCase()}</span>
                <span>${timeString}</span>
            </div>
            ${item.text}
        `;

    insightsContainer.prepend(div);
    if (insightsContainer.children.length > 5) insightsContainer.lastElementChild.remove();
  }

  function addMockTodo() {
    if (!todoContainer) return;
    const tasks = [
      { txt: "Schedule meeting", tag: "Work" },
      { txt: "Buy supplements", tag: "Health" },
      { txt: "Review Q4 logs", tag: "Work" },
      { txt: "Email Sarah", tag: "Urgent" },
      { txt: "Meditation session", tag: "Mind" },
      { txt: "Market research", tag: "Work" }
    ];
    const task = tasks[Math.floor(Math.random() * tasks.length)];

    const div = document.createElement('div');
    div.className = 'todo-item';
    div.style.animation = 'float 0.5s ease-out';

    let tagColor = 'var(--text-muted)';
    if (task.tag === 'Work') tagColor = 'var(--primary-neon)';
    if (task.tag === 'Urgent') tagColor = '#ff4444';
    if (task.tag === 'Health') tagColor = 'var(--accent-success)';

    div.innerHTML = `
            <div class="custom-checkbox"></div>
            <div style="flex: 1;">
                <span class="todo-text">${task.txt}</span>
                <div style="font-size: 0.7rem; color: ${tagColor}; margin-top: 2px;">${task.tag}</div>
            </div>
        `;

    todoContainer.prepend(div);
    if (todoContainer.children.length > 5) todoContainer.lastElementChild.remove();
  }

  function getColor(type) {
    if (type === 'danger') return '#ff4444';
    if (type === 'success') return '#00ff9d';
    if (type === 'warning') return '#ffbf00';
    return '#00f3ff';
  }
}
