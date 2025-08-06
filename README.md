# Animal Twitter

A Node.js social media application that replicates the core posting functionality of X.com (formerly Twitter) with admin authentication and management features.

## Features

### Public Features
- Create posts (up to 280 characters)
- View posts in chronological order
- Like posts
- Author attribution
- Real-time character counting
- Responsive design with dark theme
- Animal noise enhancement (posts automatically get fun animal sounds added)

### Admin Features
- **Secure Authentication**: Magic link login via Stytch
- **Admin Dashboard**: Protected admin panel at `/admin`  
- **Post Management**: View and delete posts
- **Session Management**: Secure session handling

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file with:
```bash
STYTCH_PROJECT_ID=your_stytch_project_id
STYTCH_SECRET=your_stytch_secret
SESSION_SECRET=your_session_secret
PORT=3000
```

3. Start the server:
```bash
npm start
```

4. For development with auto-restart:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Public Endpoints
- `GET /` - Main application
- `POST /api/posts` - Create a new post
- `GET /api/posts` - Get all posts  
- `PUT /api/posts/:id/like` - Like a post

### Authentication Endpoints
- `GET /login` - Admin login page
- `POST /login_or_create_user` - Send magic login link
- `GET /authenticate` - Handle magic link authentication
- `GET /logout` - Logout and destroy session

### Admin Endpoints (Protected)
- `GET /admin` - Admin dashboard (requires authentication)
- `DELETE /api/posts/:id` - Delete a post (admin only)

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Authentication**: Stytch (magic links)
- **Session Management**: express-session
- **Frontend**: Vanilla HTML/CSS/JavaScript, EJS templates
- **Styling**: CSS with dark theme inspired by X.com

## Usage

### For Regular Users
1. Visit `http://localhost:3000`
2. Enter your name (optional) in the author field
3. Type your message in the text area (280 character limit)
4. Click "Post" or use Ctrl/Cmd + Enter to submit
5. View posts in the timeline below
6. Click the heart button to like posts

### For Admins
1. Visit `http://localhost:3000/admin` or click admin link
2. Enter your email address on the login page
3. Check your email for the magic login link
4. Click the link to access the admin dashboard
5. View all posts with metadata and delete posts as needed
6. Use logout link when finished

## Authentication Setup

This application uses Stytch for passwordless authentication. To set up:

1. Create a Stytch account at https://stytch.com
2. Create a new project in your Stytch dashboard
3. Copy your Project ID and Secret from the API Keys section
4. Add them to your `.env` file as shown above

## File Structure
```
/
├── server.js              # Main Express server with authentication
├── public/
│   ├── index.html         # Main social media interface
│   └── admin.html         # Admin dashboard
├── views/
│   ├── login.ejs          # Admin login page
│   ├── emailSent.ejs      # Email sent confirmation  
│   └── loggedOut.ejs      # Logout confirmation
├── posts.db              # SQLite database (auto-generated)
├── package.json          # Dependencies and scripts
└── .env                  # Environment variables (create this)
```