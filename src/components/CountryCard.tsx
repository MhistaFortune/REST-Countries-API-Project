import React from 'react';
import { useNavigate } from 'react-router-dom';

interface CountryCardProps {
    flag: string;
    name: string;
    population: number;
    region: string;
    capital?: string;
}

const CountryCard: React.FC<CountryCardProps> = ({ flag, name, population, region, capital }) => {
    const navigate = useNavigate();

    return (
        <div style={styles.card} onClick={() => navigate(`/country/${name}`)}>
            <img src={flag} alt={`${name} flag`} style={styles.flag} />
            <div style={styles.content}>
                <h2 style={styles.name} className="fw-800">{name}</h2>
                <div style={styles.details}>
                    <p><span className="fw-600">Population:</span> {population.toLocaleString()}</p>
                    <p><span className="fw-600">Region:</span> {region}</p>
                    <p><span className="fw-600">Capital:</span> {capital || 'N/A'}</p>
                </div>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    card: {
        backgroundColor: 'var(--elements-color)',
        borderRadius: '5px',
        boxShadow: '0 0 7px 2px rgba(0,0,0,0.03)',
        cursor: 'pointer',
        overflow: 'hidden',
        transition: 'transform 0.2s ease, background-color 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
    },
    flag: {
        width: '100%',
        aspectRatio: '16 / 10',
        objectFit: 'cover',
    },
    content: {
        padding: '1.5rem 1.5rem 2.5rem',
    },
    name: {
        fontSize: '18px',
        marginBottom: '1rem',
    },
    details: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
        fontSize: '14px',
    },
};

export default CountryCard;
