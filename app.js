// ============================================
// MINHA VIAGEM BRASIL - PWA
// ============================================

// Data Store
const Store = {
    data: {
        days: [],
        expenses: [],
        suggestions: []
    },
    
    init() {
        const saved = localStorage.getItem('minhaViagemBrasil');
        if (saved) {
            const parsed = JSON.parse(saved);
            this.data.days = parsed.days || this.createInitialDays();
            this.data.expenses = parsed.expenses || [];
        } else {
            this.data.days = this.createInitialDays();
            this.data.expenses = [];
        }
        this.data.suggestions = this.createSuggestions();
        this.save();
    },
    
    save() {
        localStorage.setItem('minhaViagemBrasil', JSON.stringify({
            days: this.data.days,
            expenses: this.data.expenses
        }));
    },
    
    get totalBudget() { return 2800; },
    
    get totalSpent() {
        return this.data.expenses.reduce((sum, e) => sum + e.amount, 0);
    },
    
    get remaining() {
        return this.totalBudget - this.totalSpent;
    },
    
    get percentage() {
        return (this.totalSpent / this.totalBudget) * 100;
    },
    
    getExpensesForDate(dateStr) {
        return this.data.expenses.filter(e => e.date === dateStr);
    },
    
    getSpentForDate(dateStr) {
        return this.getExpensesForDate(dateStr).reduce((sum, e) => sum + e.amount, 0);
    },
    
    addExpense(expense) {
        expense.id = Date.now();
        this.data.expenses.push(expense);
        this.save();
    },
    
    deleteExpense(id) {
        this.data.expenses = this.data.expenses.filter(e => e.id !== id);
        this.save();
    },
    
    toggleActivity(dayIndex, activityIndex) {
        this.data.days[dayIndex].activities[activityIndex].done = 
            !this.data.days[dayIndex].activities[activityIndex].done;
        this.save();
    },
    
    toggleDayComplete(dayIndex) {
        this.data.days[dayIndex].completed = !this.data.days[dayIndex].completed;
        this.save();
    },
    
    updateNotes(dayIndex, notes) {
        this.data.days[dayIndex].notes = notes;
        this.save();
    },
    
    getCompletedDays() {
        return this.data.days.filter(d => d.completed).length;
    },
    
    getCompletedActivities() {
        return this.data.days.flatMap(d => d.activities).filter(a => a.done).length;
    },
    
    getTotalActivities() {
        return this.data.days.flatMap(d => d.activities).length;
    },
    
    getExpensesByCategory() {
        const categories = {};
        this.data.expenses.forEach(e => {
            categories[e.category] = (categories[e.category] || 0) + e.amount;
        });
        return categories;
    },
    
    reset() {
        localStorage.removeItem('minhaViagemBrasil');
        this.init();
    },
    
    createInitialDays() {
        return [
            {
                date: "2026-05-19",
                dateStr: "19/05",
                dayOfWeek: "Terça",
                city: "Salvador",
                location: "Praia da Barra",
                transport: "Uber",
                meals: ["Lanche", "Jantar leve"],
                budget: 120,
                notes: "Hospedagem frente à Praia da Barra - R$350",
                completed: false,
                activities: [
                    { name: "Chegada no aeroporto", done: false, priority: "alta", cost: 0 },
                    { name: "Uber aeroporto → hotel", done: false, priority: "alta", cost: 60 },
                    { name: "Check-in hospedagem", done: false, priority: "alta", cost: 350 },
                    { name: "Lanche/jantar leve", done: false, priority: "media", cost: 50 }
                ]
            },
            {
                date: "2026-05-20",
                dateStr: "20/05",
                dayOfWeek: "Quarta",
                city: "Salvador → Arraial",
                location: "Casa da Prima",
                transport: "Voo + Uber",
                meals: ["Café", "Almoço", "Jantar família"],
                budget: 120,
                notes: "Voo interno já pago",
                completed: false,
                activities: [
                    { name: "Café da manhã", done: false, priority: "media", cost: 30 },
                    { name: "Uber → aeroporto", done: false, priority: "alta", cost: 50 },
                    { name: "Voo para Porto Seguro", done: false, priority: "alta", cost: 0 },
                    { name: "Transfer → Arraial", done: false, priority: "alta", cost: 80 }
                ]
            },
            {
                date: "2026-05-21",
                dateStr: "21/05",
                dayOfWeek: "Quinta",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "A pé",
                meals: ["Café casa", "PF", "Jantar casa"],
                budget: 80,
                notes: "Dia de adaptação",
                completed: false,
                activities: [
                    { name: "Praia de Arraial", done: false, priority: "alta", cost: 0 },
                    { name: "Almoço PF", done: false, priority: "media", cost: 50 },
                    { name: "Centrinho de Arraial", done: false, priority: "media", cost: 30 }
                ]
            },
            {
                date: "2026-05-22",
                dateStr: "22/05",
                dayOfWeek: "Sexta",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "A pé",
                meals: ["Café casa", "Acarajé", "Jantar casa"],
                budget: 80,
                notes: "Experimentar acarajé!",
                completed: false,
                activities: [
                    { name: "Praia Mucugê", done: false, priority: "alta", cost: 0 },
                    { name: "Acarajé na praia", done: false, priority: "media", cost: 20 },
                    { name: "Passeio centrinho", done: false, priority: "baixa", cost: 30 }
                ]
            },
            {
                date: "2026-05-23",
                dateStr: "23/05",
                dayOfWeek: "Sábado",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "Uber",
                meals: ["Café casa", "Almoço", "Jantar casa"],
                budget: 80,
                notes: "Praia Pitinga - uma das mais bonitas!",
                completed: false,
                activities: [
                    { name: "Praia Pitinga", done: false, priority: "alta", cost: 0 },
                    { name: "Almoço mercado", done: false, priority: "media", cost: 40 }
                ]
            },
            {
                date: "2026-05-24",
                dateStr: "24/05",
                dayOfWeek: "Domingo",
                city: "Coroa Vermelha",
                location: "Visita familiar",
                transport: "Uber",
                meals: ["Café casa", "Almoço típico", "Jantar"],
                budget: 100,
                notes: "Marco do descobrimento do Brasil!",
                completed: false,
                activities: [
                    { name: "Visita familiar", done: false, priority: "alta", cost: 0 },
                    { name: "Praia Coroa Vermelha", done: false, priority: "alta", cost: 0 },
                    { name: "Almoço típico", done: false, priority: "media", cost: 60 },
                    { name: "Artesanato indígena", done: false, priority: "baixa", cost: 40 }
                ]
            },
            {
                date: "2026-05-25",
                dateStr: "25/05",
                dayOfWeek: "Segunda",
                city: "Arraial d'Ajuda",
                location: "Eco Parque",
                transport: "Uber",
                meals: ["Café casa", "Almoço parque", "Jantar casa"],
                budget: 320,
                notes: "⭐ PASSEIO PREMIUM! Toboáguas e praias.",
                completed: false,
                activities: [
                    { name: "⭐ Eco Parque Arraial", done: false, priority: "alta", cost: 250 },
                    { name: "Almoço no parque", done: false, priority: "media", cost: 70 }
                ]
            },
            {
                date: "2026-05-26",
                dateStr: "26/05",
                dayOfWeek: "Terça",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "A pé",
                meals: ["Café casa", "Lanche", "Jantar casa"],
                budget: 40,
                notes: "Dia de recuperação pós-parque",
                completed: false,
                activities: [
                    { name: "Descanso", done: false, priority: "alta", cost: 0 },
                    { name: "Mercado/padaria", done: false, priority: "media", cost: 40 }
                ]
            },
            {
                date: "2026-05-27",
                dateStr: "27/05",
                dayOfWeek: "Quarta",
                city: "Trancoso",
                location: "Passeio dia",
                transport: "Uber",
                meals: ["Café casa", "Almoço Trancoso", "Jantar casa"],
                budget: 180,
                notes: "Vila histórica linda! Quadrado imperdível.",
                completed: false,
                activities: [
                    { name: "Quadrado de Trancoso", done: false, priority: "alta", cost: 0 },
                    { name: "Igreja São João", done: false, priority: "media", cost: 0 },
                    { name: "Praia dos Nativos", done: false, priority: "alta", cost: 0 },
                    { name: "Almoço típico", done: false, priority: "media", cost: 80 },
                    { name: "Uber ida/volta", done: false, priority: "alta", cost: 100 }
                ]
            },
            {
                date: "2026-05-28",
                dateStr: "28/05",
                dayOfWeek: "Quinta",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "A pé",
                meals: ["Café casa", "Almoço praia", "Jantar casa"],
                budget: 70,
                notes: "Aproveitar as praias!",
                completed: false,
                activities: [
                    { name: "Praia Parracho", done: false, priority: "media", cost: 0 },
                    { name: "Almoço praia", done: false, priority: "media", cost: 50 },
                    { name: "Pôr do sol Pitinga", done: false, priority: "baixa", cost: 20 }
                ]
            },
            {
                date: "2026-05-29",
                dateStr: "29/05",
                dayOfWeek: "Sexta",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "Uber",
                meals: ["Café casa", "PF", "Jantar casa"],
                budget: 70,
                notes: "Praia mais selvagem e tranquila",
                completed: false,
                activities: [
                    { name: "Praia Taípe", done: false, priority: "media", cost: 30 },
                    { name: "Almoço PF", done: false, priority: "media", cost: 40 }
                ]
            },
            {
                date: "2026-05-30",
                dateStr: "30/05",
                dayOfWeek: "Sábado",
                city: "Arraial d'Ajuda",
                location: "Casa da Prima",
                transport: "A pé",
                meals: ["Café casa", "Almoço praia", "Jantar especial"],
                budget: 70,
                notes: "Despedida de Arraial 💛",
                completed: false,
                activities: [
                    { name: "Último dia Arraial", done: false, priority: "alta", cost: 0 },
                    { name: "Praia favorita", done: false, priority: "media", cost: 0 },
                    { name: "Despedida família", done: false, priority: "alta", cost: 50 }
                ]
            },
            {
                date: "2026-05-31",
                dateStr: "31/05",
                dayOfWeek: "Domingo",
                city: "Eunápolis",
                location: "Casa da Tia",
                transport: "Carona/Uber",
                meals: ["Café casa", "Almoço família", "Jantar família"],
                budget: 50,
                notes: "Início período com família em Eunápolis",
                completed: false,
                activities: [
                    { name: "Viagem Arraial → Eunápolis", done: false, priority: "alta", cost: 30 },
                    { name: "Chegada casa da tia", done: false, priority: "alta", cost: 0 }
                ]
            },
            {
                date: "2026-06-01",
                dateStr: "01/06",
                dayOfWeek: "Segunda",
                city: "Eunápolis",
                location: "Casa da Tia",
                transport: "A pé",
                meals: ["Café casa", "Almoço família", "Jantar família"],
                budget: 50,
                notes: "Dia tranquilo com família",
                completed: false,
                activities: [
                    { name: "Tempo com família", done: false, priority: "alta", cost: 0 },
                    { name: "Passeio cidade", done: false, priority: "baixa", cost: 30 },
                    { name: "Mercado", done: false, priority: "media", cost: 20 }
                ]
            },
            {
                date: "2026-06-02",
                dateStr: "02/06",
                dayOfWeek: "Terça",
                city: "Eunápolis",
                location: "Casa da Tia",
                transport: "Carona",
                meals: ["Café casa", "Almoço família", "Jantar fora"],
                budget: 50,
                notes: "Ver amigos!",
                completed: false,
                activities: [
                    { name: "Encontro com amigos", done: false, priority: "alta", cost: 40 }
                ]
            },
            {
                date: "2026-06-03",
                dateStr: "03/06",
                dayOfWeek: "Quarta",
                city: "Eunápolis",
                location: "Casa da Tia",
                transport: "Carona",
                meals: ["Café casa", "Almoço família", "Jantar família"],
                budget: 50,
                notes: "Últimos dias com família",
                completed: false,
                activities: [
                    { name: "Tempo família", done: false, priority: "alta", cost: 0 },
                    { name: "Compras lembranças", done: false, priority: "media", cost: 50 }
                ]
            },
            {
                date: "2026-06-04",
                dateStr: "04/06",
                dayOfWeek: "Quinta",
                city: "Eunápolis",
                location: "Casa da Tia",
                transport: "A pé",
                meals: ["Café casa", "Almoço especial", "Jantar família"],
                budget: 50,
                notes: "Último dia em Eunápolis 💛",
                completed: false,
                activities: [
                    { name: "Despedida família", done: false, priority: "alta", cost: 0 },
                    { name: "Preparar malas", done: false, priority: "alta", cost: 0 },
                    { name: "Lanche especial", done: false, priority: "media", cost: 30 }
                ]
            },
            {
                date: "2026-06-05",
                dateStr: "05/06",
                dayOfWeek: "Sexta",
                city: "Eunápolis → Salvador",
                location: "Airbnb Salvador",
                transport: "Voo + Uber",
                meals: ["Café casa", "Lanche", "Jantar"],
                budget: 150,
                notes: "Volta para Salvador - últimos 2 dias!",
                completed: false,
                activities: [
                    { name: "Transfer aeroporto", done: false, priority: "alta", cost: 50 },
                    { name: "Voo → Salvador", done: false, priority: "alta", cost: 0 },
                    { name: "Uber → Airbnb", done: false, priority: "alta", cost: 50 },
                    { name: "Jantar leve", done: false, priority: "media", cost: 50 }
                ]
            },
            {
                date: "2026-06-06",
                dateStr: "06/06",
                dayOfWeek: "Sábado",
                city: "Salvador",
                location: "Centro Histórico",
                transport: "Uber",
                meals: ["Café", "Almoço típico", "Acarajé", "Jantar"],
                budget: 200,
                notes: "⭐ DIA TURÍSTICO COMPLETO EM SALVADOR!",
                completed: false,
                activities: [
                    { name: "⭐ Pelourinho", done: false, priority: "alta", cost: 0 },
                    { name: "⭐ Igreja Senhor do Bonfim", done: false, priority: "alta", cost: 0 },
                    { name: "Almoço Pelourinho", done: false, priority: "media", cost: 80 },
                    { name: "Uber passeios", done: false, priority: "alta", cost: 60 },
                    { name: "Acarajé tradicional", done: false, priority: "media", cost: 30 },
                    { name: "Pôr do sol Praia da Barra", done: false, priority: "media", cost: 30 }
                ]
            },
            {
                date: "2026-06-07",
                dateStr: "07/06",
                dayOfWeek: "Domingo",
                city: "Salvador",
                location: "Aeroporto",
                transport: "Uber",
                meals: ["Café especial", "Almoço despedida"],
                budget: 120,
                notes: "Último dia! Aproveitar e partir 💛🇧🇷",
                completed: false,
                activities: [
                    { name: "Café especial", done: false, priority: "media", cost: 40 },
                    { name: "Praia da Barra (manhã)", done: false, priority: "alta", cost: 0 },
                    { name: "Almoço despedida", done: false, priority: "media", cost: 60 },
                    { name: "Uber → aeroporto", done: false, priority: "alta", cost: 60 }
                ]
            }
        ];
    },
    
    createSuggestions() {
        return [
            { name: "PF (Prato Feito)", type: "comida", city: "Todas", desc: "Arroz, feijão, carne, salada. Econômico!", cost: 25, stars: 5 },
            { name: "Acarajé", type: "comida", city: "Salvador", desc: "Bolinho frito típico baiano", cost: 15, stars: 5 },
            { name: "Moqueca Baiana", type: "comida", city: "Salvador", desc: "Peixe com leite de coco e dendê", cost: 80, stars: 4 },
            { name: "Tapioca", type: "comida", city: "Todas", desc: "Crepe de mandioca, doce ou salgada", cost: 12, stars: 4 },
            { name: "Água de Coco", type: "comida", city: "Todas", desc: "Direto do coqueiro! Refrescante", cost: 8, stars: 5 },
            { name: "Padaria Local", type: "comida", city: "Todas", desc: "Pão na chapa, café, salgados", cost: 15, stars: 4 },
            { name: "Açaí", type: "comida", city: "Todas", desc: "Tigela com granola e frutas", cost: 18, stars: 4 },
            { name: "Pelourinho", type: "passeio", city: "Salvador", desc: "Centro histórico UNESCO, casarões coloridos", cost: 0, stars: 5 },
            { name: "Igreja do Bonfim", type: "passeio", city: "Salvador", desc: "Famosa pelas fitinhas coloridas", cost: 0, stars: 5 },
            { name: "Praia da Barra", type: "passeio", city: "Salvador", desc: "Farol histórico, pôr do sol lindo!", cost: 0, stars: 5 },
            { name: "Eco Parque", type: "passeio", city: "Arraial d'Ajuda", desc: "Parque aquático incrível!", cost: 250, stars: 5 },
            { name: "Praia Pitinga", type: "passeio", city: "Arraial d'Ajuda", desc: "Falésias coloridas, mar calmo", cost: 0, stars: 5 },
            { name: "Quadrado Trancoso", type: "passeio", city: "Trancoso", desc: "Praça histórica, casinhas coloridas", cost: 0, stars: 5 },
            { name: "Coroa Vermelha", type: "passeio", city: "Santa Cruz", desc: "Marco do descobrimento, artesanato", cost: 40, stars: 4 },
            { name: "Praia Mucugê", type: "passeio", city: "Arraial d'Ajuda", desc: "Praia principal, fácil acesso", cost: 0, stars: 4 }
        ];
    }
};

// ============================================
// UI Rendering
// ============================================

const UI = {
    currentPage: 'home',
    currentDayIndex: null,
    
    init() {
        this.setupTabs();
        this.render();
    },
    
    setupTabs() {
        document.querySelectorAll('.tab-item').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.currentPage = tab.dataset.page;
                this.render();
            });
        });
    },
    
    render() {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`page-${this.currentPage}`).classList.add('active');
        
        switch(this.currentPage) {
            case 'home': this.renderHome(); break;
            case 'itinerary': this.renderItinerary(); break;
            case 'expenses': this.renderExpenses(); break;
            case 'tips': this.renderTips(); break;
            case 'summary': this.renderSummary(); break;
        }
    },
    
    renderHome() {
        const nextDay = Store.data.days.find(d => !d.completed) || Store.data.days[0];
        const nextDayIndex = Store.data.days.indexOf(nextDay);
        const spent = Store.getSpentForDate(nextDay.date);
        const isOver = spent > nextDay.budget;
        
        document.getElementById('page-home').innerHTML = `
            <div class="header">
                <h1>Brasil 2026 🇧🇷</h1>
                <p>19 Mai - 07 Jun • 20 dias • €500</p>
            </div>
            
            <div class="card">
                <div class="budget-row">
                    <div>
                        <div class="budget-label">Orçamento Total</div>
                        <div class="budget-value">R$ ${Store.totalBudget.toFixed(0)}</div>
                    </div>
                    <div style="text-align: right">
                        <div class="budget-label">Restante</div>
                        <div class="budget-value ${Store.remaining >= 0 ? 'green' : 'red'}">
                            R$ ${Store.remaining.toFixed(0)}
                        </div>
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${Store.percentage > 100 ? 'over' : ''}" 
                         style="width: ${Math.min(Store.percentage, 100)}%"></div>
                </div>
                <div class="progress-text">
                    <span>R$ ${Store.totalSpent.toFixed(2)} gasto</span>
                    <span>${Store.percentage.toFixed(1)}%</span>
                </div>
            </div>
            
            <div class="card-title">📍 Próximo</div>
            <div class="day-card" onclick="UI.openDayDetail(${nextDayIndex})">
                <div class="day-header">
                    <div>
                        <div class="day-date">${nextDay.dateStr} • ${nextDay.dayOfWeek}</div>
                        <div class="day-city">${nextDay.city}</div>
                    </div>
                    ${nextDay.completed ? '<div class="day-badge">✓ Concluído</div>' : ''}
                </div>
                <div class="day-activities">
                    ${nextDay.activities.slice(0, 5).map(a => 
                        `<div class="activity-dot ${a.done ? 'done' : ''}"></div>`
                    ).join('')}
                    ${nextDay.activities.length > 5 ? `<span style="font-size:11px;color:var(--gray-500)">+${nextDay.activities.length - 5}</span>` : ''}
                </div>
                <div class="day-budget">
                    <span>🎯 Teto: R$ ${nextDay.budget}</span>
                    <span class="day-spent ${isOver ? 'over' : spent > 0 ? 'ok' : ''}">
                        ${spent > 0 ? `Gasto: R$ ${spent.toFixed(0)}` : ''}
                    </span>
                </div>
                ${isOver ? '<div class="alert">⚠️ Orçamento ultrapassado!</div>' : ''}
            </div>
            
            <div class="stats-row">
                <div class="stat-box">
                    <div class="stat-icon">✅</div>
                    <div class="stat-value">${Store.getCompletedDays()}/${Store.data.days.length}</div>
                    <div class="stat-label">Dias</div>
                </div>
                <div class="stat-box">
                    <div class="stat-icon">📋</div>
                    <div class="stat-value">${Store.getCompletedActivities()}/${Store.getTotalActivities()}</div>
                    <div class="stat-label">Atividades</div>
                </div>
                <div class="stat-box">
                    <div class="stat-icon">💳</div>
                    <div class="stat-value">${Store.data.expenses.length}</div>
                    <div class="stat-label">Gastos</div>
                </div>
            </div>
            
            <button class="btn btn-primary" onclick="UI.openAddExpense()" style="margin-top: 16px">
                ➕ Adicionar Gasto
            </button>
        `;
    },
    
    renderItinerary() {
        let html = `<h2 style="margin-bottom: 16px">📅 Roteiro</h2>`;
        
        Store.data.days.forEach((day, index) => {
            const spent = Store.getSpentForDate(day.date);
            const isOver = spent > day.budget;
            
            html += `
                <div class="day-card" onclick="UI.openDayDetail(${index})">
                    <div class="day-header">
                        <div>
                            <div class="day-date">${day.dateStr} • ${day.dayOfWeek}</div>
                            <div class="day-city">${day.city}</div>
                        </div>
                        ${day.completed ? '<div class="day-badge">✓</div>' : ''}
                    </div>
                    <div class="day-activities">
                        ${day.activities.slice(0, 5).map(a => 
                            `<div class="activity-dot ${a.done ? 'done' : ''}"></div>`
                        ).join('')}
                    </div>
                    <div class="day-budget">
                        <span>🎯 R$ ${day.budget}</span>
                        <span class="day-spent ${isOver ? 'over' : spent > 0 ? 'ok' : ''}">
                            ${spent > 0 ? `R$ ${spent.toFixed(0)}` : ''}
                        </span>
                    </div>
                </div>
            `;
        });
        
        document.getElementById('page-itinerary').innerHTML = html;
    },
    
    renderExpenses() {
        const categories = Store.getExpensesByCategory();
        const expenses = [...Store.data.expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
        
        let html = `
            <div class="card">
                <div class="budget-row">
                    <div>
                        <div class="budget-label">Total Gasto</div>
                        <div class="budget-value">R$ ${Store.totalSpent.toFixed(2)}</div>
                    </div>
                    <div style="text-align: right">
                        <div class="budget-label">Restante</div>
                        <div class="budget-value ${Store.remaining >= 0 ? 'green' : 'red'}">
                            R$ ${Store.remaining.toFixed(2)}
                        </div>
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${Store.percentage > 100 ? 'over' : ''}" 
                         style="width: ${Math.min(Store.percentage, 100)}%"></div>
                </div>
                <div class="progress-text">
                    <span>${Store.percentage.toFixed(1)}% do orçamento</span>
                </div>
            </div>
            
            <button class="btn btn-primary" onclick="UI.openAddExpense()">
                ➕ Adicionar Gasto
            </button>
        `;
        
        if (expenses.length === 0) {
            html += `
                <div class="empty-state">
                    <div class="empty-icon">💳</div>
                    <p>Nenhum gasto registrado</p>
                </div>
            `;
        } else {
            html += `<div class="card" style="margin-top: 16px">`;
            expenses.forEach(exp => {
                const dateStr = exp.date.split('-').slice(1).reverse().join('/');
                html += `
                    <div class="expense-row" onclick="UI.confirmDeleteExpense(${exp.id})">
                        <div class="expense-icon ${exp.category}">${this.getCategoryIcon(exp.category)}</div>
                        <div class="expense-info">
                            <div class="expense-desc">${exp.description}</div>
                            <div class="expense-meta">${exp.category} • ${dateStr}</div>
                        </div>
                        <div class="expense-amount">R$ ${exp.amount.toFixed(2)}</div>
                    </div>
                `;
            });
            html += `</div>`;
        }
        
        document.getElementById('page-expenses').innerHTML = html;
    },
    
    renderTips() {
        let html = `
            <h2 style="margin-bottom: 16px">💡 Dicas</h2>
            <div class="filter-row">
                <button class="filter-chip active" onclick="UI.filterTips('todos')">Todos</button>
                <button class="filter-chip" onclick="UI.filterTips('comida')">🍴 Comida</button>
                <button class="filter-chip" onclick="UI.filterTips('passeio')">📍 Passeios</button>
            </div>
        `;
        
        Store.data.suggestions.forEach(s => {
            html += `
                <div class="suggestion-card" data-type="${s.type}">
                    <div class="suggestion-header">
                        <div class="suggestion-icon">${s.type === 'comida' ? '🍴' : '📍'}</div>
                        <div style="flex:1">
                            <div class="suggestion-title">${s.name}</div>
                            <div class="suggestion-city">${s.city}</div>
                        </div>
                        <div class="suggestion-stars">${'⭐'.repeat(s.stars)}</div>
                    </div>
                    <div class="suggestion-desc">${s.desc}</div>
                    <div class="suggestion-footer">
                        <div class="suggestion-cost">
                            ${s.cost > 0 ? `~R$ ${s.cost}` : '✓ Gratuito'}
                        </div>
                        <div class="suggestion-type ${s.type}">${s.type === 'comida' ? 'Comida' : 'Passeio'}</div>
                    </div>
                </div>
            `;
        });
        
        document.getElementById('page-tips').innerHTML = html;
    },
    
    filterTips(type) {
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        event.target.classList.add('active');
        
        document.querySelectorAll('.suggestion-card').forEach(card => {
            if (type === 'todos' || card.dataset.type === type) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    },
    
    renderSummary() {
        const categories = Store.getExpensesByCategory();
        const completedDays = Store.getCompletedDays();
        const totalDays = Store.data.days.length;
        const completedAct = Store.getCompletedActivities();
        const totalAct = Store.getTotalActivities();
        
        // Calculate ring percentages
        const daysPct = (completedDays / totalDays) * 100;
        const actPct = (completedAct / totalAct) * 100;
        const budgetPct = Math.min(Store.percentage, 100);
        
        let html = `
            <div class="card">
                <div class="card-title">💰 Visão Geral</div>
                <div style="display: flex; justify-content: space-around; margin-bottom: 16px">
                    <div style="text-align: center">
                        <div style="font-size: 24px; font-weight: 700">€500</div>
                        <div style="font-size: 12px; color: var(--gray-500)">Orçamento</div>
                    </div>
                    <div style="text-align: center">
                        <div style="font-size: 24px; font-weight: 700">R$ ${Store.totalBudget}</div>
                        <div style="font-size: 12px; color: var(--gray-500)">≈ em Reais</div>
                    </div>
                </div>
                <hr style="border: none; border-top: 1px solid var(--gray-200); margin: 16px 0">
                <div class="budget-row">
                    <div>
                        <div class="budget-label">Gasto</div>
                        <div class="budget-value" style="color: var(--red)">R$ ${Store.totalSpent.toFixed(2)}</div>
                    </div>
                    <div style="text-align: right">
                        <div class="budget-label">Restante</div>
                        <div class="budget-value green">R$ ${Store.remaining.toFixed(2)}</div>
                    </div>
                </div>
                <div class="progress-bar" style="height: 20px">
                    <div class="progress-fill ${Store.percentage > 100 ? 'over' : ''}" 
                         style="width: ${Math.min(Store.percentage, 100)}%; display: flex; align-items: center; justify-content: center">
                        <span style="color: white; font-size: 12px; font-weight: 600">${Store.percentage.toFixed(1)}%</span>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-title">✅ Progresso</div>
                <div class="progress-rings">
                    ${this.renderRing(daysPct, `${completedDays}/${totalDays}`, 'Dias', 'var(--blue)')}
                    ${this.renderRing(actPct, `${completedAct}/${totalAct}`, 'Atividades', 'var(--green)')}
                    ${this.renderRing(budgetPct, `${budgetPct.toFixed(0)}%`, 'Orçamento', Store.percentage > 100 ? 'var(--red)' : 'var(--orange)')}
                </div>
            </div>
        `;
        
        // Categories breakdown
        if (Object.keys(categories).length > 0) {
            html += `<div class="card"><div class="card-title">📊 Por Categoria</div>`;
            
            Object.entries(categories).forEach(([cat, amount]) => {
                const pct = (amount / Store.totalSpent) * 100;
                html += `
                    <div class="category-row">
                        <div class="category-header">
                            <div class="expense-icon ${cat}" style="width:24px;height:24px;font-size:12px">${this.getCategoryIcon(cat)}</div>
                            <span style="flex:1">${cat}</span>
                            <span style="font-weight:600">R$ ${amount.toFixed(2)}</span>
                        </div>
                        <div class="category-bar">
                            <div class="category-fill" style="width:${pct}%;background:${this.getCategoryColor(cat)}"></div>
                        </div>
                    </div>
                `;
            });
            
            html += `</div>`;
        }
        
        // Recent expenses
        html += `<div class="card"><div class="card-title">🧾 Últimos Gastos</div>`;
        
        const recent = [...Store.data.expenses].sort((a, b) => b.id - a.id).slice(0, 5);
        if (recent.length === 0) {
            html += `<p style="color:var(--gray-500);text-align:center;padding:16px">Nenhum gasto ainda</p>`;
        } else {
            recent.forEach(exp => {
                const dateStr = exp.date.split('-').slice(1).reverse().join('/');
                html += `
                    <div class="expense-row">
                        <div class="expense-icon ${exp.category}">${this.getCategoryIcon(exp.category)}</div>
                        <div class="expense-info">
                            <div class="expense-desc">${exp.description}</div>
                            <div class="expense-meta">${exp.category} • ${dateStr}</div>
                        </div>
                        <div class="expense-amount">R$ ${exp.amount.toFixed(2)}</div>
                    </div>
                `;
            });
        }
        html += `</div>`;
        
        document.getElementById('page-summary').innerHTML = html;
    },
    
    renderRing(pct, value, label, color) {
        const circumference = 2 * Math.PI * 28;
        const offset = circumference - (pct / 100) * circumference;
        
        return `
            <div class="ring-container">
                <div class="ring">
                    <svg width="70" height="70">
                        <circle class="ring-bg" cx="35" cy="35" r="28"/>
                        <circle class="ring-fill" cx="35" cy="35" r="28" 
                                stroke="${color}"
                                stroke-dasharray="${circumference}"
                                stroke-dashoffset="${offset}"/>
                    </svg>
                    <div class="ring-value">${value}</div>
                </div>
                <div class="ring-label">${label}</div>
            </div>
        `;
    },
    
    getCategoryIcon(cat) {
        const icons = {
            'alimentacao': '🍴',
            'transporte': '🚗',
            'passeios': '🗺️',
            'hospedagem': '🏨',
            'extras': '🛍️'
        };
        return icons[cat] || '💰';
    },
    
    getCategoryColor(cat) {
        const colors = {
            'alimentacao': 'var(--orange)',
            'transporte': 'var(--blue)',
            'passeios': 'var(--green)',
            'hospedagem': 'var(--purple)',
            'extras': 'var(--pink)'
        };
        return colors[cat] || 'var(--gray-500)';
    },
    
    // ============================================
    // Modals
    // ============================================
    
    openModal(content) {
        document.getElementById('modal-body').innerHTML = content;
        document.getElementById('modal-overlay').classList.add('active');
        
        document.getElementById('modal-overlay').onclick = (e) => {
            if (e.target.id === 'modal-overlay') this.closeModal();
        };
    },
    
    closeModal() {
        document.getElementById('modal-overlay').classList.remove('active');
    },
    
    openAddExpense(preselectedDate = null) {
        const today = preselectedDate || new Date().toISOString().split('T')[0];
        
        this.openModal(`
            <div class="modal-title">➕ Novo Gasto</div>
            
            <div class="form-group">
                <label class="form-label">Valor (R$)</label>
                <input type="number" id="expense-amount" class="form-input" placeholder="0.00" step="0.01" inputmode="decimal">
            </div>
            
            <div class="form-group">
                <label class="form-label">Valores Rápidos</label>
                <div class="quick-amounts">
                    <button class="quick-amount" onclick="document.getElementById('expense-amount').value='10'">R$10</button>
                    <button class="quick-amount" onclick="document.getElementById('expense-amount').value='20'">R$20</button>
                    <button class="quick-amount" onclick="document.getElementById('expense-amount').value='50'">R$50</button>
                    <button class="quick-amount" onclick="document.getElementById('expense-amount').value='100'">R$100</button>
                </div>
            </div>
            
            <div class="form-group">
                <label class="form-label">Descrição</label>
                <input type="text" id="expense-desc" class="form-input" placeholder="Ex: Almoço PF">
            </div>
            
            <div class="form-group">
                <label class="form-label">Categoria</label>
                <select id="expense-category" class="form-select">
                    <option value="alimentacao">🍴 Alimentação</option>
                    <option value="transporte">🚗 Transporte</option>
                    <option value="passeios">🗺️ Passeios</option>
                    <option value="hospedagem">🏨 Hospedagem</option>
                    <option value="extras">🛍️ Extras</option>
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label">Data</label>
                <input type="date" id="expense-date" class="form-input" value="${today}">
            </div>
            
            <div style="display: flex; gap: 12px; margin-top: 20px">
                <button class="btn btn-secondary" onclick="UI.closeModal()" style="flex:1">Cancelar</button>
                <button class="btn btn-primary" onclick="UI.saveExpense()" style="flex:1">Salvar</button>
            </div>
        `);
        
        setTimeout(() => document.getElementById('expense-amount').focus(), 100);
    },
    
    saveExpense() {
        const amount = parseFloat(document.getElementById('expense-amount').value);
        const description = document.getElementById('expense-desc').value.trim();
        const category = document.getElementById('expense-category').value;
        const date = document.getElementById('expense-date').value;
        
        if (!amount || amount <= 0) {
            alert('Digite um valor válido');
            return;
        }
        
        if (!description) {
            alert('Digite uma descrição');
            return;
        }
        
        Store.addExpense({ amount, description, category, date });
        this.closeModal();
        this.render();
    },
    
    confirmDeleteExpense(id) {
        if (confirm('Excluir este gasto?')) {
            Store.deleteExpense(id);
            this.render();
        }
    },
    
    openDayDetail(index) {
        this.currentDayIndex = index;
        const day = Store.data.days[index];
        const spent = Store.getSpentForDate(day.date);
        const isOver = spent > day.budget;
        const remaining = day.budget - spent;
        const pct = (spent / day.budget) * 100;
        
        let activitiesHtml = day.activities.map((a, i) => `
            <div class="activity-item">
                <div class="activity-check ${a.done ? 'done' : ''}" onclick="UI.toggleActivity(${index}, ${i})">
                    ${a.done ? '✓' : ''}
                </div>
                <div class="activity-name ${a.done ? 'done' : ''}">${a.name}</div>
                ${a.cost > 0 ? `<div class="activity-cost">~R$${a.cost}</div>` : ''}
                <div class="priority-badge ${a.priority}">${a.priority}</div>
            </div>
        `).join('');
        
        // Day expenses
        const dayExpenses = Store.getExpensesForDate(day.date);
        let expensesHtml = '';
        if (dayExpenses.length > 0) {
            expensesHtml = dayExpenses.map(exp => `
                <div class="expense-row" onclick="UI.confirmDeleteExpense(${exp.id})">
                    <div class="expense-icon ${exp.category}">${this.getCategoryIcon(exp.category)}</div>
                    <div class="expense-info">
                        <div class="expense-desc">${exp.description}</div>
                        <div class="expense-meta">${exp.category}</div>
                    </div>
                    <div class="expense-amount">R$ ${exp.amount.toFixed(2)}</div>
                </div>
            `).join('');
        } else {
            expensesHtml = '<p style="color:var(--gray-500);text-align:center;padding:12px">Nenhum gasto</p>';
        }
        
        this.openModal(`
            <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px">
                <div>
                    <div style="font-size:14px;color:var(--gray-500)">${day.dateStr} • ${day.dayOfWeek}</div>
                    <div class="modal-title" style="margin:0">${day.city}</div>
                    <div style="font-size:13px;color:var(--gray-500)">📍 ${day.location} • 🚗 ${day.transport}</div>
                </div>
                <button class="btn btn-small ${day.completed ? 'btn-primary' : 'btn-secondary'}" onclick="UI.toggleDayComplete(${index})">
                    ${day.completed ? '✓ Concluído' : 'Marcar'}
                </button>
            </div>
            
            <div class="card" style="margin-bottom:16px">
                <div style="display:flex;justify-content:space-between;margin-bottom:8px">
                    <span>💰 Teto: R$ ${day.budget}</span>
                    <span class="${isOver ? 'budget-value red' : ''}">Gasto: R$ ${spent.toFixed(2)}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${isOver ? 'over' : ''}" style="width:${Math.min(pct, 100)}%"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--gray-500)">
                    <span>${pct.toFixed(0)}%</span>
                    <span>Restante: R$ ${Math.max(remaining, 0).toFixed(2)}</span>
                </div>
                ${isOver ? '<div class="alert" style="margin-top:8px">⚠️ Orçamento ultrapassado!</div>' : ''}
            </div>
            
            <div class="card-title">📋 Atividades</div>
            <div class="card" style="margin-bottom:16px">${activitiesHtml}</div>
            
            <div style="display:flex;justify-content:space-between;align-items:center">
                <div class="card-title" style="margin:0">💳 Gastos do Dia</div>
                <button class="btn btn-small btn-primary" onclick="UI.closeModal();UI.openAddExpense('${day.date}')">+ Adicionar</button>
            </div>
            <div class="card" style="margin-bottom:16px">${expensesHtml}</div>
            
            <div class="card-title">📝 Notas</div>
            <textarea class="notes-area" id="day-notes" onchange="UI.saveNotes(${index})">${day.notes}</textarea>
            
            <div class="meals-list" style="margin-top:12px">
                🍽️ Refeições: ${day.meals.join(', ')}
            </div>
            
            <button class="btn btn-secondary" onclick="UI.closeModal()" style="margin-top:16px;width:100%">Fechar</button>
        `);
    },
    
    toggleActivity(dayIndex, activityIndex) {
        Store.toggleActivity(dayIndex, activityIndex);
        this.openDayDetail(dayIndex);
    },
    
    toggleDayComplete(dayIndex) {
        Store.toggleDayComplete(dayIndex);
        this.openDayDetail(dayIndex);
    },
    
    saveNotes(dayIndex) {
        const notes = document.getElementById('day-notes').value;
        Store.updateNotes(dayIndex, notes);
    }
};

// ============================================
// Initialize App
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    Store.init();
    UI.init();
});

// Register Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(() => console.log('SW registered'))
        .catch(err => console.log('SW error:', err));
}
