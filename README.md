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

The application uses `process.env.PORT || 8080` for port configuration. During local development, it uses port **8080** by default. When deployed on Vercel, the application reads the port provided through the environment configuration, allowing it to run in the cloud environment without relying on a fixed local port.