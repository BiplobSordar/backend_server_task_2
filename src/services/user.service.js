import ApiError from "../utils/ApiError.js";

// Mock database - in-memory array
let users = [
  {
    _id: "user_001",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    age: 25,
    isActive: true,
    createdAt: "2026-01-15T10:30:00.000Z",
    updatedAt: "2026-01-15T10:30:00.000Z"
  },
  {
    _id: "user_002",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane@example.com",
    age: 30,
    isActive: true,
    createdAt: "2026-01-14T15:20:00.000Z",
    updatedAt: "2026-01-14T15:20:00.000Z"
  },
  {
    _id: "user_003",
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob@example.com",
    age: 22,
    isActive: false,
    createdAt: "2026-01-13T09:15:00.000Z",
    updatedAt: "2026-01-13T09:15:00.000Z"
  }
];

let idCounter = 4;


//   Create a new user

export const createUser = async (payload) => {
  // Check if email already exists
  const existingUser = users.find(user => user.email === payload.email);
  
  if (existingUser) {
    throw new ApiError(409, "Email already exists.");
  }

  // Create new user
  const newUser = {
    _id: `user_${String(idCounter).padStart(3, '0')}`,
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    age: payload.age,
    isActive: payload.isActive !== undefined ? payload.isActive : true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // Add to users array
  users.push(newUser);
  idCounter++;

  // Return the new user (original array now has this user)
  return newUser;
};


//  Get all users - Returns the current users array

export const getUsers = async () => {
  // Return a copy of the users array (sorted by createdAt desc)
  return [...users].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};


  // Get user by ID

export const getUserById = async (id) => {
  // Validate ID format
  if (!id || typeof id !== 'string' || !id.startsWith('user_')) {
    throw new ApiError(400, "Invalid user id.");
  }

  // Find user in array
  const user = users.find(user => user._id === id);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  // Return a copy of the user
  return { ...user };
};


  // Update user - Creates a new array with updated user

export const updateUser = async (id, payload) => {
  // Validate ID format
  if (!id || typeof id !== 'string' || !id.startsWith('user_')) {
    throw new ApiError(400, "Invalid user id.");
  }

  // Find user index
  const userIndex = users.findIndex(user => user._id === id);

  if (userIndex === -1) {
    throw new ApiError(404, "User not found.");
  }

  // Check email uniqueness (if email is being updated)
  if (payload.email) {
    const existingUser = users.find(
      user => user.email === payload.email && user._id !== id
    );

    if (existingUser) {
      throw new ApiError(409, "Email already exists.");
    }
  }

  // Create updated user (spread operator creates a new object)
  const updatedUser = {
    ...users[userIndex], // Copy old user data
    ...payload, // Override with new data
    updatedAt: new Date().toISOString() // Update timestamp
  };

  // Replace the user in the array (original array is modified)
  users[userIndex] = updatedUser;

  // Return the updated user
  return updatedUser;
};

  // Delete user - Creates a new array without the deleted user

export const deleteUser = async (id) => {
  // Validate ID format
  if (!id || typeof id !== 'string' || !id.startsWith('user_')) {
    throw new ApiError(400, "Invalid user id.");
  }

  // Find user
  const userIndex = users.findIndex(user => user._id === id);

  if (userIndex === -1) {
    throw new ApiError(404, "User not found.");
  }

  // Get the user before deletion
  const deletedUser = { ...users[userIndex] };

  // Remove user from array (original array is modified)
  users.splice(userIndex, 1);

  // Return deleted user info
  return {
    ...deletedUser,
    isActive: false,
    message: "User deleted successfully",
    deletedAt: new Date().toISOString()
  };
};

// Helper function to reset mock data (useful for testing)
export const resetUsers = async () => {
  users = [
    {
      _id: "user_001",
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      age: 25,
      isActive: true,
      createdAt: "2026-01-15T10:30:00.000Z",
      updatedAt: "2026-01-15T10:30:00.000Z"
    },
    {
      _id: "user_002",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      age: 30,
      isActive: true,
      createdAt: "2026-01-14T15:20:00.000Z",
      updatedAt: "2026-01-14T15:20:00.000Z"
    },
    {
      _id: "user_003",
      firstName: "Bob",
      lastName: "Johnson",
      email: "bob@example.com",
      age: 22,
      isActive: false,
      createdAt: "2026-01-13T09:15:00.000Z",
      updatedAt: "2026-01-13T09:15:00.000Z"
    }
  ];
  idCounter = 4;
};