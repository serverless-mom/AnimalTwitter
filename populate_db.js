const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('posts.db');

const vibeCodingPosts = [
  { content: "Just spent 3 hours in the zone writing React components. This is what vibe coding is all about - pure flow state 🔥", author: "ReactVibe" },
  { content: "Vibe coding session: coffee ☕, lo-fi beats, and refactoring legacy code. Sometimes the best solutions come when you're not forcing it", author: "CodeZen" },
  { content: "That moment when you delete more code than you write and the app runs better. Vibe coding isn't about quantity, it's about quality", author: "MinimalDev" },
  { content: "Late night vibe coding hits different. Just me, my IDE, and the gentle hum of the computer. Built an entire feature in one sitting", author: "NightCoder" },
  { content: "Vibe coding rule #1: If the music doesn't match your coding energy, change the playlist. Currently jamming to synthwave while debugging", author: "SynthCoder" },
  { content: "Found my coding flow at 2 AM working on a side project. There's something magical about vibe coding when the world is quiet", author: "MidnightHacker" },
  { content: "Vibe coding isn't just about writing code, it's about feeling the rhythm of problem-solving. Today's rhythm: slow and methodical", author: "CodePhilosopher" },
  { content: "Sometimes vibe coding means taking a walk first. Just came back with the perfect solution to a bug that's been haunting me for days", author: "WalkingCoder" },
  { content: "The best vibe coding sessions happen when you forget you're even coding. Pure muscle memory and intuition taking over", author: "FlowStateDevv" },
  { content: "Vibe coding with a mechanical keyboard is *chef's kiss*. The tactile feedback keeps me in the zone for hours", author: "KeyboardVibe" },
  { content: "Today's vibe: deleting commented code from 2019. Marie Kondo would be proud of this digital decluttering session", author: "CleanCodeVibe" },
  { content: "Vibe coding breakthrough: finally understood closures after months of confusion. Sometimes you just need the right mental state", author: "AhaMonent" },
  { content: "Rain outside, warm coffee inside, and a complex algorithm to solve. This is peak vibe coding weather ⛈️", author: "RainyDayDev" },
  { content: "Vibe coding session interrupted by a rubber duck debugging breakthrough. Explained my problem to a duck, found the solution instantly", author: "DuckDebugger" },
  { content: "The best part of vibe coding? When you're so in flow that hours feel like minutes. Just realized it's 6 PM and I started at noon", author: "TimeWarpCoder" },
  { content: "Vibe coding with pair programming hits different. Two minds, one vibe, infinite possibilities", author: "PairVibe" },
  { content: "Nothing beats the satisfaction of a clean git commit after a solid vibe coding session. Every line purposeful, every function clean", author: "GitVibe" },
  { content: "Vibe coding means knowing when to step away. Been stuck for an hour, took a break, came back with fresh eyes and solved it in 5 minutes", author: "BreakTaker" },
  { content: "Currently vibe coding a CLI tool that probably already exists, but building it myself just feels right. It's about the journey", author: "DIYDev" },
  { content: "Vibe coding session fuel: green tea, instrumental music, and a problem that's just hard enough to be interesting", author: "BalancedCoder" },
  { content: "The magic of vibe coding: when your fingers move faster than your conscious thoughts. Pure programming instinct", author: "InstinctCoder" },
  { content: "Just had a 6-hour vibe coding session refactoring my personal website. No deadline, no pressure, just pure creative coding energy", author: "CreativeCoder" },
  { content: "Vibe coding philosophy: write code like you're composing music. Every function should have rhythm, every variable should have purpose", author: "CodeComposer" },
  { content: "Today's vibe: converting callbacks to async/await. There's something meditative about modernizing old code patterns", author: "AsyncVibe" },
  { content: "Vibe coding revelation: the best documentation is code so clear it documents itself. Spent today making my functions self-explanatory", author: "SelfDocCoder" },
  { content: "Weekend vibe coding project: building a mood-based playlist generator. Meta: coding while listening to the playlists it creates", author: "MetaVibe" },
  { content: "The sound of a successful test suite passing after a long vibe coding session is better than any notification sound", author: "TestVibe" },
  { content: "Vibe coding state of mind: when every bug feels like a puzzle piece waiting to fit perfectly into place", author: "PuzzleSolver" },
  { content: "Just finished a 4-hour CSS layout session. Vibe coding isn't just for JavaScript - making pixels dance is its own art form", author: "CSSArtist" },
  { content: "Vibe coding tip: match your IDE theme to your mood. Dark mode for focus, light mode for creativity, synthwave theme for late nights", author: "ThemeVibe" },
  { content: "The best vibe coding happens when you're building something you actually want to use. Currently working on a habit tracker for developers", author: "DogfoodCoder" },
  { content: "Vibe coding session complete: optimized a slow query from 2 seconds to 50ms. Sometimes performance tuning is its own meditation", author: "PerfVibe" },
  { content: "Today I learned that vibe coding and rubber duck debugging are perfect partners. Explained my code to a duck for 20 minutes, found 3 bugs", author: "DuckWhisperer" },
  { content: "Vibe coding breakthrough: finally mastered TypeScript generics. The key was not thinking too hard and just letting the types flow", author: "TypeVibe" },
  { content: "Nothing beats the vibe of coding with multiple monitors. Code on one screen, docs on another, music visualizer on the third", author: "MultiScreenVibe" },
  { content: "Vibe coding session: building a todo app for the 47th time, but this one has the perfect UX. Sometimes repetition breeds perfection", author: "TodoMaster" },
  { content: "The zen of vibe coding: when you stop fighting the compiler and start dancing with it. Errors become guidance, not obstacles", author: "CompilerZen" },
  { content: "Late night vibe coding produced the cleanest function I've ever written. 15 lines, does exactly one thing, and does it perfectly", author: "PureFunctionVibe" },
  { content: "Vibe coding realization: commenting your code is like leaving breadcrumbs for your future self. Today I thanked past me for great comments", author: "FutureProof" },
  { content: "Currently in a vibe coding trance, refactoring a monolith into microservices. Each extracted service feels like freeing a trapped butterfly", author: "MicroVibe" },
  { content: "The rhythm of vibe coding: think, code, test, refactor, repeat. It's like a programming mantra that keeps the flow alive", author: "RhythmCoder" },
  { content: "Vibe coding session interrupted by a production bug. Fixed it in 10 minutes because I was already in the zone. Crisis management via flow state", author: "CrisisVibe" },
  { content: "Today's vibe: building developer tools for other developers. There's something special about coding for your own tribe", author: "DevToolVibe" },
  { content: "Vibe coding wisdom: the best architecture emerges naturally when you're not overthinking it. Let the code tell you what it wants to be", author: "ArchitectVibe" },
  { content: "Just spent 2 hours optimizing code that runs once a day. Vibe coding isn't always practical, but it's always satisfying", author: "OptimizationVibe" },
  { content: "The perfect vibe coding setup: noise-canceling headphones, perfect temperature, and a problem complex enough to lose yourself in", author: "ZoneSeeker" },
  { content: "Vibe coding epiphany: every bug is just a feature that hasn't found its proper place yet. Perspective changes everything", author: "BugPhilosopher" },
  { content: "End of an epic vibe coding session. 8 hours flew by like 8 minutes. Built something beautiful, solved something complex, feeling alive", author: "EpicVibe" },
  { content: "Vibe coding isn't about the destination, it's about the journey. Today's journey took me through 3 rabbit holes and 1 breakthrough", author: "JourneyVibe" },
  { content: "The ultimate vibe coding achievement: writing code so good that you're excited to review it tomorrow. Self-love through clean code", author: "CodeSelfLove" }
];

function getRandomTimestamp() {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 7); // Random day within last week
  const hoursAgo = Math.floor(Math.random() * 24); // Random hour
  const minutesAgo = Math.floor(Math.random() * 60); // Random minute
  
  const timestamp = new Date(now - (daysAgo * 24 * 60 * 60 * 1000) - (hoursAgo * 60 * 60 * 1000) - (minutesAgo * 60 * 1000));
  return timestamp.toISOString();
}

function getRandomLikes() {
  return Math.floor(Math.random() * 50); // Random likes between 0-49
}

db.serialize(() => {
  // Clear existing posts first
  db.run("DELETE FROM posts", (err) => {
    if (err) {
      console.error('Error clearing existing posts:', err);
      return;
    }
    console.log('Cleared existing posts');
  });

  // Insert new posts
  const stmt = db.prepare("INSERT INTO posts (content, author, timestamp, likes) VALUES (?, ?, ?, ?)");
  
  vibeCodingPosts.forEach((post, index) => {
    const timestamp = getRandomTimestamp();
    const likes = getRandomLikes();
    
    stmt.run([post.content, post.author, timestamp, likes], function(err) {
      if (err) {
        console.error(`Error inserting post ${index + 1}:`, err);
      } else {
        console.log(`Inserted post ${index + 1}: "${post.content.substring(0, 50)}..."`);
      }
    });
  });
  
  stmt.finalize((err) => {
    if (err) {
      console.error('Error finalizing statement:', err);
    } else {
      console.log('Successfully populated database with 50 vibe coding posts!');
    }
    
    // Close database connection
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err);
      } else {
        console.log('Database connection closed.');
      }
    });
  });
});