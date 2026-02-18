import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
    return (
        <div style={styles.searchContainer}>
            <Search size={20} color="var(--input-color)" />
            <input
                type="text"
                placeholder="Search for a country..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                style={styles.input}
            />
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    searchContainer: {
        backgroundColor: 'var(--elements-color)',
        padding: '0 2rem',
        borderRadius: '5px',
        boxShadow: '0 2px 9px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        width: '100%',
        maxWidth: '480px',
        height: '56px',
        transition: 'background-color 0.3s ease',
    },
    input: {
        flex: 1,
        fontSize: '14px',
        color: 'var(--text-color)',
        height: '100%',
    },
};

export default SearchBar;
