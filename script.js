// Earnings Calendar Application
class EarningsCalendar {
    constructor() {
        this.earnings = [];
        this.filteredEarnings = [];
        this.currentView = 'list';
        this.currentMonth = new Date();
        this.init();
    }

    init() {
        this.loadMockData();
        this.setupEventListeners();
        this.render();
    }

    // Mock data - In production, this would come from an API
    loadMockData() {
        const today = new Date();
        this.earnings = [
            {
                symbol: 'AAPL',
                companyName: 'Apple Inc.',
                date: this.addDays(today, 1),
                time: 'After Market',
                marketCap: 2800000000000,
                estimatedEPS: 1.98,
                previousEPS: 1.88,
                estimatedRevenue: 119.5,
                previousRevenue: 117.2,
                analystRating: 'Buy',
                surpriseHistory: ['+5.2%', '+3.1%', '+2.8%', '+4.5%']
            },
            {
                symbol: 'MSFT',
                companyName: 'Microsoft Corporation',
                date: this.addDays(today, 2),
                time: 'After Market',
                marketCap: 2700000000000,
                estimatedEPS: 2.65,
                previousEPS: 2.48,
                estimatedRevenue: 56.2,
                previousRevenue: 52.9,
                analystRating: 'Strong Buy',
                surpriseHistory: ['+3.2%', '+4.1%', '+1.8%', '+2.5%']
            },
            {
                symbol: 'GOOGL',
                companyName: 'Alphabet Inc.',
                date: this.addDays(today, 3),
                time: 'After Market',
                marketCap: 1700000000000,
                estimatedEPS: 1.65,
                previousEPS: 1.55,
                estimatedRevenue: 72.8,
                previousRevenue: 69.7,
                analystRating: 'Buy',
                surpriseHistory: ['+2.2%', '-1.1%', '+3.8%', '+2.5%']
            },
            {
                symbol: 'AMZN',
                companyName: 'Amazon.com Inc.',
                date: this.addDays(today, 5),
                time: 'After Market',
                marketCap: 1600000000000,
                estimatedEPS: 0.78,
                previousEPS: 0.65,
                estimatedRevenue: 143.2,
                previousRevenue: 127.4,
                analystRating: 'Buy',
                surpriseHistory: ['+8.2%', '+5.1%', '+3.8%', '+6.5%']
            },
            {
                symbol: 'META',
                companyName: 'Meta Platforms Inc.',
                date: this.addDays(today, 7),
                time: 'After Market',
                marketCap: 900000000000,
                estimatedEPS: 3.85,
                previousEPS: 3.24,
                estimatedRevenue: 34.5,
                previousRevenue: 32.2,
                analystRating: 'Buy',
                surpriseHistory: ['+4.2%', '+2.1%', '-1.8%', '+3.5%']
            },
            {
                symbol: 'NVDA',
                companyName: 'NVIDIA Corporation',
                date: this.addDays(today, 8),
                time: 'After Market',
                marketCap: 1100000000000,
                estimatedEPS: 0.92,
                previousEPS: 0.68,
                estimatedRevenue: 24.5,
                previousRevenue: 18.1,
                analystRating: 'Strong Buy',
                surpriseHistory: ['+12.2%', '+8.1%', '+5.8%', '+9.5%']
            },
            {
                symbol: 'TSLA',
                companyName: 'Tesla Inc.',
                date: this.addDays(today, 10),
                time: 'After Market',
                marketCap: 800000000000,
                estimatedEPS: 0.85,
                previousEPS: 0.72,
                estimatedRevenue: 25.2,
                previousRevenue: 21.5,
                analystRating: 'Hold',
                surpriseHistory: ['-2.2%', '+1.1%', '-3.8%', '+0.5%']
            },
            {
                symbol: 'JPM',
                companyName: 'JPMorgan Chase & Co.',
                date: this.addDays(today, 12),
                time: 'Before Market',
                marketCap: 450000000000,
                estimatedEPS: 3.12,
                previousEPS: 3.78,
                estimatedRevenue: 38.9,
                previousRevenue: 40.1,
                analystRating: 'Buy',
                surpriseHistory: ['+3.2%', '+5.1%', '+2.8%', '+4.5%']
            },
            {
                symbol: 'V',
                companyName: 'Visa Inc.',
                date: this.addDays(today, 14),
                time: 'After Market',
                marketCap: 480000000000,
                estimatedEPS: 2.15,
                previousEPS: 1.98,
                estimatedRevenue: 8.4,
                previousRevenue: 7.8,
                analystRating: 'Buy',
                surpriseHistory: ['+2.2%', '+3.1%', '+1.8%', '+2.5%']
            },
            {
                symbol: 'WMT',
                companyName: 'Walmart Inc.',
                date: this.addDays(today, 15),
                time: 'Before Market',
                marketCap: 420000000000,
                estimatedEPS: 1.52,
                previousEPS: 1.45,
                estimatedRevenue: 159.8,
                previousRevenue: 152.3,
                analystRating: 'Buy',
                surpriseHistory: ['+1.2%', '+2.1%', '+0.8%', '+1.5%']
            }
        ];

        this.filteredEarnings = [...this.earnings];
    }

    addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    setupEventListeners() {
        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchView(e.target.dataset.view);
            });
        });

        // Filters
        document.getElementById('dateFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('marketCapFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('searchInput').addEventListener('input', () => this.applyFilters());

        // Calendar navigation
        document.getElementById('prevMonth').addEventListener('click', () => {
            this.currentMonth.setMonth(this.currentMonth.getMonth() - 1);
            this.renderCalendar();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            this.currentMonth.setMonth(this.currentMonth.getMonth() + 1);
            this.renderCalendar();
        });

        // Modal close
        document.querySelector('.close-btn').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('detailsModal').addEventListener('click', (e) => {
            if (e.target.id === 'detailsModal') {
                this.closeModal();
            }
        });
    }

    switchView(view) {
        this.currentView = view;
        
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        document.querySelectorAll('.view-container').forEach(container => {
            container.classList.remove('active');
        });
        
        document.getElementById(`${view}View`).classList.add('active');
        
        if (view === 'calendar') {
            this.renderCalendar();
        }
    }

    applyFilters() {
        const dateFilter = document.getElementById('dateFilter').value;
        const marketCapFilter = document.getElementById('marketCapFilter').value;
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        
        this.filteredEarnings = this.earnings.filter(earning => {
            // Date filter
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const earningDate = new Date(earning.date);
            earningDate.setHours(0, 0, 0, 0);
            
            let dateMatch = true;
            if (dateFilter === 'today') {
                dateMatch = earningDate.getTime() === today.getTime();
            } else if (dateFilter === 'week') {
                const weekFromNow = new Date(today);
                weekFromNow.setDate(weekFromNow.getDate() + 7);
                dateMatch = earningDate >= today && earningDate <= weekFromNow;
            } else if (dateFilter === 'month') {
                const monthFromNow = new Date(today);
                monthFromNow.setMonth(monthFromNow.getMonth() + 1);
                dateMatch = earningDate >= today && earningDate <= monthFromNow;
            }
            
            // Market cap filter
            let marketCapMatch = true;
            if (marketCapFilter !== 'all') {
                if (marketCapFilter === 'large') {
                    marketCapMatch = earning.marketCap > 10000000000;
                } else if (marketCapFilter === 'mid') {
                    marketCapMatch = earning.marketCap >= 2000000000 && earning.marketCap <= 10000000000;
                } else if (marketCapFilter === 'small') {
                    marketCapMatch = earning.marketCap < 2000000000;
                }
            }
            
            // Search filter
            const searchMatch = searchTerm === '' || 
                earning.symbol.toLowerCase().includes(searchTerm) ||
                earning.companyName.toLowerCase().includes(searchTerm);
            
            return dateMatch && marketCapMatch && searchMatch;
        });
        
        this.render();
    }

    render() {
        if (this.currentView === 'list') {
            this.renderList();
        } else {
            this.renderCalendar();
        }
    }

    renderList() {
        const container = document.getElementById('earningsList');
        
        if (this.filteredEarnings.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <p>No earnings reports found matching your criteria.</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.filteredEarnings.map(earning => `
            <div class="earnings-item" onclick="earningsCalendar.showDetails('${earning.symbol}')">
                <div class="earnings-header">
                    <div class="company-info">
                        <div class="symbol">${earning.symbol}</div>
                        <div class="company-name">${earning.companyName}</div>
                    </div>
                    <div class="earnings-date">
                        ${this.formatDate(earning.date)}<br>
                        <small>${earning.time}</small>
                    </div>
                </div>
                <div class="earnings-metrics">
                    <div class="metric">
                        <div class="metric-label">Est. EPS</div>
                        <div class="metric-value">$${earning.estimatedEPS.toFixed(2)}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Prev. EPS</div>
                        <div class="metric-value">$${earning.previousEPS.toFixed(2)}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Est. Revenue</div>
                        <div class="metric-value">$${earning.estimatedRevenue.toFixed(1)}B</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Analyst Rating</div>
                        <div class="metric-value ${this.getRatingClass(earning.analystRating)}">
                            ${earning.analystRating}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderCalendar() {
        const year = this.currentMonth.getFullYear();
        const month = this.currentMonth.getMonth();
        
        // Update month header
        document.getElementById('currentMonth').textContent = 
            this.currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        
        const calendarGrid = document.getElementById('calendarGrid');
        calendarGrid.innerHTML = '';
        
        // Add day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const header = document.createElement('div');
            header.className = 'calendar-day-header';
            header.style.fontWeight = 'bold';
            header.textContent = day;
            calendarGrid.appendChild(header);
        });
        
        // Add previous month's trailing days
        for (let i = firstDay - 1; i >= 0; i--) {
            const dayDiv = this.createCalendarDay(
                daysInPrevMonth - i,
                new Date(year, month - 1, daysInPrevMonth - i),
                true
            );
            calendarGrid.appendChild(dayDiv);
        }
        
        // Add current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayDiv = this.createCalendarDay(
                day,
                new Date(year, month, day),
                false
            );
            calendarGrid.appendChild(dayDiv);
        }
        
        // Add next month's leading days
        const totalCells = calendarGrid.children.length - 7; // Subtract header row
        const remainingCells = 35 - totalCells; // 5 weeks * 7 days
        for (let day = 1; day <= remainingCells; day++) {
            const dayDiv = this.createCalendarDay(
                day,
                new Date(year, month + 1, day),
                true
            );
            calendarGrid.appendChild(dayDiv);
        }
    }

    createCalendarDay(dayNumber, date, isOtherMonth) {
        const dayDiv = document.createElement('div');
        dayDiv.className = `calendar-day ${isOtherMonth ? 'other-month' : ''}`;
        
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = dayNumber;
        dayDiv.appendChild(dayHeader);
        
        // Find earnings for this day
        const dayEarnings = this.filteredEarnings.filter(earning => {
            const earningDate = new Date(earning.date);
            return earningDate.toDateString() === date.toDateString();
        });
        
        if (dayEarnings.length > 0) {
            const earningsDiv = document.createElement('div');
            earningsDiv.className = 'calendar-earnings';
            
            dayEarnings.forEach(earning => {
                const item = document.createElement('div');
                item.className = 'calendar-earnings-item';
                item.textContent = earning.symbol;
                item.onclick = () => this.showDetails(earning.symbol);
                earningsDiv.appendChild(item);
            });
            
            dayDiv.appendChild(earningsDiv);
        }
        
        return dayDiv;
    }

    showDetails(symbol) {
        const earning = this.earnings.find(e => e.symbol === symbol);
        if (!earning) return;
        
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <h2>${earning.symbol} - ${earning.companyName}</h2>
            <div style="margin-top: 20px;">
                <h3>Earnings Information</h3>
                <div class="earnings-metrics" style="margin-top: 15px;">
                    <div class="metric">
                        <div class="metric-label">Report Date</div>
                        <div class="metric-value">${this.formatDate(earning.date)}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Report Time</div>
                        <div class="metric-value">${earning.time}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Market Cap</div>
                        <div class="metric-value">$${(earning.marketCap / 1000000000).toFixed(0)}B</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Analyst Rating</div>
                        <div class="metric-value ${this.getRatingClass(earning.analystRating)}">
                            ${earning.analystRating}
                        </div>
                    </div>
                </div>
                
                <h3 style="margin-top: 25px;">Estimates vs Previous</h3>
                <div class="earnings-metrics" style="margin-top: 15px;">
                    <div class="metric">
                        <div class="metric-label">Estimated EPS</div>
                        <div class="metric-value">$${earning.estimatedEPS.toFixed(2)}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Previous EPS</div>
                        <div class="metric-value">$${earning.previousEPS.toFixed(2)}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Est. Revenue</div>
                        <div class="metric-value">$${earning.estimatedRevenue.toFixed(1)}B</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Prev. Revenue</div>
                        <div class="metric-value">$${earning.previousRevenue.toFixed(1)}B</div>
                    </div>
                </div>
                
                <h3 style="margin-top: 25px;">Recent Surprise History</h3>
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    ${earning.surpriseHistory.map(surprise => `
                        <span class="badge ${surprise.startsWith('+') ? 'beat' : 'miss'}">
                            ${surprise}
                        </span>
                    `).join('')}
                </div>
                
                <div style="margin-top: 25px; padding: 15px; background: #f3f4f6; border-radius: 8px;">
                    <strong>Expected Move:</strong> 
                    ${this.calculateExpectedMove(earning)}
                </div>
            </div>
        `;
        
        document.getElementById('detailsModal').classList.remove('hidden');
    }

    calculateExpectedMove(earning) {
        // Simple calculation based on historical surprises
        const surprises = earning.surpriseHistory.map(s => parseFloat(s.replace('%', '')));
        const avgSurprise = surprises.reduce((a, b) => a + b, 0) / surprises.length;
        const volatility = Math.abs(avgSurprise) * 1.5;
        return `±${volatility.toFixed(1)}% based on historical volatility`;
    }

    closeModal() {
        document.getElementById('detailsModal').classList.add('hidden');
    }

    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    getRatingClass(rating) {
        if (rating.includes('Strong Buy')) return 'positive';
        if (rating.includes('Buy')) return 'positive';
        if (rating.includes('Sell')) return 'negative';
        return '';
    }
}

// Initialize the application
let earningsCalendar;
document.addEventListener('DOMContentLoaded', () => {
    earningsCalendar = new EarningsCalendar();
});
