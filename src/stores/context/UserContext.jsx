import { createContext, useContext, useEffect, useState } from "react";


const UserContext = createContext();


export const useUser = () => useContext(UserContext);

// Provider
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // currently logged-in user
  const [allUsers, setAllUsers] = useState([]); // all registered users

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedUsers = localStorage.getItem("users");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    if (savedUsers) {
      setAllUsers(JSON.parse(savedUsers));
    }
  }, []);

  // Register function (adds a user to the users array)
  const register = (newUser) => {
    const updatedUsers = [...allUsers, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setAllUsers(updatedUsers);
    // login(newUser); // Optional: log the user in immediately after registering
  };

  // Login function (sets the current user)
  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateUser = (newUserData) => {
    setUser(newUserData);
    localStorage.setItem("user", JSON.stringify(newUserData));

    // Update the user in the allUsers array as well
    const updatedUsers = allUsers.map(u =>
      u.id === newUserData.id ? newUserData : u
    );
    setAllUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <UserContext.Provider value={{ user, allUsers, register, login, logout, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};
