# Glo Assembly

AI-Powered Personal Note and Task Management Application

> A productivity application that enables quick note-taking with automatic categorization and actionable organization

---

## Demo

- [Live Demo](https://glo-assembly.vercel.app/)

---

## Features

### AI-Powered Note Input

- **Automatic AI Classification**: Intelligently categorizes input content into Task, Reminder, Idea, Personal, Goal, and other relevant categories
- **Image Upload**: Cloudinary integration with drag-and-drop support, preview functionality, and deletion capabilities
- **Voice Input**: Real-time voice-to-text conversion via microphone input using `react-speech-recognition`

### Collections

- **Date Grouping**: Automatic organization by temporal categories (Today, Yesterday, Previous 7 Days, Older)
- **Category Filtering**: Selective display of notes by category
- **Note Editing**: Comprehensive editing capabilities including title, content, category, and image modifications

### Calendar

- **Schedule Visualization**: FullCalendar-based interface displaying Tasks and Reminders by date
- **Activity Heatmap**: Visual representation of monthly completion metrics through color intensity gradients
- **Task Board**: Monthly task list with incomplete items prioritized, featuring checkbox-based completion tracking

### Authentication

- **Standard Authentication**: Email and password-based login system
- **Social Authentication**: Google OAuth integration
- **Protected Routing**: Secure route guards preventing unauthorized access

### User Interface and Experience

- **Theme Support**: Dark and light mode switching capabilities
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **User Feedback**: Toast notifications for operation confirmations and error handling

---

## Technology Stack

| Category       | Technologies                               |
|----------------|-------------------------------------------|
| **Frontend**   | React 19, Vite 7                         |
| **State**      | Redux Toolkit                            |
| **Routing**    | React Router DOM 7                       |
| **UI**         | MUI 7, Emotion                          |
| **Calendar**   | FullCalendar, daygrid                   |
| **Speech**     | react-speech-recognition                 |
| **Image**      | Cloudinary                               |
| **Auth**       | react-oauth/google                       |
| **Utils**      | date-fns, axios, lucide-react           |
| **Linting**    | ESLint 9, Prettier 3, Husky, lint-staged|

---

## Screenshots

| Main Input Interface                             | Collections View                               | Calendar View                                  |
|--------------------------------------------------|------------------------------------------------|------------------------------------------------|
| ![main](https://images.tango.us/workflows/b068e900-49f2-42e4-8a12-f990a7d1c376/steps/320ce543-842b-422b-bb43-0690ecce4474/d65e7f02-2af3-441b-b02a-d3dee52adb37.png?mark-x=499&mark-y=511&m64=aHR0cHM6Ly9pbWFnZXMudGFuZ28udXMvc3RhdGljL2JsYW5rLnBuZz9tYXNrPWNvcm5lcnMmYm9yZGVyPTMlMkNGRjc0NDImdz01NDEmaD03NCZmaXQ9Y3JvcCZjb3JuZXItcmFkaXVzPTEw)     | ![col](https://images.tango.us/workflows/b068e900-49f2-42e4-8a12-f990a7d1c376/steps/b595efdc-1119-4a41-b09d-aa760fd48e3e/dbb45f74-e869-4674-9469-300ea292c4e4.png?mark-x=909&mark-y=410&m64=aHR0cHM6Ly9pbWFnZXMudGFuZ28udXMvc3RhdGljL2JsYW5rLnBuZz9tYXNrPWNvcm5lcnMmYm9yZGVyPTMlMkNGRjc0NDImdz00NTkmaD0xMTUmZml0PWNyb3AmY29ybmVyLXJhZGl1cz0xMA%3D%3D)   | ![cal](https://images.tango.us/workflows/b068e900-49f2-42e4-8a12-f990a7d1c376/steps/18f7f6e3-b9d7-4f7a-a25c-e034b7cef79f/3bf9f459-6167-4b64-b1db-aef0bb848660.png?mark-x=223&mark-y=76&m64=aHR0cHM6Ly9pbWFnZXMudGFuZ28udXMvc3RhdGljL2JsYW5rLnBuZz9tYXNrPWNvcm5lcnMmYm9yZGVyPTMlMkNGRjc0NDImdz04NjQmaD04MzEmZml0PWNyb3AmY29ybmVyLXJhZGl1cz0xMA%3D%3D)   |

---

## Installation

### Prerequisites

- Node.js 20.19.0 or higher
- npm or yarn package manager

### Setup Instructions

1. Clone the repository
```bash
git clone https://github.com/yourusername/glo-assembly.git
cd glo-assembly/glo-assembly-fe
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
Create a `.env` file in the root directory and add the following:
```
VITE_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_APP_CLOUDINARY_PRESET=your_upload_preset
VITE_API_URL=http://localhost:8080
```

4. Start the development server
```bash
npm run dev
```

5. Build for production
```bash
npm run build
```

---

## Project Structure

```
src/
├── assets/          # Static assets and images
├── components/      # Reusable UI components
├── constants/       # Application constants
├── features/        # Redux slices and feature modules
├── hooks/           # Custom React hooks
├── layout/          # Layout components
├── models/          # TypeScript data models
├── pages/           # Page components
├── routes/          # Routing configuration
├── theme/           # Theme configuration
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |

---

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License.

---

## Contributors

- [bytesbyt](https://github.com/bytesbyt)
- [ihj04982](https://github.com/ihj04982)
- [JiHy0ung](https://github.com/JiHy0ung)
- [junsu0573](https://github.com/junsu0573)