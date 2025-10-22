const ctx = document.getElementById('energyChart').getContext('2d');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
    datasets: [{
      label: '能源使用量 (kWh)',
      data: [3200,3100,3000,2950,2900,2800,2700,2680,2650,2600,2580,2550],
      borderColor: '#0aa05a',
      backgroundColor: 'rgba(10,160,90,0.2)',
      tension:0.3,
      fill:true,
      pointRadius:4,
      pointHoverRadius:6
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: false, grid: { color: '#e6f3ea' } }, x: { grid: { display: false } } }
  }
});