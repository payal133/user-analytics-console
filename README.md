# User Analytics Tool 📊

A modern, responsive user analytics dashboard built with React, Tailwind CSS, and Recharts. This application provides comprehensive views of user data, sessions, and analytics with beautiful visualizations.

## Features ✨

### 🆕 Advanced Features

- **🌓 Light/Dark Theme Toggle** - Manual theme switcher with persistence
- **💾 Filter Persistence** - All filters saved in localStorage
- **📥 Export to CSV** - Export filtered data with one click
- **⌨️ Keyboard Accessibility** - Full keyboard navigation (Tab, Enter, Esc)

See [FEATURES.md](./FEATURES.md) for detailed documentation.

### 1. Users List View (`/users`)
- **Table View** with User ID, Name, Join Time, Status, and Last Active Time
- **Sort** by Join Time (ascending/descending)
- **Filter** by Status (New/Returning/Deleted)
- **Search** by Name or User ID
- **Export** filtered data to CSV
- **Persistent filters** (saved in localStorage)
- Click User ID to navigate to detailed view

### 2. User Details View (`/user/:id`)
- Display comprehensive user information:
  - Join Time, App Version, Device Info, Location, Language
  - Profile Picture with click-to-enlarge modal
- **Search** by User ID for quick navigation
- Navigate to User Sessions or back to User List

### 3. User Sessions View (`/user/:id/sessions`)
- Table view of all user sessions
- **Filter** by device (persisted)
- **Sort** by session duration (persisted)
- **Export** sessions to CSV
- Displays: Session Start, Duration, Device, Entry/Exit Screens
- Session statistics: Total sessions, Total time, Average duration

### 4. Analytics Dashboard (`/analytics`)
- **Interactive Charts**:
  - Daily Active Users (Line Chart)
  - User Status Distribution (Pie Chart)
  - App Version Distribution (Bar Chart)
- **Key Metrics**:
  - Total Users
  - Average Session Duration
  - Deleted User Percentage

## Tech Stack 🛠️

- **React** - UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **PapaParse** - CSV parsing
- **Vite** - Build tool

## Getting Started 🚀

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if needed):
   ```bash
   cd user-analytics-tool
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure 📁

```
user-analytics-tool/
├── public/
│   └── user_data.csv          # User data CSV file
├── src/
│   ├── components/            # Reusable components
│   │   ├── FilterBar.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   └── Table.jsx
│   ├── pages/                 # Page components
│   │   ├── Analytics.jsx
│   │   ├── UserDetails.jsx
│   │   ├── UsersList.jsx
│   │   └── UserSessions.jsx
│   ├── utils/                 # Utility functions
│   │   └── dataLoader.js      # CSV parsing & data generation
│   ├── App.jsx               # Main app component with routing
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles with Tailwind
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
└── package.json              # Dependencies and scripts
```

## Data Structure 📋

### User Data (user_data.csv)
- `user_id` - Unique identifier
- `name` - User's name
- `join_time` - Timestamp when user joined
- `status` - User status (New/Returning/Deleted)
- `last_active_time` - Last activity timestamp

### Generated Data
The application automatically generates:
- **User Profiles** - Extended user info (device, location, language, etc.)
- **User Sessions** - Session data with durations and screens
- **Analytics Data** - Aggregated daily metrics

## Features in Detail 🎯

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface

### Dark Mode Support
- Automatic dark mode based on system preferences
- Consistent theming throughout

### Interactive Components
- Sortable tables
- Filterable data
- Real-time search
- Modal dialogs
- Click-to-navigate functionality

### Data Visualization
- Line charts for trends
- Pie charts for distributions
- Bar charts for comparisons
- Interactive tooltips
- Responsive chart sizing

## Customization 🎨

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#646cff',
      'primary-hover': '#535bf2',
    },
  },
}
```

### Add More Data
Place additional CSV files in the `public/` folder and load them using the `loadCSV` utility function.

## Browser Support 🌐

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance 📈

- Optimized rendering with React hooks
- Memoized filtered/sorted data
- Efficient CSV parsing
- Lazy loading of routes

## Contributing 🤝

Feel free to submit issues and enhancement requests!

## License 📄

MIT License - feel free to use this project for your own purposes.

---

**Built with ❤️ using React + Vite + Tailwind CSS**
