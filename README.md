# Sweet Dreams Bakery - React Marketing Website

A beautiful, modern marketing website for a bakery built with React and Vite. Features a strawberry matcha latte color theme with pink and green accents.

## 🎨 Features

- **Modern React Components** - Learn React through a real-world project
- **Responsive Design** - Mobile-friendly layout
- **Interactive Menu** - Category filtering with state management
- **Contact Form** - Form handling with React hooks
- **Beautiful UI** - Strawberry matcha latte color scheme

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (you're currently on v20.18.0 ✅)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd react_tut01
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 🐳 Docker

### Build the Docker image
```bash
docker build -t sweet-dreams-bakery .
```

### Run the container
```bash
docker run -p 8080:80 sweet-dreams-bakery
```

Then visit `http://localhost:8080`

### Using Docker Compose
```bash
docker-compose up
```

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🧠 React Concepts Demonstrated

- **Components** - Modular, reusable components
- **Props** - Passing data between components
- **State Management** - Using `useState` hook
- **Event Handlers** - User interactions
- **Conditional Rendering** - Dynamic UI updates
- **Array Methods** - Rendering lists with `.map()`

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx      # Navigation with mobile menu
│   ├── Hero.jsx        # Landing section
│   ├── Menu.jsx        # Product menu with filtering
│   ├── About.jsx       # About section
│   ├── Contact.jsx     # Contact form
│   └── Footer.jsx      # Footer
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **CSS** - Custom styling with modern design

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

This is a learning project! Feel free to experiment and modify.

## 📄 License

MIT
