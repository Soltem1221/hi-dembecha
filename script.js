// Configuration
const API_URL = 'http://localhost:3002/api';

// State
let currentUser = null;
let departmentIdeas = [];
let commonIdeas = [];
let resources = [];
let currentFilter = 'all';
let currentResourceFilter = 'all';

// DOM Elements
const btnLogin = document.getElementById('btnLogin');
const btnSignup = document.getElementById('btnSignup');
const btnLogout = document.getElementById('btnLogout');
const btnGetStarted = document.getElementById('btnGetStarted');
const btnShareDeptIdea = document.getElementById('btnShareDeptIdea');
const btnShareCommonIdea = document.getElementById('btnShareCommonIdea');
const btnShareResource = document.getElementById('btnShareResource');
const btnNewQuote = document.getElementById('btnNewQuote');
const btnNewJoke = document.getElementById('btnNewJoke');
const btnRefreshNews = document.getElementById('btnRefreshNews');

const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const deptIdeaModal = document.getElementById('deptIdeaModal');
const commonIdeaModal = document.getElementById('commonIdeaModal');
const resourceModal = document.getElementById('resourceModal');
const forgotPasswordModal = document.getElementById('forgotPasswordModal');

const userMenu = document.getElementById('userMenu');
const userName = document.getElementById('userName');

const deptIdeasGrid = document.getElementById('deptIdeasGrid');
const allIdeasGrid = document.getElementById('allIdeasGrid');
const departmentInfo = document.getElementById('departmentInfo');
const departmentTitle = document.getElementById('departmentTitle');
const resourcesGrid = document.getElementById('resourcesGrid');
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');

const newsGrid = document.getElementById('newsGrid');
const jokeText = document.getElementById('jokeText');
const jokePunchline = document.getElementById('jokePunchline');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadDepartmentIdeas();
    loadCommonIdeas();
    loadResources();
    loadNews();
    loadMotivationalQuote();
    loadPsychologyBooks();
    setupNavigation();
    setupEventListeners();
    setupFilterTabs();
    setupResourceTabs();
});

// Check if user is logged in
function checkAuth() {
    const savedUser = localStorage.getItem('dembechaUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showUserMenu();
    }
}

function showUserMenu() {
    btnLogin.classList.add('hidden');
    btnSignup.classList.add('hidden');
    userMenu.classList.remove('hidden');
    userName.textContent = currentUser.name;
    
    // Update user avatar
    const userAvatar = document.getElementById('userAvatar');
    if (currentUser.photo) {
        userAvatar.innerHTML = `<img src="${currentUser.photo}" alt="${currentUser.name}">`;
    } else {
        userAvatar.textContent = '👤';
    }
    
    // Update department info
    if (currentUser.department) {
        departmentInfo.innerHTML = `
            <p>📚 ${currentUser.department} Department</p>
            <p style="font-size: 0.9rem; opacity: 0.9;">Share ideas with your department colleagues</p>
        `;
        departmentTitle.textContent = `📚 ${currentUser.department} Ideas`;
        loadDepartmentIdeas();
    }
}

function hideUserMenu() {
    btnLogin.classList.remove('hidden');
    btnSignup.classList.remove('hidden');
    userMenu.classList.add('hidden');
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const page = link.getAttribute('data-page');
            document.getElementById(page).scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Event Listeners
function setupEventListeners() {
    // Login/Signup
    btnLogin.addEventListener('click', () => showModal(loginModal));
    btnSignup.addEventListener('click', () => showModal(signupModal));
    btnGetStarted.addEventListener('click', () => showModal(signupModal));
    btnLogout.addEventListener('click', logout);
    
    // Modals
    document.getElementById('closeLogin').addEventListener('click', () => hideModal(loginModal));
    document.getElementById('closeSignup').addEventListener('click', () => hideModal(signupModal));
    document.getElementById('closeDeptIdea').addEventListener('click', () => hideModal(deptIdeaModal));
    document.getElementById('closeCommonIdea').addEventListener('click', () => hideModal(commonIdeaModal));
    document.getElementById('closeResource').addEventListener('click', () => hideModal(resourceModal));
    document.getElementById('closeForgotPassword').addEventListener('click', () => hideModal(forgotPasswordModal));
    document.getElementById('loginOverlay').addEventListener('click', () => hideModal(loginModal));
    document.getElementById('signupOverlay').addEventListener('click', () => hideModal(signupModal));
    document.getElementById('deptIdeaOverlay').addEventListener('click', () => hideModal(deptIdeaModal));
    document.getElementById('commonIdeaOverlay').addEventListener('click', () => hideModal(commonIdeaModal));
    document.getElementById('resourceOverlay').addEventListener('click', () => hideModal(resourceModal));
    document.getElementById('forgotPasswordOverlay').addEventListener('click', () => hideModal(forgotPasswordModal));
    
    // Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    document.getElementById('deptIdeaForm').addEventListener('submit', handleShareDeptIdea);
    document.getElementById('commonIdeaForm').addEventListener('submit', handleShareCommonIdea);
    document.getElementById('resourceForm').addEventListener('submit', handleShareResource);
    document.getElementById('forgotPasswordForm').addEventListener('submit', handleForgotPassword);
    
    // Password toggle
    document.getElementById('toggleLoginPassword').addEventListener('click', () => togglePassword('loginPassword'));
    document.getElementById('toggleSignupPassword').addEventListener('click', () => togglePassword('signupPassword'));
    
    // Forgot password link
    document.getElementById('forgotPasswordLink').addEventListener('click', (e) => {
        e.preventDefault();
        hideModal(loginModal);
        showModal(forgotPasswordModal);
    });
    
    // Photo upload preview
    document.getElementById('signupPhoto').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('Photo size must be less than 2MB');
                this.value = '';
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('signupPhotoPreview').innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Actions
    btnShareDeptIdea.addEventListener('click', () => {
        if (!currentUser) {
            alert('Please login to share ideas!');
            showModal(loginModal);
        } else {
            showModal(deptIdeaModal);
        }
    });
    
    btnShareCommonIdea.addEventListener('click', () => {
        if (!currentUser) {
            alert('Please login to share ideas!');
            showModal(loginModal);
        } else {
            showModal(commonIdeaModal);
        }
    });
    
    btnShareResource.addEventListener('click', () => {
        if (!currentUser) {
            alert('Please login to share resources!');
            showModal(loginModal);
        } else {
            showModal(resourceModal);
        }
    });
    
    btnNewQuote.addEventListener('click', loadMotivationalQuote);
    btnRefreshNews.addEventListener('click', loadNews);
}

// Modal Functions
function showModal(modal) {
    modal.classList.remove('hidden');
}

function hideModal(modal) {
    modal.classList.add('hidden');
}

// Auth Functions
async function handleLogin(e) {
    e.preventDefault();
    
    console.log('Login form submitted');
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    console.log('Login attempt for email:', email);
    
    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentUser = data.user;
            localStorage.setItem('dembechaUser', JSON.stringify(currentUser));
            showUserMenu();
            hideModal(loginModal);
            alert('Welcome back, ' + currentUser.name + '!');
            loadDepartmentIdeas();
            loadResources();
        } else {
            alert('Invalid credentials. Please check your email and password.');
        }
    } catch (error) {
        console.log('Server error, using localStorage fallback');
        
        // Fallback to localStorage
        const users = JSON.parse(localStorage.getItem('dembechaUsers') || '[]');
        console.log('Found', users.length, 'users in localStorage');
        
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            console.log('User found:', user.name);
            currentUser = user;
            localStorage.setItem('dembechaUser', JSON.stringify(currentUser));
            showUserMenu();
            hideModal(loginModal);
            alert('Welcome back, ' + currentUser.name + '!');
            loadDepartmentIdeas();
            loadResources();
        } else {
            console.log('User not found. Available emails:', users.map(u => u.email));
            alert('Invalid credentials. Please check your email and password, or sign up if you don\'t have an account.');
        }
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    console.log('Signup form submitted');
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const department = document.getElementById('signupDepartment').value;
    const password = document.getElementById('signupPassword').value;
    const photoFile = document.getElementById('signupPhoto').files[0];
    
    console.log('Form values:', { name, email, department, password: '***', hasPhoto: !!photoFile });
    
    if (!name || !email || !department || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    const user = {
        id: Date.now(),
        name,
        email,
        department,
        password,
        createdAt: new Date().toISOString()
    };
    
    // Handle photo upload
    if (photoFile) {
        if (photoFile.size > 2 * 1024 * 1024) {
            alert('Photo size must be less than 2MB');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = async function(e) {
            user.photo = e.target.result;
            await saveUser(user);
        };
        reader.readAsDataURL(photoFile);
    } else {
        await saveUser(user);
    }
}

async function saveUser(user) {
    
    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentUser = user;
            localStorage.setItem('dembechaUser', JSON.stringify(currentUser));
            showUserMenu();
            hideModal(signupModal);
            document.getElementById('signupForm').reset();
            document.getElementById('signupPhotoPreview').innerHTML = '<span class="photo-placeholder">📷</span>';
            alert('Account created successfully! Welcome to Dembecha Students Website!');
            loadDepartmentIdeas();
            loadResources();
        } else {
            alert(data.message || 'Signup failed. Please try again.');
        }
    } catch (error) {
        console.log('Server error, using localStorage fallback');
        // Fallback to localStorage
        const users = JSON.parse(localStorage.getItem('dembechaUsers') || '[]');
        
        // Check if email already exists
        if (users.find(u => u.email === user.email)) {
            alert('Email already registered. Please login instead.');
            return;
        }
        
        users.push(user);
        localStorage.setItem('dembechaUsers', JSON.stringify(users));
        
        currentUser = user;
        localStorage.setItem('dembechaUser', JSON.stringify(currentUser));
        showUserMenu();
        hideModal(signupModal);
        document.getElementById('signupForm').reset();
        document.getElementById('signupPhotoPreview').innerHTML = '<span class="photo-placeholder">📷</span>';
        alert('Account created successfully! Welcome to Dembecha Students Website!');
        loadDepartmentIdeas();
        loadResources();
    }
}

function logout() {
    localStorage.removeItem('dembechaUser');
    currentUser = null;
    hideUserMenu();
    alert('Logged out successfully!');
}

// Department Ideas Functions
async function loadDepartmentIdeas() {
    if (!currentUser) {
        deptIdeasGrid.innerHTML = '<div class="loading">Login to view department ideas</div>';
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/ideas/department/${currentUser.department}`);
        const data = await response.json();
        departmentIdeas = data.ideas || [];
    } catch (error) {
        // Fallback to localStorage
        const allIdeas = JSON.parse(localStorage.getItem('dembechaDeptIdeas') || '[]');
        departmentIdeas = allIdeas.filter(idea => idea.department === currentUser.department);
    }
    
    displayDepartmentIdeas();
}

function displayDepartmentIdeas() {
    if (departmentIdeas.length === 0) {
        deptIdeasGrid.innerHTML = '<div class="loading">No ideas yet. Be the first to share in your department!</div>';
        return;
    }
    
    deptIdeasGrid.innerHTML = departmentIdeas.map(idea => `
        <div class="idea-card">
            <div class="idea-header">
                <span class="idea-category">${idea.category}</span>
            </div>
            <h3 class="idea-title">${escapeHtml(idea.title)}</h3>
            <p class="idea-description">${escapeHtml(idea.description)}</p>
            <div class="idea-footer">
                <span class="idea-author">👤 ${escapeHtml(idea.author)}</span>
                <span class="idea-date">${formatDate(idea.createdAt)}</span>
            </div>
        </div>
    `).join('');
}

async function handleShareDeptIdea(e) {
    e.preventDefault();
    
    const idea = {
        id: Date.now(),
        title: document.getElementById('deptIdeaTitle').value,
        description: document.getElementById('deptIdeaDescription').value,
        category: document.getElementById('deptIdeaCategory').value,
        author: currentUser.name,
        authorId: currentUser.id,
        authorPhoto: currentUser.photo || null,
        department: currentUser.department,
        type: 'department',
        createdAt: new Date().toISOString()
    };
    
    try {
        await fetch(`${API_URL}/ideas/department`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(idea)
        });
    } catch (error) {
        // Fallback to localStorage
        const allIdeas = JSON.parse(localStorage.getItem('dembechaDeptIdeas') || '[]');
        allIdeas.unshift(idea);
        localStorage.setItem('dembechaDeptIdeas', JSON.stringify(allIdeas));
    }
    
    departmentIdeas.unshift(idea);
    displayDepartmentIdeas();
    hideModal(deptIdeaModal);
    document.getElementById('deptIdeaForm').reset();
    alert('Idea shared with your department!');
}

// Common Ideas Functions
async function loadCommonIdeas() {
    try {
        const response = await fetch(`${API_URL}/ideas/common`);
        const data = await response.json();
        commonIdeas = data.ideas || [];
    } catch (error) {
        // Fallback to localStorage
        commonIdeas = JSON.parse(localStorage.getItem('dembechaCommonIdeas') || '[]');
    }
    
    displayCommonIdeas();
}

function displayCommonIdeas(filterDept = 'all') {
    let filteredIdeas = commonIdeas;
    
    if (filterDept !== 'all') {
        filteredIdeas = commonIdeas.filter(idea => idea.department === filterDept);
    }
    
    if (filteredIdeas.length === 0) {
        allIdeasGrid.innerHTML = '<div class="loading">No ideas yet. Be the first to share!</div>';
        return;
    }
    
    allIdeasGrid.innerHTML = filteredIdeas.map(idea => `
        <div class="idea-card">
            <div class="idea-header">
                <span class="idea-category">${idea.category}</span>
            </div>
            <h3 class="idea-title">${escapeHtml(idea.title)}</h3>
            <p class="idea-description">${escapeHtml(idea.description)}</p>
            <div class="dept-badge">${idea.department}</div>
            <div class="idea-footer">
                <span class="idea-author">👤 ${escapeHtml(idea.author)}</span>
                <span class="idea-date">${formatDate(idea.createdAt)}</span>
            </div>
        </div>
    `).join('');
}

async function handleShareCommonIdea(e) {
    e.preventDefault();
    
    const idea = {
        id: Date.now(),
        title: document.getElementById('commonIdeaTitle').value,
        description: document.getElementById('commonIdeaDescription').value,
        category: document.getElementById('commonIdeaCategory').value,
        author: currentUser.name,
        authorId: currentUser.id,
        authorPhoto: currentUser.photo || null,
        department: currentUser.department,
        type: 'common',
        createdAt: new Date().toISOString()
    };
    
    try {
        await fetch(`${API_URL}/ideas/common`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(idea)
        });
    } catch (error) {
        // Fallback to localStorage
        commonIdeas.unshift(idea);
        localStorage.setItem('dembechaCommonIdeas', JSON.stringify(commonIdeas));
    }
    
    commonIdeas.unshift(idea);
    displayCommonIdeas(currentFilter);
    hideModal(commonIdeaModal);
    document.getElementById('commonIdeaForm').reset();
    alert('Idea shared with all students!');
}

// Filter Tabs
function setupFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const dept = tab.getAttribute('data-dept');
            currentFilter = dept;
            displayCommonIdeas(dept);
        });
    });
}

// Resource Tabs
function setupResourceTabs() {
    const resourceTabs = document.querySelectorAll('.resource-tab');
    resourceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            resourceTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.getAttribute('data-category');
            currentResourceFilter = category;
            displayResources(category);
        });
    });
}

// Resources Functions
async function loadResources() {
    if (!currentUser) {
        resourcesGrid.innerHTML = '<div class="loading">Login to access study resources</div>';
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/resources/${currentUser.department}`);
        const data = await response.json();
        resources = data.resources || [];
    } catch (error) {
        resources = JSON.parse(localStorage.getItem('dembechaResources') || '[]');
        resources = resources.filter(r => r.department === currentUser.department);
    }
    
    displayResources('all');
}

function displayResources(filterCategory = 'all') {
    let filteredResources = resources;
    
    if (filterCategory !== 'all') {
        filteredResources = resources.filter(r => r.type === filterCategory);
    }
    
    if (filteredResources.length === 0) {
        resourcesGrid.innerHTML = '<div class="loading">No resources yet. Be the first to share!</div>';
        return;
    }
    
    resourcesGrid.innerHTML = filteredResources.map(resource => `
        <div class="resource-card">
            <span class="resource-type-badge">${getResourceTypeLabel(resource.type)}</span>
            <h3 class="resource-title">${escapeHtml(resource.title)}</h3>
            <p class="resource-description">${escapeHtml(resource.description)}</p>
            ${resource.fileData ? `
                <button class="download-btn" onclick="downloadResource('${resource.id}', '${escapeHtml(resource.fileName)}')">
                    📥 Download ${resource.fileName}
                </button>
            ` : ''}
            ${resource.link ? `<a href="${resource.link}" target="_blank" class="resource-link">Access Resource →</a>` : ''}
            <div class="idea-footer" style="margin-top: 1rem;">
                <span class="idea-author">👤 ${escapeHtml(resource.author)}</span>
                <span class="idea-date">${formatDate(resource.createdAt)}</span>
            </div>
        </div>
    `).join('');
}

function getResourceTypeLabel(type) {
    const labels = {
        'notes': '📝 Study Notes',
        'books': '📚 Books & PDFs',
        'videos': '🎥 Video Tutorial',
        'presentation': '📊 Presentation',
        'assignment': '📋 Assignment',
        'tools': '🛠️ Study Tool'
    };
    return labels[type] || type;
}

// Password toggle function
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.toggle-password');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.querySelector('.eye-icon').textContent = '🙈';
    } else {
        input.type = 'password';
        button.querySelector('.eye-icon').textContent = '👁️';
    }
}

// Forgot password function
async function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    const resetMessage = document.getElementById('resetMessage');
    
    try {
        const response = await fetch(`${API_URL}/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        
        const data = await response.json();
        
        resetMessage.classList.remove('hidden', 'error');
        resetMessage.classList.add('success');
        resetMessage.textContent = 'Password reset instructions sent to your email!';
        
        setTimeout(() => {
            hideModal(forgotPasswordModal);
            resetMessage.classList.add('hidden');
            document.getElementById('forgotPasswordForm').reset();
        }, 3000);
    } catch (error) {
        // Fallback for demo
        const users = JSON.parse(localStorage.getItem('dembechaUsers') || '[]');
        const user = users.find(u => u.email === email);
        
        if (user) {
            resetMessage.classList.remove('hidden', 'error');
            resetMessage.classList.add('success');
            resetMessage.textContent = `Password reset link sent to ${email}. Check your email!`;
            
            // In a real app, send email here
            console.log('Reset password for:', email);
            
            setTimeout(() => {
                hideModal(forgotPasswordModal);
                resetMessage.classList.add('hidden');
                document.getElementById('forgotPasswordForm').reset();
            }, 3000);
        } else {
            resetMessage.classList.remove('hidden', 'success');
            resetMessage.classList.add('error');
            resetMessage.textContent = 'Email not found. Please check and try again.';
        }
    }
}

async function handleShareResource(e) {
    e.preventDefault();
    
    const fileInput = document.getElementById('resourceFile');
    const file = fileInput.files[0];
    
    const resource = {
        id: Date.now(),
        title: document.getElementById('resourceTitle').value,
        description: document.getElementById('resourceDescription').value,
        type: document.getElementById('resourceType').value,
        link: document.getElementById('resourceLink').value,
        author: currentUser.name,
        authorId: currentUser.id,
        authorPhoto: currentUser.photo || null,
        department: currentUser.department,
        createdAt: new Date().toISOString()
    };
    
    // Handle file upload
    if (file) {
        if (file.size > 10 * 1024 * 1024) {
            alert('File size must be less than 10MB');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = async function(e) {
            resource.fileData = e.target.result;
            resource.fileName = file.name;
            resource.fileType = file.type;
            
            await saveResource(resource);
        };
        reader.readAsDataURL(file);
    } else {
        await saveResource(resource);
    }
}

async function saveResource(resource) {
    try {
        await fetch(`${API_URL}/resources`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resource)
        });
    } catch (error) {
        const allResources = JSON.parse(localStorage.getItem('dembechaResources') || '[]');
        allResources.unshift(resource);
        localStorage.setItem('dembechaResources', JSON.stringify(allResources));
    }
    
    resources.unshift(resource);
    displayResources(currentResourceFilter);
    hideModal(resourceModal);
    document.getElementById('resourceForm').reset();
    alert('Resource shared successfully!');
}

// Download resource function
function downloadResource(resourceId, fileName) {
    const resource = resources.find(r => r.id == resourceId);
    if (resource && resource.fileData) {
        const link = document.createElement('a');
        link.href = resource.fileData;
        link.download = fileName;
        link.click();
    }
}

// Make downloadResource available globally
window.downloadResource = downloadResource;

// Motivational Quotes
const motivationalQuotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "Your education is a dress rehearsal for a life that is yours to lead.",
        author: "Nora Ephron"
    },
    {
        text: "The beautiful thing about learning is that no one can take it away from you.",
        author: "B.B. King"
    },
    {
        text: "Education is the most powerful weapon which you can use to change the world.",
        author: "Nelson Mandela"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "You are never too old to set another goal or to dream a new dream.",
        author: "C.S. Lewis"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins"
    },
    {
        text: "Strive not to be a success, but rather to be of value.",
        author: "Albert Einstein"
    },
    {
        text: "The mind is everything. What you think you become.",
        author: "Buddha"
    },
    {
        text: "You don't have to be great to start, but you have to start to be great.",
        author: "Zig Ziglar"
    },
    {
        text: "Take care of your body. It's the only place you have to live.",
        author: "Jim Rohn"
    }
];

function loadMotivationalQuote() {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${randomQuote.text}"`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
}

// Psychology Books - Read Online
async function loadPsychologyBooks() {
    const psychologyBooks = [
        {
            title: "The Power of Now",
            author: "Eckhart Tolle",
            description: "A guide to spiritual enlightenment and living in the present moment. Learn to quiet your mind and find peace.",
            link: "https://archive.org/details/the-power-of-now-eckhart-tolle",
            cover: "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg"
        },
        {
            title: "Thinking, Fast and Slow",
            author: "Daniel Kahneman",
            description: "Explores the two systems that drive the way we think and make decisions. Nobel Prize winner's insights.",
            link: "https://archive.org/details/thinking-fast-and-slow-daniel-kahneman",
            cover: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg"
        },
        {
            title: "Man's Search for Meaning",
            author: "Viktor E. Frankl",
            description: "A psychiatrist's memoir of survival in Nazi death camps and lessons about finding purpose in suffering.",
            link: "https://archive.org/details/mans-search-for-meaning",
            cover: "https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg"
        },
        {
            title: "The Psychology of Money",
            author: "Morgan Housel",
            description: "Timeless lessons on wealth, greed, and happiness. How to think about money and make better financial decisions.",
            link: "https://archive.org/details/psychology-of-money",
            cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
        },
        {
            title: "Emotional Intelligence",
            author: "Daniel Goleman",
            description: "Why emotional intelligence can matter more than IQ for success in life, work, and relationships.",
            link: "https://archive.org/details/emotional-intelligence-daniel-goleman",
            cover: "https://covers.openlibrary.org/b/isbn/9780553383713-L.jpg"
        },
        {
            title: "The Happiness Hypothesis",
            author: "Jonathan Haidt",
            description: "Finding modern truth in ancient wisdom about happiness. Ten great ideas from philosophy and psychology.",
            link: "https://archive.org/details/happiness-hypothesis",
            cover: "https://covers.openlibrary.org/b/isbn/9780465028023-L.jpg"
        },
        {
            title: "Mindset: The New Psychology of Success",
            author: "Carol S. Dweck",
            description: "How we can learn to fulfill our potential through growth mindset. Change your mindset, change your life.",
            link: "https://archive.org/details/mindset-carol-dweck",
            cover: "https://covers.openlibrary.org/b/isbn/9780345472328-L.jpg"
        },
        {
            title: "Flow: The Psychology of Optimal Experience",
            author: "Mihaly Csikszentmihalyi",
            description: "The secret to happiness and achieving peak performance. How to enter the state of flow in your daily life.",
            link: "https://archive.org/details/flow-psychology",
            cover: "https://covers.openlibrary.org/b/isbn/9780061339202-L.jpg"
        },
        {
            title: "The Body Keeps the Score",
            author: "Bessel van der Kolk",
            description: "Brain, mind, and body in the healing of trauma. Revolutionary understanding of how trauma affects the body.",
            link: "https://archive.org/details/body-keeps-score",
            cover: "https://covers.openlibrary.org/b/isbn/9780143127741-L.jpg"
        }
    ];
    
    const booksGrid = document.getElementById('psychologyBooks');
    booksGrid.innerHTML = psychologyBooks.map((book, index) => `
        <div class="book-card" style="animation-delay: ${index * 0.1}s">
            <div class="book-cover">
                <img src="${book.cover}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/200x300/667eea/ffffff?text=${encodeURIComponent(book.title)}'">
            </div>
            <div class="book-info">
                <h4 class="book-title">${book.title}</h4>
                <p class="book-author">by ${book.author}</p>
                <p class="book-description">${book.description}</p>
                <a href="${book.link}" target="_blank" class="btn-read-book">📖 Read Online Free</a>
            </div>
        </div>
    `).join('');
}



// News Functions
async function loadNews() {
    newsGrid.innerHTML = '<div class="loading">Loading latest news...</div>';
    
    let allNews = [];
    
    // Try multiple free news sources
    try {
        // 1. Try NewsData.io (Free tier: 200 requests/day)
        const newsDataResponse = await fetch('https://newsdata.io/api/1/news?apikey=pub_61049e2d8a8f88f5ddaee19c0e8e0b0e5e0e8&language=en&category=technology,science,health,business,education');
        const newsDataResult = await newsDataResponse.json();
        
        if (newsDataResult.results && newsDataResult.results.length > 0) {
            allNews = newsDataResult.results.map(article => ({
                title: article.title,
                description: article.description || article.content,
                url: article.link,
                urlToImage: article.image_url || 'https://via.placeholder.com/400x200/667eea/ffffff?text=News',
                department: getCategoryDepartment(article.category)
            }));
        }
    } catch (error) {
        console.log('NewsData.io failed, trying alternatives...');
    }
    
    // 2. Try The Guardian API (Free, no key needed for basic access)
    if (allNews.length < 6) {
        try {
            const guardianResponse = await fetch('https://content.guardianapis.com/search?api-key=test&show-fields=thumbnail,trailText&page-size=10');
            const guardianData = await guardianResponse.json();
            
            if (guardianData.response && guardianData.response.results) {
                const guardianNews = guardianData.response.results.map(article => ({
                    title: article.webTitle,
                    description: article.fields?.trailText || 'Read more on The Guardian',
                    url: article.webUrl,
                    urlToImage: article.fields?.thumbnail || 'https://via.placeholder.com/400x200/764ba2/ffffff?text=Guardian',
                    department: 'All Departments'
                }));
                allNews = [...allNews, ...guardianNews];
            }
        } catch (error) {
            console.log('Guardian API failed');
        }
    }
    
    // 3. Try Dev.to API for tech news (Free, no key needed)
    if (allNews.length < 9) {
        try {
            const devToResponse = await fetch('https://dev.to/api/articles?per_page=6&top=7');
            const devToData = await devToResponse.json();
            
            if (devToData && devToData.length > 0) {
                const devToNews = devToData.map(article => ({
                    title: article.title,
                    description: article.description || 'Read this article on Dev.to',
                    url: article.url,
                    urlToImage: article.cover_image || article.social_image || 'https://via.placeholder.com/400x200/ec4899/ffffff?text=Dev.to',
                    department: 'Computer Science'
                }));
                allNews = [...allNews, ...devToNews];
            }
        } catch (error) {
            console.log('Dev.to API failed');
        }
    }
    
    // If we got real news, display it
    if (allNews.length > 0) {
        displayNews(allNews.slice(0, 9));
        return;
    }
    
    // Fallback if all APIs fail
    console.log('All APIs failed, using fallback news');
    
    // Fallback news for all departments
    const fallbackNews = [
        {
            title: "🎓 New Scholarship Opportunities for All Students",
            description: "Multiple scholarship programs announced for students across all departments. Applications open now.",
            department: "All Departments",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/667eea/ffffff?text=Scholarships"
        },
        {
            title: "💻 Computer Science: AI Breakthrough in Machine Learning",
            description: "Researchers announce major advancement in artificial intelligence that could transform technology.",
            department: "Computer Science",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/764ba2/ffffff?text=AI+News"
        },
        {
            title: "🏗️ Engineering: Sustainable Building Materials Innovation",
            description: "New eco-friendly construction materials developed by engineering students show promising results.",
            department: "Engineering",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/ec4899/ffffff?text=Engineering"
        },
        {
            title: "💼 Business: Entrepreneurship Workshop Next Week",
            description: "Learn how to start your own business with industry experts. Free for all business students.",
            department: "Business",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/10b981/ffffff?text=Business"
        },
        {
            title: "🏥 Medicine: New Medical Research Findings Published",
            description: "Medical students contribute to groundbreaking research on disease prevention and treatment.",
            department: "Medicine",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/f59e0b/ffffff?text=Medicine"
        },
        {
            title: "🌾 Agriculture: Organic Farming Techniques Workshop",
            description: "Learn modern organic farming methods that increase yield while protecting the environment.",
            department: "Agriculture",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/22c55e/ffffff?text=Agriculture"
        },
        {
            title: "📚 Education: New Teaching Methods Transform Learning",
            description: "Innovative teaching approaches show significant improvement in student engagement and outcomes.",
            department: "Education",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/8b5cf6/ffffff?text=Education"
        },
        {
            title: "🔬 Natural Sciences: Climate Research Project Launched",
            description: "Students and faculty collaborate on important climate change research initiative.",
            department: "Natural Sciences",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/ef4444/ffffff?text=Science"
        },
        {
            title: "🎨 Arts: Student Art Exhibition Opens This Month",
            description: "Showcase of creative works from talented students across arts and humanities departments.",
            department: "Arts & Humanities",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/f97316/ffffff?text=Arts"
        },
        {
            title: "⚖️ Law: Legal Aid Clinic Helps Local Community",
            description: "Law students provide free legal consultation services to community members in need.",
            department: "Law",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/06b6d4/ffffff?text=Law"
        },
        {
            title: "🌍 Campus Life: Inter-Department Sports Tournament",
            description: "Annual sports competition brings together students from all departments for friendly competition.",
            department: "All Departments",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/ec4899/ffffff?text=Sports"
        },
        {
            title: "📖 Library: Extended Hours During Exam Period",
            description: "University library announces 24/7 access for students during final examination period.",
            department: "All Departments",
            url: "#",
            urlToImage: "https://via.placeholder.com/400x200/6366f1/ffffff?text=Library"
        }
    ];
    
    // Shuffle and display random 9 news items
    const shuffled = fallbackNews.sort(() => 0.5 - Math.random());
    displayNews(shuffled.slice(0, 9));
}

// Helper function to map categories to departments
function getCategoryDepartment(category) {
    const categoryMap = {
        'technology': 'Computer Science',
        'science': 'Natural Sciences',
        'health': 'Medicine',
        'business': 'Business',
        'education': 'Education',
        'environment': 'Agriculture',
        'politics': 'Social Sciences',
        'sports': 'All Departments',
        'entertainment': 'Arts & Humanities'
    };
    
    if (Array.isArray(category)) {
        return categoryMap[category[0]] || 'All Departments';
    }
    
    return categoryMap[category] || 'All Departments';
}

function displayNews(articles) {
    newsGrid.innerHTML = articles.map(article => `
        <div class="news-card">
            <img src="${article.urlToImage || 'https://via.placeholder.com/400x200'}" alt="${article.title}" class="news-image">
            <div class="news-content">
                ${article.department ? `<div class="news-dept-badge">${article.department}</div>` : ''}
                <h3 class="news-title">${escapeHtml(article.title)}</h3>
                <p class="news-description">${escapeHtml(article.description || 'No description available')}</p>
                <a href="${article.url}" target="_blank" class="news-link">Read More →</a>
            </div>
        </div>
    `).join('');
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
