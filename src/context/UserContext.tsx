import {
     createContext,
     useContext,
     useState,
     type ReactNode,
} from "react";
import type { User, UserContext } from "../types/User.type";


type UserContextType = {
     user: User | null;
     isLoggedIn: boolean;
     userId: string | null;
     setUser: (user: User | null, staySignedIn?: boolean) => void;
     setIsLoggedIn: (status: boolean) => void;
     setUserId: (id: string | null) => void;
     logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {

     const [user, setUserState] = useState<User | null>(() => {
          try {
               const shouldPersist = localStorage.getItem("staySignedIn");
               if (shouldPersist === "true") {
                    const saved = localStorage.getItem("user");
                    return saved ? JSON.parse(saved) : null;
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
               return saved || null;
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

          if (user && 'id' in user) {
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

     const logout = () => {
          setUserState(null);
          setIsLoggedInState(false);
          setUserIdState(null);
          localStorage.setItem("isLoggedIn", "false");
          localStorage.removeItem("staySignedIn");
          localStorage.removeItem("user");
          localStorage.removeItem("userId");
     };

     return (
          <UserContext.Provider
               value={{
                    user,
                    isLoggedIn,
                    userId,
                    setUser,
                    setIsLoggedIn,
                    setUserId,
                    logout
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