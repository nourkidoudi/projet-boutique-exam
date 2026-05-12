# Projet Boutique - Architecture Microservices

Ce projet est une mini-plateforme e-commerce composée de microservices Spring Boot, orchestrés par Docker Compose, avec une application mobile de démonstration.

## Structure du projet

- `eureka-server`: Serveur de découverte (Port 8761)
- `api-gateway`: Passerelle API (Port 8090)
- `produits-service`: Gestion des produits et catégories (Port 8091)
- `avis-service`: Gestion des avis clients (Port 8092)
- `mobile-app`: Application mobile React Native
- `docker-compose.yml`: Orchestration des conteneurs

## Prérequis

- Java 21+
- Docker & Docker Compose
- Maven
- Node.js (pour l'app mobile)

## Lancement du projet

1. **Build des services** (nécessaire pour Docker) :
   ```bash
   # Dans chaque dossier de service (eureka-server, api-gateway, produits-service, avis-service)
   mvn clean package -DskipTests
   ```

2. **Lancement via Docker Compose** :
   ```bash
   docker-compose up --build
   ```

3. **Accès aux services** :
   - Eureka Dashboard: http://localhost:8761
   - API Gateway: http://localhost:8090
   - Swagger Produits: http://localhost:8091/swagger-ui.html
   - Swagger Avis: http://localhost:8092/swagger-ui.html

## Exécution des tests

### Tests Backend (Spring Boot)
```bash
# Dans produits-service
mvn test
```

### Tests E2E (Cypress)
```bash
# Installer cypress
npm install cypress --save-dev
# Lancer cypress (Gateway doit être active)
npx cypress run
```

## Branches Git
- `version1`: Contient les parties 1 à 4 (Microservices + Docker).
- `version2`: Contient l'application mobile et les tests (Parties 5-6).
