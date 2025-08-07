# Beneficiary Registry Search

A modern web application for searching and managing beneficiary registry data, built with Vue 3, PrimeVue, and PocketBase.

## 🚀 Features

- **Advanced Search**: Search beneficiaries by code with real-time filtering
- **Data Management**: View, paginate, and export beneficiary data
- **Responsive Design**: Modern UI built with PrimeVue components and Tailwind CSS
- **Real-time Updates**: Live data synchronization with PocketBase backend
- **Export Functionality**: Export data to CSV format
- **Status Tracking**: Visual status indicators for accepted, pending, and rejected beneficiaries
- **Persistent State**: Application state persists across browser sessions

## 🛠️ Tech Stack

- **Frontend**: Vue 3 with Composition API
- **UI Framework**: PrimeVue 4 with Tailwind CSS
- **State Management**: Pinia with persistence
- **Backend**: PocketBase (embedded database)
- **Build Tool**: Vite
- **Deployment**: Docker with Nginx

## 📁 Project Structure

```
beneficiary-registry-search/
├── data/                          # PocketBase data directory
│   ├── data.db                   # PocketBase database
│   ├── auxiliary.db              # Auxiliary database
│   └── backups/                  # Database backups
├── src/
│   ├── components/               # Vue components
│   │   └── GoogleConsent.vue    # Google Analytics consent
│   ├── layout/                   # Application layout components
│   │   ├── AppLayout.vue        # Main layout wrapper
│   │   ├── AppMenu.vue          # Navigation menu
│   │   ├── AppSidebar.vue       # Sidebar component
│   │   └── AppTopbar.vue        # Top navigation bar
│   ├── router/                   # Vue Router configuration
│   │   └── index.js             # Route definitions
│   ├── service/                  # API services
│   │   └── PocketBase.js        # PocketBase service layer
│   ├── stores/                   # Pinia stores
│   │   └── beneficiaries.store.js # Beneficiaries state management
│   ├── views/                    # Page components
│   │   └── pages/
│   │       ├── Beneficiaries.vue # Main beneficiaries page
│   │       ├── Documentation.vue # Documentation page
│   │       └── NotFound.vue     # 404 error page
│   ├── assets/                   # Static assets and styles
│   │   ├── data/                # JSON data files
│   │   └── layout/              # SCSS layout styles
│   ├── App.vue                  # Root component
│   └── main.js                  # Application entry point
├── public/                       # Static public files
├── docker-compose.yml           # Docker Compose configuration
├── Dockerfile                   # Docker build configuration
├── nginx.conf                   # Nginx configuration
└── package.json                 # Project dependencies
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 20.0.0
- Docker and Docker Compose (for production deployment)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd beneficiary-registry-search
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - PocketBase Admin: http://localhost:8090

### Production Deployment

1. **Using Docker Compose (Recommended)**
   ```bash
   docker-compose up -d
   ```
   
   This will start:
   - Frontend application on port 8087
   - PocketBase backend on port 8088

2. **Manual Build**
   ```bash
   npm run build
   npm run preview
   ```

## 📖 Usage Guide

### Main Features

1. **Beneficiary Search**
   - Use the search bar to find beneficiaries by their code
   - Real-time filtering as you type
   - Clear search to view all beneficiaries

2. **Data Navigation**
   - Paginate through large datasets
   - Adjust rows per page (50, 100, 250, 500, 750, 1000)
   - Navigate between pages using pagination controls

3. **Data Export**
   - Click the "Export" button to download data as CSV
   - Exports current filtered/paginated data

4. **Data Refresh**
   - Click "Refresh" to reload data from the server
   - Useful for getting the latest updates

### Status Indicators

- 🟢 **Accepted**: Beneficiaries with approved status
- 🟡 **Pending**: Beneficiaries awaiting approval
- 🔴 **Rejected**: Beneficiaries with rejected status

## 🔧 Configuration

### Environment Variables

The application uses the following default configurations:

- **PocketBase URL**: `/pocketbase` (relative to frontend)
- **Default Page Size**: 50 beneficiaries per page
- **Export Format**: CSV

### PocketBase Setup

1. Access PocketBase Admin at `http://localhost:8088`
2. Create a collection named `beneficiaries`
3. Add fields as needed (e.g., `code`, `status`, `dypaId`)
4. Import your beneficiary data

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint with auto-fix
```

### Code Structure

- **Components**: Reusable Vue components in `src/components/`
- **Layout**: Application layout components in `src/layout/`
- **Pages**: Main page components in `src/views/pages/`
- **Services**: API integration in `src/service/`
- **Stores**: State management in `src/stores/`

### Adding New Features

1. **New Pages**: Add routes in `src/router/index.js`
2. **New Components**: Create in `src/components/` or `src/views/pages/`
3. **New Services**: Add to `src/service/` directory
4. **New Stores**: Create in `src/stores/` directory

## 🐳 Docker Deployment

### Production Build

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Custom Configuration

- **Ports**: Modify `docker-compose.yml` to change exposed ports
- **Data Persistence**: Data is stored in `./data` directory
- **Nginx Configuration**: Customize `nginx.conf` for specific requirements

## 📊 Data Management

### Database Structure

The application expects a `beneficiaries` collection in PocketBase with fields:

- `code`: Beneficiary identification code
- `status`: Current status (Accepted/Pending/Rejected)
- `dypaId`: Internal ID for sorting
- Additional fields as needed

### Backup and Restore

- **Automatic Backups**: PocketBase creates automatic backups in `data/backups/`
- **Manual Backup**: Export data through PocketBase Admin interface
- **Restore**: Use PocketBase Admin to restore from backup files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 👨‍💻 Author

**Pantelis Theodosiou**
- Email: padelis.theodosiou@gmail.com
- Website: https://pantelis.theodosiou.me

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the author via email
- Check the documentation page in the application

---

**Note**: This application is designed for internal use and requires proper authentication and authorization setup for production deployment.
