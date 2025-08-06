const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const session = require('express-session');
const stytch = require('stytch');
const url = require('url');

require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use(session({
    secret: process.env.SESSION_SECRET || 'x-clone-secret-key',
    resave: false,
    saveUninitialized: true
}));

const client = new stytch.Client({
    project_id: process.env.STYTCH_PROJECT_ID,
    secret: process.env.STYTCH_SECRET,
    env: stytch.envs.test,
});

const db = new sqlite3.Database('posts.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    author TEXT DEFAULT 'Anonymous',
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    likes INTEGER DEFAULT 0
  )`);
});

async function getAuthenticatedUser(req) {
    const sessionToken = req.session.sessionToken;
    if (!sessionToken) {
        return;
    }
    try {
        const resp = await client.sessions.authenticate({session_token: sessionToken});
        if (resp.status_code !== 200) {
            console.log('Session not authenticated');
            req.session.destroy();
            return;
        }
        req.session.sessionToken = resp.session_token;
        return resp.user;
    } catch (error) {
        console.log('Session authentication error:', error);
        req.session.destroy();
        return;
    }
}

function requireAuth(req, res, next) {
    getAuthenticatedUser(req).then(user => {
        if (!user) {
            return res.redirect('/login');
        }
        req.user = user;
        next();
    }).catch(error => {
        console.error('Auth middleware error:', error);
        return res.redirect('/login');
    });
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login_or_create_user', (req, res) => {
    const params = {
        email: req.body.email,
    };
    client.magicLinks.email.loginOrCreate(params)
        .then(() => {
            res.render('emailSent');
        })
        .catch(err => {
            console.log('Login error:', err);
            res.render('login', { error: 'Failed to send login email. Please try again.' });
        });
});

app.get('/authenticate', async (req, res) => {
    const queryObject = url.parse(req.url, true).query;

    try {
        const resp = await client.magicLinks.authenticate({
            session_duration_minutes: 60,
            token: queryObject.token,
        });
        
        if (resp.status_code !== 200) {
            console.error('Authentication error');
            return res.render('login', { error: 'Authentication failed. Please try again.' });
        }
        
        req.session.sessionToken = resp.session_token;
        res.redirect('/admin');
    } catch (error) {
        console.error('Authentication error:', error);
        res.render('login', { error: 'Authentication failed. Please try again.' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.render('loggedOut');
});

app.get('/admin', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

function addAnimalNoises(text) {
  const animalNoises = ['woof', 'meow', 'oink', 'moo', 'chirp', 'hiss', 'bark', 'purr', 'squeak', 'roar', 'buzz', 'cluck', 'ribbit', 'bleat', 'neigh', 'caw', 'screech', 'howl', 'grunt', 'chirp'];
  
  // Replace punctuation followed by space or end of string with punctuation + animal noise + space
  return text.replace(/([.!?])(\s|$)/g, (match, punct, space) => {
    const randomNoise = animalNoises[Math.floor(Math.random() * animalNoises.length)];
    return `${punct} *${randomNoise}*${space}`;
  });
}

app.post('/api/posts', (req, res) => {
  const { content, author } = req.body;
  
  if (!content || content.trim().length === 0) {
    return res.status(400).json({ error: 'Content is required' });
  }
  
  // Check original content length (before animal noises)
  if (content.length > 280) {
    return res.status(400).json({ error: 'Content must be 280 characters or less' });
  }
  console.log(content.trim())
  // Add animal noises after validation
  const contentWithNoises = addAnimalNoises(content.trim());
  console.log(contentWithNoises)
  const stmt = db.prepare("INSERT INTO posts (content, author) VALUES (?, ?)");
  stmt.run([contentWithNoises, author || 'Anonymous'], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to create post' });
    }
    res.status(201).json({ 
      id: this.lastID, 
      message: 'Post created successfully' 
    });
  });
  stmt.finalize();
});

app.get('/api/posts', (req, res) => {
  db.all("SELECT * FROM posts ORDER BY timestamp DESC", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch posts' });
    }
    res.json(rows);
  });
});

app.put('/api/posts/:id/like', (req, res) => {
  const postId = req.params.id;
  
  db.run("UPDATE posts SET likes = likes + 1 WHERE id = ?", [postId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to like post' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json({ message: 'Post liked successfully' });
  });
});

app.delete('/api/posts/:id', (req, res) => {
  const postId = req.params.id;
  
  db.run("DELETE FROM posts WHERE id = ?", [postId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete post' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json({ message: 'Post deleted successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});