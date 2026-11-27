# Products Microservice (BienEnd Platform)

## Overview

The **Products Microservice** is a core component of the `BienEnd` microservices ecosystem, responsible for managing product catalogs, metadata, pricing, and dynamic specifications. It implements **Clean Architecture** combined with the **CQRS (Command Query Responsibility Segregation)** pattern using **MediatR**.

## Architectural & Storage Strategy (Hybrid Persistence)

To balance transactional consistency with schema flexibility, this service utilizes a hybrid storage model:

- **PostgreSQL (Relational Core):** Stores primary transactional entities, product identities, SKUs, and active pricing constraints ensuring ACID compliance.
- **MongoDB (Document Store):** Stores flexible, variable product attributes, detailed specifications, and rich descriptions that vary across product categories.

## Project Structure

- `Products.API`: ASP.NET Core Web API controllers acting as thin dispatchers.
- `Products.Application`: CQRS Handlers, Commands, Queries, and DTOs.
- `Products.Domain`: Enterprise entities, value objects, and repository contracts.
- `Products.Infrastructure`: Entity Framework Core (PostgreSQL) and MongoDB Driver implementations.
