
import numpy as np
import pandas as pd

# Dataset
data = {
    'Student_ID': range(1, 11),
    'Study_Hours': [12, 4, 8, 15, 2, 6, 10, 5, 14, 9],
    'Assignment_Score': [85, 40, 65, 90, 30, 55, 75, 50, 80, 70],
    'Outcome': [1, 0, 1, 1, 0, 0, 1, 0, 1, 1]
}

df = pd.DataFrame(data)

# TASK 1: Descriptive Statistics

print("TASK 1: DESCRIPTIVE STATISTICS")

mean = df['Study_Hours'].mean()
variance = df['Study_Hours'].var()

print("Mean Study Hours:", mean)
print("Sample Variance:", variance)

bins = [20, 40, 60, 80, 100]
labels = ['21-40', '41-60', '61-80', '81-100']

df['Score_Range'] = pd.cut(
    df['Assignment_Score'],
    bins=bins,
    labels=labels,
    include_lowest=True
)

print("\nAssignment Score Frequency:")
print(df['Score_Range'].value_counts().sort_index())


# TASK 2: Probability

print("\nTASK 2: PROBABILITY")

p_pass = df['Outcome'].mean()
print("P(Pass):", p_pass)

selected = df[df['Study_Hours'] > 8]
conditional_prob = selected['Outcome'].mean()

print("P(Pass | Study Hours > 8):", conditional_prob)


# TASK 3: Neural Network Computation

print("\nTASK 3: NEURAL NETWORK")

X = df[['Study_Hours', 'Assignment_Score']]
y = df['Outcome']

print("Feature Vector (X):")
print(X)

print("\nTarget Variable (y):")
print(y)

# Weighted Sum
x1, x2 = 10, 75
w1, w2 = 0.4, 0.05
b = -5.0

Z = (x1 * w1) + (x2 * w2) + b

# Sigmoid Function
P = 1 / (1 + np.exp(-Z))

print("\nWeighted Sum (Z):", Z)
print("Sigmoid Output:", P)

# Binary Cross Entropy Loss
actual_y = 1
loss = -(actual_y * np.log(P) +
         (1 - actual_y) * np.log(1 - P))

print("Binary Cross-Entropy Loss:", loss)

print("\nBackpropagation:")
print("Backpropagation uses the loss to calculate gradients")
print("and update weights and bias to reduce prediction error.")
