import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Shop from './Shop';

export default function Login() {
    const { user, login, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [name, setName] = useState("");

    const appstyle = {
        background: theme === "light" ? "#fff" : "#222",
        color: theme === "light" ? "#222" : "#fff",
        minHeight: "100vh",
        padding: "20px"
    };

    if (user) {
        return (
            <div style={appstyle}>
                <h2>Hi, {user}!</h2>
                <button onClick={logout} style={{ backgroundColor: 'red', color: 'white' }}>Logout</button>
                <button onClick={toggleTheme}>Toggle Theme</button>
                <Shop />
            </div>
        );
    }

    return (
        <div style={appstyle}>
            <input
                type='text'
                placeholder='Enter your name:'
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={() => login(name)} style={{ backgroundColor: 'green', color: 'white' }}>Login</button>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    );
}
