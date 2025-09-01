// src/data/projects.ts

export const projectsData = [
  { 
    id: 1, 
    title: 'Vesper', 
    category: 'Store',
    description: "Our shirts are more than fabric and ink, they're stories you can wear. Each design is hand-drawn by us, crafted with intention and emotion. We don’t follow trends, we create pieces that speak, provoke, and connect. Behind every graphic, there’s a deeper meaning waiting to be discovered. Original art. Real stories. Wear what matters.",
    tech: ['CEO', 'STEVEN SAVARIN', 'BUY A SHIRT :)'],
    imageUrl: '/vesper.png',
    demoUrl: 'https://www.vespersp.com/'

  },
    { 
    id: 2, 
    title: 'YOOM', 
    category: 'Video Conferencing App',
    description: 'A web-based application for secure, real-time video conferencing, with integrated chat and screen-sharing capabilities',
    tech: ['Stream', 'NEXT.JS', 'TAILWIND', 'REACT'],
    imageUrl: '/yoom.png',
    demoUrl: 'https://video-conferencing-app-opal.vercel.app/sign-in?redirect_url=https%3A%2F%2Fvideo-conferencing-app-opal.vercel.app%2F'
  },
  {
  "id": 3,
  "title": "AI Assistant for Football Betting",
  "category": "Data Analysis and Automation",
  "description": "A smart system that analyses matches in the 5 major European leagues using statistical models trained on thousands of historical results. It predicts outcomes and goal markets, identifies value bets, suggests stake sizes with the Kelly Criterion, and tracks performance with financial and accuracy backtests. The process is fully automated with n8n, which runs the analysis, summarises results with AI, and sends updates to Telegram. 🔒 Only I have access to the dashboard. 📲 Join the Telegram group to get predictions every Friday and Monday. ⚠️ Disclaimer: betting is your own responsibility. 🤝 If you'd like to see the dashboard or help expand this project, feel free to contact me.",
  "tech": [
    "Python",
    "Pandas",
    "SciPy",
    "n8n",
    "Docker"
  ],
  "imageUrl": "/ai-betting.png",
  "demoUrl": "https://t.me/miasistentedeapuestas"
  },
  { 
    id: 4, 
    title: 'Web Scrapping', 
    category: 'Product Information',
    description: 'This project is designed to perform web scraping of products on the Amazon website using Python. It utilizes libraries like BeautifulSoup and Requests to extract valuable product information such as title, price, rating, review count, and availability.',
    tech: ['Python', 'Panda', 'Numpy'],
    imageUrl: '/webscraping.webp',
    demoUrl: 'https://github.com/Stevensavarin/Web-scraping-python-Amazon-'

  },
  { 
    id: 5, 
    title: 'Figma', 
    category: 'UX/UI Design',
    description: 'UI/UX concept and prototype for a social VR platform. The main challenge was to design a navigation system and spatial menus that were intuitive and accessible without breaking user immersion. The whole flow was designed and visualised in Figma.',
    tech: ['Figma', 'UX/UI', 'Design'],
    imageUrl: '/figma.webp',
    demoUrl: 'https://www.figma.com/proto/4B3y5JNgSMZkadFoIB1uTp/Scrolling?node-id=5-1438&node-type=frame&t=p2CetI1zHpKlsGtG-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1'

  }
];