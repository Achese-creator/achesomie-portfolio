# Medical Insurance Cost Predictor

## Overview
A machine-learning web application that estimates annual medical insurance costs from personal and health-related input features.

## Features and analysis
- Predicts estimated insurance costs using an XGBoost model.
- Includes exploratory data analysis and feature engineering.
- Uses SHAP to interpret model predictions.
- Examines the influence of smoking, BMI, age and regional differences.
- Explores nonlinear effects and interactions, including smoking and BMI.

## Technology
Python, XGBoost, Streamlit, SHAP, Pandas and NumPy.

## Important limitation
The model uses an international (US) insurance dataset as a proxy. It has not been trained or validated on Nigerian NHIS data, so its estimates should not be treated as locally calibrated insurance costs.

## Links
- GitHub: https://github.com/Achese-creator/medical-insurance-cost-predictor
