import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FilterDropdownProps {
    selectedRegion: string;
    onSelect: (region: string) => void;
}

const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

const FilterDropdown: React.FC<FilterDropdownProps> = ({ selectedRegion, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={styles.container}>
            <button onClick={() => setIsOpen(!isOpen)} style={styles.button}>
                <span>{selectedRegion || 'Filter by Region'}</span>
                <ChevronDown size={16} />
            </button>

            {isOpen && (
                <ul style={styles.dropdown}>
                    <li
                        onClick={() => {
                            onSelect('');
                            setIsOpen(false);
                        }}
                        style={styles.option}
                    >
                        All Regions
                    </li>
                    {regions.map((region) => (
                        <li
                            key={region}
                            onClick={() => {
                                onSelect(region);
                                setIsOpen(false);
                            }}
                            style={styles.option}
                        >
                            {region}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        position: 'relative',
        width: '200px',
    },
    button: {
        backgroundColor: 'var(--elements-color)',
        padding: '0 1.5rem',
        borderRadius: '5px',
        boxShadow: '0 2px 9px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: '56px',
        fontSize: '14px',
        transition: 'background-color 0.3s ease',
    },
    dropdown: {
        position: 'absolute',
        top: '60px',
        left: 0,
        width: '100%',
        backgroundColor: 'var(--elements-color)',
        borderRadius: '5px',
        boxShadow: '0 2px 9px rgba(0,0,0,0.05)',
        padding: '0.5rem 0',
        zIndex: 50,
        transition: 'background-color 0.3s ease',
    },
    option: {
        padding: '0.5rem 1.5rem',
        cursor: 'pointer',
        fontSize: '14px',
    },
};

export default FilterDropdown;
