import { useState, useEffect } from 'react'

function App() {
  const [data, setData] = useState(null)
  const [modifiedRates, setModifiedRates] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = {
          'apikey': '9sOx2d1gWYZrKY0uD4hCbOMIQzLcL4KQ'
        };

        const response = await fetch("https://api.apilayer.com/fixer/latest",
          {
            method: 'GET',
            headers: headers
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`)
        }
        const result = await response.json()
        setData(result)

        const modified = {}
        for (const [currency, rate] of Object.entries(result.rates)) {
          modified[currency] = rate + 10.0002
        }
        setModifiedRates(modified)

      } catch (error) {
        console.error("Error fetching data", error)
      }
    };

    fetchData();

  }, []);
  //
  return (
    <>
      <h1 className='py-10 text-[3.2em] leading-[1.1]'>Forex Rates Table</h1>
      <div className="p-[2em]">
        {!data || !modifiedRates ? (
          <p>Loading...</p>
        ) :  (
        <div className="overflow-x-auto">
          <table >
            <thead>
              <tr>
                <th className="p-4 text-left" scope="col">Currency</th>
                <th className="px-4 py-2 text-left" scope="col">Original Rate</th>
                <th className="px-4 py-2 text-left" scope="col">Modified Rate</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(data.rates).map(([currency, rate]) => {
                const isHKD = currency === "HKD"
                const isEven = Math.floor(rate) % 2 === 0
                const currencyClass = `px-4 py-2 ${isHKD ? 'border border-red-500' : ''}`
                const rateClass = `px-4 py-2 ${isEven ? 'border border-red-500' : ''}`
                
                return(
                <tr key={currency} className="border-t">
                  <td className={currencyClass}>{currency}</td>
                  <td className={rateClass}>{rate.toFixed(4)}</td>
                  <td className="px-4 py-2">
                    {modifiedRates[currency].toFixed(4)}
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </>
  )
}

export default App
