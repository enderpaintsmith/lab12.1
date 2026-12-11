# Lab 12.1 — Build a Basic Express.js Server

## Overview

A basic Express.js server for a fictional coffee shop called The Daily Grind. The server uses two GET routes to serve a homepage and a contact page.

## Technologies Used

- Node.js
- Express.js
- HTML
- JavaScript (ES Modules)

## Getting Started

Install the dependencies:

`npm install`

Start the server:

`node server.js`

## Routes

- `/` — Homepage
- `/contact` — Contact page

The server runs at http://localhost:3000.

## Reflection Questions

**1. What is the difference between res.send() and res.sendFile()?**

`res.send()` sends content directly in the response, while `res.sendFile()` sends an existing file. I would use `res.send()` for a simple message and `res.sendFile()` to serve an HTML page.

**2. Why is the path module necessary when serving files?**

The path module helps build an absolute file path. A relative path may not resolve correctly depending on where the server is being run from.

**3. How would you add a third page?**

I would create another HTML file in the public folder, add a GET route in `server.js`, and use `res.sendFile()` to serve the new page.

## Testing

Both routes and the navigation links were tested successfully in the browser.