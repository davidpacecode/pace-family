import "$styles/index.css"
import "$styles/syntax-highlighting.css"
import Willamette from "willamette"

Willamette.init()

// additional web awesome component imports
import '@awesome.me/webawesome/dist/components/random-content/random-content.js';
import '@awesome.me/webawesome/dist/components/carousel/carousel.js';

// Import all JavaScript & CSS files from src/_components
import components from "$components/**/*.{js,jsx,js.rb,css}"

console.info("Bridgetown is loaded!")
