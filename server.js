// Dembecha Students Website Server
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Data files
const USERS_FILE = path.join(__dirname, 'users.json');
const DEPT_IDEAS_FILE = path.join(__dirname, 'dept-ideas.json');
const COMMON_IDEAS_FILE = path.join(__dirname, 'common-ideas.json');
const RESOURCES_FILE = path.join(__dirname, 'resources.json');

// Initialize data files
if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(DEPT_IDEAS_FILE)) {
    fs.writeFileSync(DEPT_IDEAS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(COMMON_IDEAS_FILE)) {
    fs.writeFileSync(COMMON_IDEAS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(RESOURCES_FILE)) {
    fs.writeFileSync(RESOURCES_FILE, JSON.stringify([]));
}

// Helper functions
function readJSON(file) {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJSON(file, data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Routes

// Signup
app.post('/api/signup', (req, res) => {
    try {
        const users = readJSON(USERS_FILE);
        const { email } = req.body;
        
        if (users.find(u => u.email === email)) {
            return res.json({ success: false, message: 'Email already exists' });
        }
        
        users.push(req.body);
        writeJSON(USERS_FILE, users);
        
        res.json({ success: true, user: req.body });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Login
app.post('/api/login', (req, res) => {
    try {
        const users = readJSON(USERS_FILE);
        const { email, password } = req.body;
        
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            res.json({ success: true, user });
        } else {
            res.json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get department ideas
app.get('/api/ideas/department/:dept', (req, res) => {
    try {
        const allIdeas = readJSON(DEPT_IDEAS_FILE);
        const ideas = allIdeas.filter(idea => idea.department === req.params.dept);
        res.json({ success: true, ideas });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Post department idea
app.post('/api/ideas/department', (req, res) => {
    try {
        const ideas = readJSON(DEPT_IDEAS_FILE);
        ideas.unshift(req.body);
        writeJSON(DEPT_IDEAS_FILE, ideas);
        
        res.json({ success: true, idea: req.body });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get common ideas (all students)
app.get('/api/ideas/common', (req, res) => {
    try {
        const ideas = readJSON(COMMON_IDEAS_FILE);
        res.json({ success: true, ideas });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Post common idea
app.post('/api/ideas/common', (req, res) => {
    try {
        const ideas = readJSON(COMMON_IDEAS_FILE);
        ideas.unshift(req.body);
        writeJSON(COMMON_IDEAS_FILE, ideas);
        
        res.json({ success: true, idea: req.body });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get resources by department
app.get('/api/resources/:dept', (req, res) => {
    try {
        const allResources = readJSON(RESOURCES_FILE);
        const resources = allResources.filter(r => r.department === req.params.dept);
        res.json({ success: true, resources });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Post resource
app.post('/api/resources', (req, res) => {
    try {
        const resources = readJSON(RESOURCES_FILE);
        resources.unshift(req.body);
        writeJSON(RESOURCES_FILE, resources);
        
        res.json({ success: true, resource: req.body });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Forgot password
app.post('/api/forgot-password', (req, res) => {
    try {
        const { email } = req.body;
        const users = readJSON(USERS_FILE);
        const user = users.find(u => u.email === email);
        
        if (user) {
            // In a real app, send email with reset link
            // For now, just log it
            console.log(`Password reset requested for: ${email}`);
            
            // Generate reset token (in real app, save this and send via email)
            const resetToken = Date.now().toString(36) + Math.random().toString(36).substr(2);
            console.log(`Reset token: ${resetToken}`);
            
            res.json({ success: true, message: 'Reset link sent to email' });
        } else {
            res.json({ success: false, message: 'Email not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Dembecha Students Website API' });
});

app.listen(PORT, () => {
    console.log(`Dembecha Students Website running at http://localhost:${PORT}`);
});
