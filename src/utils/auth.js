export const getUsers = () => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem('users') || '[]');
};

export const registerUser = (email, password, name) => {
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        throw new Error('User already exists');
    }
    const newUser = { email, password, name, id: Date.now().toString() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
};

export const loginUser = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        throw new Error('Invalid credentials');
    }
    // Store current user session
    localStorage.setItem('currentUser', JSON.stringify(user));
    return user;
};

export const getCurrentUser = () => {
    if (typeof window === 'undefined') return null;
    return JSON.parse(localStorage.getItem('currentUser'));
};

export const logoutUser = () => {
    localStorage.removeItem('currentUser');
};
