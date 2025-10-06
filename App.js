// حالة التطبيق
let appState = {
    currentSection: 'dashboard',
    dailies: JSON.parse(localStorage.getItem('contractor_dailies')) || [],
    expenses: JSON.parse(localStorage.getItem('contractor_expenses')) || [],
    customers: JSON.parse(localStorage.getItem('contractor_customers')) || [],
    workTypes: ['نجار', 'كهربائي', 'سباك', 'بناء', 'دهان', 'أخرى'],
    expenseTypes: ['مواد بناء', 'أدوات', 'عمالة', 'نقل', 'أخرى']
};

// التهيئة
function init() {
    showSection('dashboard');
    updateStats();
    loadDailies();
    loadExpenses();
    loadCustomers();
}

// إظهار القسم
function showSection(section) {
    appState.currentSection = section;
    
    // تحديث التنقل
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[onclick="showSection('${section}')"]`).classList.add('active');
    
    // تحميل المحتوى
    const contentArea = document.getElementById('content-area');
    
    switch(section) {
        case 'dashboard':
            contentArea.innerHTML = getDashboardHTML();
            break;
        case 'dailies':
            contentArea.innerHTML = getDailiesHTML();
            loadDailies();
            break;
        case 'expenses':
            contentArea.innerHTML = getExpensesHTML();
            loadExpenses();
            break;
        case 'customers':
            contentArea.innerHTML = getCustomersHTML();
            loadCustomers();
            break;
        case 'reports':
            contentArea.innerHTML = getReportsHTML();
            generateReports();
            break;
    }
}

// لوحة التحكم
function getDashboardHTML() {
    return `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">📊 نظرة عامة</h2>
            </div>
            <div class="stats-grid">
                <div class="stat-card">
                    <span class="stat-number" id="totalDailies">0</span>
                    <span class="stat-label">اليوميات</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number" id="totalExpenses">0</span>
                    <span class="stat-label">المصروفات</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number" id="totalCustomers">0</span>
                    <span class="stat-label">العملاء</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number" id="totalAmount">0 ر.س</span>
                    <span class="stat-label">إجمالي المصروفات</span>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h2 class="card-title">📋 آخر اليوميات</h2>
            </div>
            <div id="recentDailies"></div>
        </div>

        <div class="card">
            <div class="card-header">
                <h2 class="card-title">💰 آخر المصروفات</h2>
            </div>
            <div id="recentExpenses"></div>
        </div>
    `;
}

// تحديث الإحصائيات
function updateStats() {
    document.getElementById('totalDailies').textContent = appState.dailies.length;
    document.getElementById('totalExpenses').textContent = appState.expenses.length;
    document.getElementById('totalCustomers').textContent = appState.customers.length;
    
    const totalAmount = appState.expenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
    document.getElementById('totalAmount').textContent = totalAmount.toFixed(2) + ' ر.س';
    
    // آخر اليوميات
    const recentDailies = appState.dailies.slice(0, 3);
    document.getElementById('recentDailies').innerHTML = recentDailies.map(daily => `
        <div class="list-item">
            <div class="list-item-header">
                <span class="list-item-title">${daily.workType}</span>
                <span class="list-item-amount">${daily.date}</span>
            </div>
            <div>${daily.description}</div>
        </div>
    `).join('') || '<p style="text-align: center; color: #666;">لا توجد يوميات</p>';
    
    // آخر المصروفات
    const recentExpenses = appState.expenses.slice(0, 3);
    document.getElementById('recentExpenses').innerHTML = recentExpenses.map(expense => `
        <div class="list-item">
            <div class="list-item-header">
                <span class="list-item-title">${expense.type}</span>
                <span class="list-item-amount">${expense.amount} ر.س</span>
            </div>
            <div>${expense.description}</div>
        </div>
    `).join('') || '<p style="text-align: center; color: #666;">لا توجد مصروفات</p>';
}

// اليوميات
function getDailiesHTML() {
    return `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">📝 إدارة اليوميات</h2>
                <button class="btn btn-primary" onclick="showAddDaily()">➕ إضافة يومية</button>
            </div>
            <div id="dailiesList"></div>
        </div>
    `;
}

function loadDailies() {
    const container = document.getElementById('dailiesList');
    if (!container) return;
    
    container.innerHTML = appState.dailies.map(daily => `
        <div class="list-item">
            <div class="list-item-header">
                <span class="list-item-title">${daily.workType} - ${daily.date}</span>
                <span class="list-item-amount">${daily.cost || 0} ر.س</span>
            </div>
            <div>${daily.description}</div>
            <div style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;">
                ${daily.location ? `📍 ${daily.location}` : ''}
            </div>
            <div style="margin-top: 0.5rem;">
                <button class="btn btn-danger" onclick="deleteDaily(${daily.id})">🗑️ حذف</button>
            </div>
        </div>
    `).join('') || '<p style="text-align: center; color: #666;">لا توجد يوميات مسجلة</p>';
}

// إضافة يومية
function showAddDaily() {
    const modals = document.getElementById('modals');
    modals.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 2000;">
            <div class="card" style="margin: 1rem; max-width: 500px; width: 100%; max-height: 90vh; overflow-y: auto;">
                <div class="card-header">
                    <h2 class="card-title">📝 إضافة يومية جديدة</h2>
                    <button onclick="closeModal()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">×</button>
                </div>
                <form onsubmit="addDaily(event)">
                    <div class="form-group">
                        <label class="form-label">التاريخ</label>
                        <input type="date" class="form-control" id="dailyDate" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">نوع العمل</label>
                        <select class="form-control" id="dailyWorkType" required>
                            <option value="">اختر نوع العمل</option>
                            ${appState.workTypes.map(type => `<option value="${type}">${type}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">وصف العمل</label>
                        <textarea class="form-control" id="dailyDescription" required placeholder="وصف العمل المنجز..."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">الموقع</label>
                        <input type="text" class="form-control" id="dailyLocation" placeholder="موقع العمل...">
                    </div>
                    <div class="form-group">
                        <label class="form-label">التكلفة (ريال)</label>
                        <input type="number" class="form-control" id="dailyCost" placeholder="0" min="0">
                    </div>
                    <button type="submit" class="btn btn-success">💾 حفظ اليومية</button>
                    <button type="button" class="btn btn-danger" onclick="closeModal()">❌ إلغاء</button>
                </form>
            </div>
        </div>
    `;
    
    // تعيين تاريخ اليوم افتراضياً
    document.getElementById('dailyDate').value = new Date().toISOString().split('T')[0];
}

function addDaily(event) {
    event.preventDefault();
    
    const daily = {
        id: Date.now(),
        date: document.getElementById('dailyDate').value,
        workType: document.getElementById('dailyWorkType').value,
        description: document.getElementById('dailyDescription').value,
        location: document.getElementById('dailyLocation').value,
        cost: document.getElementById('dailyCost').value || '0'
    };
    
    appState.dailies.unshift(daily);
    saveData();
    closeModal();
    showSection('dailies');
}

// المصروفات
function getExpensesHTML() {
    return `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">💰 إدارة المصروفات</h2>
                <button class="btn btn-primary" onclick="showAddExpense()">➕ إضافة مصروف</button>
            </div>
            <div id="expensesList"></div>
        </div>
    `;
}

function loadExpenses() {
    const container = document.getElementById('expensesList');
    if (!container) return;
    
    container.innerHTML = appState.expenses.map(expense => `
        <div class="list-item">
            <div class="list-item-header">
                <span class="list-item-title">${expense.type} - ${expense.date}</span>
                <span class="list-item-amount">${expense.amount} ر.س</span>
            </div>
            <div>${expense.description}</div>
            <div style="margin-top: 0.5rem;">
                <button class="btn btn-danger" onclick="deleteExpense(${expense.id})">🗑️ حذف</button>
            </div>
        </div>
    `).join('') || '<p style="text-align: center; color: #666;">لا توجد مصروفات مسجلة</p>';
}

// إضافة مصروف
function showAddExpense() {
    const modals = document.getElementById('modals');
    modals.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 2000;">
            <div class="card" style="margin: 1rem; max-width: 500px; width: 100%;">
                <div class="card-header">
                    <h2 class="card-title">💰 إضافة مصروف جديد</h2>
                    <button onclick="closeModal()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">×</button>
                </div>
                <form onsubmit="addExpense(event)">
                    <div class="form-group">
                        <label class="form-label">التاريخ</label>
                        <input type="date" class="form-control" id="expenseDate" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">نوع المصروف</label>
                        <select class="form-control" id="expenseType" required>
                            <option value="">اختر نوع المصروف</option>
                            ${appState.expenseTypes.map(type => `<option value="${type}">${type}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">المبلغ (ريال)</label>
                        <input type="number" class="form-control" id="expenseAmount" required placeholder="0" min="0" step="0.01">
                    </div>
                    <div class="form-group">
                        <label class="form-label">الوصف</label>
                        <input type="text" class="form-control" id="expenseDescription" placeholder="وصف المصروف...">
                    </div>
                    <button type="submit" class="btn btn-success">💾 حفظ المصروف</button>
                    <button type="button" class="btn btn-danger" onclick="closeModal()">❌ إلغاء</button>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('expenseDate').value = new Date().toISOString().split('T')[0];
}

function addExpense(event) {
    event.preventDefault();
    
    const expense = {
        id: Date.now(),
        date: document.getElementById('expenseDate').value,
        type: document.getElementById('expenseType').value,
        amount: document.getElementById('expenseAmount').value,
        description: document.getElementById('expenseDescription').value
    };
    
    appState.expenses.unshift(expense);
    saveData();
    closeModal();
    showSection('expenses');
}

// العملاء
function getCustomersHTML() {
    return `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">👥 إدارة العملاء</h2>
                <button class="btn btn-primary" onclick="showAddCustomer()">➕ إضافة عميل</button>
            </div>
            <div id="customersList"></div>
        </div>
    `;
}

function loadCustomers() {
    const container = document.getElementById('customersList');
    if (!container) return;
    
    container.innerHTML = appState.customers.map(customer => `
        <div class="list-item">
            <div class="list-item-header">
                <span class="list-item-title">${customer.name}</span>
                <span class="list-item-amount">${customer.phone || 'لا يوجد'}</span>
            </div>
            <div>${customer.address || 'لا يوجد عنوان'}</div>
            <div style="margin-top: 0.5rem;">
                <button class="btn btn-danger" onclick="deleteCustomer(${customer.id})">🗑️ حذف</button>
            </div>
        </div>
    `).join('') || '<p style="text-align: center; color: #666;">لا توجد عملاء مسجلين</p>';
}

// التقارير
function getReportsHTML() {
    return `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">📊 التقارير والإحصائيات</h2>
            </div>
            <div id="reportsContent"></div>
        </div>
    `;
}

function generateReports() {
    const container = document.getElementById('reportsContent');
    if (!container) return;
    
    const totalExpenses = appState.expenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
    const totalDailies = appState.dailies.length;
    
    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <span class="stat-number">${totalDailies}</span>
                <span class="stat-label">إجمالي اليوميات</span>
            </div>
            <div class="stat-card">
                <span class="stat-number">${totalExpenses.toFixed(2)} ر.س</span>
                <span class="stat-label">إجمالي المصروفات</span>
            </div>
            <div class="stat-card">
                <span class="stat-number">${appState.customers.length}</span>
                <span class="stat-label">إجمالي العملاء</span>
            </div>
        </div>
        
        <div style="margin-top: 2rem;">
            <h3>📈 توزيع المصروفات</h3>
            <div id="expenseChart"></div>
        </div>
    `;
    
    // رسم بياني بسيط للمصروفات
    const expenseByType = {};
    appState.expenseTypes.forEach(type => {
        expenseByType[type] = 0;
    });
    
    appState.expenses.forEach(expense => {
        expenseByType[expense.type] += parseFloat(expense.amount || 0);
    });
    
    const chartHTML = Object.entries(expenseByType).map(([type, amount]) => `
        <div style="margin: 0.5rem 0; display: flex; align-items: center;">
            <div style="width: 100px; font-weight: 500;">${type}</div>
            <div style="flex: 1; background: #e9ecef; border-radius: 4px; overflow: hidden;">
                <div style="background: var(--primary); height: 20px; width: ${totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0}%;"></div>
            </div>
            <div style="width: 80px; text-align: left; margin-right: 1rem;">${amount.toFixed(2)} ر.س</div>
        </div>
    `).join('');
    
    document.getElementById('expenseChart').innerHTML = chartHTML;
}

// الدوال المساعدة
function toggleMenu() {
    document.getElementById('mainNav').classList.toggle('show');
}

function showQuickActions() {
    document.getElementById('quickActions').classList.toggle('show');
}

function closeModal() {
    document.getElementById('modals').innerHTML = '';
}

function saveData() {
    localStorage.setItem('contractor_dailies', JSON.stringify(appState.dailies));
    localStorage.setItem('contractor_expenses', JSON.stringify(appState.expenses));
    localStorage.setItem('contractor_customers', JSON.stringify(appState.customers));
    updateStats();
}

function deleteDaily(id) {
    if (confirm('هل تريد حذف هذه اليومية؟')) {
        appState.dailies = appState.dailies.filter(daily => daily.id !== id);
        saveData();
        loadDailies();
    }
}

function deleteExpense(id) {
    if (confirm('هل تريد حذف هذا المصروف؟')) {
        appState.expenses = appState.expenses.filter(expense => expense.id !== id);
        saveData();
        loadExpenses();
    }
}

// التهيئة عند التحميل
document.addEventListener('DOMContentLoaded', init);