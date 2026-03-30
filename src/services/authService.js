import { seedUsers } from '../data/mockUsers';
import { generateId } from '../utils/generateId';
import { resolveMockData } from '../utils/mockResponse';

export const getSeedUsers = async () => resolveMockData(seedUsers);

export const loginUser = async (credentials, users) => {
  const normalizedEmail = credentials.email.trim().toLowerCase();
  const matchedUser = users.find(
    (user) =>
      user.email.toLowerCase() === normalizedEmail && user.password === credentials.password
  );

  if (!matchedUser) {
    throw new Error('Invalid email or password.');
  }

  return resolveMockData(matchedUser);
};

export const signupUser = async (payload, users) => {
  const normalizedEmail = payload.email.trim().toLowerCase();
  const emailAlreadyExists = users.some(
    (user) => user.email.toLowerCase() === normalizedEmail
  );

  if (emailAlreadyExists) {
    throw new Error('An account with this email already exists.');
  }

  return resolveMockData({
    id: generateId('usr'),
    name: payload.name.trim(),
    email: normalizedEmail,
    password: payload.password,
    role: 'user',
  });
};
