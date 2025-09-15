# Foreign Exchange(Forex) Table Website

## Overview

This project is a React + Tailwind CSS web app that displays live foreign exchange rates in a table, along with modified values, and highlights specific data based on custom conditions. It renders a table with the below description:

1. **Fetch Forex Data**
   - Makes a `GET` request to the [Fixer API](https://apilayer.com/marketplace/fixer-api) using the endpoint:
     ```
     https://api.apilayer.com/fixer/latest
     ```
   - Includes the required API key in the request header:
     ```
     apikey: 9sOx2d1gWYZrKY0uD4hCbOMIQzLcL4KQ
     ```
   - Stores the fetched exchange rates in a variable.

2. **Create Modified Rates**
   - Generates a new variable where `10.0002` is added to each currency value from the original data.

3. **Display in Table**
   - Renders both the original and modified rates in a responsive table format using Tailwind CSS.

4. **Conditional Styling**
   - Table cells are highlighted with a **red border** if:
     - The currency is `HKD`, or
     - The value is an **even number** (determined using a custom function).

5. **Even Number Checker**
   - A utility function is used to check if a rate is even (based on its integer part).



## Tech Stack

- **React (built by Vite)** (Frontend framework)
- **Tailwind CSS** (UI components)
- **Vercel** (Deployment)


## Getting Started
- Install dependencies and run the development server
- This will start the app at http://localhost:5173 (using Vite)

```bash

npm install
npm run dev
```
