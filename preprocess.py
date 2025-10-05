import pandas as pd
import os

# Input file (downloaded exoplanet data)
input_path = os.path.join(os.getcwd(), "exoplanet_data.csv")

print(f"Loading data from: {input_path}")
df = pd.read_csv(input_path)

# --- Basic cleaning ---
# Remove duplicate rows
df.drop_duplicates(inplace=True)

# Drop rows with too many missing values
df.dropna(thresh=5, inplace=True)

# Fill remaining missing numeric values with median
for col in df.select_dtypes(include=['float64', 'int64']).columns:
    df[col] = df[col].fillna(df[col].median())

# Normalize numeric columns (0–1 scaling)
from sklearn.preprocessing import MinMaxScaler
scaler = MinMaxScaler()
numeric_cols = df.select_dtypes(include=['float64', 'int64']).columns
df[numeric_cols] = scaler.fit_transform(df[numeric_cols])

# Output file (processed dataset)
output_path = os.path.join(os.getcwd(), "processed_data.csv")
df.to_csv(output_path, index=False)

print(f"✅ Processed data saved at: {output_path}")
