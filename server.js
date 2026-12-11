// Load Express and Node's built-in path module
import express from 'express';
import path from 'path';

// Create the app (our server)
const app = express();

// The port our server listens on
const port = 3000;

// In ES modules, __dirname doesn't exist automatically.
// import.meta.dirname gives us the same thing: the full path of the
// folder this file is in.
const __dirname = import.meta.dirname;

// Homepage route: when the browser asks for "/", send index.html.
// path.join builds the full file path; res.sendFile sends that file.
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Contact route: when the browser asks for "/contact", send contact.html
app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, 'public/contact.html'));
});

// Start the server and log a message once it's running
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});