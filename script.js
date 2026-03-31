// Coffee chain market share data
const marketData = {
    chains: [],
    stockData: {},
    news: []
};

let chart = null;
const API_URL = 'http://localhost:8080/market-share';

// Brand colors for each coffee chain
const brandColors = {
    'Starbucks': '#00704A',                    // Starbucks Green
    'The Coffee Bean & Tea Leaf': '#7B2CBF',   // Purple
    'Costa Coffee': '#A6553D',                 // Costa Brown
    'Ya Kun Kaya Toast': '#D4A574',            // Warm Tan
    'Toast Box': '#C4935F',                    // Toast Brown
    'Luckin Coffee': '#2563EB',                // Blue
    'Others': '#999999'                        // Gray
};


// Initialize timestamp
function updateTimestamp() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('timestamp').textContent = `${hours}:${minutes}:${seconds}`;
}

// Fetch market data from API
async function fetchMarketData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        marketData.chains = data.chains;
        marketData.stockData = data.stockData || {};
        marketData.news = data.news || [];
        updateTimestamp();
        populateTable();
        populateStockTable();
        populateNewsList();
        updateChart();
    } catch (error) {
        console.error('Failed to fetch market data:', error);
    }
}

// Populate table with market data
function populateTable() {
    const tbody = document.getElementById('dataTable');
    tbody.innerHTML = '';

    marketData.chains.forEach(chain => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${chain.name}</strong></td>
            <td>${chain.marketShare.toFixed(1)}%</td>
            <td>${chain.outlets || 'N/A'}</td>
            <td><small>${chain.strategy || 'Market positioning'}</small></td>
        `;
        tbody.appendChild(row);
    });
}

// Populate stock data table
function populateStockTable() {
    const tbody = document.getElementById('stockTable');
    tbody.innerHTML = '';

    const stockMapping = {
        'SBUX': 'Starbucks',
        'JDPF': 'JDE Peets (Coffee Bean)',
        'KO': 'Coca-Cola (Costa)',
        'NSRGY': 'Nestlé',
        'LKNCY': 'Luckin Coffee',
        'BABA': 'Alibaba'
    };

    console.log('Stock Data:', marketData.stockData);

    if (!marketData.stockData || Object.keys(marketData.stockData).length === 0) {
        // Show placeholder if no data
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="5" style="text-align: center; color: #999;">Loading stock data...</td>`;
        tbody.appendChild(row);
        return;
    }

    Object.entries(marketData.stockData).forEach(([ticker, data]) => {
        const row = document.createElement('tr');
        const changeClass = parseFloat(data.change) >= 0 ? 'positive' : 'negative';
        const changeSymbol = parseFloat(data.change) >= 0 ? '▲' : '▼';

        row.innerHTML = `
            <td>${stockMapping[ticker] || data.name}</td>
            <td><strong>${ticker}</strong></td>
            <td>$${data.price.toFixed(2)}</td>
            <td class="${changeClass}">${changeSymbol} ${data.change}</td>
            <td>${data.volume}</td>
        `;
        tbody.appendChild(row);
    });
}

// Populate news list
function populateNewsList() {
    const newsList = document.getElementById('newsList');
    newsList.innerHTML = '';

    if (!marketData.news || marketData.news.length === 0) {
        newsList.innerHTML = '<p style="text-align: center; color: #999;">Loading news...</p>';
        return;
    }

    marketData.news.forEach(article => {
        const newsDiv = document.createElement('div');
        newsDiv.className = 'news-item';

        const dateStr = new Date(article.date).toLocaleDateString('en-SG', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        newsDiv.innerHTML = `
            <a href="${article.link}" target="_blank" rel="noopener noreferrer">${article.title}</a>
            <div class="news-meta">
                <span>${article.source}</span>
                <span>${dateStr}</span>
            </div>
        `;
        newsList.appendChild(newsDiv);
    });
}

// Initialize chart
function initChart() {
    const ctx = document.getElementById('marketChart').getContext('2d');

    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: marketData.chains.map(c => c.name),
            datasets: [{
                data: marketData.chains.map(c => c.marketShare),
                backgroundColor: marketData.chains.map(c => brandColors[c.name] || '#999999'),
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        font: { size: 12 },
                        padding: 15,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed.toFixed(1) + '%';
                        }
                    }
                }
            }
        }
    });
}

// Update chart with new data
function updateChart() {
    if (chart && marketData.chains.length > 0) {
        chart.data.labels = marketData.chains.map(c => c.name);
        chart.data.datasets[0].data = marketData.chains.map(c => c.marketShare);
        chart.data.datasets[0].backgroundColor = marketData.chains.map(c => brandColors[c.name] || '#999999');
        chart.update();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateTimestamp();

    // Fetch data immediately on load
    fetchMarketData().then(() => {
        initChart();
    });

    // Update timestamp every second
    setInterval(updateTimestamp, 1000);

    // Fetch market data every 2 seconds
    setInterval(fetchMarketData, 2000);
});
