import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { projects, experience, skills, personalInfo, projectSummaries, codeSnippets } from './data.js';

// Essential Functions (Basic Tools)
export const getProjects: Tool = {
  name: 'get_projects',
  description: 'Recupera la información de proyectos. Puede filtrar por tema específico.',
  inputSchema: {
    type: 'object',
    properties: {
      topic: {
        type: 'string',
        description: 'Tema específico para filtrar proyectos (ej. "machine learning", "web development")',
        required: false
      }
    }
  }
};

export const getExperience: Tool = {
  name: 'get_experience',
  description: 'Proporciona detalles sobre la experiencia laboral. Puede filtrar por empresa específica.',
  inputSchema: {
    type: 'object',
    properties: {
      company_name: {
        type: 'string',
        description: 'Nombre de la empresa para filtrar experiencia',
        required: false
      }
    }
  }
};

export const getSkills: Tool = {
  name: 'get_skills',
  description: 'Detalla las habilidades y tecnologías. Puede filtrar por categoría específica.',
  inputSchema: {
    type: 'object',
    properties: {
      category: {
        type: 'string',
        description: 'Categoría específica de habilidades (ej. "lenguajes de programación", "frameworks", "herramientas de nube")',
        required: false
      }
    }
  }
};

export const getPersonalInfo: Tool = {
  name: 'get_personal_info',
  description: 'Proporciona datos de contacto e información personal.',
  inputSchema: {
    type: 'object',
    properties: {
      info_type: {
        type: 'string',
        description: 'Tipo de información solicitada (ej. "email", "phone", "linkedin", "all")',
        required: true
      }
    }
  }
};

export const downloadCV: Tool = {
  name: 'download_cv',
  description: 'Genera y proporciona un enlace para descargar el currículum completo en formato PDF.',
  inputSchema: {
    type: 'object',
    properties: {}
  }
};

// Dynamic and Interactive Functions (Interesting Ideas)
export const summarizeProject: Tool = {
  name: 'summarize_project',
  description: 'Proporciona un resumen detallado de un proyecto específico.',
  inputSchema: {
    type: 'object',
    properties: {
      project_name: {
        type: 'string',
        description: 'Nombre del proyecto para obtener el resumen',
        required: true
      }
    }
  }
};

export const showCodeSnippet: Tool = {
  name: 'show_code_snippet',
  description: 'Muestra un fragmento de código relevante de un proyecto específico.',
  inputSchema: {
    type: 'object',
    properties: {
      project_name: {
        type: 'string',
        description: 'Nombre del proyecto',
        required: true
      },
      topic: {
        type: 'string',
        description: 'Tema específico del código (ej. "authentication", "database", "api")',
        required: true
      }
    }
  }
};

export const askRecruiterQuestion: Tool = {
  name: 'ask_recruiter_question',
  description: 'Hace una pregunta de seguimiento proactiva al reclutador.',
  inputSchema: {
    type: 'object',
    properties: {
      recruiter_name: {
        type: 'string',
        description: 'Nombre del reclutador (opcional)',
        required: false
      }
    }
  }
};

// Tool handlers implementation
export const toolHandlers = {
  get_projects: async (args: Record<string, unknown>) => {
    const topic = args.topic as string | undefined;
    
    if (topic) {
      const filteredProjects = projects.filter(project => 
        project.topics.some(t => t.toLowerCase().includes(topic.toLowerCase())) ||
        project.technologies.some(tech => tech.toLowerCase().includes(topic.toLowerCase())) ||
        project.description.toLowerCase().includes(topic.toLowerCase())
      );
      return filteredProjects;
    }
    
    return projects;
  },

  get_experience: async (args: Record<string, unknown>) => {
    const company_name = args.company_name as string | undefined;
    
    if (company_name) {
      const filteredExperience = experience.filter(exp => 
        exp.company.toLowerCase().includes(company_name.toLowerCase())
      );
      return filteredExperience;
    }
    
    return experience;
  },

  get_skills: async (args: Record<string, unknown>) => {
    const category = args.category as string | undefined;
    
    if (category) {
      const filteredSkills = skills.filter(skill => 
        skill.category.toLowerCase().includes(category.toLowerCase())
      );
      return filteredSkills;
    }
    
    // Group skills by category
    const groupedSkills = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {} as Record<string, typeof skills>);
    
    return groupedSkills;
  },

  get_personal_info: async (args: Record<string, unknown>) => {
    const info_type = args.info_type as string;
    
    if (!info_type) {
      return { error: 'info_type is required' };
    }
    
    switch (info_type.toLowerCase()) {
      case 'email':
        return { email: personalInfo.email };
      case 'phone':
        return { phone: personalInfo.phone };
      case 'linkedin':
        return { linkedin: personalInfo.linkedin };
      case 'github':
        return { github: personalInfo.github };
      case 'all':
        return personalInfo;
      default:
        return { error: 'Tipo de información no válido' };
    }
  },

  download_cv: async (args: Record<string, unknown>) => {
    // In a real implementation, this would generate a PDF and return a download URL
    const cvDownload = {
      url: "https://your-portfolio.com/cv/download",
      filename: "Tu_Nombre_CV.pdf",
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    };
    
    return cvDownload;
  },

  summarize_project: async (args: Record<string, unknown>) => {
    const project_name = args.project_name as string;
    
    if (!project_name) {
      return { error: 'project_name is required' };
    }
    
    const summary = projectSummaries[project_name];
    if (!summary) {
      return { error: 'Proyecto no encontrado' };
    }
    
    return summary;
  },

  show_code_snippet: async (args: Record<string, unknown>) => {
    const project_name = args.project_name as string;
    const topic = args.topic as string;
    
    if (!project_name || !topic) {
      return { error: 'project_name and topic are required' };
    }
    
    const snippet = codeSnippets.find(s => 
      s.projectName === project_name && 
      s.topic.toLowerCase().includes(topic.toLowerCase())
    );
    
    if (!snippet) {
      return { error: 'Fragmento de código no encontrado para el proyecto y tema especificados' };
    }
    
    return snippet;
  },

  ask_recruiter_question: async (args: Record<string, unknown>) => {
    const recruiter_name = args.recruiter_name as string | undefined;
    
    const questions = [
      {
        question: "¿De estos proyectos, cuál es el que mejor se alinea con la vacante que está buscando?",
        context: "Después de presentar los proyectos"
      },
      {
        question: "¿Qué tecnologías específicas son más importantes para este rol?",
        context: "Después de mostrar las habilidades"
      },
      {
        question: "¿Podría contarme más sobre el equipo y la cultura de la empresa?",
        context: "Después de compartir experiencia laboral"
      },
      {
        question: "¿Cuáles son los principales desafíos técnicos que enfrenta el equipo actualmente?",
        context: "Después de mostrar experiencia técnica"
      }
    ];
    
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    return {
      question: recruiter_name ? 
        `${recruiter_name}, ${randomQuestion.question}` : 
        randomQuestion.question,
      context: randomQuestion.context,
      recruiter_name
    };
  }
}; 