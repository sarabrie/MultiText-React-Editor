import React, { useState } from "react";
import Screen from "./Screen";
import './Login.css';

function Login({ setCurrentUserEmail }) {
    const [mode, setMode] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    function isExistUser() {
        const exist_user = JSON.parse(localStorage.getItem(email));
        return exist_user;
    }

    const validate = () => {
        if (!email || !password) {
            setMessage('Email and password cannot be empty');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setMessage('Invalid email format');
            return false;
        }
        return true;
    };


    function login() {
        if (!validate()) return;

        if (!isExistUser()) {
            setMessage('you are a new user and need to sign up')
            return;
        }

        const user = JSON.parse(localStorage.getItem(email));
        if (user.password !== password) {
            setMessage('You failed to log in');
            return;
        }

        setMessage('welcome');
        setCurrentUserEmail(email);
    }

    function signUp() {
        if (!validate()) return;
        if (isExistUser()) {
            setMessage('You are an exist user');
            return;
        }

        localStorage.setItem(email, JSON.stringify({ password }));
        setMessage('welcome');
        setCurrentUserEmail(email);
    }

    return (
        <div className="login-container">
            <div className="login-form">
                <h1 className="login-title">{mode === "login" ? "Login" : "Sign Up"}</h1>
                <input className="login-input" id="email" type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input className="login-input" id="pass" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button className="login-button login-btn" onClick={mode === "login" ? login : signUp}>{mode === "login" ? "Login" : "Sign Up"}</button>
                {mode === "login" ? 
                    <button className="login-button signup-btn" onClick={() => setMode("signup")}>Go to Sign Up</button> : 
                    <button className="login-button signup-btn" onClick={() => setMode("login")}>Go to Login</button>
                }
                <div>{message}</div>
            </div>
        </div>
    )
}

export default Login;
