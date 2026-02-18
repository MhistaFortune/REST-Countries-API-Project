import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import data from '../../data.json';

const CountryDetail = () => {
    const { countryName } = useParams<{ countryName: string }>();
    const navigate = useNavigate();

    const country = data.find((c) => c.name === countryName);

    if (!country) {
        return <main>Country not found</main>;
    }

    const getBorderCountryName = (code: string) => {
        return data.find((c) => c.alpha3Code === code)?.name || code;
    };

    return (
        <main>
            <button onClick={() => navigate(-1)} style={styles.backButton}>
                <ArrowLeft size={18} />
                <span>Back</span>
            </button>

            <div style={styles.container}>
                <img src={country.flags.svg} alt={`${country.name} flag`} style={styles.flag} />

                <div style={styles.content}>
                    <h2 style={styles.title} className="fw-800">{country.name}</h2>

                    <div style={styles.detailsGrid}>
                        <div style={styles.detailsColumn}>
                            <p><span className="fw-600">Native Name:</span> {country.nativeName}</p>
                            <p><span className="fw-600">Population:</span> {country.population.toLocaleString()}</p>
                            <p><span className="fw-600">Region:</span> {country.region}</p>
                            <p><span className="fw-600">Sub Region:</span> {country.subregion}</p>
                            <p><span className="fw-600">Capital:</span> {country.capital || 'N/A'}</p>
                        </div>

                        <div style={styles.detailsColumn}>
                            <p><span className="fw-600">Top Level Domain:</span> {country.topLevelDomain.join(', ')}</p>
                            <p>
                                <span className="fw-600">Currencies:</span>{' '}
                                {country.currencies?.map((c) => c.name).join(', ') || 'N/A'}
                            </p>
                            <p>
                                <span className="fw-600">Languages:</span>{' '}
                                {country.languages.map((l) => l.name).join(', ')}
                            </p>
                        </div>
                    </div>

                    {country.borders && country.borders.length > 0 && (
                        <div style={styles.bordersContainer}>
                            <span className="fw-600">Border Countries:</span>
                            <div style={styles.borderLinks}>
                                {country.borders.map((borderCode) => {
                                    const name = getBorderCountryName(borderCode);
                                    return (
                                        <Link
                                            key={borderCode}
                                            to={`/country/${name}`}
                                            style={styles.borderLink}
                                        >
                                            {name}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    backButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        backgroundColor: 'var(--elements-color)',
        padding: '0.6rem 2rem',
        borderRadius: '6px',
        boxShadow: '0 0 7px 0 rgba(0,0,0,0.1)',
        marginBottom: '5rem',
        fontSize: '14px',
        transition: 'background-color 0.3s ease',
    },
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4rem',
        alignItems: 'flex-start',
    },
    flag: {
        width: '100%',
        maxWidth: '560px',
        boxShadow: '0 0 10px 0 rgba(0,0,0,0.1)',
    },
    content: {
        width: '100%',
    },
    title: {
        fontSize: '22px',
        marginBottom: '1.5rem',
    },
    detailsGrid: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
        marginBottom: '2.5rem',
    },
    detailsColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        fontSize: '14px',
    },
    bordersContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '1rem',
    },
    borderLinks: {
        display: 'flex',
        gap: '0.75rem',
        flexWrap: 'wrap',
    },
    borderLink: {
        backgroundColor: 'var(--elements-color)',
        padding: '0.3rem 1.5rem',
        fontSize: '12px',
        borderRadius: '2px',
        boxShadow: '0 0 4px 1px rgba(0,0,0,0.1)',
        transition: 'background-color 0.3s ease',
    },
};

// Media query for desktop
if (window.innerWidth > 1024) {
    styles.container = {
        display: 'grid',
        gridTemplateColumns: 'minmax(300px, 560px) 1fr',
        gap: '7.5rem',
        alignItems: 'center',
    };
    styles.title = {
        fontSize: '32px',
        marginBottom: '2rem',
    };
    styles.detailsGrid = {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        marginBottom: '4rem',
    };
    styles.detailsColumn = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        fontSize: '16px',
    };
    styles.bordersContainer = {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '1rem',
        flexWrap: 'wrap',
    };
}


export default CountryDetail;
