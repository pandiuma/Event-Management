export const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) return false;

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("user", email);
    return true;
};

export const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const valid = users.find(u => u.email === email && u.password === password);
    if (!valid) return false;

    localStorage.setItem("user", email);
    return true;
};

export const logout = () => localStorage.removeItem("user");
export const getUser = () => localStorage.getItem("user");