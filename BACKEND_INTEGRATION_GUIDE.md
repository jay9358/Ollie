# Backend Integration Guide

## Overview
The Ollie frontend now integrates with your web cloning backend at `https://web-clonerr-56fz.vercel.app/` to fetch real cloned HTML content.

## How It Works

### 1. Backend API Integration
- **Health Check**: `GET /api/health` - Verifies backend is running
- **Crawl Endpoint**: `POST /api/crawl` - Clones websites and returns HTML

### 2. Frontend Flow
1. User selects a persona or switches sessions
2. Frontend generates a demo URL (Amazon, Etsy, Shopify, etc.)
3. Frontend calls backend `/api/crawl` with the URL
4. Backend uses Puppeteer to clone the website
5. Backend returns the cloned HTML
6. Frontend displays the HTML in a sandboxed iframe

### 3. Demo URLs
The system rotates through these real e-commerce websites:
- Amazon.com
- Etsy.com
- Shopify.com
- WooCommerce.com
- Magento.com

## Features

### ✅ **Real Website Cloning**
- Uses your Puppeteer-based backend to clone real websites
- Each user gets a different website based on their name
- Full HTML content including styles and scripts

### ✅ **Error Handling**
- Graceful fallback to mock HTML if backend fails
- Loading states with source URL indication
- Retry functionality for failed requests

### ✅ **Security**
- Sandboxed iframe with restricted permissions
- No external scripts allowed in cloned content
- Safe content rendering

### ✅ **User Experience**
- Shows which website is being cloned
- Loading indicators with progress
- Smooth transitions between different websites

## Testing

### Backend Test Component
The right panel includes a "Backend Connection Test" component that allows you to:
- Test backend health status
- Test the crawl endpoint functionality
- Verify API connectivity

### Manual Testing
1. Click "Test Health" to verify backend is running
2. Click "Test Crawl" to test the cloning functionality
3. Switch between users to see different websites cloned

## Configuration

### Environment Variables
Create a `.env` file to override the backend URL:
```env
REACT_APP_API_URL=https://your-custom-backend.com/api
```

### Backend Requirements
Your backend must support:
- CORS for `http://localhost:3000` and your production domain
- Rate limiting (100 requests per 15 minutes)
- JSON request/response format
- Proper error handling

## API Request/Response Format

### Crawl Request
```json
{
  "url": "https://www.amazon.com"
}
```

### Crawl Response (Success)
```json
{
  "success": true,
  "html": "<!DOCTYPE html>...",
  "url": "https://www.amazon.com",
  "timestamp": "2023-12-21T10:30:56.789Z"
}
```

### Crawl Response (Error)
```json
{
  "success": false,
  "error": "Error message",
  "url": "https://www.amazon.com"
}
```

## Troubleshooting

### Common Issues
1. **CORS Errors**: Ensure your backend allows the frontend origin
2. **Timeout Errors**: Backend may take time to clone large websites
3. **Content Security**: Some websites may block iframe embedding
4. **Rate Limiting**: Too many requests may trigger rate limits

### Debug Mode
Enable console logging by checking the browser's developer tools to see:
- API request/response details
- Error messages
- Loading states

## Performance Considerations

### Caching
- Consider implementing caching for frequently cloned websites
- Cache cloned HTML to reduce backend load
- Use CDN for static assets

### Optimization
- Implement lazy loading for iframe content
- Use service workers for offline functionality
- Optimize image loading in cloned content

## Future Enhancements

### Planned Features
- Custom URL input for users
- Website preview thumbnails
- Cloning progress indicators
- Multiple layout options
- Real-time collaboration

### Backend Improvements
- Add authentication
- Implement caching
- Add more website templates
- Support for custom CSS injection
- Analytics and monitoring

## Support

If you encounter issues:
1. Check the Backend Test component
2. Verify network connectivity
3. Check browser console for errors
4. Ensure backend is running and accessible
5. Verify CORS configuration

The system is designed to be resilient and will fall back to mock content if the backend is unavailable.
