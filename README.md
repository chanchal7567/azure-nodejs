# 🚀 Node.js Application Deployment on Microsoft Azure | CI/CD with GitHub Actions

<p align="center">
  <img src="https://img.shields.io/badge/Cloud-Microsoft%20Azure-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white" />
  <img src="https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/Container-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Runtime-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
</p>

<p align="center">
  <b>Automated Cloud Deployment | Docker | Azure Container Registry | GitHub Actions</b>
</p>

---

## 🌟 1. Project Overview

This project demonstrates an end-to-end automated deployment of a **Node.js application on Microsoft Azure** using Docker, Azure Container Registry (ACR), GitHub Actions, and CI/CD automation.

Whenever new code is pushed to the GitHub `main` branch, GitHub Actions automatically:

- 📥 Checks out the latest source code.
- ⚙️ Installs dependencies and runs tests.
- 🔐 Authenticates with Azure using OpenID Connect (OIDC).
- 🐳 Builds a Docker image.
- 📦 Pushes the image to Azure Container Registry.
- ☁️ Deploys the latest image to an Azure Virtual Machine.

**Goal:** Implement a secure, automated, and repeatable cloud deployment pipeline.

---

## 🏗️ 2. Project Architecture

<p align="center">
  <img src="https://img.shields.io/badge/Developer-Source%20Code-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/GitHub-Automation-black?style=flat-square&logo=github" />
  <img src="https://img.shields.io/badge/Azure-Cloud%20Infrastructure-0078D4?style=flat-square&logo=microsoftazure" />
</p>

```text
                 👨‍💻 Developer
                       |
                       v
               📂 GitHub Repository
                       |
                       v
               ⚙️ GitHub Actions
                       |
          +------------+------------+
          |            |            |
          v            v            v
       Install       Run Tests    Azure OIDC
      Dependencies                 Login
          |            |            |
          +------------+------------+
                       |
                       v
                🐳 Build Docker Image
                       |
                       v
                📦 Push Image to ACR
                       |
                       v
             ☁️ Azure Container Registry
                       |
                       v
               🖥️ Azure Virtual Machine
                       |
                       v
                 Docker Container
                       |
                       v
                🚀 Node.js Application
                       |
                       v
                  🌐 Port 3000
```

### 🔄 Deployment Workflow

`Code Push` → `GitHub Actions` → `Docker Build` → `ACR Push` → `Azure VM Pull` → `Application Deployment`

---

## 🛠️ 3. Technologies Used

| Technology | Purpose |
|---|---|
| 🟢 Node.js 22 | Application Runtime |
| 🚀 Express.js | Backend Framework |
| 🐳 Docker | Application Containerization |
| 🐙 Docker Compose | Container Management |
| ☁️ Microsoft Azure | Cloud Infrastructure |
| 📦 Azure Container Registry | Docker Image Storage |
| 🖥️ Azure Virtual Machine | Application Hosting |
| ⚙️ GitHub Actions | CI/CD Automation |
| 🔐 Managed Identity | Secure Azure Authentication |
| 🛡️ Microsoft Entra ID | Identity Management |
| 🔑 OpenID Connect | Passwordless Authentication |
| 🌿 Git & GitHub | Version Control |

---

## 📁 4. Project Structure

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

---

## 💻 5. Application Details

The application is developed using **Node.js and Express.js**.

### ✨ Application Features

- ☁️ Cloud Deployment Dashboard
- 📊 Application Information
- 🐳 Docker and Azure Resource Details
- 🏗️ Deployment Architecture Overview
- ❤️ Health Check Endpoint

### 🌐 Live Application

<p align="center">
  <a href="http://20.198.78.105:3000/">
    <img src="https://img.shields.io/badge/🚀_OPEN_APPLICATION-Live%20Dashboard-success?style=for-the-badge" />
  </a>
</p>

**Application URL:** http://20.198.78.105:3000/

**Health Check:** http://20.198.78.105:3000/health

Expected Response:

```json
{
  "status": "healthy",
  "message": "Application is running"
}
```

---

## ⚡ 6. Run Application Locally

**Step 1: Install Dependencies**

```bash
npm install
```

**Step 2: Start Application**

```bash
npm start
```

**Step 3: Access Application**

```text
http://localhost:3000
```

---

## 🐳 7. Docker Deployment

**Build Docker Image**

```bash
docker build -t azure-nodejs-app:v1 .
```

**Run Docker Container**

```bash
docker run -d --name azure-nodejs-container -p 3000:3000 azure-nodejs-app:v1
```

**Verify Running Containers**

```bash
docker ps
```

---

## 🐙 8. Docker Compose

**Build and Start**

```bash
docker compose up -d --build
```

**Check Containers**

```bash
docker compose ps
```

**Stop Application**

```bash
docker compose down
```

---

## ☁️ 9. Azure Infrastructure

The following Azure resources were created:

| Azure Resource | Resource Name |
|---|---|
| Resource Group | `azure-nodejs` |
| Virtual Machine | `nodejs-vm` |
| Container Registry | `nodejs` |
| ACR Login Server | `nodejs.azurecr.io` |
| Virtual Network | `nodejs-vnet` |
| Subnet | `nodejs-subnet` |
| Operating System | Ubuntu 24.04 |
| Application Port | `3000` |

---

## 📦 10. Azure Container Registry (ACR)

Azure Container Registry is used to securely store Docker images.

**Repository Name:** `azure-nodejs-app`

**Image Tags:**

- `v1`
- `v2`
- `v3`
- `latest`
- Git Commit SHA

**Login to ACR**

```bash
az acr login --name nodejs
```

**List Available Image Tags**

```bash
az acr repository show-tags --name nodejs --repository azure-nodejs-app -o table
```

---

## 🔐 11. Managed Identity

The Azure Virtual Machine uses **System Assigned Managed Identity** to authenticate with Azure Container Registry.

### Key Configuration

- Managed Identity enabled on Azure VM.
- `AcrPull` role assigned at ACR scope.
- Secure image pulling without storing registry passwords.

This provides passwordless authentication between the Azure VM and ACR.

---

## ⚙️ 12. GitHub Actions CI/CD Pipeline

The GitHub Actions workflow is configured in:

`.github/workflows/deploy.yml`

### Pipeline Execution Steps

1. 📥 Checkout source code.
2. 🟢 Set up Node.js.
3. 📦 Install dependencies using `npm ci`.
4. 🧪 Run application tests.
5. 🔐 Authenticate with Azure using OIDC.
6. 📦 Login to Azure Container Registry.
7. 🐳 Build Docker image.
8. 🚀 Push image to ACR.
9. 🖥️ Execute Azure VM Run Command.
10. 📥 Pull latest commit-specific image.
11. 🔄 Replace existing Docker container.
12. ✅ Start the updated application.

**Result:** Fully automated application deployment whenever changes are pushed to the `main` branch.

---

## 🛡️ 13. Secure Azure Authentication

GitHub Actions uses **OpenID Connect (OIDC)** to authenticate with Microsoft Azure.

### GitHub Repository Secrets

| Secret Name | Purpose |
|---|---|
| `AZURE_CLIENT_ID` | Azure Application Client ID |
| `AZURE_TENANT_ID` | Microsoft Entra Tenant ID |
| `AZURE_SUBSCRIPTION_ID` | Azure Subscription ID |

### Azure Role Assignments

| Role | Permission |
|---|---|
| `AcrPush` | Push Docker images to ACR |
| `Virtual Machine Contributor` | Execute VM Run Command |

**Security Benefits:**

- 🔐 No Azure client secret required.
- 🔑 Passwordless authentication using OIDC.
- 🛡️ Role-based access control (RBAC).
- ☁️ Managed Identity for secure image pulling.

---

## ✅ 14. Deployment Verification

The following activities were successfully tested:

- [x] Node.js application running locally.
- [x] Docker image built successfully.
- [x] Docker Compose tested.
- [x] Docker images pushed to ACR.
- [x] Azure VM created and configured.
- [x] Managed Identity authentication verified.
- [x] GitHub Actions OIDC authentication verified.
- [x] CI/CD workflow executed successfully.
- [x] Application deployed to Azure VM.
- [x] Public application dashboard accessible.
- [x] Health endpoint verified.

---

## 🔗 15. GitHub Repository

<p align="center">
  <a href="https://github.com/chanchal7567/azure-nodejs">
    <img src="https://img.shields.io/badge/GitHub-View%20Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white" />
  </a>
</p>

**Repository:** https://github.com/chanchal7567/azure-nodejs

---

## 🎯 16. Conclusion

This project demonstrates a complete **Cloud DevOps CI/CD implementation** using Microsoft Azure, Docker, Azure Container Registry, and GitHub Actions.

It showcases how application deployment can be automated through a secure CI/CD pipeline, reducing manual intervention and improving deployment consistency.

### 🚀 Key Learning Outcomes

- Cloud Infrastructure Deployment on Microsoft Azure.
- Docker Image Creation and Containerization.
- Azure Container Registry Integration.
- GitHub Actions CI/CD Automation.
- Secure Authentication using OIDC.
- Managed Identity and RBAC.
- Automated Deployment to Azure Virtual Machines.

---

<p align="center">
  <b>☁️ Built with Azure | 🐳 Powered by Docker | ⚙️ Automated with GitHub Actions</b>
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>