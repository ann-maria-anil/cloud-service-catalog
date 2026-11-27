# Enterprise Cloud Service Catalog

**Developed by:** Ann Maria Anil  
**Register Number:** 2648012  
**Subject:** Cloud Services – MDS 403-2

## Project Overview

The Enterprise Cloud Service Catalog is a Node.js web application developed using the Express framework. It provides a simple web interface to explore cloud services and access service-related information through JSON API endpoints.

## Technologies Used

- **Node.js** – JavaScript runtime environment
- **Express.js** – Web application framework
- **HTML5** – Structure of the web interface
- **CSS3** – Styling and layout
- **JavaScript** – Server-side application logic
- **Git and GitHub** – Version control and source code hosting
- **Vercel** – Cloud deployment platform

## API Endpoints

| Endpoint | Description |
|---|---|
| `/api/services` | Returns cloud service details in JSON format |
| `/api/status` | Returns application operational status |

## Running the Application Locally

1. Install the project dependencies:

   `npm install`

2. Start the application:

   `npm start`

3. Open `http://localhost:8080` in your browser.

## Port Configuration

- **Local Development:** The application uses port `8080` by default when running locally. It can be accessed at `http://localhost:8080`.
- **Environment Variable:** The configuration `process.env.PORT || 8080` checks whether a port is provided through the environment variable.
- **Vercel Deployment:** During production deployment, Vercel provides the required port through the `PORT` environment variable.
- **Dynamic Port Binding:** The application automatically uses the cloud-assigned port instead of forcing port `8080`.
- **Compatibility:** This configuration allows the same Express application to run locally and on Vercel without changing the server code.
