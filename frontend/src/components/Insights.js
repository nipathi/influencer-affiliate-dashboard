import React from 'react';

const Insights = ({ insights }) => {
  return (
    <div className="insights">
      <h2>AI Insights</h2>

      {insights && insights.length > 0 ? (
        insights.map((insight, index) => (
          <div key={index} className="insight-card">
            <p>{insight}</p>
          </div>
        ))
      ) : (
        <p>No insights available</p>
      )}
    </div>
  );
};

export default Insights;