// MENTOR-MENTEE CONNECT - JavaScript Functionality with Enhanced Animations

// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
const menuToggle = document.getElementById('menu-toggle');
const dashboard = document.getElementById('dashboard');
const messagesSection = document.getElementById('messages');
const resourcesSection = document.getElementById('resources');
const profileSection = document.getElementById('profile');
const actionButtons = document.querySelectorAll('.action-button');
const chatItems = document.querySelectorAll('.chat-item');
const messageInput = document.querySelector('.message-input input');
const sendButton = document.querySelector('.send-button');
const messageArea = document.querySelector('.message-area');
const editProfileBtn = document.querySelector('.edit-button');
const logoutBtn = document.querySelector('.cta-button');
const resourceCards = document.querySelectorAll('.resource-card');

// ===== Add Loading Animation on Page Load =====
function addPageLoadAnimation() {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        setTimeout(() => {
            section.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ===== Mobile Menu Toggle with Animation =====
if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        // Add rotation animation to menu icon
        menuToggle.style.transform = menuToggle.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0)';
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        if (menuToggle) {
            menuToggle.classList.remove('active');
            menuToggle.style.transform = 'rotate(0)';
        }
    });
});

// ===== Smooth Navigation with Enhanced Effects =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Add pulse effect
            target.style.animation = 'pulse 0.5s ease';
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveNav(this.getAttribute('href'));
        }
    });
});

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
    }
`;
document.head.appendChild(style);

function setActiveNav(sectionId) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
            // Add ripple effect
            addRippleEffect(link);
        }
    });
}

// Add ripple effect to buttons
function addRippleEffect(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    ripple.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    `;
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// ===== Messaging System with Enhanced UX =====
let messageCount = 3;

if (sendButton) {
    sendButton.addEventListener('click', sendMessage);
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
        
        // Add focus effect to input
        messageInput.addEventListener('focus', function() {
            this.parentElement.style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.2)';
        });
        
        messageInput.addEventListener('blur', function() {
            this.parentElement.style.boxShadow = 'none';
        });
    }
}

function sendMessage() {
    const text = messageInput.value.trim();
    
    if (text.length === 0) {
        showAlert('Oops!', 'Please type a message before sending.');
        return;
    }

    // Create new message element with animation
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message sent';
    
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <p>${escapeHtml(text)}</p>
        <span class="time">${time}</span>
    `;
    
    messageArea.appendChild(messageDiv);
    messageArea.scrollTop = messageArea.scrollHeight;
    
    messageInput.value = '';
    messageInput.focus();
    
    // Add bounce animation to send button
    sendButton.style.animation = 'buttonBounce 0.5s ease';
    setTimeout(() => {
        sendButton.style.animation = '';
    }, 500);
    
    // Auto reply simulation with typing indicator
    showTypingIndicator();
    setTimeout(() => {
        removeTypingIndicator();
        const replyDiv = document.createElement('div');
        replyDiv.className = 'message-received';
        const replies = [
            '👍 Thanks for sharing!',
            '💡 Great point!',
            '✨ I understand. Let me help you with that.',
            '😊 That sounds good to me!',
            '🤔 Can you provide more details?'
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const replyTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        replyDiv.innerHTML = `
            <p>${randomReply}</p>
            <span class="time">${replyTime}</span>
        `;
        
        messageArea.appendChild(replyDiv);
        messageArea.scrollTop = messageArea.scrollHeight;
    }, 800);
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message-received';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `<p>✏️ Typing...</p>`;
    messageArea.appendChild(typingDiv);
    messageArea.scrollTop = messageArea.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ===== Chat Item Selection with Animation =====
chatItems.forEach(item => {
    item.addEventListener('click', function() {
        chatItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        const chatWindow = document.querySelector('.chat-window');
        if (chatWindow) {
            chatWindow.style.display = 'flex';
            chatWindow.style.animation = 'slideIn 0.3s ease';
        }
        
        addRippleEffect(this);
    });
});

// ===== Quick Actions with Enhanced Feedback =====
actionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const action = this.textContent.trim();
        addRippleEffect(this);
        handleQuickAction(action);
    });
});

function handleQuickAction(action) {
    if (action.includes('Message')) {
        messagesSection.scrollIntoView({ behavior: 'smooth' });
        if (messageInput) {
            messageInput.focus();
            messageInput.style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.3)';
        }
    } else if (action.includes('Resources')) {
        resourcesSection.scrollIntoView({ behavior: 'smooth' });
        addCardsAnimation();
    } else if (action.includes('Meeting')) {
        showAlert('✅ Success', 'Meeting with your mentor has been scheduled for tomorrow at 2:00 PM!');
    }
}

function addCardsAnimation() {
    resourceCards.forEach((card, index) => {
        card.style.animation = `slideUp 0.5s ease ${index * 0.1}s`;
    });
}

// ===== Edit Profile with Beautiful Modal =====
if (editProfileBtn) {
    editProfileBtn.addEventListener('click', function() {
        addRippleEffect(this);
        showEditProfileModal();
    });
}

function showEditProfileModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h2>✏️ Edit Profile</h2>
            <form id="edit-profile-form">
                <div class="form-group">
                    <label>👤 Full Name</label>
                    <input type="text" id="full-name" placeholder="Enter your full name" required>
                </div>
                <div class="form-group">
                    <label>📧 Email</label>
                    <input type="email" id="email" placeholder="Enter your email" required>
                </div>
                <div class="form-group">
                    <label>✍️ Bio</label>
                    <textarea id="bio" placeholder="Tell us about yourself..." rows="4"></textarea>
                </div>
                <button type="submit" class="cta-button" style="width: 100%; border-radius: 8px;">💾 Save Changes</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }
    });
    
    const form = modal.querySelector('#edit-profile-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showAlert('✅ Success', 'Your profile has been updated successfully!');
        setTimeout(() => {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }, 1000);
    });
}

// ===== Resource Card Interactions =====
resourceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

document.querySelectorAll('.link-button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        addRippleEffect(this);
        const resourceName = this.parentElement.querySelector('h3').textContent;
        showAlert('📚 Learning Resource', `Opening: ${resourceName}`);
    });
});

// ===== Logout with Confirmation =====
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            showAlert('👋 Goodbye', 'You have been logged out successfully.');
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }
    });
}

// ===== Enhanced Alert Modal =====
function showAlert(title, message) {
    const modal = document.createElement('div');
    modal.className = 'alert-modal';
    modal.innerHTML = `
        <div class="alert-content">
            <h3>${title}</h3>
            <p>${message}</p>
            <button class="alert-close cta-button">Close</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.alert-close');
    closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
    
    setTimeout(() => {
        if (modal.parentElement) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }
    }, 5000);
}

// ===== Active Navigation on Scroll =====
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
            const sectionId = section.getAttribute('id');
            setActiveNav(`#${sectionId}`);
        }
    });
});

// ===== Page Load Initialization =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 MENTOR-MENTEE CONNECT - Page Loaded');
    
    // Update copyright year dynamically
    const currentYear = new Date().getFullYear();
    const copyrightElement = document.getElementById('copyright');
    if (copyrightElement) {
        copyrightElement.innerHTML = `&copy; ${currentYear} MENTOR-MENTEE CONNECT. All rights reserved.`;
    }
    
    // Add page load animations
    addPageLoadAnimation();
    
    // Set default active nav
    setActiveNav('#dashboard');
    
    // Make message area scrollable
    if (messageArea) {
        messageArea.scrollTop = messageArea.scrollHeight;
    }
    
    // Initialize chat options with enhanced interactions
    const chatOptions = document.querySelectorAll('.chat-options i');
    chatOptions.forEach(icon => {
        icon.style.cursor = 'pointer';
        icon.addEventListener('click', function() {
            const action = this.classList.contains('bx-video-plus') ? '📹 Video Call' : '☎️ Voice Call';
            showAlert('📞 Call', `Starting ${action}...`);
        });
    });
    
    // Add button hover scale effects
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
});

// ===== Window Resize Handler =====
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        if (menuToggle) {
            menuToggle.classList.remove('active');
            menuToggle.style.transform = 'rotate(0)';
        }
    }
});

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        if (messageInput) messageInput.focus();
    }
    
    if (e.ctrlKey && e.key === 'h') {
        e.preventDefault();
        dashboard.scrollIntoView({ behavior: 'smooth' });
    }
});

// ===== Chat Search with Live Filtering =====
const createChatSearch = function() {
    const chatList = document.querySelector('.chat-list');
    if (chatList) {
        const searchBox = document.createElement('input');
        searchBox.type = 'text';
        searchBox.placeholder = '🔍 Search chats...';
        searchBox.className = 'chat-search';
        searchBox.style.cssText = `
            width: 100%;
            padding: 0.8rem;
            margin-bottom: 1.5rem;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            font-size: 0.95rem;
            transition: all 0.3s ease;
            background: #f8fafc;
        `;
        
        searchBox.addEventListener('focus', function() {
            this.style.borderColor = '#7c3aed';
            this.style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.1)';
        });
        
        searchBox.addEventListener('blur', function() {
            this.style.borderColor = '#e2e8f0';
            this.style.boxShadow = 'none';
        });
        
        chatList.insertBefore(searchBox, chatList.querySelector('h3').nextElementSibling);
        
        searchBox.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            chatItems.forEach(item => {
                const name = item.querySelector('h4').textContent.toLowerCase();
                const match = name.includes(searchTerm);
                item.style.display = match ? 'flex' : 'none';
                if (match) {
                    item.style.animation = 'slideIn 0.3s ease';
                }
            });
        });
    }
};

createChatSearch();

// ===== Device-Specific Features =====
function handleDeviceFeatures() {
    const isTouchDevice = () => {
        return (('ontouchstart' in window) ||
                (navigator.maxTouchPoints > 0) ||
                (navigator.msMaxTouchPoints > 0));
    };
    
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }
    
    window.addEventListener('orientationchange', function() {
        console.log('📱 Orientation changed to: ' + window.orientation);
    });
}

handleDeviceFeatures();

// ===== Performance Optimization =====
const images = document.querySelectorAll('img[data-src]');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.src = entry.target.dataset.src;
                observer.unobserve(entry.target);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Handle broken images with graceful fallback
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Cdefs%3E%3ClinearGradient id="grad"%3E%3Cstop offset="0%" style="stop-color:#7c3aed;stop-opacity:1" /%3E%3Cstop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23grad)" width="100" height="100"/%3E%3Ctext x="50" y="50" font-size="16" fill="white" text-anchor="middle" dy=".3em" font-weight="bold"%3E📷%3C/text%3E%3C/svg%3E';
        this.style.backgroundColor = 'transparent';
    });
});
