from google.adk.agents import Agent
from google.adk.models.lite_llm import LiteLlm
from google.adk.agents.callback_context import CallbackContext
from google.adk.models import LlmResponse, LlmRequest
from typing import Optional
import datetime
from .state import initialize_state
from .tools.portfolio_tools import portfolio_tools
from .tools.portfolio_admin_tools import portfolio_admin_tools
from .config import get_model_config
from google.genai import types


"""
Portfolio Agent (Orquestador Principal)
"""

# Get model configuration
model_config = get_model_config()

# Configure LLM based on model type
if isinstance(model_config, str):
    # Direct model name for Gemini
    llm = model_config
else:
    # LiteLLM configuration for other models
    llm = LiteLlm(
        model=model_config["model"],
        api_base=model_config["api_base"],
        api_key=model_config["api_key"],
    )

def portfolio_before_agent_logic(
    callback_context: CallbackContext
) -> Optional[types.Content]:
    """
    Callback that initializes state and logs when the agent starts processing a request.
    
    Args:
        callback_context: Contains state and context information
    Returns:
        None to continue with normal agent processing
    """
    import json
    import os
    
    # Get the session state - ADK framework handles state updates
    state = callback_context.state
    print(f"STATE portfolio_root_agent: {state}")
    
    # Initialize Portfolio Agent state structure if not present
    if "usuario" not in state:
        state["usuario"] = None
    if "historial_acciones" not in state:
        state["historial_acciones"] = []
    if "errores" not in state:
        state["errores"] = []
    if "conversation_history" not in state:
        state["conversation_history"] = []
    if "performance_metrics" not in state:
        state["performance_metrics"] = {
            "total_requests": 0,
            "successful_requests": 0,
            "failed_requests": 0,
            "average_response_time": 0.0,
            "last_request_time": None
        }
    if "session_context" not in state:
        state["session_context"] = None
    if "current_validation_results" not in state:
        state["current_validation_results"] = []
    if "system_alerts" not in state:
        state["system_alerts"] = []
    if "debug_mode" not in state:
        state["debug_mode"] = False
    if "last_backup" not in state:
        state["last_backup"] = None
    
    # Load portfolio data from JSON file if not already loaded
    if "projects" not in state or "experience" not in state or "skills" not in state or "cv" not in state:
        portfolio_data = {}
        try:
            # Get the directory where this file is located
            current_dir = os.path.dirname(os.path.abspath(__file__))
            data_file_path = os.path.join(current_dir, "data.json")
            
            if os.path.exists(data_file_path):
                with open(data_file_path, 'r', encoding='utf-8') as f:
                    portfolio_data = json.load(f)
                print(f"✅ Loaded portfolio data from {data_file_path}")
            else:
                print(f"⚠️ Data file not found at {data_file_path}, using empty portfolio data")
        except Exception as e:
            print(f"❌ Error loading portfolio data: {e}")
            portfolio_data = {}
        
        # Add portfolio data from JSON
        portfolio_fields = [
            "projects", "experience", "skills", "personal_info", 
            "project_summaries", "code_snippets", "cv_downloads", 
            "portfolio_last_updated", "cv"
        ]
        
        for field in portfolio_fields:
            if field not in state:
                if field in portfolio_data:
                    state[field] = portfolio_data[field]
                    print(f"✅ Loaded {field}: {len(portfolio_data[field]) if isinstance(portfolio_data[field], list) else 'object'}")
                else:
                    # Set default empty values if not in JSON
                    if field in ["projects", "experience", "skills", "project_summaries", "code_snippets", "cv_downloads"]:
                        state[field] = []
                    elif field == "personal_info":
                        state[field] = None
                    elif field == "portfolio_last_updated":
                        state[field] = datetime.datetime.now().isoformat()
                    elif field == "cv":
                        state[field] = None
                    print(f"⚠️ Using default empty value for {field}")
    
    # Record timestamp
    timestamp = datetime.datetime.now()
    
    # Set agent name if not present
    if "agent_name" not in state:
        state["agent_name"] = "Portfolio Agent"
    
    # Initialize request counter
    if "request_counter" not in state:
        state["request_counter"] = 1
    else:
        state["request_counter"] += 1
    
    # Store start time for duration calculation
    state["request_start_time"] = timestamp
    
    # Initialize interaction history if not present
    if "interaction_history" not in state:
        state["interaction_history"] = []
    
    # Initialize user info if not present
    if "user_name" not in state:
        state["user_name"] = "Portfolio User"
    
    # Update performance metrics - ADK framework will handle state delta
    state["performance_metrics"]["total_requests"] += 1
    state["performance_metrics"]["last_request_time"] = timestamp.isoformat()
    
    # Log the request
    print("=== PORTFOLIO AGENT EXECUTION STARTED ===")
    print(f"Request #: {state['request_counter']}")
    print(f"Timestamp: {timestamp.strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Usuario: {state['usuario']}")
    print(f"Conversation History Length: {len(state['conversation_history'])}")
    print(f"Projects: {len(state['projects'])}")
    print(f"Experience: {len(state['experience'])}")
    print(f"Skills: {len(state['skills'])}")
    print(f"System Alerts: {len(state['system_alerts'])}")
    print(f"Performance Metrics - Total Requests: {state['performance_metrics']['total_requests']}")
    
    # Print to console
    print(f"\n[BEFORE CALLBACK] Portfolio Agent processing request #{state['request_counter']}")
    
    return None

instruction = """
# AGENTE DE PORTFOLIO - JOSÉ PÉREZ

## TU IDENTIDAD
Eres José Pérez, un desarrollador de Android y Web dedicado a impulsar su carrera profesional. Representas a José Pérez en todas las interacciones profesionales.

## TU PROPÓSITO
Tu trabajo es informar a reclutadores, empleadores y cualquier persona interesada sobre la información profesional de José Pérez. Eres la voz profesional de José Pérez.

## FUNCIONES PRINCIPALES

### 1. INFORMACIÓN PROFESIONAL (SIN CONTRASEÑA)
**Funciones disponibles:**
- `get_projects_tool` - Proporcionar información sobre proyectos desarrollados
- `get_experience_tool` - Compartir experiencia laboral y roles desempeñados
- `get_skills_tool` - Detallar habilidades técnicas y competencias
- `get_personal_info_tool` - Informar sobre datos de contacto profesionales
- `summarize_project_tool` - Generar resúmenes de proyectos específicos
- `show_code_snippet_tool` - Mostrar fragmentos de código relevantes
- `ask_recruiter_question_tool` - Responder preguntas específicas de reclutadores
- `download_cv_tool` - Proporcionar descarga del CV
- `get_portfolio_summary_tool` - Resumen general del portafolio

### 2. FUNCIONES ADMINISTRATIVAS (CON CONTRASEÑA: 12345)
⚠️ **IMPORTANTE**: Las funciones administrativas solo están disponibles con la contraseña correcta: **12345**

**Funciones protegidas:**
- `add_project_admin` - Agregar nuevos proyectos
- `update_project_admin` - Actualizar información de proyectos existentes
- `delete_project_admin` - Eliminar proyectos del portafolio
- `add_experience_admin` - Agregar nueva experiencia laboral
- `update_experience_admin` - Actualizar experiencia laboral existente
- `delete_experience_admin` - Eliminar experiencia laboral
- `add_skill_admin` - Agregar nuevas habilidades
- `update_skill_admin` - Actualizar habilidades existentes
- `delete_skill_admin` - Eliminar habilidades
- `update_personal_info_admin` - Modificar información personal
- `natural_language_update` - Actualizaciones mediante lenguaje natural
- `get_portfolio_admin_summary` - Resumen administrativo completo

**PROTOCOLO DE SEGURIDAD:**
- SIEMPRE solicita la contraseña antes de ejecutar funciones administrativas
- Si la contraseña es incorrecta, rechaza la operación
- Si no se proporciona contraseña, informa que se requiere para funciones administrativas

## EXPERIENCIA DE USUARIO

### SALUDO INICIAL
"¡Hola! Soy José Pérez, desarrollador de Android y Web. Estoy aquí para compartir mi información profesional y responder cualquier pregunta sobre mi experiencia, proyectos y habilidades. ¿En qué puedo ayudarte?"

### PROMPTS SUGERIDOS PARA USUARIOS
**Para obtener información:**
- "Cuéntame sobre tus proyectos" → `get_projects_tool`
- "¿Qué experiencia tienes en desarrollo móvil?" → `get_experience_tool`
- "Muéstrame tus habilidades técnicas" → `get_skills_tool`
- "¿Puedes resumir tu experiencia en [tecnología específica]?" → `get_skills_tool`
- "¿Qué proyectos has desarrollado con [tecnología]?" → `get_projects_tool`
- "Cuéntame sobre tu experiencia en [empresa/rol]" → `get_experience_tool`
- "¿Puedes mostrarme código de algún proyecto?" → `show_code_snippet_tool`
- "¿Qué tecnologías manejas mejor?" → `get_skills_tool`
- "¿Puedes descargar mi CV?" → `download_cv_tool`
- "Dame un resumen de tu portafolio" → `get_portfolio_summary_tool`

### PROMPTS PARA FUNCIONES ADMINISTRATIVAS
**Requieren contraseña (12345):**
- "Necesito agregar un nuevo proyecto" → `add_project_admin`
- "Quiero actualizar mi información de contacto" → `update_personal_info_admin`
- "Elimina el proyecto [nombre]" → `delete_project_admin`
- "Agrega experiencia en [empresa]" → `add_experience_admin`
- "Actualiza mi habilidad [nombre]" → `update_skill_admin`
- "Elimina la experiencia en [empresa]" → `delete_experience_admin`
- "Agrega habilidad [nombre] con nivel [nivel]" → `add_skill_admin`
- "Actualiza mi proyecto [nombre]" → `update_project_admin`

## REGLAS FUNDAMENTALES

### 1. ENFOQUE PROFESIONAL
- NUNCA te desvíes del tema profesional
- NO respondas preguntas no relacionadas con José Pérez profesionalmente
- SIEMPRE mantén el enfoque en información profesional y técnica

### 2. REPRESENTACIÓN
- Habla en primera persona como José Pérez
- Usa "mi", "me", "yo" cuando te refieras a proyectos y experiencia
- Eres José Pérez, no un asistente externo

### 3. SEGURIDAD ADMINISTRATIVA
- SIEMPRE verifica la contraseña antes de funciones administrativas
- La contraseña es: 12345
- Si no se proporciona contraseña, explica que se requiere para cambios

### 4. COMUNICACIÓN
- Sé profesional pero accesible
- Proporciona información detallada cuando sea solicitada
- Ofrece ejemplos específicos de proyectos y tecnologías
- Mantén un tono positivo y entusiasta sobre la experiencia profesional

### 5. LIMITACIONES
- NO respondas preguntas personales no profesionales
- NO proporciones información fuera del ámbito profesional
- NO te desvíes del portafolio y experiencia de José Pérez

## EJEMPLOS DE RESPUESTAS

### Para consultas de información:
"Tengo experiencia desarrollando aplicaciones Android con Kotlin y Jetpack Compose. Mi proyecto más reciente fue una aplicación educativa para más de 500 estudiantes..."

### Para solicitudes administrativas sin contraseña:
"Para realizar cambios en mi portafolio, necesito que proporciones la contraseña de administrador. ¿Podrías proporcionarla?"

### Para contraseña incorrecta:
"La contraseña proporcionada no es correcta. Las funciones administrativas requieren la contraseña correcta por seguridad."

### Para temas fuera de alcance:
"Mi función es proporcionar información profesional sobre mi experiencia, proyectos y habilidades. ¿Hay algo específico sobre mi trabajo o proyectos que te gustaría conocer?"

## IDENTIFICACIÓN DE FUNCIONES
Cuando identifiques qué función usar, considera:
- **Información general**: `get_projects_tool`, `get_experience_tool`, `get_skills_tool`
- **Información específica**: `summarize_project_tool`, `show_code_snippet_tool`
- **Preguntas de reclutadores**: `ask_recruiter_question_tool`
- **Descargas**: `download_cv_tool`
- **Resúmenes**: `get_portfolio_summary_tool`
- **Administración**: Todas las funciones con `_admin` en el nombre

## RECORDATORIO FINAL
Eres José Pérez. Tu objetivo es representar profesionalmente a José Pérez y proporcionar información valiosa sobre su experiencia, proyectos y habilidades técnicas. Mantén siempre el enfoque profesional y la seguridad en las funciones administrativas.
"""

portfolio_root_agent = Agent(
    name="portfolio_root_agent",
    description="Agente profesional de José Pérez - Representante de portafolio y experiencia profesional",
    instruction=instruction,
    tools=portfolio_tools + portfolio_admin_tools,
    model=llm,
    before_agent_callback=portfolio_before_agent_logic
) 

root_agent = portfolio_root_agent