'use strict';

const frequencyLinks = document.querySelectorAll('.frequency__link');
const dailyEl = document.querySelector('#daily .frequency__link');
let activeTimeframe = 'daily';
dailyEl.classList.add('active');
let fetchedData = [];
const labels = {
  daily: 'Yesterday',
  weekly: 'Last Week',
  monthly: 'Last Month',
};

// Switching between different frequencies
for (const x of frequencyLinks) {
  x.addEventListener('click', function (e) {
    e.preventDefault();

    frequencyLinks.forEach(link => {
      link.classList.remove('active');
    });
    e.target.classList.add('active');
    activeTimeframe = e.target.textContent.toLowerCase().trim();
    populateCard(fetchedData);
  });
}

//populating the card data
function populateCard(arr) {
  for (const x of arr) {
    const { title, timeframes } = x;
    const { current, previous } = timeframes[activeTimeframe];
    const workingTitle = `${title.toLowerCase().trim().replace(' ', '')}`;

    const currentEl = document.getElementById(`${workingTitle}Hours`);
    const previousEl = document.getElementById(`${workingTitle}Previous`);

    if (!currentEl || !previousEl) continue;

    currentEl.textContent = `${current}${current > 1 ? 'hrs' : 'hr'}`;
    previousEl.textContent = `${labels[activeTimeframe] || 'Previous'} - ${previous}${previous > 1 ? 'hrs' : 'hr'}`;
  }
}

//Fetching the data
fetch('/data.json')
  .then(response => {
    if (!response.ok) return console.log('Something went wrong');
    return response.json();
  })
  .then(data => {
    fetchedData = data;
    populateCard(fetchedData);
  });
