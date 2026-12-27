# Azure Node.js Application – Docker & CI/CD Deployment

## 1. Project Overview

This project demonstrates how to build, containerize, and deploy a Node.js application on Microsoft Azure using Docker, Azure Container Registry (ACR), GitHub Actions, and CI/CD automation.

Whenever new code is pushed to the GitHub `main` branch, GitHub Actions automatically builds a Docker image, pushes it to ACR, and deploys it to an Azure Virtual Machine.

## 2. Project Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    |-- Install Dependencies
    |-- Run Tests
    |-- Authenticate with Azure (OIDC)
    |-- Build Docker Image
    |-- Push Image
    v
Azure Container Registry
    |
    v
Azure Virtual Machine
    |
    |-- Ubuntu 24.04
    |-- Docker
    |-- Managed Identity
    v
Node.js Docker Container
    |
    v
Application on Port 3000
```

## 3. Technologies Used

- Node.js 22
- Express.js
- Docker
- Docker Compose
- Microsoft Azure
- Azure Virtual Machine (Ubuntu 24.04)
- Azure Container Registry (ACR)
- GitHub Actions
- Azure Managed Identity
- Microsoft Entra ID
- OpenID Connect (OIDC)
- Git and GitHub

## 4. Project Structure

```text
azure-nodejs/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── server.js
├── package.json
├── package-lock.json
├── Dockerfile
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 5. Application Details

The application is developed using Node.js and Express.js.

It provides:

- A cloud deployment dashboard.
- Application information.
- Docker and Azure resource details.
- Deployment architecture overview.
- Health-check endpoint.

Application URL:

`http://20.198.78.105:3000/`

Health Check:

`http://20.198.78.105:3000/health`

Expected health response:

```json
{
  "status": "healthy",
  "message": "Application is running"
}
```

## 6. Run Application Locally

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open:

`http://localhost:3000`

## 7. Docker Deployment

Build Docker image:

```bash
docker build -t azure-nodejs-app:v1 .
```

Run Docker container:

```bash
docker run -d --name azure-nodejs-container -p 3000:3000 azure-nodejs-app:v1
```

Check running containers:

```bash
docker ps
```

## 8. Docker Compose

Build and start the application:

```bash
docker compose up -d --build
```

Check containers:

```bash
docker compose ps
```

Stop the application:

```bash
docker compose down
```

## 9. Azure Infrastructure

The following Azure resources were created:

| Resource | Name |
|---|---|
| Resource Group | azure-nodejs |
| Virtual Machine | nodejs-vm |
| Container Registry | nodejs |
| ACR Login Server | nodejs.azurecr.io |
| Virtual Network | nodejs-vnet |
| Subnet | nodejs-subnet |
| Operating System | Ubuntu 24.04 |
| Application Port | 3000 |

## 10. Azure Container Registry

Docker images are stored in Azure Container Registry.

Repository:

`azure-nodejs-app`

Image tags include:

- v1
- v2
- v3
- latest
- Git commit SHA

Login to ACR:

```bash
az acr login --name nodejs
```

List image tags:

```bash
az acr repository show-tags --name nodejs --repository azure-nodejs-app -o table
```

## 11. Managed Identity

The Azure Virtual Machine uses System Assigned Managed Identity to authenticate with Azure Container Registry.

The VM has the `AcrPull` role assigned at the ACR scope.

This allows the VM to pull Docker images without storing registry passwords.

## 12. GitHub Actions CI/CD

The GitHub Actions workflow is located at:

`.github/workflows/deploy.yml`

The pipeline performs these operations:

1. Checkout source code.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Run application tests.
5. Authenticate with Azure using OIDC.
6. Login to Azure Container Registry.
7. Build the Docker image.
8. Push the image to ACR.
9. Connect to the Azure VM using Azure Run Command.
10. Pull the latest commit-specific image.
11. Replace the existing Docker container.
12. Start the updated application.

## 13. Secure Azure Authentication

GitHub Actions uses OpenID Connect (OIDC) to authenticate with Microsoft Azure.

GitHub repository secrets configured:

- `AZURE_CLIENT_ID`
- `AZURE_TENANT_ID`
- `AZURE_SUBSCRIPTION_ID`

Azure role assignments:

- `AcrPush` – allows GitHub Actions to push images to ACR.
- `Virtual Machine Contributor` – allows the deployment workflow to execute VM Run Command.

No Azure client secret is required for this OIDC-based authentication.

## 14. Deployment Verification

The following checks were completed:

- Node.js application running locally.
- Docker image built successfully.
- Docker Compose tested.
- Docker images pushed to Azure Container Registry.
- Azure VM created and configured.
- Managed Identity authentication verified.
- GitHub Actions OIDC authentication verified.
- CI/CD workflow executed successfully.
- Application deployed to Azure VM.
- Public application dashboard accessible.
- Health endpoint verified.

## 15. GitHub Repository

Repository:

https://github.com/chanchal7567/azure-nodejs

## 16. Conclusion

This project demonstrates an automated CI/CD deployment workflow using GitHub Actions, Docker, Azure Container Registry, and Azure Virtual Machines.

The application is automatically built, stored in ACR, and deployed to Azure whenever changes are pushed to the GitHub `main` branch.