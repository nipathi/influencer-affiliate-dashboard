import React, { useState, useEffect } from 'react';
import ChartComponent from './ChartComponent';
import Insights from './Insights';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/dashboard')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log("API DATA:", data); // debug
        setAnalytics(data);
        setInsights(data.insights || []);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setError('Failed to fetch dashboard data. Please check if the backend is running.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  // Static chart data (for visualization - you can replace with dynamic data)
  const revenueData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 2000 },
    { name: 'Apr', revenue: 2780 },
    { name: 'May', revenue: 1890 },
  ];

  const influencerData = [
    { name: 'Influencer 1', revenue: 400 },
    { name: 'Influencer 2', revenue: 300 },
    { name: 'Influencer 3', revenue: 300 },
    { name: 'Influencer 4', revenue: 200 },
  ];

  return (
    <div className="dashboard">
      <h1>Influencer Affiliate Dashboard</h1>
      
      {/* Metrics */}
      <div className="metrics">
        <div className="metric-card">
          <h3>Total Revenue</h3>
          <p>${analytics?.total_revenue || 0}</p>
        </div>
        <div className="metric-card">
          <h3>Conversion Rate</h3>
          <p>{analytics?.conversion_rate?.toFixed(2) || 0}%</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <ChartComponent 
          title="Revenue Over Time"
          data={revenueData}
          type="line"
        />
        
        <ChartComponent 
          title="Influencer Performance"
          data={influencerData}
          type="bar"
        />
        
        <ChartComponent 
          title="Revenue Distribution"
          data={influencerData}
          type="pie"
        />
      </div>

      {/* AI Insights */}
      <Insights insights={insights} />
    </div>
  );
};

export default Dashboard;
