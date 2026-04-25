from datetime import datetime
from models import Sale, Influencer, Payment

# Simulated database
sales_data = [
    Sale(id=1, influencer_id=1, amount=100, date=datetime(2023, 1, 1), status="converted"),
    Sale(id=2, influencer_id=2, amount=150, date=datetime(2023, 1, 2), status="converted"),
    # Add more simulated data
]

influencers_data = [
    Influencer(id=1, user_id=1, referral_code="INF123"),
    Influencer(id=2, user_id=2, referral_code="INF456"),
]

payments_data = [
    Payment(id=1, influencer_id=1, amount=100, status="paid", created_at=datetime(2023, 1, 1)),
    Payment(id=2, influencer_id=2, amount=150, status="pending", created_at=datetime(2023, 1, 2)),
]
