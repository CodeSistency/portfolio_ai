import { Project, Experience, Skill, PersonalInfo, ProjectSummary, CodeSnippet } from './types.js';

// Sample portfolio data
export const projects: Project[] = [
  {
    id: "1",
    name: "AI Portfolio Assistant",
    description: "An intelligent portfolio management system powered by AI that helps showcase projects and experience dynamically.",
    technologies: ["TypeScript", "React", "Node.js", "OpenAI API", "MCP"],
    topics: ["AI", "machine learning", "web development", "portfolio"],
    githubUrl: "https://github.com/yourusername/ai-portfolio",
    liveUrl: "https://your-portfolio.com",
    startDate: "2024-01",
    endDate: "2024-12"
  },
  {
    id: "2",
    name: "E-commerce Platform",
    description: "A full-stack e-commerce solution with payment integration and inventory management.",
    technologies: ["Python", "Django", "PostgreSQL", "Stripe API", "Docker"],
    topics: ["e-commerce", "web development", "payment processing"],
    githubUrl: "https://github.com/yourusername/ecommerce-platform",
    startDate: "2023-06",
    endDate: "2023-12"
  },
  {
    id: "3",
    name: "Data Analysis Dashboard",
    description: "Real-time data visualization dashboard for business analytics and reporting.",
    technologies: ["Python", "FastAPI", "React", "D3.js", "PostgreSQL"],
    topics: ["data analysis", "visualization", "business intelligence"],
    githubUrl: "https://github.com/yourusername/data-dashboard",
    startDate: "2023-03",
    endDate: "2023-08"
  }
];

export const experience: Experience[] = [
  {
    company: "Google",
    role: "Ingeniero de Software",
    startDate: "2022-01",
    endDate: "2024-05",
    description: "Desarrollo de microservicios para la plataforma de búsqueda y mejora de la infraestructura de backend.",
    technologies: ["Python", "Go", "Kubernetes", "Google Cloud", "Microservices"]
  },
  {
    company: "IBM",
    role: "Analista de Datos",
    startDate: "2020-08",
    endDate: "2022-01",
    description: "Análisis de grandes volúmenes de datos para optimizar procesos internos y generar reportes para la dirección.",
    technologies: ["Python", "SQL", "Tableau", "Machine Learning", "Big Data"]
  },
  {
    company: "Startup XYZ",
    role: "Full Stack Developer",
    startDate: "2019-03",
    endDate: "2020-07",
    description: "Desarrollo de aplicaciones web completas desde el frontend hasta el backend.",
    technologies: ["JavaScript", "React", "Node.js", "MongoDB", "AWS"]
  }
];

export const skills: Skill[] = [
  // Programming Languages
  { name: "Python", category: "lenguajes de programación", level: "expert", yearsOfExperience: 5 },
  { name: "JavaScript", category: "lenguajes de programación", level: "advanced", yearsOfExperience: 4 },
  { name: "TypeScript", category: "lenguajes de programación", level: "advanced", yearsOfExperience: 3 },
  { name: "Go", category: "lenguajes de programación", level: "intermediate", yearsOfExperience: 2 },
  { name: "C++", category: "lenguajes de programación", level: "intermediate", yearsOfExperience: 2 },
  
  // Frameworks
  { name: "React", category: "frameworks", level: "advanced", yearsOfExperience: 4 },
  { name: "Django", category: "frameworks", level: "advanced", yearsOfExperience: 4 },
  { name: "FastAPI", category: "frameworks", level: "advanced", yearsOfExperience: 3 },
  { name: "Next.js", category: "frameworks", level: "intermediate", yearsOfExperience: 2 },
  { name: "Express.js", category: "frameworks", level: "advanced", yearsOfExperience: 3 },
  
  // Cloud & DevOps
  { name: "Google Cloud", category: "herramientas de nube", level: "advanced", yearsOfExperience: 3 },
  { name: "AWS", category: "herramientas de nube", level: "intermediate", yearsOfExperience: 2 },
  { name: "Docker", category: "herramientas de nube", level: "advanced", yearsOfExperience: 3 },
  { name: "Kubernetes", category: "herramientas de nube", level: "intermediate", yearsOfExperience: 2 },
  
  // Databases
  { name: "PostgreSQL", category: "bases de datos", level: "advanced", yearsOfExperience: 4 },
  { name: "MongoDB", category: "bases de datos", level: "intermediate", yearsOfExperience: 2 },
  { name: "Redis", category: "bases de datos", level: "intermediate", yearsOfExperience: 2 },
  
  // AI & ML
  { name: "Machine Learning", category: "inteligencia artificial", level: "intermediate", yearsOfExperience: 3 },
  { name: "TensorFlow", category: "inteligencia artificial", level: "intermediate", yearsOfExperience: 2 },
  { name: "OpenAI API", category: "inteligencia artificial", level: "advanced", yearsOfExperience: 2 }
];

export const personalInfo: PersonalInfo = {
  name: "Tu Nombre",
  email: "tu.email@example.com",
  phone: "+1 (555) 123-4567",
  linkedin: "https://linkedin.com/in/tu-perfil",
  github: "https://github.com/tu-usuario",
  location: "Ciudad, País",
  summary: "Ingeniero de software apasionado por la innovación tecnológica y el desarrollo de soluciones escalables."
};

export const projectSummaries: Record<string, ProjectSummary> = {
  "AI Portfolio Assistant": {
    projectName: "AI Portfolio Assistant",
    summary: "Un sistema inteligente de gestión de portafolio que utiliza IA para mostrar proyectos y experiencia de manera dinámica e interactiva.",
    keyFeatures: [
      "Integración con MCP para funciones avanzadas",
      "Interfaz conversacional con IA",
      "Gestión dinámica de proyectos",
      "Generación automática de CV"
    ],
    technologies: ["TypeScript", "React", "Node.js", "OpenAI API", "MCP"]
  },
  "E-commerce Platform": {
    projectName: "E-commerce Platform",
    summary: "Plataforma completa de comercio electrónico con integración de pagos y gestión de inventario.",
    keyFeatures: [
      "Sistema de pagos con Stripe",
      "Gestión de inventario en tiempo real",
      "Panel de administración",
      "API RESTful completa"
    ],
    technologies: ["Python", "Django", "PostgreSQL", "Stripe API", "Docker"]
  },
  "Data Analysis Dashboard": {
    projectName: "Data Analysis Dashboard",
    summary: "Dashboard de visualización de datos en tiempo real para análisis empresarial y reportes.",
    keyFeatures: [
      "Visualizaciones interactivas con D3.js",
      "Procesamiento de datos en tiempo real",
      "Reportes automatizados",
      "Integración con múltiples fuentes de datos"
    ],
    technologies: ["Python", "FastAPI", "React", "D3.js", "PostgreSQL"]
  }
};

export const codeSnippets: CodeSnippet[] = [
  {
    projectName: "AI Portfolio Assistant",
    topic: "MCP Server Implementation",
    snippet: `import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new Server(
  {
    name: 'portfolio-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);`,
    language: "typescript",
    description: "Implementación del servidor MCP para el portafolio con capacidades de herramientas."
  },
  {
    projectName: "E-commerce Platform",
    topic: "Payment Integration",
    snippet: `@app.post("/create-payment-intent")
async def create_payment_intent(amount: int):
    try:
        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency='usd',
            metadata={'integration_check': 'accept_a_payment'}
        )
        return {"client_secret": intent.client_secret}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))`,
    language: "python",
    description: "Integración de pagos con Stripe para procesar transacciones de manera segura."
  },
  {
    projectName: "Data Analysis Dashboard",
    topic: "Real-time Data Processing",
    snippet: `const processDataStream = (data) => {
  const processedData = data.map(item => ({
    ...item,
    timestamp: new Date(item.timestamp),
    value: parseFloat(item.value),
    category: categorizeData(item.type)
  }));
  
  return processedData.filter(item => item.value > 0);
};`,
    language: "javascript",
    description: "Procesamiento de datos en tiempo real para el dashboard de análisis."
  }
]; 