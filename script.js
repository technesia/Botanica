// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Navigation functionality
function initNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navigation between sections
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Show corresponding section
            const targetSection = link.getAttribute('href').substring(1);
            const section = document.getElementById(targetSection);
            if (section) {
                section.classList.add('active');
            }
        });
    });
}

// Tab functionality for payment status
function initTabs() {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(button => button.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const targetContent = document.getElementById(tabName);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Financial reports filtering
function initFinancialFilters() {
    const yearFilter = document.getElementById('year-filter');
    const monthFilter = document.getElementById('month-filter');
    
    if (yearFilter && monthFilter) {
        // Add event listeners for filtering (placeholder functionality)
        yearFilter.addEventListener('change', () => {
            console.log('Year filter changed:', yearFilter.value);
            // Here you would typically filter the financial data
        });
        
        monthFilter.addEventListener('change', () => {
            console.log('Month filter changed:', monthFilter.value);
            // Here you would typically filter the financial data
        });
    }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animation on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe analytics cards
    document.querySelectorAll('.analytics-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe dashboard cards
    document.querySelectorAll('.dashboard-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Counter animation for analytics numbers
function animateCounters() {
    const counters = document.querySelectorAll('.number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.textContent);
        const increment = target / 50;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 30);
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Real-time clock for dashboard
function initRealTimeClock() {
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const dateString = now.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Update clock display if element exists
        const clockElement = document.getElementById('real-time-clock');
        if (clockElement) {
            clockElement.innerHTML = `
                <div class="clock-time">${timeString}</div>
                <div class="clock-date">${dateString}</div>
            `;
        }
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

// Search functionality for resident list
function initSearchFunctionality() {
    // Add search input to payment status section
    const paymentStatusSection = document.querySelector('.payment-status');
    if (paymentStatusSection) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <div class="search-box">
                <i class="fas fa-search"></i>
                <input type="text" id="resident-search" placeholder="Cari warga...">
            </div>
        `;
        
        // Insert search box before the status tabs
        const statusTabs = paymentStatusSection.querySelector('.status-tabs');
        statusTabs.parentNode.insertBefore(searchContainer, statusTabs);
        
        // Add search functionality
        const searchInput = document.getElementById('resident-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const residentItems = document.querySelectorAll('.resident-item');
                
                residentItems.forEach(item => {
                    const unit = item.querySelector('.unit').textContent.toLowerCase();
                    const name = item.querySelector('.name').textContent.toLowerCase();
                    
                    if (unit.includes(searchTerm) || name.includes(searchTerm)) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        }
    }
}

// Add CSS for search box
function addSearchStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .search-container {
            margin-bottom: 20px;
            display: flex;
            justify-content: center;
        }
        
        .search-box {
            position: relative;
            max-width: 400px;
            width: 100%;
        }
        
        .search-box i {
            position: absolute;
            left: 15px;
            top: 50%;
            transform: translateY(-50%);
            color: #666;
        }
        
        .search-box input {
            width: 100%;
            padding: 12px 15px 12px 45px;
            border: 2px solid #ddd;
            border-radius: 25px;
            font-size: 1rem;
            transition: border-color 0.3s ease;
        }
        
        .search-box input:focus {
            outline: none;
            border-color: #77DD77;
        }
        
        .resident-item {
            transition: opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 + 'px';
            tooltip.style.top = rect.top - 40 + 'px';
        });
        
        element.addEventListener('mouseleave', () => {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Local storage for user preferences
function initUserPreferences() {
    // Save active section to localStorage
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const section = link.getAttribute('href').substring(1);
            localStorage.setItem('activeSection', section);
        });
    });
    
    // Restore active section on page load
    const savedSection = localStorage.getItem('activeSection');
    if (savedSection) {
        const savedLink = document.querySelector(`a[href="#${savedSection}"]`);
        if (savedLink) {
            savedLink.click();
        }
    }
}

// Login and session management
function checkLoginStatus() {
    const sessionData = localStorage.getItem('botanica_session') || 
                       sessionStorage.getItem('botanica_session');
    
    if (!sessionData) {
        redirectToLogin();
        return false;
    }
    
    try {
        const session = JSON.parse(sessionData);
        const loginTime = new Date(session.loginTime);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        // Session expires after 24 hours
        if (hoursDiff > 24) {
            clearLoginSession();
            redirectToLogin();
            return false;
        }
        
        return true;
    } catch (error) {
        clearLoginSession();
        redirectToLogin();
        return false;
    }
}

function clearLoginSession() {
    localStorage.removeItem('botanica_session');
    sessionStorage.removeItem('botanica_session');
}

function redirectToLogin() {
    window.location.href = 'login.html';
}

function initLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Show confirmation dialog
            if (confirm('Apakah Anda yakin ingin logout?')) {
                // Clear session
                clearLoginSession();
                
                // Show logout message
                showLogoutMessage();
                
                // Redirect to login after delay
                setTimeout(() => {
                    redirectToLogin();
                }, 1500);
            }
        });
    }
}

// Admin access control
function initAdminAccess() {
    const sessionData = localStorage.getItem('botanica_session') || 
                       sessionStorage.getItem('botanica_session');
    
    if (sessionData) {
        try {
            const session = JSON.parse(sessionData);
            
            // Check if user is admin (for this demo, all logged in users are admin)
            // In a real application, you would check user role/permissions
            if (session.username === 'admin') {
                showAdminMenus();
            }
        } catch (error) {
            console.error('Error parsing session data:', error);
        }
    }
}

function showAdminMenus() {
    const adminMenus = document.querySelectorAll('.admin-only');
    adminMenus.forEach(menu => {
        menu.classList.add('show');
    });
}

function hideAdminMenus() {
    const adminMenus = document.querySelectorAll('.admin-only');
    adminMenus.forEach(menu => {
        menu.classList.remove('show');
    });
}

// Logo click functionality
function initLogoClick() {
    const navLogo = document.getElementById('nav-logo');
    
    if (navLogo) {
        navLogo.addEventListener('click', () => {
            // Find and click the Home link
            const homeLink = document.querySelector('a[href="#home"]');
            if (homeLink) {
                homeLink.click();
            }
        });
    }
}

function showLogoutMessage() {
    // Create logout overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        color: white;
        font-size: 1.2rem;
        font-weight: 600;
    `;
    
    overlay.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-sign-out-alt" style="font-size: 3rem; margin-bottom: 20px; color: #77DD77;"></i>
            <div>Logout berhasil!</div>
            <div style="font-size: 1rem; margin-top: 10px; opacity: 0.8;">Mengarahkan ke halaman login...</div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Remove overlay after redirect
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
    }, 1500);
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check login status first
    if (!checkLoginStatus()) {
        return; // Stop execution if not logged in
    }
    
    initNavigation();
    initTabs();
    initFinancialFilters();
    initSmoothScrolling();
    initScrollAnimations();
    animateCounters();
    initRealTimeClock();
    initSearchFunctionality();
    addSearchStyles();
    initTooltips();
    initUserPreferences();
    initUploadFunctionality();
    initLogout();
    initAdminAccess();
    initLogoClick();
    
    // Set initial active section
    if (!localStorage.getItem('activeSection')) {
        document.querySelector('.nav-link').click();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Handle page visibility change (for real-time updates)
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Refresh data when page becomes visible
        console.log('Page is now visible - refreshing data...');
        // Here you would typically refresh data from server
    }
});

// Upload functionality
function initUpload() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const selectFileBtn = document.getElementById('select-file-btn');
    const uploadProgress = document.getElementById('upload-progress');
    const uploadResult = document.getElementById('upload-result');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const resultMessage = document.getElementById('result-message');
    const resultDetails = document.getElementById('result-details');

    // Click to select file
    selectFileBtn.addEventListener('click', () => {
        fileInput.click();
    });

    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFileUpload(file);
        }
    });

    // Drag and drop functionality
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (isValidExcelFile(file)) {
                handleFileUpload(file);
            } else {
                showUploadResult(false, 'Format file tidak valid', 'Hanya file Excel (.xlsx, .xls) yang diperbolehkan');
            }
        }
    });
}

// Validate Excel file
function isValidExcelFile(file) {
    const validTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
        'application/vnd.ms-excel', // .xls
        'application/excel',
        'application/x-excel',
        'application/x-msexcel'
    ];
    
    const validExtensions = ['.xlsx', '.xls'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    return validTypes.includes(file.type) || validExtensions.includes(fileExtension);
}

// Handle file upload
function handleFileUpload(file) {
    if (!isValidExcelFile(file)) {
        showUploadResult(false, 'Format file tidak valid', 'Hanya file Excel (.xlsx, .xls) yang diperbolehkan');
        return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
        showUploadResult(false, 'File terlalu besar', 'Ukuran file maksimal 10MB');
        return;
    }

    // Show progress
    showUploadProgress();
    
    // Simulate file processing
    processExcelFile(file);
}

// Show upload progress
function showUploadProgress() {
    const uploadProgress = document.getElementById('upload-progress');
    const uploadResult = document.getElementById('upload-result');
    
    uploadProgress.style.display = 'block';
    uploadResult.style.display = 'none';
    
    // Animate progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        updateProgress(progress);
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                hideUploadProgress();
            }, 500);
        }
    }, 200);
}

// Update progress bar
function updateProgress(progress) {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    progressFill.style.width = progress + '%';
    progressText.textContent = Math.round(progress) + '%';
}

// Hide upload progress
function hideUploadProgress() {
    const uploadProgress = document.getElementById('upload-progress');
    uploadProgress.style.display = 'none';
}

// Process Excel file (simulated)
function processExcelFile(file) {
    // In a real application, you would use a library like SheetJS to read Excel files
    // For demo purposes, we'll simulate processing
    
    setTimeout(() => {
        const fileName = file.name;
        const fileSize = (file.size / 1024 / 1024).toFixed(2);
        
        // Simulate successful processing
        const processedData = simulateExcelProcessing(fileName);
        
        if (processedData.success) {
            showUploadResult(true, 'File berhasil diupload!', 
                `File: ${fileName} (${fileSize}MB)<br>
                Data yang diproses:<br>
                • ${processedData.residents} warga<br>
                • ${processedData.paid} sudah bayar IPL<br>
                • ${processedData.unpaid} belum bayar IPL<br>
                • ${processedData.transactions} transaksi keuangan`);
            
            // Update the dashboard with new data
            updateDashboardData(processedData);
        } else {
            showUploadResult(false, 'Error memproses file', processedData.error);
        }
    }, 2000);
}

// Simulate Excel processing
function simulateExcelProcessing(fileName) {
    // This is a simulation - in real app, you'd parse the Excel file
    const isWargaFile = fileName.toLowerCase().includes('warga') || fileName.toLowerCase().includes('resident');
    const isKeuanganFile = fileName.toLowerCase().includes('keuangan') || fileName.toLowerCase().includes('financial');
    
    if (isWargaFile) {
        return {
            success: true,
            residents: Math.floor(Math.random() * 50) + 80, // 80-130 residents
            paid: Math.floor(Math.random() * 30) + 70,      // 70-100 paid
            unpaid: Math.floor(Math.random() * 20) + 10,    // 10-30 unpaid
            transactions: 0
        };
    } else if (isKeuanganFile) {
        return {
            success: true,
            residents: 0,
            paid: 0,
            unpaid: 0,
            transactions: Math.floor(Math.random() * 100) + 50 // 50-150 transactions
        };
    } else {
        return {
            success: true,
            residents: Math.floor(Math.random() * 20) + 90,
            paid: Math.floor(Math.random() * 15) + 75,
            unpaid: Math.floor(Math.random() * 10) + 15,
            transactions: Math.floor(Math.random() * 50) + 25
        };
    }
}

// Show upload result
function showUploadResult(success, message, details) {
    const uploadResult = document.getElementById('upload-result');
    const resultMessage = document.getElementById('result-message');
    const resultDetails = document.getElementById('result-details');
    
    uploadResult.className = `upload-result ${success ? 'success' : 'error'}`;
    resultMessage.textContent = message;
    resultDetails.innerHTML = details;
    
    uploadResult.style.display = 'block';
    
    // Auto hide after 10 seconds
    setTimeout(() => {
        uploadResult.style.display = 'none';
    }, 10000);
}

// Update dashboard data
function updateDashboardData(data) {
    // Update analytics cards
    if (data.residents > 0) {
        updateAnalyticsCard('Total Unit', data.residents + Math.floor(Math.random() * 20));
        updateAnalyticsCard('Warga Terdaftar', data.residents);
        updateAnalyticsCard('Sudah Bayar IPL', data.paid);
        updateAnalyticsCard('Belum Bayar IPL', data.unpaid);
        
        // Update tab buttons
        updateTabButtons(data.paid, data.unpaid);
        
        // Refresh resident lists
        refreshResidentLists(data);
    }
    
    if (data.transactions > 0) {
        // Update financial data
        updateFinancialData(data.transactions);
    }
    
    // Trigger counter animations
    animateCounters();
}

// Update analytics card
function updateAnalyticsCard(title, value) {
    const cards = document.querySelectorAll('.analytics-card');
    cards.forEach(card => {
        const cardTitle = card.querySelector('h4').textContent;
        if (cardTitle === title) {
            const numberElement = card.querySelector('.number');
            numberElement.textContent = value;
        }
    });
}

// Update tab buttons
function updateTabButtons(paid, unpaid) {
    const paidBtn = document.querySelector('[data-tab="paid"]');
    const unpaidBtn = document.querySelector('[data-tab="unpaid"]');
    
    if (paidBtn) paidBtn.textContent = `Sudah Bayar (${paid})`;
    if (unpaidBtn) unpaidBtn.textContent = `Belum Bayar (${unpaid})`;
}

// Refresh resident lists
function refreshResidentLists(data) {
    // This would typically regenerate the resident lists from the uploaded data
    console.log('Refreshing resident lists with new data:', data);
}

// Update financial data
function updateFinancialData(transactions) {
    console.log('Updating financial data with transactions:', transactions);
}

// Download template function
function downloadTemplate(type) {
    let templateData;
    let fileName;
    
    if (type === 'warga') {
        fileName = 'Template_Data_Warga_Cluster_Botanica.xlsx';
        templateData = generateWargaTemplate();
    } else if (type === 'keuangan') {
        fileName = 'Template_Laporan_Keuangan_Cluster_Botanica.xlsx';
        templateData = generateKeuanganTemplate();
    }
    
    // In a real application, you would generate actual Excel files
    // For demo purposes, we'll show a success message
    showUploadResult(true, 'Template berhasil didownload!', 
        `File: ${fileName}<br>
        Template telah disiapkan dengan format yang benar.<br>
        Silakan isi data sesuai kolom yang tersedia.`);
    
    console.log(`Downloading template: ${fileName}`);
}

// Generate warga template data
function generateWargaTemplate() {
    return {
        headers: ['No Unit', 'Nama Warga', 'No Telpon', 'Email', 'Status Pembayaran IPL', 'Tanggal Pembayaran', 'Jumlah'],
        sampleData: [
            ['A1-01', 'Budi Santoso', '081234567890', 'budi@email.com', 'Lunas', '2024-12-01', '500000'],
            ['A1-02', 'Siti Nurhaliza', '081234567891', 'siti@email.com', 'Lunas', '2024-12-01', '500000'],
            ['A1-03', 'Ahmad Wijaya', '081234567892', 'ahmad@email.com', 'Tunggakan', '', '500000']
        ]
    };
}

// Generate keuangan template data
function generateKeuanganTemplate() {
    return {
        headers: ['Tanggal', 'Kategori', 'Deskripsi', 'Pendapatan', 'Pengeluaran', 'Saldo'],
        sampleData: [
            ['2024-12-01', 'IPL', 'Pembayaran IPL Bulan Desember', '78000000', '', '78000000'],
            ['2024-12-05', 'Keamanan', 'Gaji Satpam & Security', '', '15000000', '63000000'],
            ['2024-12-10', 'Kebersihan', 'Biaya Kebersihan & Sampah', '', '8000000', '55000000']
        ]
    };
}

// Initialize upload functionality
function initUploadFunctionality() {
    initUpload();
    
    // Add global function for template download
    window.downloadTemplate = downloadTemplate;
}

// Export functions for potential external use
window.GrandTenjoApp = {
    initNavigation,
    initTabs,
    initFinancialFilters,
    initScrollAnimations,
    animateCounters,
    initUploadFunctionality,
    downloadTemplate
};
