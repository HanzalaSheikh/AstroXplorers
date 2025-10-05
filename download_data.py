import pandas as pd

# NASA Exoplanet Archive se data download karna
url = "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+*+from+ps&format=csv"

print("🚀 Downloading exoplanet data...")
df = pd.read_csv(url)

# CSV file save karna
df.to_csv("exoplanet_data.csv", index=False)

print("✅ Data downloaded and saved as exoplanet_data.csv")
