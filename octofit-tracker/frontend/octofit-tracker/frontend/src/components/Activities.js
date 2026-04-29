import React, { useEffect, useState } from 'react';

const getApiUrl = () => {
  const codespace = process.env.REACT_APP_CODESPACE_NAME;
  if (codespace) {
    return `https://${codespace}-8000.app.github.dev/api/activities/`;
  }
  return 'http://localhost:8000/api/activities/';
};

function Activities() {
  const [data, setData] = useState([]);
  useEffect(() => {
    const url = getApiUrl();
    console.log('Fetching Activities from:', url);
    fetch(url)
      .then(res => res.json())
      .then(json => {
        const results = Array.isArray(json) ? json : json.results || [];
        setData(results);
        console.log('Activities data:', json);
      });
  }, []);
  return (
    <div>
      <h2>Activities</h2>
      <ul>
        {data.map((item, idx) => (
          <li key={idx}>{item.activity} ({item.duration} min)</li>
        ))}
      </ul>
    </div>
  );
}
export default Activities;
