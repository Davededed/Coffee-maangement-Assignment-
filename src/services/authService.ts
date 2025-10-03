import { User, SignUpFormData, LoginFormData } from '@/types';

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

class AuthService {
  signUp(data: SignUpFormData): string {
    const users = this.getUsers();
    
    if (users.find(u => u.username === data.username)) {
      throw new Error('Username already exists');
    }
    
    if (users.find(u => u.email === data.email)) {
      throw new Error('Email already exists');
    }
    
    const newUser: User = {
      username: data.username,
      email: data.email,
      password: data.password 
    };
    
    users.push(newUser);
    this.saveUsers(users);
    this.setCurrentUser(data.username);
    
    return data.username;
  }
  
  login(data: LoginFormData): string {
    const users = this.getUsers();
    const user = users.find(
      u => u.username === data.username && u.password === data.password
    );
    
    if (!user) {
      throw new Error('Invalid username or password');
    }
    
    this.setCurrentUser(data.username);
    return data.username;
  }
  
  logout(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
  
  getCurrentUser(): string | null {
    return localStorage.getItem(CURRENT_USER_KEY);
  }
  
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
  
  private getUsers(): User[] {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  }
  
  private saveUsers(users: User[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  
  private setCurrentUser(username: string): void {
    localStorage.setItem(CURRENT_USER_KEY, username);
  }
}

export const authService = new AuthService();