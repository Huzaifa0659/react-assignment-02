export type Project = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  demoUrl: string;
  repoUrl: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Weather App",
    description: "A React app that shows weather info using OpenWeather API.",
    imageUrl: "/images/weather-app.png",
    demoUrl: "https://weather-app-demo.netlify.app",
    repoUrl: "https://github.com/YOUR-USERNAME/weather-app",
  },
  {
    id: 2,
    title: "Todo List",
    description: "Simple todo list app with add, delete, and mark complete features.",
    imageUrl: "/images/todo-list.png",
    demoUrl: "https://todo-list-demo.netlify.app",
    repoUrl: "https://github.com/YOUR-USERNAME/todo-list",
  },
  {
    id: 3,
    title: "Calculator",
    description: "Basic calculator built with React and TypeScript.",
    imageUrl: "/images/calculator.png",
    demoUrl: "https://calculator-demo.netlify.app",
    repoUrl: "https://github.com/YOUR-USERNAME/calculator",
  },
];