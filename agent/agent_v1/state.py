from typing import List, Dict, Any, Optional
from dataclasses import dataclass, asdict, field
import datetime
import uuid
from enum import Enum

class ValidationStatus(Enum):
    PENDING = "pending"
    VALID = "valid"
    INVALID = "invalid"
    ERROR = "error"

class ProcessingStatus(Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"

@dataclass
class ValidationResult:
    field_name: str
    value: Any
    is_valid: bool
    error_message: Optional[str] = None
    suggestions: List[str] = field(default_factory=list)
    confidence: float = 1.0

@dataclass
class ConversationTurn:
    id: str
    timestamp: str
    user_message: str
    agent_response: str
    agent_name: str
    tools_used: List[str] = field(default_factory=list)
    processing_time_ms: Optional[int] = None
    success: bool = True
    error_message: Optional[str] = None

@dataclass
class PerformanceMetrics:
    total_requests: int = 0
    successful_requests: int = 0
    failed_requests: int = 0
    average_response_time_ms: float = 0.0
    total_processing_time_ms: int = 0
    last_request_timestamp: Optional[str] = None

@dataclass
class Usuario:
    id: str
    nombre: str
    email: str
    role: str = "user"
    permissions: List[str] = field(default_factory=list)
    last_login: Optional[str] = None

# Portfolio-specific data structures
@dataclass
class Project:
    id: str
    name: str
    description: str
    technologies: List[str]
    topics: List[str]
    start_date: str
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    image_url: Optional[str] = None
    end_date: Optional[str] = None
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class Experience:
    id: str
    company: str
    role: str
    start_date: str
    description: str
    end_date: Optional[str] = None
    technologies: List[str] = field(default_factory=list)
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class Skill:
    id: str
    name: str
    category: str
    level: str  # 'beginner', 'intermediate', 'advanced', 'expert'
    years_of_experience: Optional[int] = None
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class PersonalInfo:
    id: str
    name: str
    email: str
    phone: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    location: Optional[str] = None
    summary: Optional[str] = None
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class ProjectSummary:
    id: str
    project_name: str
    summary: str
    key_features: List[str]
    technologies: List[str]
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class CodeSnippet:
    id: str
    project_name: str
    topic: str
    snippet: str
    language: str
    description: str
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class CVDownload:
    id: str
    url: str
    filename: str
    expires_at: Optional[str] = None
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class CV:
    id: str
    personal_info: Dict[str, Any]
    summary: str
    experience: List[Dict[str, Any]]
    skills: Dict[str, List[str]]
    projects: List[Dict[str, Any]]
    education: Dict[str, Any]
    languages: List[Dict[str, str]]
    created_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())
    updated_at: str = field(default_factory=lambda: datetime.datetime.now().isoformat())

@dataclass
class Error:
    id: str
    tipo: str
    mensaje: str
    timestamp: str
    severity: str = "medium"  # low, medium, high, critical
    resolved: bool = False
    retry_count: int = 0
    max_retries: int = 3
    context: Dict[str, Any] = field(default_factory=dict)

@dataclass
class HistorialAccion:
    id: str
    tipo: str  # e.g., 'usuario', 'sistema', 'agente', 'tool'
    descripcion: str
    timestamp: str
    agent_name: Optional[str] = None
    tool_name: Optional[str] = None
    success: bool = True
    metadata: Dict[str, Any] = field(default_factory=dict)

@dataclass
class SessionContext:
    session_id: str
    user_id: str
    app_name: str
    created_at: str
    last_activity: str
    conversation_history: List[ConversationTurn] = field(default_factory=list)
    performance_metrics: PerformanceMetrics = field(default_factory=PerformanceMetrics)
    current_task: Optional[str] = None
    task_progress: float = 0.0
    context_data: Dict[str, Any] = field(default_factory=dict)

def initialize_state():
    """Initializes the enhanced shared state for a portfolio session."""
    import json
    import os
    
    # Load portfolio data from JSON file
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
    
    # Initialize base state
    state = {
        "usuario": None,
        "historial_acciones": [],
        "errores": [],
        "conversation_history": [],
        "performance_metrics": asdict(PerformanceMetrics()),
        "session_context": None,
        "current_validation_results": [],
        "system_alerts": [],
        "debug_mode": False,
        "last_backup": None,
    }
    
    # Add portfolio data from JSON
    portfolio_fields = [
        "projects", "experience", "skills", "personal_info", 
        "project_summaries", "code_snippets", "cv_downloads", 
        "portfolio_last_updated", "cv"
    ]
    
    for field in portfolio_fields:
        if field in portfolio_data:
            state[field] = portfolio_data[field]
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
    
    return state

# Portfolio-specific state management functions
def add_project(state: dict, project_data: Dict[str, Any]) -> str:
    """Add a new project to the portfolio state."""
    # Ensure projects list exists
    if "projects" not in state:
        state["projects"] = []
    
    project_id = str(uuid.uuid4())
    project = Project(
        id=project_id,
        name=project_data["name"],
        description=project_data["description"],
        technologies=project_data.get("technologies", []),
        topics=project_data.get("topics", []),
        github_url=project_data.get("github_url"),
        live_url=project_data.get("live_url"),
        image_url=project_data.get("image_url"),
        start_date=project_data["start_date"],
        end_date=project_data.get("end_date")
    )
    state["projects"].append(asdict(project))
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", f"Added project: {project_data['name']}", agent_name="portfolio_agent")
    return project_id

def update_project(state: dict, project_id: str, project_data: Dict[str, Any]) -> bool:
    """Update an existing project in the portfolio state."""
    # Ensure projects list exists
    if "projects" not in state:
        state["projects"] = []
    
    for i, project in enumerate(state["projects"]):
        if project["id"] == project_id:
            project.update(project_data)
            project["updated_at"] = datetime.datetime.now().isoformat()
            state["projects"][i] = project
            state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
            log_accion(state, "portfolio", f"Updated project: {project_data.get('name', project_id)}", agent_name="portfolio_agent")
            return True
    return False

def get_projects(state: dict, topic: Optional[str] = None) -> List[Dict[str, Any]]:
    """Get projects from the state, optionally filtered by topic."""
    print(f"DEBUG: get_projects called with topic: {topic}")
    print(f"DEBUG: State keys in get_projects: {list(state.keys())}")
    print(f"DEBUG: Projects in state: {state.get('projects', 'NOT_FOUND')}")
    
    projects = state.get("projects", [])
    print(f"DEBUG: Projects retrieved: {projects}")
    print(f"DEBUG: Projects type: {type(projects)}")
    print(f"DEBUG: Projects length: {len(projects)}")
    
    if topic:
        filtered_projects = []
        for project in projects:
            if (topic.lower() in project["name"].lower() or
                topic.lower() in project["description"].lower() or
                any(topic.lower() in tech.lower() for tech in project.get("technologies", [])) or
                any(topic.lower() in t.lower() for t in project.get("topics", []))):
                filtered_projects.append(project)
        print(f"DEBUG: Filtered projects: {filtered_projects}")
        return filtered_projects
    
    print(f"DEBUG: Returning all projects: {projects}")
    return projects

def add_experience(state: dict, experience_data: Dict[str, Any]) -> str:
    """Add a new experience entry to the portfolio state."""
    # Ensure experience list exists
    if "experience" not in state:
        state["experience"] = []
    
    experience_id = str(uuid.uuid4())
    experience = Experience(
        id=experience_id,
        company=experience_data["company"],
        role=experience_data["role"],
        start_date=experience_data["start_date"],
        description=experience_data["description"],
        end_date=experience_data.get("end_date"),
        technologies=experience_data.get("technologies", [])
    )
    state["experience"].append(asdict(experience))
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", f"Added experience: {experience_data['role']} at {experience_data['company']}", agent_name="portfolio_agent")
    return experience_id

def get_experience(state: dict, company_name: Optional[str] = None) -> List[Dict[str, Any]]:
    """Get experience from the state, optionally filtered by company."""
    experience = state.get("experience", [])
    if company_name:
        filtered_experience = []
        for exp in experience:
            if company_name.lower() in exp["company"].lower():
                filtered_experience.append(exp)
        return filtered_experience
    return experience

def add_skill(state: dict, skill_data: Dict[str, Any]) -> str:
    """Add a new skill to the portfolio state."""
    # Ensure skills list exists
    if "skills" not in state:
        state["skills"] = []
    
    skill_id = str(uuid.uuid4())
    skill = Skill(
        id=skill_id,
        name=skill_data["name"],
        category=skill_data["category"],
        level=skill_data["level"],
        years_of_experience=skill_data.get("years_of_experience")
    )
    state["skills"].append(asdict(skill))
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", f"Added skill: {skill_data['name']}", agent_name="portfolio_agent")
    return skill_id

def get_skills(state: dict, category: Optional[str] = None) -> List[Dict[str, Any]]:
    """Get skills from the state, optionally filtered by category."""
    skills = state.get("skills", [])
    if category:
        filtered_skills = []
        for skill in skills:
            if category.lower() in skill["category"].lower():
                filtered_skills.append(skill)
        return filtered_skills
    return skills

def update_personal_info(state: dict, personal_data: Dict[str, Any]) -> bool:
    """Update personal information in the portfolio state."""
    personal_info = PersonalInfo(
        id=str(uuid.uuid4()),
        name=personal_data["name"],
        email=personal_data["email"],
        phone=personal_data.get("phone"),
        linkedin=personal_data.get("linkedin"),
        github=personal_data.get("github"),
        location=personal_data.get("location"),
        summary=personal_data.get("summary")
    )
    state["personal_info"] = asdict(personal_info)
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", f"Updated personal info for: {personal_data['name']}", agent_name="portfolio_agent")
    return True

def get_personal_info(state: dict, info_type: str = "all") -> Dict[str, Any]:
    """Get personal information from the state."""
    personal_info = state.get("personal_info")
    if not personal_info:
        return {"error": "No personal information available"}
    
    if info_type == "email":
        return {"email": personal_info.get("email")}
    elif info_type == "phone":
        return {"phone": personal_info.get("phone")}
    elif info_type == "linkedin":
        return {"linkedin": personal_info.get("linkedin")}
    elif info_type == "github":
        return {"github": personal_info.get("github")}
    elif info_type == "all":
        return personal_info
    else:
        return {"error": "Invalid info type requested"}

def add_project_summary(state: dict, summary_data: Dict[str, Any]) -> str:
    """Add a new project summary to the portfolio state."""
    # Ensure project_summaries list exists
    if "project_summaries" not in state:
        state["project_summaries"] = []
    
    summary_id = str(uuid.uuid4())
    summary = ProjectSummary(
        id=summary_id,
        project_name=summary_data["project_name"],
        summary=summary_data["summary"],
        key_features=summary_data.get("key_features", []),
        technologies=summary_data.get("technologies", [])
    )
    state["project_summaries"].append(asdict(summary))
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", f"Added project summary for: {summary_data['project_name']}", agent_name="portfolio_agent")
    return summary_id

def get_project_summary(state: dict, project_name: str) -> Optional[Dict[str, Any]]:
    """Get a project summary from the state."""
    summaries = state.get("project_summaries", [])
    for summary in summaries:
        if summary["project_name"] == project_name:
            return summary
    return None

def add_code_snippet(state: dict, snippet_data: Dict[str, Any]) -> str:
    """Add a new code snippet to the portfolio state."""
    # Ensure code_snippets list exists
    if "code_snippets" not in state:
        state["code_snippets"] = []
    
    snippet_id = str(uuid.uuid4())
    snippet = CodeSnippet(
        id=snippet_id,
        project_name=snippet_data["project_name"],
        topic=snippet_data["topic"],
        snippet=snippet_data["snippet"],
        language=snippet_data["language"],
        description=snippet_data["description"]
    )
    state["code_snippets"].append(asdict(snippet))
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", f"Added code snippet for: {snippet_data['project_name']}", agent_name="portfolio_agent")
    return snippet_id

def get_code_snippet(state: dict, project_name: str, topic: str) -> Optional[Dict[str, Any]]:
    """Get a code snippet from the state."""
    snippets = state.get("code_snippets", [])
    for snippet in snippets:
        if snippet["project_name"] == project_name and topic.lower() in snippet["topic"].lower():
            return snippet
    return None

def create_cv_download(state: dict) -> Dict[str, Any]:
    """Create a CV download entry in the portfolio state."""
    # Ensure cv_downloads list exists
    if "cv_downloads" not in state:
        state["cv_downloads"] = []
    
    download_id = str(uuid.uuid4())
    download = CVDownload(
        id=download_id,
        url="https://your-portfolio.com/cv/download",
        filename="Tu_Nombre_CV.pdf",
        expires_at=(datetime.datetime.now() + datetime.timedelta(hours=24)).isoformat()
    )
    state["cv_downloads"].append(asdict(download))
    state["portfolio_last_updated"] = datetime.datetime.now().isoformat()
    log_accion(state, "portfolio", "Created CV download link", agent_name="portfolio_agent")
    return asdict(download)

def get_portfolio_summary(state: dict) -> Dict[str, Any]:
    """Get a comprehensive summary of the portfolio state."""
    return {
        "total_projects": len(state.get("projects", [])),
        "total_experience": len(state.get("experience", [])),
        "total_skills": len(state.get("skills", [])),
        "has_personal_info": state.get("personal_info") is not None,
        "total_project_summaries": len(state.get("project_summaries", [])),
        "total_code_snippets": len(state.get("code_snippets", [])),
        "total_cv_downloads": len(state.get("cv_downloads", [])),
        "last_updated": state.get("portfolio_last_updated"),
        "portfolio_status": "active" if state.get("portfolio_last_updated") else "inactive"
    }

def log_accion(state: dict, tipo: str, descripcion: str, agent_name: str = None, tool_name: str = None, success: bool = True, metadata: Dict[str, Any] = None):
    """Log an action to the session state with enhanced metadata."""
    # Ensure historial_acciones exists
    if "historial_acciones" not in state:
        state["historial_acciones"] = []
    
    entry = HistorialAccion(
        id=str(uuid.uuid4()),
        tipo=tipo,
        descripcion=descripcion,
        timestamp=datetime.datetime.now().isoformat(),
        agent_name=agent_name,
        tool_name=tool_name,
        success=success,
        metadata=metadata or {}
    )
    state["historial_acciones"].append(asdict(entry))

def log_error(state: dict, tipo: str, mensaje: str, severity: str = "medium", context: Dict[str, Any] = None):
    """Log an error to the session state with enhanced error tracking."""
    # Ensure errores exists
    if "errores" not in state:
        state["errores"] = []
    
    entry = Error(
        id=str(uuid.uuid4()),
        tipo=tipo,
        mensaje=mensaje,
        timestamp=datetime.datetime.now().isoformat(),
        severity=severity,
        context=context or {}
    )
    state["errores"].append(asdict(entry))

def log_conversation_turn(state: dict, user_message: str, agent_response: str, agent_name: str, tools_used: List[str] = None, processing_time_ms: int = None, success: bool = True, error_message: str = None):
    """Log a conversation turn with performance metrics."""
    # Ensure conversation_history exists
    if "conversation_history" not in state:
        state["conversation_history"] = []
    
    turn = ConversationTurn(
        id=str(uuid.uuid4()),
        timestamp=datetime.datetime.now().isoformat(),
        user_message=user_message,
        agent_response=agent_response,
        agent_name=agent_name,
        tools_used=tools_used or [],
        processing_time_ms=processing_time_ms,
        success=success,
        error_message=error_message
    )
    state["conversation_history"].append(asdict(turn))
    
    # Update performance metrics
    metrics = state.get("performance_metrics", {})
    metrics["total_requests"] = metrics.get("total_requests", 0) + 1
    if success:
        metrics["successful_requests"] = metrics.get("successful_requests", 0) + 1
    else:
        metrics["failed_requests"] = metrics.get("failed_requests", 0) + 1
    
    if processing_time_ms:
        total_time = metrics.get("total_processing_time_ms", 0) + processing_time_ms
        metrics["total_processing_time_ms"] = total_time
        metrics["average_response_time_ms"] = total_time / metrics["total_requests"]
    
    metrics["last_request_timestamp"] = datetime.datetime.now().isoformat()
    state["performance_metrics"] = metrics

def add_validation_result(state: dict, field_name: str, value: Any, is_valid: bool, error_message: str = None, suggestions: List[str] = None, confidence: float = 1.0):
    """Add a validation result to the current validation results."""
    # Ensure current_validation_results exists
    if "current_validation_results" not in state:
        state["current_validation_results"] = []
    
    result = ValidationResult(
        field_name=field_name,
        value=value,
        is_valid=is_valid,
        error_message=error_message,
        suggestions=suggestions or [],
        confidence=confidence
    )
    state["current_validation_results"].append(asdict(result))

def get_validation_summary(state: dict) -> Dict[str, Any]:
    """Get a summary of current validation results."""
    results = state.get("current_validation_results", [])
    total = len(results)
    valid = len([r for r in results if r.get("is_valid", False)])
    invalid = total - valid
    
    return {
        "total_fields": total,
        "valid_fields": valid,
        "invalid_fields": invalid,
        "success_rate": (valid / total * 100) if total > 0 else 0,
        "results": results
    }

def clear_validation_results(state: dict):
    """Clear current validation results."""
    state["current_validation_results"] = []

def get_session_summary(state: dict) -> Dict[str, Any]:
    """Get a comprehensive session summary."""
    return {
        "total_actions": len(state.get("historial_acciones", [])),
        "total_errors": len(state.get("errores", [])),
        "conversation_turns": len(state.get("conversation_history", [])),
        "performance_metrics": state.get("performance_metrics", {}),
        "last_activity": state.get("performance_metrics", {}).get("last_request_timestamp"),
        "portfolio_summary": get_portfolio_summary(state)
    } 