from typing import Optional, Dict, List, Any, Union
from google.adk.tools.tool_context import ToolContext
import uuid
from datetime import datetime

def get_projects_tool(tool_context: ToolContext, topic: Optional[str] = None) -> Dict[str, Any]:
    """
    Retrieves information about your projects. Can filter by a specific topic.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        topic (str, optional): Topic to filter projects (e.g., 'machine learning').
    
    Returns:
        Dict[str, Any]: List of project objects with status information.
    """
    print(f"Getting projects with topic filter: {topic}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            # It's a State object, access its internal dict
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_projects_tool")
        else:
            # It's already a dict
            state_dict = state
            print("DEBUG: State is already a dict in get_projects_tool")
        
        # Debug: Print state keys and projects
        print(f"DEBUG: State keys: {list(state_dict.keys())}")
        print(f"DEBUG: Projects in state: {state_dict.get('projects', 'NOT_FOUND')}")
        print(f"DEBUG: Projects type: {type(state_dict.get('projects', []))}")
        print(f"DEBUG: Projects length: {len(state_dict.get('projects', []))}")
        
        # Get projects directly from state
        projects = state_dict.get('projects', [])
        print(f"DEBUG: Projects accessed directly: {projects}")
        print(f"DEBUG: Direct projects length: {len(projects)}")
        
        # Apply topic filter if provided
        if topic and projects:
            filtered_projects = []
            for project in projects:
                if (topic.lower() in project["name"].lower() or
                    topic.lower() in project["description"].lower() or
                    any(topic.lower() in tech.lower() for tech in project.get("technologies", [])) or
                    any(topic.lower() in t.lower() for t in project.get("topics", []))):
                    filtered_projects.append(project)
            projects = filtered_projects
            print(f"DEBUG: After filtering, {len(projects)} projects remain")
        
        # If no projects found in state, try to load from JSON file as fallback
        if not projects:
            print("DEBUG: No projects found in state, trying to load from JSON file...")
            try:
                import json
                import os
                
                # Get the directory where this file is located
                current_dir = os.path.dirname(os.path.abspath(__file__))
                data_file_path = os.path.join(current_dir, "..", "data.json")
                
                if os.path.exists(data_file_path):
                    with open(data_file_path, 'r', encoding='utf-8') as f:
                        portfolio_data = json.load(f)
                    
                    projects = portfolio_data.get('projects', [])
                    print(f"DEBUG: Loaded {len(projects)} projects from JSON file")
                    
                    # Apply topic filter if needed
                    if topic and projects:
                        filtered_projects = []
                        for project in projects:
                            if (topic.lower() in project["name"].lower() or
                                topic.lower() in project["description"].lower() or
                                any(topic.lower() in tech.lower() for tech in project.get("technologies", [])) or
                                any(topic.lower() in t.lower() for t in project.get("topics", []))):
                                filtered_projects.append(project)
                        projects = filtered_projects
                        print(f"DEBUG: After filtering, {len(projects)} projects remain")
                else:
                    print(f"DEBUG: JSON file not found at {data_file_path}")
            except Exception as e:
                print(f"DEBUG: Error loading from JSON: {e}")
        
        # Log the action
        if "historial_acciones" not in state_dict:
            state_dict["historial_acciones"] = []
        
        entry = {
            "id": str(uuid.uuid4()),
            "accion": "portfolio",
            "descripcion": f"Retrieved {len(projects)} projects",
            "timestamp": datetime.now().isoformat(),
            "agent_name": "portfolio_agent",
            "detalles": {
                "topic_filter": topic,
                "projects_count": len(projects)
            }
        }
        state_dict["historial_acciones"].append(entry)
        
        return {
            "status": "success",
            "projects": projects,
            "total_count": len(projects),
            "filter_applied": topic is not None,
            "filter_value": topic
        }
        
    except Exception as e:
        print(f"DEBUG: Error in get_projects_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving projects: {str(e)}"
        }

def get_experience_tool(tool_context: ToolContext, company_name: Optional[str] = None) -> Dict[str, Any]:
    """
    Provides details about your work experience. Can filter by company.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        company_name (str, optional): Company name to filter experience.
    
    Returns:
        Dict[str, Any]: List of experience objects with status information.
    """
    print(f"Getting experience with company filter: {company_name}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_experience_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in get_experience_tool")
        
        # Get experience directly from state
        experience = state_dict.get('experience', [])
        
        # Apply company filter if provided
        if company_name and experience:
            filtered_experience = []
            for exp in experience:
                if company_name.lower() in exp["company"].lower():
                    filtered_experience.append(exp)
            experience = filtered_experience
            print(f"DEBUG: After filtering, {len(experience)} experience entries remain")
        
        # If no experience found in state, try to load from JSON file as fallback
        if not experience:
            print("DEBUG: No experience found in state, trying to load from JSON file...")
            try:
                import json
                import os
                
                # Get the directory where this file is located
                current_dir = os.path.dirname(os.path.abspath(__file__))
                data_file_path = os.path.join(current_dir, "..", "data.json")
                
                if os.path.exists(data_file_path):
                    with open(data_file_path, 'r', encoding='utf-8') as f:
                        portfolio_data = json.load(f)
                    
                    experience = portfolio_data.get('experience', [])
                    print(f"DEBUG: Loaded {len(experience)} experience entries from JSON file")
                    
                    # Apply company filter if needed
                    if company_name and experience:
                        filtered_experience = []
                        for exp in experience:
                            if company_name.lower() in exp["company"].lower():
                                filtered_experience.append(exp)
                        experience = filtered_experience
                        print(f"DEBUG: After filtering, {len(experience)} experience entries remain")
                else:
                    print(f"DEBUG: JSON file not found at {data_file_path}")
            except Exception as e:
                print(f"DEBUG: Error loading from JSON: {e}")
        
        # Log the action
        if "historial_acciones" not in state_dict:
            state_dict["historial_acciones"] = []
        
        entry = {
            "id": str(uuid.uuid4()),
            "accion": "portfolio",
            "descripcion": f"Retrieved {len(experience)} experience entries",
            "timestamp": datetime.now().isoformat(),
            "agent_name": "portfolio_agent",
            "detalles": {
                "company_filter": company_name,
                "experience_count": len(experience)
            }
        }
        state_dict["historial_acciones"].append(entry)
        
        return {
            "status": "success",
            "experience": experience,
            "total_count": len(experience),
            "filter_applied": company_name is not None,
            "filter_value": company_name
        }
        
    except Exception as e:
        print(f"DEBUG: Error in get_experience_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving experience: {str(e)}"
        }

def get_skills_tool(tool_context: ToolContext, category: Optional[str] = None) -> Dict[str, Any]:
    """
    Details your skills and technologies. Can filter by category.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        category (str, optional): Category to filter skills (e.g., 'frameworks').
    
    Returns:
        Dict[str, Any]: List of skill objects with status information.
    """
    print(f"Getting skills with category filter: {category}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_skills_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in get_skills_tool")
        
        # Get skills directly from state
        skills = state_dict.get('skills', [])
        
        # Apply category filter if provided
        if category and skills:
            filtered_skills = []
            for skill in skills:
                if category.lower() in skill.get("category", "").lower():
                    filtered_skills.append(skill)
            skills = filtered_skills
        
        # Group skills by category if no filter applied
        if not category:
            grouped_skills = {}
            for skill in skills:
                cat = skill.get("category", "other")
                if cat not in grouped_skills:
                    grouped_skills[cat] = []
                grouped_skills[cat].append(skill)
            skills = grouped_skills
        
        # Log the action
        if "historial_acciones" not in state_dict:
            state_dict["historial_acciones"] = []
        
        entry = {
            "id": str(uuid.uuid4()),
            "accion": "portfolio",
            "descripcion": f"Retrieved {len(skills) if isinstance(skills, list) else len(grouped_skills)} skills",
            "timestamp": datetime.now().isoformat(),
            "agent_name": "portfolio_agent",
            "detalles": {
                "category_filter": category,
                "skills_count": len(skills) if isinstance(skills, list) else sum(len(v) for v in skills.values())
            }
        }
        state_dict["historial_acciones"].append(entry)
        
        return {
            "status": "success",
            "skills": skills,
            "total_count": len(skills) if isinstance(skills, list) else sum(len(v) for v in skills.values()),
            "filter_applied": category is not None,
            "filter_value": category,
            "grouped": not category
        }
        
    except Exception as e:
        print(f"DEBUG: Error in get_skills_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving skills: {str(e)}"
        }

def get_personal_info_tool(tool_context: ToolContext, info_type: str = "all") -> Dict[str, Any]:
    """
    Provides contact and personal information.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        info_type (str): Type of information requested (e.g., 'email', 'phone', 'linkedin', 'all').
    
    Returns:
        Dict[str, Any]: The requested personal information.
    """
    print(f"Getting personal info with type: {info_type}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_personal_info_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in get_personal_info_tool")
        
        # Get personal info directly from state
        personal_info = state_dict.get('personal_info', {})
        
        # Filter by info_type if not "all"
        if info_type != "all" and personal_info:
            if info_type in personal_info:
                personal_info = {info_type: personal_info[info_type]}
            else:
                personal_info = {}
        
        # Log the action
        if "historial_acciones" not in state_dict:
            state_dict["historial_acciones"] = []
        
        entry = {
            "id": str(uuid.uuid4()),
            "accion": "portfolio",
            "descripcion": f"Retrieved personal info: {info_type}",
            "timestamp": datetime.now().isoformat(),
            "agent_name": "portfolio_agent",
            "detalles": {
                "info_type": info_type,
                "has_data": bool(personal_info)
            }
        }
        state_dict["historial_acciones"].append(entry)
        
        return {
            "status": "success",
            "personal_info": personal_info,
            "info_type": info_type
        }
        
    except Exception as e:
        print(f"DEBUG: Error in get_personal_info_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving personal info: {str(e)}"
        }

def download_cv_tool(tool_context: ToolContext) -> Dict[str, Any]:
    """
    Generates and provides a link to download your full CV in PDF format.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
    
    Returns:
        Dict[str, Any]: Contains the download URL and metadata.
    """
    print("Creating CV download link")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in download_cv_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in download_cv_tool")
        
        # Create CV download entry
        cv_download = {
            "id": str(uuid.uuid4()),
            "download_url": "https://portfolio-jose-perez.com/cv.pdf",
            "filename": "Jose_Perez_CV.pdf",
            "file_size": "245KB",
            "download_count": 0,
            "created_at": datetime.now().isoformat(),
            "expires_at": None
        }
        
        # Add to state if cv_downloads list exists
        if "cv_downloads" not in state_dict:
            state_dict["cv_downloads"] = []
        state_dict["cv_downloads"].append(cv_download)
        
        return {
            "status": "success",
            "cv_download": cv_download,
            "message": "CV download link created successfully"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in download_cv_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error creating CV download: {str(e)}"
        }

def summarize_project_tool(tool_context: ToolContext, project_name: str) -> Dict[str, Any]:
    """
    Provides a summary of a specific project.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        project_name (str): Name of the project to summarize.
    
    Returns:
        Dict[str, Any]: Project summary object.
    """
    print(f"Getting project summary for: {project_name}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in summarize_project_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in summarize_project_tool")
        
        # Get project summaries directly from state
        project_summaries = state_dict.get('project_summaries', [])
        
        # Find summary for the specified project
        summary = None
        for project_summary in project_summaries:
            if project_summary.get("project_name", "").lower() == project_name.lower():
                summary = project_summary
                break
        
        if summary:
            # Log the action
            if "historial_acciones" not in state_dict:
                state_dict["historial_acciones"] = []
            
            entry = {
                "id": str(uuid.uuid4()),
                "accion": "portfolio",
                "descripcion": f"Retrieved project summary for: {project_name}",
                "timestamp": datetime.now().isoformat(),
                "agent_name": "portfolio_agent",
                "detalles": {
                    "project_name": project_name,
                    "summary_id": summary.get("id")
                }
            }
            state_dict["historial_acciones"].append(entry)
            
            return {
                "status": "success",
                "project_summary": summary,
                "project_name": project_name
            }
        else:
            return {
                "status": "error",
                "message": f"Project summary not found for: {project_name}"
            }
        
    except Exception as e:
        print(f"DEBUG: Error in summarize_project_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving project summary: {str(e)}"
        }

def show_code_snippet_tool(tool_context: ToolContext, project_name: str, topic: str) -> Dict[str, Any]:
    """
    Shows a relevant code snippet for a project and topic.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        project_name (str): Name of the project.
        topic (str): Topic of the code snippet (e.g., 'authentication').
    
    Returns:
        Dict[str, Any]: Code snippet object.
    """
    print(f"Getting code snippet for project: {project_name}, topic: {topic}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in show_code_snippet_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in show_code_snippet_tool")
        
        # Get code snippets directly from state
        code_snippets = state_dict.get('code_snippets', [])
        
        # Find snippet for the specified project and topic
        snippet = None
        for code_snippet in code_snippets:
            if (code_snippet.get("project_name", "").lower() == project_name.lower() and
                code_snippet.get("topic", "").lower() == topic.lower()):
                snippet = code_snippet
                break
        
        if snippet:
            # Log the action
            if "historial_acciones" not in state_dict:
                state_dict["historial_acciones"] = []
            
            entry = {
                "id": str(uuid.uuid4()),
                "accion": "portfolio",
                "descripcion": f"Retrieved code snippet for: {project_name} - {topic}",
                "timestamp": datetime.now().isoformat(),
                "agent_name": "portfolio_agent",
                "detalles": {
                    "project_name": project_name,
                    "topic": topic,
                    "snippet_id": snippet.get("id")
                }
            }
            state_dict["historial_acciones"].append(entry)
            
            return {
                "status": "success",
                "code_snippet": snippet,
                "project_name": project_name,
                "topic": topic
            }
        else:
            return {
                "status": "error",
                "message": f"Code snippet not found for project: {project_name}, topic: {topic}"
            }
        
    except Exception as e:
        print(f"DEBUG: Error in show_code_snippet_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving code snippet: {str(e)}"
        }

def ask_recruiter_question_tool(tool_context: ToolContext, recruiter_name: Optional[str] = None) -> Dict[str, Any]:
    """
    Asks a follow-up question to the recruiter.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        recruiter_name (str, optional): Name of the recruiter.
    
    Returns:
        Dict[str, Any]: The question to ask.
    """
    print(f"Generating recruiter question for: {recruiter_name}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in ask_recruiter_question_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in ask_recruiter_question_tool")
        
        # Generate contextual questions based on portfolio state
        questions = [
            {
                "question": "¿De estos proyectos, cuál es el que mejor se alinea con la vacante que está buscando?",
                "context": "Después de presentar los proyectos"
            },
            {
                "question": "¿Qué tecnologías específicas son más importantes para este rol?",
                "context": "Después de mostrar las habilidades"
            },
            {
                "question": "¿Podría contarme más sobre el equipo y la cultura de la empresa?",
                "context": "Después de compartir experiencia laboral"
            },
            {
                "question": "¿Cuáles son los principales desafíos técnicos que enfrenta el equipo actualmente?",
                "context": "Después de mostrar experiencia técnica"
            }
        ]
        
        # Get portfolio summary directly from state
        projects = state_dict.get('projects', [])
        skills = state_dict.get('skills', [])
        experience = state_dict.get('experience', [])
        
        # Select question based on portfolio state
        selected_question = questions[0]  # Default to first question
        
        if len(projects) > 0:
            selected_question = questions[0]  # Project-related question
        elif len(skills) > 0:
            selected_question = questions[1]  # Skills-related question
        elif len(experience) > 0:
            selected_question = questions[2]  # Experience-related question
        
        # Format question with recruiter name if provided
        question_text = selected_question["question"]
        if recruiter_name:
            question_text = f"{recruiter_name}, {question_text}"
        
        # Log the action
        if "historial_acciones" not in state_dict:
            state_dict["historial_acciones"] = []
        
        entry = {
            "id": str(uuid.uuid4()),
            "accion": "portfolio",
            "descripcion": f"Generated recruiter question: {question_text[:50]}...",
            "timestamp": datetime.now().isoformat(),
            "agent_name": "portfolio_agent",
            "detalles": {
                "recruiter_name": recruiter_name,
                "question_context": selected_question["context"]
            }
        }
        state_dict["historial_acciones"].append(entry)
        
        return {
            "status": "success",
            "question": question_text,
            "context": selected_question["context"],
            "recruiter_name": recruiter_name
        }
        
    except Exception as e:
        print(f"DEBUG: Error in ask_recruiter_question_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error generating recruiter question: {str(e)}"
        }

def add_project_tool(tool_context: ToolContext, project_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Adds a new project to the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        project_data (Dict[str, Any]): Project data to add.
    
    Returns:
        Dict[str, Any]: Result of adding the project.
    """
    print(f"Adding project: {project_data.get('name', 'Unknown')}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in add_project_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in add_project_tool")
        
        # Ensure projects list exists
        if "projects" not in state_dict:
            state_dict["projects"] = []
        
        # Create new project with required fields
        project_id = str(uuid.uuid4())
        new_project = {
            "id": project_id,
            "name": project_data.get("name", "Unnamed Project"),
            "description": project_data.get("description", ""),
            "technologies": project_data.get("technologies", []),
            "topics": project_data.get("topics", []),
            "github_url": project_data.get("github_url"),
            "live_url": project_data.get("live_url"),
            "image_url": project_data.get("image_url"),
            "start_date": project_data.get("start_date", datetime.now().strftime("%Y-%m")),
            "end_date": project_data.get("end_date"),
            "institution": project_data.get("institution", ""),
            "location": project_data.get("location", ""),
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        # Add to state
        state_dict["projects"].append(new_project)
        
        return {
            "status": "success",
            "project_id": project_id,
            "message": f"Project '{project_data.get('name')}' added successfully"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in add_project_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error adding project: {str(e)}"
        }

def add_experience_tool(tool_context: ToolContext, experience_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Adds a new experience entry to the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        experience_data (Dict[str, Any]): Experience data to add.
    
    Returns:
        Dict[str, Any]: Result of adding the experience.
    """
    print(f"Adding experience: {experience_data.get('role', 'Unknown')} at {experience_data.get('company', 'Unknown')}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in add_experience_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in add_experience_tool")
        
        # Ensure experience list exists
        if "experience" not in state_dict:
            state_dict["experience"] = []
        
        # Create new experience with required fields
        experience_id = str(uuid.uuid4())
        new_experience = {
            "id": experience_id,
            "company": experience_data.get("company", "Unknown Company"),
            "role": experience_data.get("role", "Unknown Role"),
            "description": experience_data.get("description", ""),
            "start_date": experience_data.get("start_date", datetime.now().strftime("%Y-%m")),
            "end_date": experience_data.get("end_date"),
            "location": experience_data.get("location", ""),
            "technologies": experience_data.get("technologies", []),
            "achievements": experience_data.get("achievements", []),
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        # Add to state
        state_dict["experience"].append(new_experience)
        
        return {
            "status": "success",
            "experience_id": experience_id,
            "message": f"Experience '{experience_data.get('role')}' at '{experience_data.get('company')}' added successfully"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in add_experience_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error adding experience: {str(e)}"
        }

def add_skill_tool(tool_context: ToolContext, skill_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Adds a new skill to the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        skill_data (Dict[str, Any]): Skill data to add.
    
    Returns:
        Dict[str, Any]: Result of adding the skill.
    """
    print(f"Adding skill: {skill_data.get('name', 'Unknown')}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in add_skill_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in add_skill_tool")
        
        # Ensure skills list exists
        if "skills" not in state_dict:
            state_dict["skills"] = []
        
        # Create new skill with required fields
        skill_id = str(uuid.uuid4())
        new_skill = {
            "id": skill_id,
            "name": skill_data.get("name", "Unknown Skill"),
            "category": skill_data.get("category", "other"),
            "level": skill_data.get("level", "intermediate"),
            "description": skill_data.get("description", ""),
            "years_experience": skill_data.get("years_experience", 0),
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        # Add to state
        state_dict["skills"].append(new_skill)
        
        return {
            "status": "success",
            "skill_id": skill_id,
            "message": f"Skill '{skill_data.get('name')}' added successfully"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in add_skill_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error adding skill: {str(e)}"
        }

def update_personal_info_tool(tool_context: ToolContext, personal_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Updates personal information in the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        personal_data (Dict[str, Any]): Personal data to update.
    
    Returns:
        Dict[str, Any]: Result of updating personal info.
    """
    print(f"Updating personal info for: {personal_data.get('name', 'Unknown')}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in update_personal_info_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in update_personal_info_tool")
        
        # Update personal info in state
        state_dict["personal_info"] = {
            "name": personal_data.get("name", ""),
            "email": personal_data.get("email", ""),
            "phone": personal_data.get("phone", ""),
            "linkedin": personal_data.get("linkedin", ""),
            "github": personal_data.get("github", ""),
            "portfolio": personal_data.get("portfolio", ""),
            "summary": personal_data.get("summary", ""),
            "education": personal_data.get("education", ""),
            "languages": personal_data.get("languages", []),
            "updated_at": datetime.now().isoformat()
        }
        
        return {
            "status": "success",
            "message": f"Personal info for '{personal_data.get('name')}' updated successfully"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in update_personal_info_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error updating personal info: {str(e)}"
        }

def get_portfolio_summary_tool(tool_context: ToolContext) -> Dict[str, Any]:
    """
    Gets a comprehensive summary of the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
    
    Returns:
        Dict[str, Any]: Portfolio summary information.
    """
    print("Getting portfolio summary")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_portfolio_summary_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in get_portfolio_summary_tool")
        
        # Get portfolio data directly from state
        projects = state_dict.get('projects', [])
        experience = state_dict.get('experience', [])
        skills = state_dict.get('skills', [])
        personal_info = state_dict.get('personal_info', {})
        project_summaries = state_dict.get('project_summaries', [])
        code_snippets = state_dict.get('code_snippets', [])
        cv_downloads = state_dict.get('cv_downloads', [])
        
        # Create summary
        summary = {
            "total_projects": len(projects),
            "total_experience": len(experience),
            "total_skills": len(skills),
            "total_project_summaries": len(project_summaries),
            "total_code_snippets": len(code_snippets),
            "total_cv_downloads": len(cv_downloads),
            "has_personal_info": bool(personal_info),
            "last_updated": state_dict.get('portfolio_last_updated', datetime.now().isoformat()),
            "portfolio_completeness": {
                "projects": len(projects) > 0,
                "experience": len(experience) > 0,
                "skills": len(skills) > 0,
                "personal_info": bool(personal_info)
            }
        }
        
        # Log the action
        if "historial_acciones" not in state_dict:
            state_dict["historial_acciones"] = []
        
        entry = {
            "id": str(uuid.uuid4()),
            "accion": "portfolio",
            "descripcion": "Retrieved portfolio summary",
            "timestamp": datetime.now().isoformat(),
            "agent_name": "portfolio_agent",
            "detalles": {
                "total_projects": summary["total_projects"],
                "total_experience": summary["total_experience"],
                "total_skills": summary["total_skills"]
            }
        }
        state_dict["historial_acciones"].append(entry)
        
        return {
            "status": "success",
            "portfolio_summary": summary
        }
        
    except Exception as e:
        print(f"DEBUG: Error in get_portfolio_summary_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving portfolio summary: {str(e)}"
        }

def get_cv_tool(tool_context: ToolContext) -> Dict[str, Any]:
    """
    Gets the complete structured CV information for frontend rendering.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
    
    Returns:
        Dict[str, Any]: Complete structured CV information.
    """
    print("Getting complete CV information")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_cv_tool")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in get_cv_tool")
        
        # Get CV directly from state
        cv = state_dict.get('cv', None)
        
        # If no CV found in state, try to load from JSON file as fallback
        if not cv:
            print("DEBUG: No CV found in state, trying to load from JSON file...")
            try:
                import json
                import os
                
                # Get the directory where this file is located
                current_dir = os.path.dirname(os.path.abspath(__file__))
                data_file_path = os.path.join(current_dir, "..", "data.json")
                
                if os.path.exists(data_file_path):
                    with open(data_file_path, 'r', encoding='utf-8') as f:
                        portfolio_data = json.load(f)
                    
                    cv = portfolio_data.get('cv', None)
                    print(f"DEBUG: Loaded CV from JSON file: {cv is not None}")
                else:
                    print(f"DEBUG: JSON file not found at {data_file_path}")
            except Exception as e:
                print(f"DEBUG: Error loading from JSON: {e}")
        
        if cv:
            # Log the action
            if "historial_acciones" not in state_dict:
                state_dict["historial_acciones"] = []
            
            entry = {
                "id": str(uuid.uuid4()),
                "accion": "portfolio",
                "descripcion": "Retrieved complete CV information",
                "timestamp": datetime.now().isoformat(),
                "agent_name": "portfolio_agent",
                "detalles": {
                    "cv_id": cv.get("id"),
                    "has_personal_info": bool(cv.get("personal_info")),
                    "has_experience": len(cv.get("experience", [])) > 0,
                    "has_skills": bool(cv.get("skills")),
                    "has_projects": len(cv.get("projects", [])) > 0,
                    "has_education": bool(cv.get("education")),
                    "has_languages": len(cv.get("languages", [])) > 0
                }
            }
            state_dict["historial_acciones"].append(entry)
            
            return {
                "status": "success",
                "cv": cv,
                "message": "CV information retrieved successfully"
            }
        else:
            return {
                "status": "error",
                "message": "CV information not found"
            }
        
    except Exception as e:
        print(f"DEBUG: Error in get_cv_tool: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving CV information: {str(e)}"
        }

# List of available portfolio tools
portfolio_tools = [
    get_projects_tool,
    get_experience_tool,
    get_skills_tool,
    get_personal_info_tool,
    download_cv_tool,
    summarize_project_tool,
    show_code_snippet_tool,
    ask_recruiter_question_tool,
    add_project_tool,
    add_experience_tool,
    add_skill_tool,
    update_personal_info_tool,
    get_portfolio_summary_tool,
    get_cv_tool
]