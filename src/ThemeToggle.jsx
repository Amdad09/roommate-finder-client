import React, { useEffect, useState } from 'react';

const ThemeToggle = () => {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        document
            .querySelector('html')
            .setAttribute('data-theme', dark ? 'dark' : 'light');
    }, [dark]);

    return (
        <label className="cursor-pointer flex items-center gap-2">
            <span>☀️</span>
            <input
                type="checkbox"
                className="toggle"
                onChange={() => setDark(!dark)}
            />
            <span>🌙</span>
        </label>
    );
};

export default ThemeToggle;
