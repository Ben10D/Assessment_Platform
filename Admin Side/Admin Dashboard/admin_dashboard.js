function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');

  document.querySelectorAll('.sidebar ul li').forEach(li => {
    li.classList.remove('active');
  });

  event.target.classList.add('active');
}

/* Chart */
const ctx = document.getElementById('activeUsersChart').getContext('2d');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
    datasets: [{
      label: 'Active Users',
      data: [120, 190, 170, 220, 260],
      borderWidth: 3,
      fill: true,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    }
  }
});
