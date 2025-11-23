// src/App.tsx
import React, { useState, useEffect } from 'react';
import { TaxData, Country } from './types';
// Note: Path is './hooks/useApi' (all lowercase 'u')
import { useApi } from './hooks/useApi'; 
import TableComponent from './components/TableComponent';

const App: React.FC = () => {
  const [taxes, setTaxes] = useState<TaxData[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { getTaxes, getCountries } = useApi();

  // User lands on a table [cite: 9]
  useEffect(() => {
    // Fetch both taxes and countries data on component mount
    const fetchData = async () => {
      try {
        const [taxesData, countriesData] = await Promise.all([
          getTaxes(), // GET /taxes [cite: 21, 23]
          getCountries(), // take the list from the countries API [cite: 14, 22]
        ]);
        setTaxes(taxesData);
        setCountries(countriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  /**
   * Updates the tax list with a single updated record after a successful API call.
   */
  const handleTaxUpdate = (updatedTax: TaxData) => {
    setTaxes(prevTaxes => 
      prevTaxes.map(tax => 
        tax.id === updatedTax.id 
          ? { ...tax, name: updatedTax.name, country: updatedTax.country } 
          : tax
      )
    );
  };

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900">Inkle Tax Assignment</h1>
        <p className="text-gray-500">Focus on working product, quality code, and seamless flow [cite: 18]</p>
      </header>
      
      <TableComponent 
        data={taxes} 
        countries={countries} 
        isLoading={isLoading}
        onDataUpdate={handleTaxUpdate}
      />
    </div>
  );
};

export default App;