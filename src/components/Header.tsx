import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" style={styles.logo}>
                    <h1 className="fw-800">Where in the world?</h1>
                </Link>
                <button onClick={toggleTheme} style={styles.themeToggle}>
                    {theme === 'light' ? (
                        <>
                            <Moon size={18} />
                            <span className="fw-600">Dark Mode</span>
                        </>
                    ) : (
                        <>
                            <Sun size={18} />
                            <span className="fw-600">Light Mode</span>
                        </>
                    )}
                </button>
            </div>
        </header>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    logo: {
        textDecoration: 'none',
        color: 'inherit',
    },
    themeToggle: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '14px',
        background: 'none',
        border: 'none',
        padding: '0.5rem',
        borderRadius: '4px',
        transition: 'background-color 0.2s',
    },
};

export default Header;

