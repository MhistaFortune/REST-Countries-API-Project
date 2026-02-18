# Frontend Mentor - REST Countries API with color theme switcher solution

This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec049c254731f99). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

This project is a responsive web application that provides a comprehensive interface for exploring country data from across the globe. Built with React and modern CSS, it allows users to browse countries, search for specific nations, and filter by region. The application features a state-of-the-art theme switcher for light and dark modes, ensuring a comfortable viewing experience in any environment. Every detail has been crafted to match the provided design templates, providing a pixel-perfect, premium user experience on mobile, tablet, and desktop devices.

### The challenge

Users should be able to:

- See all countries from the API on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode

### Screenshots

![Desktop Design](./screenshots/desktop-view.jpeg)

![Mobile Design](./screenshots/mobile-view.jpeg)

![Tablet Design](./screenshots/tablet-view.jpeg)


### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (Variables)
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS Library
- [React Router](https://reactrouter.com/) - For routing
- [Lucide React](https://lucide.dev/) - For icons
- [Vite](https://vitejs.dev/) - Build tool

### What I learned

During this project, I focused on implementing a robust theme switching system using CSS variables and React state. I also learned how to effectively derive state during render to maintain a performant search and filter experience without unnecessary `useEffect` calls.

```css
:root {
  --bg-color: hsl(0, 0%, 98%);
  /* ... other variables */
}

[data-theme='dark'] {
  --bg-color: hsl(207, 26%, 17%);
  /* ... overrides */
}
```

```js
// Deriving state during render
const filteredCountries = data.filter((country) => {
  const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesRegion = region ? country.region === region : true;
  return matchesSearch && matchesRegion;
});
```

### Continued development

In future projects, I want to explore:
- Integrating with the actual REST Countries API instead of a local JSON file.
- Implementing more advanced animations using libraries like Framer Motion.
- Improving accessibility (ARIA labels, keyboard navigation).

### Useful resources

- [React documentation](https://react.dev/learn) - Helped with understanding the "Thinking in React" approach for deriving state.
- [Google Fonts - Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) - The font used for this project.

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- Twitter - [@yourusername](https://www.twitter.com/yourusername)

## Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/rest-countries-api.git
   ```
2. Navigate to the project directory:
   ```bash
   cd rest-countries-api
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

### Building for Production

Build the project for production:
```bash
npm run build
```
