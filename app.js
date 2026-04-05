// AI Portfolio Guardian - Main JavaScript Application

// DOM Elements
const portfolioChart = document.getElementById('portfolioChart');

// Sample portfolio data
const portfolioData = {
    labels: ['Bitcoin', 'Ethereum', 'Cardano', 'Solana', 'Polkadot', 'Other'],
    datasets: [{
        data: [45, 25, 15, 8, 5, 2],
        backgroundColor: [
            '#F7931A',
            '#627EEA',
            '#0033AD',
            '#00CAE7',
            '#E6007A',
            '#8A8A8A'
        ],
        borderWidth: 0
    }]
};

// Initialize chart
const ctx = portfolioChart.getContext('2d');
const chart = new Chart(ctx, {
    type: 'pie',
    data: portfolioData,
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#fff',
                    font: {
                        size: 12
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `${context.label}: ${context.parsed}%`;
                    }
                }
            }
        }
    }
});

// Simulate AI analysis
function simulateAIAnalysis() {
    console.log('AI analysis running...');
    
    // In a real application, this would connect to an AI API
    // and return portfolio optimization recommendations
    
    const recommendations = [
        {
            asset: 'Bitcoin',
            current: 45,
            target: 40,
            action: 'sell'
        },
        {
            asset: 'Ethereum',
            current: 25,
            target: 30,
            action: 'buy'
        },
        {
            asset: 'Cardano',
            current: 15,
            target: 20,
            action: 'buy'
        }
    ];
    
    console.log('AI Recommendations:', recommendations);
    
    // Update UI with recommendations
    updateRecommendations(recommendations);
}

// Update recommendations in the UI
function updateRecommendations(recommendations) {
    const recommendationsContainer = document.querySelector('.recommendations');
    
    recommendationsContainer.innerHTML = '';
    
    recommendations.forEach(rec => {
        const recElement = document.createElement('div');
        recElement.className = 'recommendation';
        recElement.innerHTML = `
            <h3>${rec.asset}</h3>
            <p>Current: ${rec.current}% | Target: ${rec.target}%</p>
            <p class="action">${rec.action.charAt(0).toUpperCase() + rec.action.slice(1)} ${Math.abs(rec.current - rec.target)}% to rebalance</p>
        `;
        recommendationsContainer.appendChild(recElement);
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('AI Portfolio Guardian initialized');
    
    // Simulate AI analysis on load
    simulateAIAnalysis();
    
    // Simulate periodic updates
    setInterval(simulateAIAnalysis, 30000); // Update every 30 seconds
});

// Function to simulate portfolio rebalancing
function rebalancePortfolio() {
    console.log('Rebalancing portfolio...');
    // In a real application, this would execute trades
    alert('Portfolio rebalancing initiated! Check your transactions.');
}

// Add event listeners to buttons (if any)
document.addEventListener('click', function(e) {
    if (e.target.id === 'rebalanceBtn') {
        rebalancePortfolio();
    }
});

// Mock data for demonstration
const mockPortfolioData = {
    totalValue: 42567.89,
    change24h: 2.34,
    riskLevel: 'Moderate',
    assets: [
        { name: 'Bitcoin', value: 19155.55, percentage: 45 },
        { name: 'Ethereum', value: 10641.97, percentage: 25 },
        { name: 'Cardano', value: 6385.18, percentage: 15 },
        { name: 'Solana', value: 3404.63, percentage: 8 },
        { name: 'Polkadot', value: 2128.39, percentage: 5 },
        { name: 'Other', value: 847.17, percentage: 2 }
    ]
};

// Display mock portfolio data
function displayPortfolioData() {
    const totalValueElement = document.querySelector('.summary-cards .card:nth-child(1) p');
    const change24hElement = document.querySelector('.summary-cards .card:nth-child(2) p');
    const riskLevelElement = document.querySelector('.summary-cards .card:nth-child(3) p');
    
    totalValueElement.textContent = `$${mockPortfolioData.totalValue.toLocaleString()}`;
    change24hElement.textContent = `${mockPortfolioData.change24h > 0 ? '+' : ''}${mockPortfolioData.change24h}%`;
    change24hElement.className = mockPortfolioData.change24h >= 0 ? 'positive' : 'negative';
    riskLevelElement.textContent = mockPortfolioData.riskLevel;
}

// Initialize with mock data
displayPortfolioData();