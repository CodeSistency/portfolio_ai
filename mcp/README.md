# Portfolio MCP Server

Un servidor MCP (Model Context Protocol) para gestionar y mostrar información de portafolio de manera interactiva.

## Características

### Funciones Esenciales
- **get_projects**: Recupera información de proyectos con filtrado por tema
- **get_experience**: Proporciona detalles de experiencia laboral con filtrado por empresa
- **get_skills**: Detalla habilidades y tecnologías agrupadas por categoría
- **get_personal_info**: Proporciona datos de contacto e información personal
- **download_cv**: Genera enlaces para descargar CV en formato PDF

### Funciones Dinámicas e Interactivas
- **summarize_project**: Proporciona resúmenes detallados de proyectos específicos
- **show_code_snippet**: Muestra fragmentos de código relevantes de proyectos
- **ask_recruiter_question**: Hace preguntas proactivas al reclutador

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Compilar el proyecto:
```bash
npm run build
```

3. Ejecutar el servidor:
```bash
npm start
```

## Desarrollo

Para desarrollo con recarga automática:
```bash
npm run watch
```

## Configuración

### Personalización de Datos

Edita los archivos en `src/data.ts` para personalizar:

- **Proyectos**: Añade tus proyectos en el array `projects`
- **Experiencia**: Modifica el array `experience` con tu experiencia laboral
- **Habilidades**: Actualiza `skills` con tus tecnologías y niveles
- **Información Personal**: Cambia `personalInfo` con tus datos de contacto
- **Resúmenes de Proyectos**: Añade resúmenes detallados en `projectSummaries`
- **Fragmentos de Código**: Incluye ejemplos de código en `codeSnippets`

### Estructura de Datos

#### Proyectos
```typescript
{
  id: string;
  name: string;
  description: string;
  technologies: string[];
  topics: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  startDate: string;
  endDate?: string;
}
```

#### Experiencia
```typescript
{
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
  technologies?: string[];
}
```

#### Habilidades
```typescript
{
  name: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
}
```

## Uso con Clientes MCP

### Configuración en Cursor

Añade el servidor a tu configuración de MCP en Cursor:

```json
{
  "mcpServers": {
    "portfolio": {
      "command": "node",
      "args": ["/path/to/your/portfolio_ai/mcp/dist/index.js"],
      "env": {}
    }
  }
}
```

### Ejemplos de Uso

#### Obtener Proyectos
```javascript
// Todos los proyectos
await get_projects()

// Proyectos de machine learning
await get_projects({ topic: "machine learning" })
```

#### Obtener Experiencia
```javascript
// Toda la experiencia
await get_experience()

// Experiencia en Google
await get_experience({ company_name: "Google" })
```

#### Obtener Habilidades
```javascript
// Todas las habilidades agrupadas
await get_skills()

// Solo lenguajes de programación
await get_skills({ category: "lenguajes de programación" })
```

#### Información Personal
```javascript
// Email
await get_personal_info({ info_type: "email" })

// Toda la información
await get_personal_info({ info_type: "all" })
```

#### Funciones Interactivas
```javascript
// Resumen de proyecto
await summarize_project({ project_name: "AI Portfolio Assistant" })

// Fragmento de código
await show_code_snippet({ 
  project_name: "E-commerce Platform", 
  topic: "payment" 
})

// Pregunta al reclutador
await ask_recruiter_question({ recruiter_name: "María" })
```

## Estructura del Proyecto

```
mcp/
├── src/
│   ├── index.ts          # Servidor MCP principal
│   ├── tools.ts          # Definición y handlers de herramientas
│   ├── data.ts           # Datos del portafolio
│   └── types.ts          # Definiciones de tipos TypeScript
├── package.json          # Dependencias y scripts
├── tsconfig.json         # Configuración de TypeScript
└── README.md            # Este archivo
```

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles. 