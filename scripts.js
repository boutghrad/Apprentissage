// ===== البيانات والمتغيرات =====
const productsData = [
    {
        id: 1,
        name: "كورس تطوير الويب",
        description: "دورة شاملة لتعليم HTML، CSS، JavaScript",
        price: 50,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        stock: 10,
        category: "تعليمي"
    },
    {
        id: 2,
        name: "كتاب البرمجة المتقدمة",
        description: "مرجع شامل لمفاهيم البرمجة المتقدمة",
        price: 30,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        stock: 5,
        category: "تعليمي"
    },
    {
        id: 3,
        name: "ماوس ألعاب",
        description: "ماوس مخصص للألعاب بدقة 16000 DPI",
        price: 20,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        stock: 15,
        category: "أجهزة"
    },
    {
        id: 4,
        name: "لوحة مفاتيح ميكانيكية",
        description: "لوحة مفاتيح ميكانيكية بإضاءة RGB",
        price: 80,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        stock: 8,
        category: "أجهزة"
    },
    {
        id: 5,
        name: "سماعات لاسلكية",
        description: "سماعات لاسلكية بإلغاء ضوضاء",
        price: 120,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        stock: 3,
        category: "أجهزة"
    },
    {
        id: 6,
        name: "دورة الذكاء الاصطناعي",
        description: "مقدمة شاملة للذكاء الاصطناعي وتعلم الآلة",
        price: 150,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        stock: 20,
        category: "تعليمي"
    }
];

// ===== حالة التطبيق =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [...productsData];

// ===== عناصر DOM =====
const DOM = {
    productsGrid: document.getElementById('productsGrid'),
    cartItems: document.getElementById('cartItems'),
    cartCount: document.getElementById('cartCount'),
    headerTotal: document.getElementById('headerTotal'),
    itemsCount: document.getElementById('itemsCount'),
    subtotal: document.getElementById('subtotal'),
    tax: document.getElementById('tax'),
    finalTotal: document.getElementById('finalTotal'),
    searchInput: document.getElementById('searchInput'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    clearCartBtn: document.getElementById('clearCart'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    successMessage: document.getElementById('successMessage')
};

// ===== وظائف إدارة السلة =====
const CartManager = {
    // إضافة منتج للسلة
    addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                existingItem.quantity++;
                this.showNotification(`تم زيادة كمية ${product.name} في السلة`);
            } else {
                this.showNotification(`عفواً، لا يوجد مخزون كافي من ${product.name}`, 'error');
                return;
            }
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
            this.showNotification(`تم إضافة ${product.name} إلى السلة`);
        }
        
        this.saveCart();
        this.updateUI();
    },
    
    // زيادة كمية منتج
    increaseQuantity(itemId) {
        const item = cart.find(item => item.id === itemId);
        const product = productsData.find(p => p.id === itemId);
        
        if (item && product && item.quantity < product.stock) {
            item.quantity++;
            this.saveCart();
            this.updateUI();
        } else {
            this.showNotification('عفواً، لا يوجد مخزون كافي', 'error');
        }
    },
    
    // تقليل كمية منتج
    decreaseQuantity(itemId) {
        const itemIndex = cart.findIndex(item => item.id === itemId);
        
        if (itemIndex !== -1) {
            if (cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity--;
            } else {
                cart.splice(itemIndex, 1);
                this.showNotification('تم إزالة المنتج من السلة');
            }
            
            this.saveCart();
            this.updateUI();
        }
    },
    
    // إزالة منتج من السلة
    removeItem(itemId) {
        const itemIndex = cart.findIndex(item => item.id === itemId);
        
        if (itemIndex !== -1) {
            const itemName = cart[itemIndex].name;
            cart.splice(itemIndex, 1);
            
            this.saveCart();
            this.updateUI();
            this.showNotification(`تم إزالة ${itemName} من السلة`);
        }
    },
    
    // تفريغ السلة
    clearCart() {
        if (cart.length === 0) {
            this.showNotification('السلة فارغة بالفعل', 'info');
            return;
        }
        
        if (confirm('هل أنت متأكد من تفريغ السلة؟')) {
            cart = [];
            this.saveCart();
            this.updateUI();
            this.showNotification('تم تفريغ السلة بنجاح');
        }
    },
    
    // حفظ السلة في localStorage
    saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    },
    
    // تحديث واجهة السلة
    updateUI() {
        // تحديث عدد المنتجات
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        DOM.cartCount.textContent = totalItems;
        DOM.itemsCount.textContent = totalItems;
        
        // تحديث الإجماليات
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const taxAmount = subtotal * 0.10; // ضريبة 10%
        const finalTotal = subtotal + taxAmount;
        
        DOM.subtotal.textContent = `${subtotal.toFixed(2)}$`;
        DOM.tax.textContent = `${taxAmount.toFixed(2)}$`;
        DOM.finalTotal.textContent = `${finalTotal.toFixed(2)}$`;
        DOM.headerTotal.textContent = `${finalTotal.toFixed(2)}$`;
        
        // تحديث قائمة منتجات السلة
        this.renderCartItems();
        
        // تحديث حالة زر إتمام الشراء
        DOM.checkoutBtn.disabled = cart.length === 0;
    },
    
    // عرض منتجات السلة
    renderCartItems() {
        if (cart.length === 0) {
            DOM.cartItems.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fas fa-shopping-cart"></i>
                    <p>سلة التسوق فارغة</p>
                    <p>ابدأ بإضافة بعض المنتجات</p>
                </div>
            `;
            return;
        }
        
        DOM.cartItems.innerHTML = cart.map(item => `
            <div class="cart-item fade-in">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <p class="cart-item-price">${item.price}$ للوحدة</p>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-btn" data-id="${item.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn increase-btn" data-id="${item.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="remove-item-btn" data-id="${item.id}">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </div>
        `).join('');
        
        // إضافة مستمعي الأحداث للأزرار الجديدة
        this.addCartEventListeners();
    },
    
    // إضافة مستمعي الأحداث لعناصر السلة
    addCartEventListeners() {
        // أزرار زيادة الكمية
        document.querySelectorAll('.increase-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = parseInt(e.currentTarget.dataset.id);
                this.increaseQuantity(itemId);
            });
        });
        
        // أزرار تقليل الكمية
        document.querySelectorAll('.decrease-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = parseInt(e.currentTarget.dataset.id);
                this.decreaseQuantity(itemId);
            });
        });
        
        // أزرار الحذف
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = parseInt(e.currentTarget.dataset.id);
                this.removeItem(itemId);
            });
        });
    },
    
    // إتمام عملية الشراء
    checkout() {
        if (cart.length === 0) {
            this.showNotification('السلة فارغة! أضف منتجات أولاً', 'error');
            return;
        }
        
        // محاكاة عملية شراء
        DOM.checkoutBtn.disabled = true;
        DOM.checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري المعالجة...';
        
        setTimeout(() => {
            // حفظ الفاتورة
            const invoice = {
                id: Date.now(),
                date: new Date().toISOString(),
                items: [...cart],
                total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
            };
            
            const invoices = JSON.parse(localStorage.getItem("invoices")) || [];
            invoices.push(invoice);
            localStorage.setItem("invoices", JSON.stringify(invoices));
            
            // تفريغ السلة
            cart = [];
            this.saveCart();
            this.updateUI();
            
            // عرض رسالة النجاح
            DOM.successMessage.style.display = 'flex';
            DOM.successMessage.classList.add('pulse');
            
            // إعادة تعيين زر الشراء
            DOM.checkoutBtn.disabled = false;
            DOM.checkoutBtn.innerHTML = '<i class="fas fa-credit-card"></i> إتمام الشراء';
            
            // إخفاء رسالة النجاح بعد 5 ثوانٍ
            setTimeout(() => {
                DOM.successMessage.style.display = 'none';
                DOM.successMessage.classList.remove('pulse');
            }, 5000);
            
            this.showNotification('تمت عملية الشراء بنجاح! شكراً لتسوقك معنا');
        }, 2000);
    },
    
    // عرض إشعار
    showNotification(message, type = 'success') {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // إضافة الأنماط
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: fadeIn 0.3s ease-out;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        // إزالة الإشعار بعد 3 ثوانٍ
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
        
        // إضافة تأثير fadeOut إلى الأنيميشن
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes fadeOut {
                    from { opacity: 1; transform: translateY(0); }
                    to { opacity: 0; transform: translateY(-20px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
};

// ===== وظائف إدارة المنتجات =====
const ProductManager = {
    // عرض المنتجات
    renderProducts(products) {
        DOM.productsGrid.innerHTML = products.map(product => `
            <div class="product-card fade-in">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    ${product.stock <= 3 ? '<span class="stock-badge">كمية محدودة</span>' : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-meta">
                        <span class="product-price">${product.price}$</span>
                        <span class="product-stock ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}">
                            ${product.stock > 10 ? 'متوفر' : product.stock > 0 ? `آخر ${product.stock} قطع` : 'غير متوفر'}
                        </span>
                    </div>
                    <button class="add-to-cart-btn" data-id="${product.id}" 
                            ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i>
                        ${product.stock === 0 ? 'غير متوفر' : 'أضف إلى السلة'}
                    </button>
                </div>
            </div>
        `).join('');
        
        // إضافة الأنماط للشارة
        this.addStockBadgeStyles();
        // إضافة مستمعي الأحداث
        this.addProductEventListeners();
    },
    
    // إضافة أنماط شارة المخزون
    addStockBadgeStyles() {
        if (!document.querySelector('#stock-badge-styles')) {
            const style = document.createElement('style');
            style.id = 'stock-badge-styles';
            style.textContent = `
                .product-image-container {
                    position: relative;
                }
                .stock-badge {
                    position: absolute;
                    top: 10px;
                    left: 10px;
                    background: #e74c3c;
                    color: white;
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-size: 12px;
                    font-weight: bold;
                }
            `;
            document.head.appendChild(style);
        }
    },
    
    // إضافة مستمعي الأحداث للمنتجات
    addProductEventListeners() {
        document.querySelectorAll('.add-to-cart-btn:not(:disabled)').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.currentTarget.dataset.id);
                const product = productsData.find(p => p.id === productId);
                
                if (product) {
                    // تأثير النقر
                    e.currentTarget.classList.add('pulse');
                    setTimeout(() => {
                        e.currentTarget.classList.remove('pulse');
                    }, 500);
                    
                    CartManager.addToCart(product);
                }
            });
        });
    },
    
    // تصفية المنتجات
    filterProducts(filterType, searchTerm = '') {
        let filtered = [...productsData];
        
        // تطبيق البحث
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(product => 
                product.name.toLowerCase().includes(term) ||
                product.description.toLowerCase().includes(term) ||
                product.category.toLowerCase().includes(term)
            );
        }
        
        // تطبيق الفلتر
        switch(filterType) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'category-educational':
                filtered = filtered.filter(p => p.category === 'تعليمي');
                break;
            case 'category-devices':
                filtered = filtered.filter(p => p.category === 'أجهزة');
                break;
            default:
                // لا شيء - الترتيب الافتراضي
                break;
        }
        
        filteredProducts = filtered;
        this.renderProducts(filtered);
    },
    
    // البحث في المنتجات
    searchProducts(term) {
        const activeFilter = document.querySelector('.filter-btn.active');
        const filterType = activeFilter ? activeFilter.dataset.filter : 'all';
        this.filterProducts(filterType, term);
    }
};

// ===== تهيئة التطبيق =====
const App = {
    init() {
        // تهيئة المنتجات
        ProductManager.renderProducts(productsData);
        
        // تهيئة السلة
        CartManager.updateUI();
        
        // إضافة مستمعي الأحداث
        this.setupEventListeners();
        
        // تسجيل وقت البدء
        localStorage.setItem('lastVisit', new Date().toISOString());
        
        console.log('التطبيق جاهز!');
    },
    
    setupEventListeners() {
        // البحث
        DOM.searchInput.addEventListener('input', (e) => {
            ProductManager.searchProducts(e.target.value);
        });
        
        // أزرار التصفية
        DOM.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // إزالة النشاط من جميع الأزرار
                DOM.filterButtons.forEach(b => b.classList.remove('active'));
                // إضافة النشاط للزر المحدد
                e.currentTarget.classList.add('active');
                
                // تطبيق التصفية
                const filterType = e.currentTarget.dataset.filter;
                ProductManager.filterProducts(filterType, DOM.searchInput.value);
            });
        });
        
        // تفريغ السلة
        DOM.clearCartBtn.addEventListener('click', () => {
            CartManager.clearCart();
        });
        
        // إتمام الشراء
        DOM.checkoutBtn.addEventListener('click', () => {
            CartManager.checkout();
        });
        
        // إعادة تحميل السلة عند تغيير التبويب
        window.addEventListener('storage', (e) => {
            if (e.key === 'cart') {
                cart = JSON.parse(e.newValue) || [];
                CartManager.updateUI();
            }
        });
        
        // منع إعادة تحميل الصفحة عند الضغط على Enter في حقل البحث
        DOM.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
            }
        });
    }
};

// ===== بدء تشغيل التطبيق =====
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// ===== أدوات التطوير =====
// إضافة بعض الأدوات المساعدة للتصحيح
window.devTools = {
    clearAllData() {
        localStorage.clear();
        location.reload();
    },
    
    addSampleItems() {
        cart = [
            { ...productsData[0], quantity: 2 },
            { ...productsData[1], quantity: 1 }
        ];
        CartManager.saveCart();
        CartManager.updateUI();
    },
    
    showCartData() {
        console.log('Cart Data:', cart);
        console.log('Cart Total:', cart.reduce((sum, item) => sum + (item.price * item.quantity), 0));
    }
};
