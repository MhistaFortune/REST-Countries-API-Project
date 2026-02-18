import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import CountryCard from '../components/CountryCard';
import data from '../../data.json';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [region, setRegion] = useState('');

    // Derive filtered countries during render
    const filteredCountries = data.filter((country) => {
        const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRegion = region ? country.region === region : true;
        return matchesSearch && matchesRegion;
    });

    return (
        <main>
            <div style={styles.controls}>
                <SearchBar value={searchTerm} onChange={setSearchTerm} />
                <FilterDropdown selectedRegion={region} onSelect={setRegion} />
            </div>

            <div style={styles.grid}>
                {filteredCountries.map((country) => (
                    <CountryCard
                        key={country.alpha3Code}
                        flag={country.flags.png}
                        name={country.name}
                        population={country.population}
                        region={country.region}
                        capital={country.capital}
                    />
                ))}
            </div>
        </main>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    controls: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '2.5rem',
        marginBottom: '3rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(264px, 1fr))',
        gap: '4.5rem',
    },
};

export default Home;
