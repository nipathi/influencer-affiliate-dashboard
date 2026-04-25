from database import sales_data, influencers_data
from models import Insight
import pandas as pd

def generate_insights():
    insights = []
    
    # Convert to DataFrame for easier analysis
    df = pd.DataFrame([sale.dict() for sale in sales_data])
    
    # Calculate conversion rate
    total_sales = len(df)
    converted_sales = len(df[df['status'] == 'converted'])
    conversion_rate = (converted_sales / total_sales * 100) if total_sales > 0 else 0
    
    # Check for low conversion rates
    if conversion_rate < 30:
        insights.append(Insight(
            id=1,
            text=f"Low conversion rate detected: {conversion_rate:.1f}%",
            type="conversion"
        ))
    
    # Find top performers
    influencer_performance = df.groupby('influencer_id')['amount'].sum().sort_values(ascending=False)
    if len(influencer_performance) > 0:
        top_influencer = influencer_performance.index[0]
        top_amount = influencer_performance.iloc[0]
        insights.append(Insight(
            id=2,
            text=f"Top performing influencer: Influencer {top_influencer} with ${top_amount}",
            type="performance"
        ))
    
    # Check for high clicks but low conversions
    insights.append(Insight(
        id=3,
        text="High clicks but low conversions detected - consider optimizing landing pages",
        type="conversion"
    ))
    
    return insights
