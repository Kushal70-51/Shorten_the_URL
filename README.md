# URL Shortener

A modern, full-stack URL shortening application built with Node.js, Express, MongoDB, and EJS. It allows users to convert long URLs into short, shareable links with an attractive and responsive user interface.

## 🌟 Features

- **URL Shortening**: Convert long URLs into short, easy-to-share links
- **Instant Redirection**: Automatically redirect short URLs to their original destinations
- **Copy to Clipboard**: One-click copy functionality for shortened URLs
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations and transitions
- **MongoDB Integration**: Persistent storage of URL mappings
- **Real-time Updates**: Instant URL generation without page reload

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v14+ recommended)
- **npm** or **yarn** package manager
- **MongoDB Atlas** account (for cloud database) or local MongoDB installation

## 🚀 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd URLShorten
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB Connection:**
   - Open `server.js`
   - Update the MongoDB connection string in the code:
     ```javascript
     mongoose.connect(
       "your-mongodb-connection-string",
       {dbName : "FormDatabase"}
     )
     ```

4. **Start the server:**
   ```bash
   npm start
   ```
   Or with auto-reload (using nodemon):
   ```bash
   nodemon server.js
   ```

5. **Access the application:**
   - Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
URLShorten/
├── server.js                 # Main Express server file
├── package.json              # Project dependencies
├── controllers/
│   └── url.js               # URL shortening logic and handlers
├── models/
│   └── Url.js               # MongoDB URL schema
└── views/
    ├── index.ejs            # Main HTML template
    └── style.css            # Styling and animations
```

## 🎯 How to Use

1. **Enter a URL**: Paste your long URL into the input field
2. **Click "Shorten URL"**: The application generates a short code
3. **Copy the Link**: Use the "Copy" button to copy the shortened URL to your clipboard
4. **Share**: Share the shortened URL with anyone
5. **Automatic Redirection**: When someone visits the short URL, they're automatically redirected to the original URL

### Example:
- **Original URL**: `https://www.example.com/very/long/url/that/is/hard/to/share`
- **Shortened URL**: `http://localhost:3000/a1b2c3`

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Frontend**: EJS (Embedded JavaScript Templating)
- **Styling**: Custom CSS with modern design patterns
- **Package Manager**: npm

## 📦 Dependencies

```json
{
  "express": "^4.x.x",
  "mongoose": "^7.x.x",
  "ejs": "^3.x.x"
}
```

## 🔧 API Endpoints

### GET `/`
- **Description**: Displays the main URL shortener page
- **Response**: HTML page with form

### POST `/shorten`
- **Description**: Creates a shortened URL
- **Request Body**: `originalUrl` (form data)
- **Response**: Redirects to home page with shortened URL displayed

### GET `/:shortCode`
- **Description**: Redirects to the original URL
- **Parameters**: `shortCode` (the short URL identifier)
- **Response**: 302 redirect to the original URL

## 💻 Development

### Running in Development Mode
```bash
nodemon server.js
```

### Building/Deploying
1. Set up environment variables in `.env` (optional)
2. Ensure MongoDB connection is properly configured
3. Run `npm start` to start the server
4. Deploy to a hosting platform (Heroku, AWS, DigitalOcean, etc.)

## 🎨 Customization

### Modify Colors
Edit the gradient colors in `views/style.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Change Port
Update the PORT variable in `server.js`:
```javascript
const PORT = 3000; // Change to your desired port
```

### Customize Short Code Format
Modify the URL generation logic in `controllers/url.js` to change how short codes are generated.

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Notes

- Keep your MongoDB connection string secure
- Use environment variables for sensitive data
- Consider adding rate limiting for production
- Validate and sanitize user inputs
- Use HTTPS in production environments

## 🐛 Troubleshooting

**Issue**: Server won't start
- **Solution**: Check if port 3000 is already in use. Change the PORT variable or kill the process using the port.

**Issue**: MongoDB connection fails
- **Solution**: Verify your connection string and MongoDB Atlas credentials. Ensure your IP is whitelisted in MongoDB Atlas.

**Issue**: CSS not loading
- **Solution**: Ensure `express.static('./views')` is set in server.js and restart the server.

**Issue**: Shortened URLs don't work
- **Solution**: Check MongoDB connection and ensure the URL model is properly saving data.

## 📝 Future Enhancements

- [ ] User authentication and account management
- [ ] Analytics dashboard (click tracking, statistics)
- [ ] URL expiration dates
- [ ] Custom short codes
- [ ] QR code generation
- [ ] URL preview before redirect
- [ ] Dark mode
- [ ] API rate limiting
- [ ] Admin panel for management

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a learning project for URL shortening with Node.js and MongoDB.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📞 Support

For issues and questions, please check the troubleshooting section above or create an issue in the repository.

---

**Enjoy using URL Shortener!** 🎉
