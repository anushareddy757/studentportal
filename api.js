// API Service Layer for Student Networking Portal - Single Port Configuration
class APIService {
  constructor() {
    // SINGLE PORT CONFIGURATION - All APIs use port 3000
    this.port = 3000;
    this.baseURL = `http://localhost:${this.port}/api`;
    this.token = localStorage.getItem('authToken');
    
    // Validate single port configuration
    this.validatePortConfiguration();
  }

  // Validate that all endpoints use the same port
  validatePortConfiguration() {
    console.log(`🌐 API Service initialized on single port: ${this.port}`);
    console.log(`📡 Base URL: ${this.baseURL}`);
  }

  // Helper method to get headers with authentication
  getHeaders(includeAuth = true) {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (includeAuth && this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Enhanced helper method for API requests with single port validation
  async makeRequest(endpoint, options = {}) {
    try {
      // Ensure all requests use the single port
      const url = `${this.baseURL}${endpoint}`;
      
      // Log the request for debugging
      console.log(`🔗 API Request: ${options.method || 'GET'} ${url}`);
      
      const config = {
        ...options,
        headers: {
          ...this.getHeaders(options.auth !== false),
          ...options.headers,
        },
      };

      const response = await fetch(url, config);
      
      // Handle different response types
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = { message: await response.text() };
      }

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      console.log(`✅ API Response: ${response.status} ${response.statusText}`);
      return data;
    } catch (error) {
      console.error(`❌ API Request failed for ${endpoint}:`, error);
      
      // Enhanced error handling for connection issues
      if (error.message.includes('fetch')) {
        throw new Error(`Cannot connect to server on port ${this.port}. Make sure the server is running.`);
      }
      
      throw error;
    }
  }

  // Test server connectivity on single port
  async testConnection() {
    try {
      const response = await fetch(`http://localhost:${this.port}/api/health`);
      return response.ok;
    } catch (error) {
      console.error(`❌ Server not accessible on port ${this.port}`);
      return false;
    }
  }

  // Authentication Methods - All on port 3000
  async login(credentials) {
    const data = await this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
      auth: false,
    });
    
    if (data.token) {
      this.token = data.token;
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      console.log('🔐 Authentication successful - token stored');
    }
    
    return data;
  }

  async register(userData) {
    const data = await this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
      auth: false,
    });
    
    if (data.token) {
      this.token = data.token;
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      console.log('✅ Registration successful - token stored');
    }
    
    return data;
  }

  logout() {
    this.token = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    console.log('👋 Logged out successfully');
    window.location.href = 'login.html';
  }

  // User Methods - Port 3000
  async getCurrentUser() {
    return await this.makeRequest('/users/profile');
  }

  async updateProfile(profileData) {
    return await this.makeRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Spaces Methods - Port 3000
  async getSpaces() {
    return await this.makeRequest('/spaces');
  }

  async createSpace(spaceData) {
    return await this.makeRequest('/spaces', {
      method: 'POST',
      body: JSON.stringify(spaceData),
    });
  }

  async joinSpace(spaceId) {
    return await this.makeRequest(`/spaces/${spaceId}/join`, {
      method: 'POST',
    });
  }

  // Resources Methods - Port 3000
  async getResources() {
    return await this.makeRequest('/resources');
  }

  async uploadResource(formData) {
    // Special handling for file uploads - remove Content-Type header
    return await this.makeRequest('/resources/upload', {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${this.token}`,
        // Don't set Content-Type for FormData - browser will set it automatically
      },
    });
  }

  async searchResources(query) {
    return await this.makeRequest(`/resources/search?q=${encodeURIComponent(query)}`);
  }

  // AI Methods - Port 3000
  async summarizeText(text) {
    return await this.makeRequest('/ai/summarize', {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  async askQuestion(question, context = '') {
    return await this.makeRequest('/ai/question', {
      method: 'POST',
      body: JSON.stringify({ question, context }),
    });
  }

  async generateFlashcards(content) {
    return await this.makeRequest('/ai/flashcards', {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
  }

  // Events Methods - Port 3000
  async getEvents() {
    return await this.makeRequest('/events');
  }

  async registerForEvent(eventId) {
    return await this.makeRequest(`/events/${eventId}/register`, {
      method: 'POST',
    });
  }

  async createEvent(eventData) {
    return await this.makeRequest('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  // Mentors Methods - Port 3000
  async getMentors() {
    return await this.makeRequest('/mentors');
  }

  async requestMentorship(mentorId, message) {
    return await this.makeRequest('/mentors/request', {
      method: 'POST',
      body: JSON.stringify({ mentorId, message }),
    });
  }

  // Gamification Methods - Port 3000
  async getLeaderboard() {
    return await this.makeRequest('/gamification/leaderboard');
  }

  async getUserProgress() {
    return await this.makeRequest('/gamification/progress');
  }

  async getUserBadges() {
    return await this.makeRequest('/gamification/badges');
  }

  // Utility Methods
  isAuthenticated() {
    return !!this.token;
  }

  getStoredUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // Get current port configuration
  getPort() {
    return this.port;
  }

  // Get full server URL
  getServerURL() {
    return `http://localhost:${this.port}`;
  }
}

// Create global API instance with single port configuration
const api = new APIService();

// Authentication check for protected pages
function requireAuth() {
  if (!api.isAuthenticated()) {
    console.log('🔒 Authentication required - redirecting to login');
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Enhanced utility functions with port information
function showLoading(element) {
  if (element) {
    element.innerHTML = '<div style="text-align: center; padding: 20px;">🔄 Loading from server...</div>';
  }
}

function showError(element, message) {
  if (element) {
    element.innerHTML = `<div style="color: red; text-align: center; padding: 10px;">❌ Error: ${message}<br><small>Server: ${api.getServerURL()}</small></div>`;
  }
}

function showSuccess(element, message) {
  if (element) {
    element.innerHTML = `<div style="color: green; text-align: center; padding: 10px;">✅ ${message}</div>`;
  }
}

// Server connectivity check on page load
window.addEventListener('load', async () => {
  const isConnected = await api.testConnection();
  if (!isConnected) {
    console.warn(`⚠️ Cannot connect to server on port ${api.getPort()}. Please start the server.`);
  } else {
    console.log(`✅ Connected to server on port ${api.getPort()}`);
  }
});
