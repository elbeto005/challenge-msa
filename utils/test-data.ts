import { RegisterData } from "../pages/register.page";

// Builds a new user with a unique email (timestamp) for each call
export function createUser(): RegisterData {
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const email = `qa.test+${uniqueId}@test.com`;
  const user : RegisterData = { 
        gender: 'Female',
        firstName: 'Maria',
        lastName: 'Romero',
        email: email,
        password: 'Test0000.',
        confirmPassword: 'Test0000.'
    }  
  return user;
}