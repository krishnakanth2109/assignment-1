// Utility functions
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Login/Signup Page Logic
if (window.location.pathname.endsWith('/index.html') || window.location.pathname === '/') {
    document.addEventListener('DOMContentLoaded', function() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const loginBox = document.getElementById('loginBox');
        const signupBox = document.getElementById('signupBox');
        const showSignup = document.getElementById('showSignup');
        const showLogin = document.getElementById('showLogin');

        // Toggle between login and signup forms
        showSignup.addEventListener('click', function(e) {
            e.preventDefault();
            loginBox.style.display = 'none';
            signupBox.style.display = 'block';
        });

        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            signupBox.style.display = 'none';
            loginBox.style.display = 'block';
        });

        // Handle login
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            // In a real app, you would make an API call here
            // For demo purposes, we'll just redirect
            window.location.href = `dashboard.html?email=${encodeURIComponent(email)}`;
        });

        // Handle signup
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;

            // In a real app, you would make an API call here
            alert('Signup successful! Please login with your credentials.');
            signupBox.style.display = 'none';
            loginBox.style.display = 'block';
            document.getElementById('loginEmail').value = email;
        });
    });
}

// Dashboard Page Logic
if (window.location.pathname.endsWith('/dashboard.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        const email = getQueryParam('email');
        if (!email) {
            window.location.href = 'index.html';
            return;
        }

        // DOM elements
        const dashboardContent = document.getElementById('dashboardContent');
        const leaderboardContent = document.getElementById('leaderboardContent');
        const dashboardBtn = document.getElementById('dashboardBtn');
        const leaderboardBtn = document.getElementById('leaderboardBtn');
        const logoutBtn = document.getElementById('logoutBtn');

        // Set user data
        document.getElementById('userName').textContent = email.split('@')[0] || 'User';
        document.getElementById('referralCode').textContent = email.split('@')[0].toUpperCase() + '2023';
        document.getElementById('amountRaised').textContent = '1,250';

        // Add sample rewards
        const rewardsList = document.getElementById('rewardsList');
        rewardsList.innerHTML = '';
        ['Bronze Badge', 'Early Access Feature'].forEach(reward => {
            const li = document.createElement('li');
            li.textContent = reward;
            rewardsList.appendChild(li);
        });

        // Load leaderboard data
        function loadLeaderboard() {
            const tableBody = document.getElementById('leaderboardTable');
            tableBody.innerHTML = '';
            
            [
                { name: 'Top Intern', amount: '5,000', isCurrentUser: false },
                { name: 'Second Intern', amount: '3,200', isCurrentUser: false },
                { name: email.split('@')[0] || 'You', amount: '1,250', isCurrentUser: true }
            ].forEach((item, index) => {
                const row = document.createElement('tr');
                if (item.isCurrentUser) {
                    row.classList.add('highlight');
                }
                
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>$${item.amount}</td>
                `;
                
                tableBody.appendChild(row);
            });
        }

        // Tab navigation
        dashboardBtn.addEventListener('click', function() {
            dashboardContent.style.display = 'block';
            leaderboardContent.style.display = 'none';
            dashboardBtn.classList.add('active');
            leaderboardBtn.classList.remove('active');
        });

        leaderboardBtn.addEventListener('click', function() {
            dashboardContent.style.display = 'none';
            leaderboardContent.style.display = 'block';
            leaderboardBtn.classList.add('active');
            dashboardBtn.classList.remove('active');
            loadLeaderboard();
        });

        // Logout
        logoutBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });

        // Initial load
        loadLeaderboard();
    });
}