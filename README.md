# Sri Service Care - Website Code

This is a complete, fully functional website for a TV, Fridge & Washing Machine repair service company. The website is built with HTML5, CSS3, and vanilla JavaScript.

## Files Included

1. **index.html** - Main HTML file with complete page structure
2. **styles.css** - All styling and responsive design
3. **script.js** - Interactive features and functionality
4. **README.md** - This documentation file

## Features

✅ **Fully Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
✅ **Navigation Menu** - Sticky header with smooth scrolling
✅ **Service Showcase** - Display all repair services with cards
✅ **Pricing Table** - Service charges clearly displayed
✅ **Booking Modal** - Customers can book services directly
✅ **Customer Testimonials** - Display customer reviews with ratings
✅ **Gallery Section** - Image gallery with lightbox
✅ **Footer** - Complete footer with quick links and contact info
✅ **Mobile Optimized** - Touch-friendly buttons and menus
✅ **SEO Ready** - Proper HTML5 structure and semantic tags

## Sections Included

1. **Header** - Logo, navigation, and call button
2. **Hero Section** - Main banner with call-to-action
3. **Services** - 5 main service categories
4. **Pricing** - Service charges table
5. **Why Choose Us** - 4 key benefits
6. **Testimonials** - Customer reviews
7. **Gallery** - Image showcase
8. **Footer** - Company information and links

## How to Use

1. **Open the Website:**
   - Simply open `index.html` in any modern web browser
   - No installation or dependencies required

2. **Customize Content:**
   - Replace placeholder text with actual company information
   - Update phone numbers and email addresses
   - Change colors by modifying CSS variables in `styles.css`

3. **Add Images:**
   - Replace image file names (tv.png, fridge.png, etc.) with actual image paths
   - Store images in the same folder or update the paths accordingly
   - Recommended image sizes:
     - Hero images: 300x400px
     - Service cards: 200x150px
     - Gallery images: 400x400px

4. **Customize Colors:**
   - Primary Color: Change `--primary-color` in `styles.css`
   - Dark Color: Change `--dark-color` in `styles.css`
   - Update the color scheme throughout

## Features Details

### Booking System
- Click "BOOK SERVICE NOW" or any "BOOK NOW" button
- Modal form appears with fields for:
  - Name
  - Email
  - Phone Number
  - Service Type
  - Preferred Date
  - Additional Details
- Form validation included
- Success message on submission

### Smooth Scrolling
- All navigation links have smooth scroll animation
- Active link highlighting as you scroll
- Mobile-friendly navigation

### Gallery Lightbox
- Click any gallery image to view in fullscreen
- Lightbox overlay with close button
- Works on all devices

### Responsive Design
- Desktop (1200px+): Full layout
- Tablet (768px - 1199px): 2-column layouts
- Mobile (below 768px): 1-column stacked layout

## Installation Instructions

### For Local Development:
```bash
# No installation needed! Just open the file
# Option 1: Double-click index.html
# Option 2: Right-click > Open with Browser
# Option 3: Use a local server (recommended for production):
python -m http.server 8000
# Then visit: http://localhost:8000
```

### For Production Deployment:
1. Upload all files to your web hosting server
2. Ensure proper file structure is maintained
3. Update image paths if storing in different directories
4. Test across different browsers

## Customization Guide

### Change Company Info:
- Update phone numbers in HTML (multiple locations)
- Update email addresses in footer
- Update address and business hours
- Update opening hours

### Update Services:
- Modify service cards in the Services section
- Update pricing table with actual rates
- Change service descriptions

### Update Testimonials:
- Replace customer names and reviews
- Adjust star ratings (1-5 stars)

### Update Gallery:
- Replace placeholder gallery images
- Add actual service photos

## Browser Compatibility

✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14+
✅ Mobile Browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize Images:**
   - Compress images before uploading
   - Use WebP format for better compression
   - Recommended tools: TinyPNG, ImageOptim

2. **Caching:**
   - Configure browser caching headers
   - Use CDN for faster delivery

3. **Minification:**
   - Minify CSS and JavaScript for production
   - Remove console.log statements

## SEO Optimization

1. **Meta Tags:** Update in `<head>` section
   ```html
   <meta name="description" content="Your service description">
   <meta name="keywords" content="TV repair, fridge repair, washing machine">
   ```

2. **Title:** Update page title in `<title>` tag

3. **Structured Data:** Consider adding Schema.org markup

4. **Mobile Optimization:** Already responsive

## Contact Form Enhancement (Optional)

To enable actual email sending:
1. Use a service like Formspree, EmailJS, or Netlify Forms
2. Replace the form submission handler in `script.js`
3. Add backend endpoint for email delivery

## Support & Maintenance

- Keep JavaScript updated
- Test on new devices regularly
- Update business information periodically
- Monitor form submissions
- Maintain image quality

## License & Usage

This code is provided as-is for commercial use. Feel free to:
- Modify and customize
- Deploy to production
- Update content and styling
- Use as template for other services

## Notes

- No database required
- No server-side processing needed (unless adding email functionality)
- All features work offline
- Lightweight and fast loading
- Mobile-first design approach

---

**Built with:** HTML5, CSS3, Vanilla JavaScript
**No Dependencies:** Pure web technologies, no frameworks required
**Last Updated:** 2024
