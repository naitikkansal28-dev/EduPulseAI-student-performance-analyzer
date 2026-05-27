import joblib
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import numpy as np

def train_model():
    # Mock some data for training: attendance, midsem1, midsem2, internals -> final_marks
    # Final marks should be a target we want to predict. Here we create simple correlated data.
    np.random.seed(42)
    data_size = 500
    attendance = np.random.uniform(60, 100, data_size)
    midsem1 = np.random.uniform(10, 30, data_size)
    midsem2 = np.random.uniform(10, 30, data_size)
    internal = np.random.uniform(10, 40, data_size)

    # Simplified linear relation for mock model
    final_score = (attendance * 0.2) + (midsem1 * 0.8) + (midsem2 * 0.8) + (internal * 0.8) + np.random.normal(0, 2, data_size)
    
    X = pd.DataFrame({
        'attendance': attendance,
        'midsem1': midsem1,
        'midsem2': midsem2,
        'internal': internal
    })
    y = final_score

    # Split and train
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
    model = RandomForestRegressor(n_estimators=100)
    model.fit(X_train, y_train)

    # Save the model
    joblib.dump(model, 'student_model.pkl')
    print("Model trained and saved as student_model.pkl")

if __name__ == "__main__":
    train_model()
