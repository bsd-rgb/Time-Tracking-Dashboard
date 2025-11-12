'use strict';
const labels = {
  daily: 'Yesterday',
  weekly: 'Last Week',
  monthly: 'Last Month',
};
let dashboardData = [];
let frequencyLinks = document.querySelectorAll('.frequency__link');
let activeFreqState = 'daily';

//Click event to switch between frequency states
for (const frequncy of frequencyLinks) {
  frequncy.addEventListener('click', function (e) {
    e.preventDefault();

    frequencyLinks.forEach(link => {
      link.classList.remove('active');
    });
    e.target.classList.add('active');
    activeFreqState = e.target.textContent.toLowerCase().trim();
    console.log(activeFreqState);
    populateDashboard(dashboardData);
  });
}

// Populates the data
function populateDashboard(data) {
  for (const obj of data) {
    const { title, timeframes } = obj;
    const { current, previous } = timeframes[activeFreqState];
    const workingTitle = title.toLowerCase().trim().replace(/\s+/g, '');

    console.log(workingTitle, timeframes, current, previous);
    const currentEl = document.getElementById(`${workingTitle}Hours`);
    const previousEl = document.getElementById(`${workingTitle}Previous`);

    if (!currentEl || !previousEl) continue;

    currentEl.textContent = `${current}${current > 1 ? 'hrs' : 'hr'}`;
    previousEl.textContent = `${labels[activeFreqState] || 'Previous'} - ${previous}${previous > 1 ? 'hrs' : 'hr'}`;
  }
}

// Fetch
fetch('data.json')
  .then(response => {
    if (!response.ok) return console.log('Something went wrong. Contact admin');
    return response.json();
  })
  .then(data => {
    dashboardData = data;
    populateDashboard(dashboardData);
  });
