# Enterprise Cloud Service Catalog

**Developed by:** Ann Maria Anil  
**Register Number:** 2648012  
**Subject:** Cloud Services – MDS 403-2

## Project Overview

The Enterprise Cloud Service Catalog is a Node.js web application developed using the Express framework. It provides a simple web interface to explore cloud services and access service-related information through two JSON API endpoints. The application is configured for local execution and cloud deployment on Vercel.

## Project Links

- **Live Production URL:** https://cloud-catalog-ann-maria-anil.vercel.app/
- **GitHub Repository:** https://github.com/ann-maria-anil/cloud-service-catalog

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Web application framework.
- **HTML5** – Structure of the web interface.
- **CSS3** – Styling and layout.
- **JavaScript** – Application logic and interactivity.
- **Git and GitHub** – Version control and source code hosting.
- **Vercel** – Cloud deployment platform.

## Project Structure

```text
cloud-catalog/
│
├── public/
│   └── index.html
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## API Endpoints

| Endpoint | Description |
|---|---|
| `/api/services` | Returns details of four cloud services in JSON format. |
| `/api/status` | Returns application health information, developer details and deployment environment. |

### 1. Services API

**URL:** `/api/services`

Returns a JSON array containing cloud service information, including service ID, service name, category and pricing model.

### 2. Status API

**URL:** `/api/status`

Returns a JSON object containing the application status, developer name and environment.

## Running the Application Locally

1. Clone the GitHub repository:

   ```bash
   git clone https://github.com/ann-maria-anil/cloud-service-catalog.git
   ```

2. Navigate to the project directory:

   ```bash
   cd cloud-service-catalog
   ```

3. Install the project dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open the application in your browser:

   `http://localhost:8080`

## Port Configuration

- **Local Development:** The application uses port `8080` by default when no environment port is specified. It can be accessed through `http://localhost:8080`.
- **Environment Variable:** The configuration `process.env.PORT || 8080` checks whether a port is provided through the environment variable.
- **Vercel Deployment:** Vercel manages the production runtime and routes incoming requests to the deployed application. The deployment environment provides the necessary runtime configuration.
- **Dynamic Port Configuration:** The application uses the assigned `PORT` value when available and falls back to `8080` otherwise.
- **Compatibility:** This configuration supports local development and cloud deployment without hard-coding port `8080` for every environment.

## Deployment

The application is deployed on Vercel and connected to its public GitHub repository. The production deployment provides access to the landing page and both JSON API endpoints.

**Production URL:** https://cloud-catalog-ann-maria-anil.vercel.app/
