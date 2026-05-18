# JobPortal Website

A complete, functional job portal website built with HTML, CSS, and JavaScript.

## Project Structure

```
Job Portal Website/
├── index.html          # Jobs listing page
├── apply.html          # Job application form
├── profile.html        # User profile page
├── styles.css          # All styling for the website
├── script.js           # Main functionality and interactions
├── data.js             # Sample job data and user profile
└── README.md           # This file
```

## Features

### 1. **Jobs Page (index.html)**
- Display all available job listings
- **Filter jobs by:**
  - Search keyword (job title, company name, description)
  - Job category (Technology, Finance, Healthcare, Marketing, Sales)
  - Salary range ($0-50K, $50K-100K, $100K-150K, $150K+)
- Reset filters button
- Job cards with:
  - Job title and company name
  - Location
  - Salary range
  - Job type (Full-time)
  - "Apply Now" button
  - Job description

### 2. **Apply Page (apply.html)**
- Professional application form with fields:
  - Select job position (dropdown from job listings)
  - Full name
  - Email and phone number
  - Current location
  - Years of experience
  - Education level
  - Skills (comma-separated)
  - Cover letter (textarea)
  - Resume upload (PDF)
  - Terms and conditions agreement
- Form validation
- Submit and reset buttons
- Success message after submission
- Applications stored in browser's localStorage

### 3. **Profile Page (profile.html)**
- User profile display with:
  - Profile avatar
  - Name and professional title
  - Location
  - Bio/About section
  - Skills tags
  - Education details
  - Work experience timeline
  - Recent applications with status
- Edit profile functionality
- Modal for editing profile information
- Changes saved to localStorage

## How to Use

### Getting Started
1. Open `index.html` in your web browser to start browsing jobs
2. Use the navigation bar to switch between Jobs, Apply, and Profile pages

### Browsing Jobs
1. On the Jobs page, you can:
   - Search by job title or company name
   - Filter by category and salary range
   - Click "Apply Now" on any job to go to the application form

### Applying for Jobs
1. Navigate to the Apply page
2. Select the job position you want to apply for
3. Fill in all required fields
4. Upload your resume (PDF)
5. Click "Submit Application"
6. Your application is saved automatically

### Managing Profile
1. Navigate to the Profile page
2. View your current profile information
3. Click "Edit Profile" to update your information
4. Changes are saved automatically

## Sample Data

The website comes with 10 sample job listings in various categories:
- **Technology**: Frontend Developer, Full Stack Developer, Backend Engineer, Data Scientist, Mobile Developer
- **Finance**: Financial Analyst
- **Healthcare**: Registered Nurse
- **Marketing**: UX/UI Designer, Marketing Manager
- **Sales**: Sales Manager

Each job includes:
- Title, company, and location
- Salary range
- Job description
- Employment type
- Required skills

## Features & Technology

### Built With
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6)** - Interactive functionality
- **localStorage API** - Data persistence

### Responsive Design
- Fully responsive layout
- Works on desktop, tablet, and mobile devices
- Optimized breakpoints at 768px and 480px
- Mobile-friendly navigation

### Functionality Highlights
- **Real-time filtering** - Filter jobs instantly as you type
- **Form validation** - Required fields and email validation
- **Local data storage** - Save applications and profile changes
- **Dynamic content** - Job listings populated from data
- **Modal dialogs** - Edit profile in a clean modal interface
- **Smooth interactions** - Hover effects and transitions

## Browser Compatibility

- Chrome/Chromium
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding More Jobs
Edit `data.js` and add new job objects to the `jobsData` array:
```javascript
{
    id: 11,
    title: "Job Title",
    company: "Company Name",
    category: "Category",
    location: "City, State",
    salary: "$min - $max",
    salaryMin: min,
    salaryMax: max,
    type: "Full-time",
    description: "Job description...",
    requirements: ["skill1", "skill2"],
    posted: "time"
}
```

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #f0f0f0;
    /* ... other colors */
}
```

### Updating Profile Default Data
Edit the `userProfile` object in `data.js`:
```javascript
const userProfile = {
    name: "Your Name",
    title: "Your Title",
    location: "Your Location",
    // ... other profile data
}
```

## Local Storage Data

The application saves the following data in your browser:

1. **Applications**: All submitted job applications
2. **User Profile**: Edited profile information
3. **Selected Job ID**: Last selected job for the application form

To clear all saved data, open browser DevTools and run:
```javascript
localStorage.clear();
```

## Future Enhancements

Potential features to add:
- Backend integration with database
- User authentication and login
- Email notifications
- Job alerts/favorites
- Advanced search filters
- Application status tracking
- File upload to server
- Admin panel for job posting
- Rating and review system

## License

This project is free to use and modify for personal or commercial projects.

## Author

Created as a complete job portal website demonstration.

---

**Version**: 1.0  
**Last Updated**: May 2026
