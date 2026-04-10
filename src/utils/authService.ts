// Mock authentication service
export const mockAuthService = {
  login: async (email: string, password: string, role: 'employer' | 'candidate') => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock credentials for demo
        const validCredentials: Record<string, string> = {
          'employer@akij.work': 'password123',
          'candidate@akij.work': 'password123',
          'admin@akij.work': 'admin123',
        };

        if (validCredentials[email] === password) {
          resolve({
            id: Math.random().toString(36).substr(2, 9),
            email,
            role,
            name: email.split('@')[0],
          });
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 1000);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(null);
      }, 500);
    });
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  setCurrentUser: (user: any) => {
    localStorage.setItem('user', JSON.stringify(user));
  },

  clearUser: () => {
    localStorage.removeItem('user');
  },
};
