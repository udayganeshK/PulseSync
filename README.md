# 🔄 PulseSync - Real-Time Infrastructure Monitoring Dashboard

**NexusStream Systems** infrastructure monitoring solution used by DevOps teams to track server health, system events, and critical alerts in real-time.

---

## 🏗️ Architecture Overview

PulseSync follows a modern **microservices architecture** with complete separation of concerns:

- **Backend (pulseSync-API)**: RESTful API with persistent file-based storage
- **Frontend (pulseSync-UI)**: Reactive Angular SPA with signals-based state management
- **Database**: H2 file-based database with soft-delete pattern for data archiving

---

## 🚀 Features

### ✅ Real-Time Monitoring
- **Live Dashboard** with auto-refresh every 5 seconds
- **Priority Sorting** - Events ordered by severity (CRITICAL → WARNING → STABLE)
- **Reactive State** - Signals-based computed properties for instant UI updates
- **Critical Alert Banner** - Visual warnings with pulse animations when critical events detected

### 🗂️ Event History & Archiving
- **Soft-Delete Architecture** - Events preserved with `archivedAt` timestamp
- **History View** with dedicated table layout
- **Pagination** - Load 10 events per page for performance
- **Search Filter** - Real-time filtering by source name
- **Archive Management** - "Clear All" button moves events from live to history

### 🎨 Modern UI/UX
- **Responsive Design** - Works on desktop and mobile
- **Navigation Bar** - Seamless routing between Dashboard and History views
- **Success Notifications** - Green banner with slide-down animation
- **Status Badges** - Color-coded event statuses (CRITICAL=red, WARNING=yellow, INFO=blue, NORMAL=green)
- **Empty States** - Friendly messages when no data available

### 🏛️ Clean Architecture (SOP)
- **EventService** - Centralized business logic for data fetching, sorting, and archiving
- **Component Layer** - Pure presentation logic, no HTTP calls
- **Testability** - Service layer can be unit tested independently
- **Reusability** - Service shared across Dashboard and History components

---

## 📚 Technology Stack

### Backend (pulseSync-API)
- **Java 17** (Production-ready LTS)
- **Spring Boot 3.4.1**
- **Spring Data JPA** - Repository pattern with custom queries
- **H2 Database** - File-based persistence at `./data/pulsesync/pulsesync`
- **Maven 3.9+** - Dependency management

### Frontend (pulseSync-UI)
- **Angular 19** - Latest with standalone components
- **TypeScript 5.x** - Strict mode enabled
- **Signals API** - Reactive state management (`signal`, `computed`)
- **RxJS** - Observable streams for HTTP operations
- **SCSS** - Modern styling with animations
- **Angular Router** - Client-side routing

---

## 📂 Project Structure

```
PulseSync/
├── .gitignore                      # Excludes sensitive files, node_modules, target/, database files
├── README.md                       # This file
│
├── pulseSync-API/                  # Spring Boot Backend
│   ├── src/main/java/com/nexustream/api/
│   │   ├── controller/
│   │   │   └── EventController.java        # REST endpoints
│   │   ├── model/
│   │   │   └── SystemEvent.java            # JPA entity with soft-delete fields
│   │   └── repository/
│   │       └── EventRepository.java        # Custom queries with pagination
│   ├── src/main/resources/
│   │   └── application.properties          # Database config (file-based H2)
│   └── pom.xml                             # Maven dependencies
│
└── pulseSync-UI/                   # Angular Frontend
    ├── src/app/
    │   ├── dashboard/                      # Live events view
    │   │   ├── dashboard.component.ts      # Component logic
    │   │   ├── dashboard.component.html    # Template with critical banner
    │   │   └── dashboard.component.scss    # Styles with animations
    │   ├── history/                        # Archived events view
    │   │   ├── history.component.ts        # Pagination + filter logic
    │   │   ├── history.component.html      # Table layout
    │   │   └── history.component.scss      # Table styling
    │   ├── services/
    │   │   └── event.service.ts            # Business logic layer
    │   ├── app.component.ts                # Root with navigation bar
    │   └── app.routes.ts                   # Routing config
    ├── angular.json                        # Angular CLI config
    ├── package.json                        # npm dependencies
    └── tsconfig.json                       # TypeScript config
```

---

## 🛠️ Getting Started

### Prerequisites
- **Java 17+** (OpenJDK or Oracle JDK)
- **Node.js 18+** and npm
- **Maven 3.9+**
- **Git** (for cloning the repository)

### 1. Clone the Repository

```bash
git clone git@github.com:udayganeshK/PulseSync.git
cd PulseSync
```

### 2. Running the Backend

```bash
cd pulseSync-API
mvn clean install
mvn spring-boot:run
```

**Backend will start at:** `http://localhost:8080`

**Database location:** `./data/pulsesync/pulsesync.mv.db`

### 3. Running the Frontend

```bash
cd pulseSync-UI
npm install
npm start
```

**Frontend will start at:** `http://localhost:4200`

### 4. Access the Application

Open your browser and navigate to:
- **Dashboard:** `http://localhost:4200/dashboard`
- **History:** `http://localhost:4200/history`

---

## 📡 API Endpoints

### Base URL: `http://localhost:8080/api/events`

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|--------------|
| `GET` | `/api/events` | Fetch active (non-archived) events | - |
| `GET` | `/api/events/archive` | Fetch archived events with pagination | `page` (default: 0)<br>`size` (default: 10)<br>`source` (optional filter) |
| `POST` | `/api/events` | Create a new event | Body: `{ source, status, description }` |
| `DELETE` | `/api/events/clear` | Archive all active events (soft delete) | - |

### Example Requests

**Create Event:**
```bash
curl -X POST http://localhost:8080/api/events \
  -H "Content-Type: application/json" \
  -d '{"source": "DB-Primary", "status": "CRITICAL", "description": "Connection pool exhausted"}'
```

**Get Archived Events (Page 2, filter by "DB"):**
```bash
curl "http://localhost:8080/api/events/archive?page=1&size=10&source=DB"
```

**Archive All Events:**
```bash
curl -X DELETE http://localhost:8080/api/events/clear
```

---

## 🗃️ Database Schema

### SystemEvent Entity

| Field | Type | Description |
|-------|------|-------------|
| `id` | Long | Auto-generated primary key |
| `source` | String | Origin of the event (e.g., "Storage-S3", "DB-Primary") |
| `status` | String | Event severity: `CRITICAL`, `WARNING`, `STABLE`, `INFO` |
| `description` | String | Detailed event message |
| `timestamp` | LocalDateTime | Event creation time |
| `archived` | Boolean | Soft-delete flag (default: `false`) |
| `archivedAt` | LocalDateTime | When the event was archived (nullable) |

---

## 🎯 Design Patterns Implemented

1. **Separation of Concerns (SOP)**
   - Service layer handles business logic
   - Components handle presentation only
   - Repository handles data access

2. **Soft Delete Pattern**
   - Events marked as archived instead of deleted
   - Preserves audit trail
   - Enables history/analytics features

3. **Repository Pattern**
   - Spring Data JPA with custom query methods
   - Pagination support with `Page<T>`
   - Derived queries with naming conventions

4. **Reactive Programming**
   - Angular Signals for reactive state
   - Computed properties for derived state
   - Observable streams for async operations

5. **Component-Based Architecture**
   - Standalone Angular components
   - Reusable, testable modules
   - Clear component responsibilities

---

## 🧪 Testing

### Backend Tests
```bash
cd pulseSync-API
mvn test
```

### Frontend Tests
```bash
cd pulseSync-UI
npm test
```

---

## 🚧 Roadmap / Future Enhancements

- [ ] **Authentication & Authorization** - JWT-based security
- [ ] **WebSocket Support** - Real-time push notifications
- [ ] **Export Functionality** - Download history as CSV/PDF
- [ ] **Advanced Filtering** - Filter by status, date range
- [ ] **Dashboard Analytics** - Charts for event trends
- [ ] **Multi-tenancy** - Support for multiple organizations
- [ ] **Alerting System** - Email/Slack notifications for critical events
- [ ] **Docker Deployment** - Containerized setup with Docker Compose

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👥 Authors

**NexusStream Systems**
- GitHub: [@udayganeshK](https://github.com/udayganeshK)

---

## 📧 Support

For issues, questions, or feature requests, please open an issue on GitHub.

---

**Built with ❤️ for DevOps Teams**
- H2 Console: `http://localhost:8080/h2-console`

### Running the Frontend

```bash
cd pulseSync-UI
npm install
npm start
```

The UI will be available at `http://localhost:4200`

## API Endpoints

### Events API
- `GET /api/events` - Get all system events
- `POST /api/events` - Report a new system event

### Example Event Payload
```json
{
  "source": "Database",
  "status": "STABLE",
  "description": "All database connections healthy"
}
```

## Features

- Real-time system event monitoring
- Color-coded status indicators (STABLE, WARNING, CRITICAL)
- Responsive dashboard layout
- RESTful API with CORS enabled for local development

## Development Notes

This is a learning project for full-stack development with modern Java and Angular frameworks.
