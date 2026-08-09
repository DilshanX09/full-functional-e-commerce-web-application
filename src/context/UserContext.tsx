/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { User } from "../types/User.type";

/**
 * UserContext provides a centralized state management for user authentication and information across the application.
 * It includes user data, login status, and user ID, along with functions to update these states and handle logout.
 * The context also implements persistence using localStorage, allowing users to stay signed in across sessions if they choose to do so.
 * The logout function ensures a complete sign-out process by clearing all relevant data from both the context and localStorage.
 */

type UserContextType = {
  user: User | null;
  isLoggedIn: boolean;
  isInitializing: boolean;
  userId: string | null;
  setUser: (user: User | null, staySignedIn?: boolean) => void;
  setIsLoggedIn: (status: boolean) => void;
  setUserId: (id: string | null) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [isInitializing, setIsInitializing] = useState<boolean>(true);
  
  const [user, setUserState] = useState<User | null>(() => {
    try {
      const shouldPersist = localStorage.getItem("staySignedIn");
      if (shouldPersist === "true") {
        const saved = localStorage.getItem("user");
        if (saved && saved !== "undefined" && saved !== "null") {
          return JSON.parse(saved);
        }
      }
      return null;
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      return null;
    }
  });

  const [isLoggedIn, setIsLoggedInState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("isLoggedIn");
      return saved === "true";
    } catch (e) {
      console.error("Failed to parse isLoggedIn from localStorage", e);
      return false;
    }
  });

  const [userId, setUserIdState] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem("userId");
      if (saved && saved !== "undefined" && saved !== "null") {
        return saved;
      }
      return null;
    } catch (e) {
      console.error("Failed to parse userId from localStorage", e);
      return null;
    }
  });
  
  const setUser = (user: User | null, staySignedIn = false) => {
    setUserState(user);

    const loginStatus = user !== null;

    setIsLoggedInState(loginStatus);
    localStorage.setItem("isLoggedIn", String(loginStatus));

    if (user && "id" in user) {
      const id = String(user.id);
      setUserIdState(id);
      localStorage.setItem("userId", id);
    } else if (!user) {
      setUserIdState(null);
      localStorage.removeItem("userId");
    }

    if (user && staySignedIn) {
      localStorage.setItem("staySignedIn", "true");
      localStorage.setItem("user", JSON.stringify(user));
    } else if (user && !staySignedIn) {
      localStorage.removeItem("staySignedIn");
      localStorage.removeItem("user");
    } else {
      localStorage.removeItem("staySignedIn");
      localStorage.removeItem("user");
    }
  };

  const setIsLoggedIn = (status: boolean) => {
    setIsLoggedInState(status);
    localStorage.setItem("isLoggedIn", String(status));
    if (!status) {
      setUserState(null);
      setUserIdState(null);
      localStorage.removeItem("staySignedIn");
      localStorage.removeItem("user");
      localStorage.removeItem("userId");
    }
  };

  const setUserId = (id: string | null) => {
    setUserIdState(id);

    if (id) {
      localStorage.setItem("userId", id);
    } else {
      localStorage.removeItem("userId");
    }
  };

  /**
   * Logout function to clear user state and localStorage, ensuring a complete sign-out process.
   * This function resets the user context and removes all related data from localStorage to prevent unauthorized access after logout.
   * It also ensures that the "staySignedIn" flag is cleared, so the user won't be automatically logged in on the next visit.
   */
  const logout = () => {
    setUserState(null);
    setIsLoggedInState(false);
    setUserIdState(null);
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("staySignedIn");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
  };

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
      window.location.href = "/users/authenticate";
    };
    window.addEventListener("unauthorized", handleUnauthorized);

    const verifySession = async () => {
      if (localStorage.getItem("isLoggedIn") === "true") {
        try {
          const response = await fetch("/api/users/profile", {
            credentials: "include",
          });
          if (response.ok) {
            const data = await response.json();
            if (data.status && data.user) {
              try {
                const jsonData = typeof data.user === 'string' ? JSON.parse(data.user) as User : data.user as User;
                setUserState(jsonData);
              } catch (e) {
                console.error("Failed to parse user profile from backend", e);
                logout();
              }
            } else {
              logout();
            }
          } else {
            logout();
          }
        } catch (error) {
          console.error("Session verification failed", error);
          logout();
        }
      }
      setIsInitializing(false);
    };

    verifySession();

    return () => {
      window.removeEventListener("unauthorized", handleUnauthorized);
    };
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn,
        isInitializing,
        userId,
        setUser,
        setIsLoggedIn,
        setUserId,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
