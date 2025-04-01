import os
import re
import tweepy

# Get credentials from environment variables
bearer_token = 'AAAAAAAAAAAAAAAAAAAAAJBPzAEAAAAAZbMyhYgdlXXG7eRxVKULuRDAzmw%3DQIUrFg2LhPeWmqLLGMsL0NbUzDMi4eTbBbqQ3qW7837wXbIUac' #os.getenv("TWITTER_BEARER_TOKEN") 

#print(f"Bearer Token: {bearer_token}")  # For debugging

# Authenticate with Twitter using OAuth 2.0 Bearer Token for v2 endpoints
client = tweepy.Client(bearer_token=bearer_token)

# Function to extract the tweet ID from the URL
def extract_tweet_id(url):
    # Regular expression to match the tweet ID in the URL
    match = re.search(r"status/(\d+)", url)
    if match:
        return match.group(1)
    else:
        return None

# Example tweet URL
tweet_url = 'https://x.com/CharmOfCulture/status/1890452533572723162'  # Replace with your tweet URL

# Extract the tweet ID from the URL
tweet_id = extract_tweet_id(tweet_url)

if tweet_id:
    try:
        # Fetch the tweet using the tweet ID from the v2 endpoint
        tweet = client.get_tweet(tweet_id)
        
        # Extract the tweet text
        print("Tweet Text: ", tweet.data['text'])
    except tweepy.TweepyException as e:
        print(f"Error fetching tweet: {e}")
else:
    print("Invalid tweet URL")
