// بيانات وهمية للتطبيق
const mockData = {
    orders: [
        { id: '#ORD-001', customer: 'أحمد محمد', date: '2023-12-01', amount: 1250, status: 'completed' },
        { id: '#ORD-002', customer: 'فاطمة علي', date: '2023-12-02', amount: 850, status: 'pending' },
        { id: '#ORD-003', customer: 'خالد حسن', date: '2023-12-02', amount: 2100, status: 'completed' },
        { id: '#ORD-004', customer: 'سارة عبدالله', date: '2023-12-03', amount: 450, status: 'cancelled' },
        { id: '#ORD-005', customer: 'محمد إبراهيم', date: '2023-12-04', amount: 1800, status: 'pending' }
    ],
    activities: [
        { type: 'user', message: 'مستخدم جديد مسجل', time: 'منذ 5 دقائق' },
        { type: 'order', message: 'طلب جديد تم استلامه', time: 'منذ 15 دقيقة' },
        { type: 'payment', message: 'تم تأكيد الدفع', time: 'منذ ساعة' },
        { type: 'user', message: 'تم تحديث الملف الشخصي', time: 'منذ ساعتين' },
        { type: 'order', message: 'تم توصيل الطلب', time: 'منذ 3 ساعات' }
    ],
    revenue: {
        monthly: [12000, 19000, 15000, 18000, 25000, 22000, 28000, 30000, 27000, 32000, 35000, 40000],
        yearly: [150000, 180000, 220000, 280000]
    },
    users: {
        labels: ['هواتف', 'لابتوبات', 'تابلت', 'إكسسوارات'],
        data: [45, 25, 15, 15]
    }
};

// عناصر DOM
const ordersTable = document.getElementById('ordersTable');
const activityList = document.getElementById('activityList');
const revenueChartCtx = document.getElementById('revenueChart');
const usersChartCtx = document.getElementById('usersChart');
const chartPeriod = document.getElementById('chartPeriod');

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
});

// تهيئة لوحة التحكم
function initializeDashboard() {
    displayOrders();
    displayActivities();
    initializeCharts();
}

// عرض الطلبات
function displayOrders() {
    ordersTable.innerHTML = mockData.orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${formatDate(order.date)}</td>
            <td>$${order.amount.toLocaleString()}</td>
            <td><span class="status ${order.status}">${getStatusText(order.status)}</span></td>
        </tr>
    `).join('');
}

// عرض النشاطات
function displayActivities() {
    activityList.innerHTML = mockData.activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.type}">
                <i class="fas fa-${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-content">
                <p>${activity.message}</p>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// تهيئة المخططات
function initializeCharts() {
    // مخطط الإيرادات
    const revenueChart = new Chart(revenueChartCtx, {
        type: 'line',
        data: {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
            datasets: [{
                label: 'الإيرادات',
                data: mockData.revenue.monthly,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `الإيرادات: $${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    // مخطط توزيع المستخدمين
    const usersChart = new Chart(usersChartCtx, {
        type: 'doughnut',
        data: {
            labels: mockData.users.labels,
            datasets: [{
                data: mockData.users.data,
                backgroundColor: [
                    '#3498db',
                    '#2ecc71',
                    '#e74c3c',
                    '#f39c12'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    rtl: true
                }
            }
        }
    });

    // تحديث المخطط عند تغيير الفترة
    chartPeriod.addEventListener('change', function() {
        if (this.value === 'yearly') {
            revenueChart.data.labels = ['2020', '2021', '2022', '2023'];
            revenueChart.data.datasets[0].data = mockData.revenue.yearly;
        } else {
            revenueChart.data.labels = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
            revenueChart.data.datasets[0].data = mockData.revenue.monthly;
        }
        revenueChart.update();
    });
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // تحديث البيانات كل 30 ثانية
    setInterval(updateDashboardData, 30000);
    
    // إضافة تأثيرات للبطاقات
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// تحديث بيانات لوحة التحكم
function updateDashboardData() {
    // محاكاة تحديث البيانات
    const randomChange = Math.floor(Math.random() * 100) - 50;
    const userCountElement = document.querySelector('.stat-card:nth-child(1) h3');
    const currentUsers = parseInt(userCountElement.textContent.replace(',', ''));
    userCountElement.textContent = (currentUsers + randomChange).toLocaleString();
    
    // إضافة نشاط جديد
    const activities = ['مستخدم جديد مسجل', 'طلب جديد تم استلامه', 'تم تأكيد الدفع', 'تم تحديث الملف الشخصي'];
    const newActivity = {
        type: ['user', 'order', 'payment', 'user'][Math.floor(Math.random() * 4)],
        message: activities[Math.floor(Math.random() * activities.length)],
        time: 'الآن'
    };
    
    mockData.activities.unshift(newActivity);
    if (mockData.activities.length > 5) {
        mockData.activities.pop();
    }
    
    displayActivities();
}

// أدوات مساعدة
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG');
}

function getStatusText(status) {
    const statusMap = {
        'completed': 'مكتمل',
        'pending': 'قيد الانتظار',
        'cancelled': 'ملغي'
    };
    return statusMap[status] || status;
}

function getActivityIcon(type) {
    const iconMap = {
        'user': 'user-plus',
        'order': 'shopping-cart',
        'payment': 'credit-card'
    };
    return iconMap[type] || 'bell';
}

// إضافة أنماط ديناميكية
const dynamicStyles = `
    .stat-card {
        transition: all 0.3s ease;
    }
    
    .fade-in {
        animation: fadeIn 0.5s ease-in;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .pulse {
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% {
            box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.4);
        }
        70% {
            box-shadow: 0 0 0 10px rgba(52, 152, 219, 0);
        }
        100% {
            box-shadow: 0 0 0 0 rgba(52, 152, 219, 0);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);