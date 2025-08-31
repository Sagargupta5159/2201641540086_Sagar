# Visual Product Matcher

A modern, AI-powered web application that finds visually similar products using machine learning. Upload an image or provide a URL, and the app will analyze it to discover similar products from our extensive catalog.

## Features

- **AI-Powered Search**: Uses MobileNet (pre-trained CNN) for image feature extraction
- **Visual Similarity**: Computes cosine similarity between image embeddings
- **Smart Filtering**: Filter results by similarity score and product category
- **Modern UI**: Dark-themed, responsive design with smooth animations
- **Mobile Friendly**: Fully responsive design for all devices
- **Real-time Processing**: Client-side ML processing for privacy and speed

## Tech Stack

- **Frontend**: Pure HTML5, CSS3, and JavaScript (ES6+)
- **Machine Learning**: TensorFlow.js with MobileNet model
- **Styling**: Custom CSS with modern design principles
- **Icons**: Font Awesome for UI elements
- **No Build Tools**: Runs directly in the browser

## Quick Start

1. **Clone or download** the project files
2. **Open** `index.html` in a modern web browser
3. **Upload an image** or enter an image URL
4. **Wait for processing** as the ML model analyzes your image
5. **Browse results** and use filters to refine your search

## Usage Guide

### Image Upload
- **File Upload**: Click "Choose Image File" to select an image from your device
- **URL Input**: Click "Enter Image URL" to provide a web link to an image
- **Supported Formats**: JPG, PNG, GIF, and other common image formats

### Understanding Results
- **Similarity Score**: Percentage indicating how similar each product is to your image
- **Product Cards**: Display name, category, brand, price, rating, and description
- **Visual Indicators**: Color-coded similarity badges (Green: High, Yellow: Medium, Red: Low)

### Filtering Options
- **Similarity Threshold**: Adjust minimum similarity percentage (0-100%)
- **Category Filter**: Filter by specific product categories
- **Real-time Updates**: Results update automatically as you adjust filters

## Project Structure

```
Assignment/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality and ML logic
├── dataset/            # Product images
│   ├── bag1.jpg
│   ├── book1.jpg
│   ├── camera1.jpg
│   └── ... (54 products)
└── README.md           # This file
```

## Machine Learning Approach

The application uses a **transfer learning** approach with MobileNet, a pre-trained convolutional neural network:

1. **Feature Extraction**: MobileNet extracts 1024-dimensional feature vectors from images
2. **Normalization**: Vectors are normalized to unit length for consistent comparison
3. **Similarity Computation**: Cosine similarity measures the angle between feature vectors
4. **Result Ranking**: Products are sorted by similarity score (highest first)

## Browser Compatibility

- **Chrome**: 67+ (recommended)
- **Firefox**: 60+
- **Safari**: 11.1+
- **Edge**: 79+

## Performance Notes

- **First Load**: ML model downloads (~20MB) - may take a few seconds
- **Processing**: Image analysis typically takes 2-5 seconds
- **Caching**: Product embeddings are cached for faster subsequent searches
- **Memory**: Optimized for devices with 2GB+ RAM

## Troubleshooting

- **Model Loading Issues**: Ensure stable internet connection for initial model download
- **Slow Processing**: Close other browser tabs to free up memory
- **Image Errors**: Verify image format and try different images
- **Browser Issues**: Update to the latest browser version

## Future Enhancements

- Support for more ML models (CLIP, ResNet)
- Advanced filtering options (price, brand, color)
- Product recommendation engine
- User accounts and search history
- Export results to CSV/PDF

---

**Note**: This application runs entirely in your browser. No images or data are sent to external servers, ensuring complete privacy and security.

Deployment - https://visual-product-matcherbysagar.netlify.app/

