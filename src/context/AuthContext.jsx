import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const USERS_STORAGE_KEY = "smart_grade_users_v2";
const SESSION_STORAGE_KEY = "smart_grade_session_v2";

const DEFAULT_USERS = [
  {
    id: "user-1",
    name: "Trisha",
    email: "trisha@example.com",
    password: "password123",
    role: "student",
    rollNumber: "CBSE-2026-1049",
    board: "cbse",
    className: "class-12",
    stream: "bio-maths",
    schoolName: "Delhi Public School, R.K. Puram",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    joinedDate: "2026-01-15"
  },
  {
    id: "user-2",
    name: "Prof. Rajesh Sharma",
    email: "teacher@example.com",
    password: "password123",
    role: "teacher",
    rollNumber: "EMP-9021",
    board: "state_board",
    className: "class-12",
    stream: "cs",
    schoolName: "National Academy of Senior Studies",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    joinedDate: "2025-11-20"
  }
];

export const AuthProvider = ({ children }) => {
  // Registered users list
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load users from localStorage", e);
    }
    return DEFAULT_USERS;
  });

  // Currently logged-in user
  const [user, setUser] = useState(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedSession) {
        return JSON.parse(savedSession);
      }
    } catch (e) {
      console.error("Failed to load session from localStorage", e);
    }
    return null;
  });

  // Save users list whenever it updates
  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error("Failed to save users", e);
    }
  }, [users]);

  // Save session whenever user state updates
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (e) {
      console.error("Failed to save session", e);
    }
  }, [user]);

  // Login handler
  const login = (email, password) => {
    const trimmedEmail = email.trim().toLowerCase();
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === trimmedEmail && u.password === password
    );

    if (foundUser) {
      const sessionUser = { ...foundUser };
      delete sessionUser.password;
      setUser(sessionUser);
      return { success: true, user: sessionUser };
    }

    return { 
      success: false, 
      error: "Invalid email address or password. Please check your credentials or register a new account." 
    };
  };

  // Register handler
  const register = (newUserData) => {
    const trimmedEmail = newUserData.email.trim().toLowerCase();
    
    // Check if email already exists
    const exists = users.some((u) => u.email.toLowerCase() === trimmedEmail);
    if (exists) {
      return { success: false, error: "An account with this email address already exists. Please log in instead." };
    }

    const createdUser = {
      id: `user-${Date.now()}`,
      name: newUserData.name.trim(),
      email: trimmedEmail,
      password: newUserData.password,
      role: newUserData.role || "student",
      rollNumber: newUserData.rollNumber?.trim() || `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      board: newUserData.board || "cbse",
      className: newUserData.className || "class-12",
      stream: newUserData.stream || "bio-maths",
      schoolName: newUserData.schoolName?.trim() || "National Public Academy",
      avatar: newUserData.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(newUserData.name)}`,
      joinedDate: new Date().toISOString().split("T")[0]
    };

    setUsers((prev) => [...prev, createdUser]);

    // Automatically log in
    const sessionUser = { ...createdUser };
    delete sessionUser.password;
    setUser(sessionUser);

    return { success: true, user: sessionUser };
  };

  // Update profile
  const updateProfile = (updatedFields) => {
    if (!user) return { success: false, error: "Not logged in" };

    const updatedUser = { ...user, ...updatedFields };
    setUser(updatedUser);

    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, ...updatedFields } : u))
    );

    return { success: true, user: updatedUser };
  };

  // Logout handler
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        defaultDemoAccounts: DEFAULT_USERS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
