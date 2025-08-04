from typing import Optional, Dict, List, Any, Union
from ..state import (
    get_projects, get_experience, get_skills, get_personal_info, 
    add_project, update_project, add_experience, add_skill, update_personal_info,
    add_project_summary, get_project_summary, add_code_snippet, 
    get_code_snippet, create_cv_download, get_portfolio_summary,
    log_accion
)
from google.adk.tools.tool_context import ToolContext
import uuid
from datetime import datetime
import re

def add_project_admin(tool_context: ToolContext, project_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Adds a new project to the portfolio state with comprehensive validation.
    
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
            print("DEBUG: State is an object, accessing __dict__ in add_project_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in add_project_admin")
        
        # Validate required fields
        required_fields = ["name", "description", "start_date"]
        missing_fields = [field for field in required_fields if field not in project_data]
        
        if missing_fields:
            return {
                "status": "error",
                "message": f"Missing required fields: {', '.join(missing_fields)}"
            }
        
        # Add project to state
        project_id = add_project(state_dict, project_data)
        
        return {
            "status": "success",
            "project_id": project_id,
            "message": f"Project '{project_data.get('name')}' added successfully",
            "project_data": project_data
        }
        
    except Exception as e:
        print(f"DEBUG: Error in add_project_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error adding project: {str(e)}"
        }

def update_project_admin(tool_context: ToolContext, project_id: str, updates: Dict[str, Any]) -> Dict[str, Any]:
    """
    Updates an existing project in the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        project_id (str): ID of the project to update.
        updates (Dict[str, Any]): Fields to update.
    
    Returns:
        Dict[str, Any]: Result of updating the project.
    """
    print(f"Updating project: {project_id}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in update_project_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in update_project_admin")
        
        # Update project in state
        success = update_project(state_dict, project_id, updates)
        
        if success:
            return {
                "status": "success",
                "message": f"Project {project_id} updated successfully",
                "updates": updates
            }
        else:
            return {
                "status": "error",
                "message": f"Project {project_id} not found"
            }
        
    except Exception as e:
        print(f"DEBUG: Error in update_project_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error updating project: {str(e)}"
        }

def delete_project_admin(tool_context: ToolContext, project_id: str) -> Dict[str, Any]:
    """
    Deletes a project from the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        project_id (str): ID of the project to delete.
    
    Returns:
        Dict[str, Any]: Result of deleting the project.
    """
    print(f"Deleting project: {project_id}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in delete_project_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in delete_project_admin")
        
        # Find and remove project
        projects = state_dict.get("projects", [])
        for i, project in enumerate(projects):
            if project["id"] == project_id:
                deleted_project = projects.pop(i)
                state_dict["portfolio_last_updated"] = datetime.now().isoformat()
                log_accion(state_dict, "portfolio", f"Deleted project: {deleted_project.get('name', project_id)}", agent_name="portfolio_admin_agent")
                
                return {
                    "status": "success",
                    "message": f"Project '{deleted_project.get('name', project_id)}' deleted successfully",
                    "deleted_project": deleted_project
                }
        
        return {
            "status": "error",
            "message": f"Project {project_id} not found"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in delete_project_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error deleting project: {str(e)}"
        }

def add_experience_admin(tool_context: ToolContext, experience_data: Dict[str, Any]) -> Dict[str, Any]:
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
            print("DEBUG: State is an object, accessing __dict__ in add_experience_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in add_experience_admin")
        
        # Validate required fields
        required_fields = ["company", "role", "start_date", "description"]
        missing_fields = [field for field in required_fields if field not in experience_data]
        
        if missing_fields:
            return {
                "status": "error",
                "message": f"Missing required fields: {', '.join(missing_fields)}"
            }
        
        # Add experience to state
        experience_id = add_experience(state_dict, experience_data)
        
        return {
            "status": "success",
            "experience_id": experience_id,
            "message": f"Experience '{experience_data.get('role')}' at '{experience_data.get('company')}' added successfully",
            "experience_data": experience_data
        }
        
    except Exception as e:
        print(f"DEBUG: Error in add_experience_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error adding experience: {str(e)}"
        }

def update_experience_admin(tool_context: ToolContext, experience_id: str, updates: Dict[str, Any]) -> Dict[str, Any]:
    """
    Updates an existing experience entry in the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        experience_id (str): ID of the experience to update.
        updates (Dict[str, Any]): Fields to update.
    
    Returns:
        Dict[str, Any]: Result of updating the experience.
    """
    print(f"Updating experience: {experience_id}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in update_experience_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in update_experience_admin")
        
        # Find and update experience
        experience = state_dict.get("experience", [])
        for i, exp in enumerate(experience):
            if exp["id"] == experience_id:
                exp.update(updates)
                exp["updated_at"] = datetime.now().isoformat()
                state_dict["experience"][i] = exp
                state_dict["portfolio_last_updated"] = datetime.now().isoformat()
                log_accion(state_dict, "portfolio", f"Updated experience: {exp.get('role', experience_id)}", agent_name="portfolio_admin_agent")
                
                return {
                    "status": "success",
                    "message": f"Experience {experience_id} updated successfully",
                    "updates": updates
                }
        
        return {
            "status": "error",
            "message": f"Experience {experience_id} not found"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in update_experience_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error updating experience: {str(e)}"
        }

def delete_experience_admin(tool_context: ToolContext, experience_id: str) -> Dict[str, Any]:
    """
    Deletes an experience entry from the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        experience_id (str): ID of the experience to delete.
    
    Returns:
        Dict[str, Any]: Result of deleting the experience.
    """
    print(f"Deleting experience: {experience_id}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in delete_experience_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in delete_experience_admin")
        
        # Find and remove experience
        experience = state_dict.get("experience", [])
        for i, exp in enumerate(experience):
            if exp["id"] == experience_id:
                deleted_experience = experience.pop(i)
                state_dict["portfolio_last_updated"] = datetime.now().isoformat()
                log_accion(state_dict, "portfolio", f"Deleted experience: {deleted_experience.get('role', experience_id)}", agent_name="portfolio_admin_agent")
                
                return {
                    "status": "success",
                    "message": f"Experience '{deleted_experience.get('role', experience_id)}' at '{deleted_experience.get('company', 'Unknown')}' deleted successfully",
                    "deleted_experience": deleted_experience
                }
        
        return {
            "status": "error",
            "message": f"Experience {experience_id} not found"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in delete_experience_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error deleting experience: {str(e)}"
        }

def add_skill_admin(tool_context: ToolContext, skill_data: Dict[str, Any]) -> Dict[str, Any]:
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
            print("DEBUG: State is an object, accessing __dict__ in add_skill_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in add_skill_admin")
        
        # Validate required fields
        required_fields = ["name", "category", "level"]
        missing_fields = [field for field in required_fields if field not in skill_data]
        
        if missing_fields:
            return {
                "status": "error",
                "message": f"Missing required fields: {', '.join(missing_fields)}"
            }
        
        # Add skill to state
        skill_id = add_skill(state_dict, skill_data)
        
        return {
            "status": "success",
            "skill_id": skill_id,
            "message": f"Skill '{skill_data.get('name')}' added successfully",
            "skill_data": skill_data
        }
        
    except Exception as e:
        print(f"DEBUG: Error in add_skill_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error adding skill: {str(e)}"
        }

def update_skill_admin(tool_context: ToolContext, skill_id: str, updates: Dict[str, Any]) -> Dict[str, Any]:
    """
    Updates an existing skill in the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        skill_id (str): ID of the skill to update.
        updates (Dict[str, Any]): Fields to update.
    
    Returns:
        Dict[str, Any]: Result of updating the skill.
    """
    print(f"Updating skill: {skill_id}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in update_skill_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in update_skill_admin")
        
        # Find and update skill
        skills = state_dict.get("skills", [])
        for i, skill in enumerate(skills):
            if skill["id"] == skill_id:
                skill.update(updates)
                skill["updated_at"] = datetime.now().isoformat()
                state_dict["skills"][i] = skill
                state_dict["portfolio_last_updated"] = datetime.now().isoformat()
                log_accion(state_dict, "portfolio", f"Updated skill: {skill.get('name', skill_id)}", agent_name="portfolio_admin_agent")
                
                return {
                    "status": "success",
                    "message": f"Skill {skill_id} updated successfully",
                    "updates": updates
                }
        
        return {
            "status": "error",
            "message": f"Skill {skill_id} not found"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in update_skill_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error updating skill: {str(e)}"
        }

def delete_skill_admin(tool_context: ToolContext, skill_id: str) -> Dict[str, Any]:
    """
    Deletes a skill from the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        skill_id (str): ID of the skill to delete.
    
    Returns:
        Dict[str, Any]: Result of deleting the skill.
    """
    print(f"Deleting skill: {skill_id}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in delete_skill_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in delete_skill_admin")
        
        # Find and remove skill
        skills = state_dict.get("skills", [])
        for i, skill in enumerate(skills):
            if skill["id"] == skill_id:
                deleted_skill = skills.pop(i)
                state_dict["portfolio_last_updated"] = datetime.now().isoformat()
                log_accion(state_dict, "portfolio", f"Deleted skill: {deleted_skill.get('name', skill_id)}", agent_name="portfolio_admin_agent")
                
                return {
                    "status": "success",
                    "message": f"Skill '{deleted_skill.get('name', skill_id)}' deleted successfully",
                    "deleted_skill": deleted_skill
                }
        
        return {
            "status": "error",
            "message": f"Skill {skill_id} not found"
        }
        
    except Exception as e:
        print(f"DEBUG: Error in delete_skill_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error deleting skill: {str(e)}"
        }

def update_personal_info_admin(tool_context: ToolContext, updates: Dict[str, Any]) -> Dict[str, Any]:
    """
    Updates personal information in the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        updates (Dict[str, Any]): Personal info fields to update.
    
    Returns:
        Dict[str, Any]: Result of updating personal info.
    """
    print(f"Updating personal info")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in update_personal_info_admin")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in update_personal_info_admin")
        
        # Update personal info in state
        personal_info = state_dict.get("personal_info", {})
        personal_info.update(updates)
        personal_info["updated_at"] = datetime.now().isoformat()
        state_dict["personal_info"] = personal_info
        state_dict["portfolio_last_updated"] = datetime.now().isoformat()
        
        log_accion(state_dict, "portfolio", f"Updated personal info for: {personal_info.get('name', 'Unknown')}", agent_name="portfolio_admin_agent")
        
        return {
            "status": "success",
            "message": f"Personal info updated successfully",
            "updates": updates
        }
        
    except Exception as e:
        print(f"DEBUG: Error in update_personal_info_admin: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error updating personal info: {str(e)}"
        }

def natural_language_update(tool_context: ToolContext, command: str) -> Dict[str, Any]:
    """
    Processes natural language commands to update the portfolio.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
        command (str): Natural language command to process.
    
    Returns:
        Dict[str, Any]: Result of processing the command.
    """
    print(f"Processing natural language command: {command}")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in natural_language_update")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in natural_language_update")
        
        command_lower = command.lower()
        
        # Add project patterns
        if any(word in command_lower for word in ["add project", "new project", "create project", "añadir proyecto", "nuevo proyecto", "crear proyecto"]):
            # Extract project information using regex or NLP patterns
            project_data = extract_project_data(command)
            if project_data:
                return add_project_admin(tool_context, project_data)
            else:
                return {
                    "status": "error",
                    "message": "Could not extract project information from command"
                }
        
        # Add experience patterns
        elif any(word in command_lower for word in ["add experience", "new experience", "create experience", "añadir experiencia", "nueva experiencia", "crear experiencia"]):
            experience_data = extract_experience_data(command)
            if experience_data:
                return add_experience_admin(tool_context, experience_data)
            else:
                return {
                    "status": "error",
                    "message": "Could not extract experience information from command"
                }
        
        # Add skill patterns
        elif any(word in command_lower for word in ["add skill", "new skill", "create skill", "añadir habilidad", "nueva habilidad", "crear habilidad"]):
            skill_data = extract_skill_data(command)
            if skill_data:
                return add_skill_admin(tool_context, skill_data)
            else:
                return {
                    "status": "error",
                    "message": "Could not extract skill information from command"
                }
        
        # Update personal info patterns
        elif any(word in command_lower for word in ["update info", "change info", "modify info", "actualizar información", "cambiar información", "modificar información"]):
            personal_updates = extract_personal_info_updates(command)
            if personal_updates:
                return update_personal_info_admin(tool_context, personal_updates)
            else:
                return {
                    "status": "error",
                    "message": "Could not extract personal information updates from command"
                }
        
        # Delete patterns
        elif any(word in command_lower for word in ["delete", "remove", "eliminar", "borrar"]):
            return process_delete_command(tool_context, command)
        
        else:
            return {
                "status": "error",
                "message": "Command not recognized. Supported commands: add project/experience/skill, update info, delete"
            }
        
    except Exception as e:
        print(f"DEBUG: Error in natural_language_update: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error processing command: {str(e)}"
        }

def extract_project_data(command: str) -> Optional[Dict[str, Any]]:
    """Extract project data from natural language command."""
    # This is a simplified extractor - in a real implementation, you'd use NLP
    project_data = {}
    
    # Extract project name (simplified)
    name_match = re.search(r'project[:\s]+([^,]+)', command, re.IGNORECASE)
    if name_match:
        project_data["name"] = name_match.group(1).strip()
    
    # Extract description (simplified)
    desc_match = re.search(r'description[:\s]+([^,]+)', command, re.IGNORECASE)
    if desc_match:
        project_data["description"] = desc_match.group(1).strip()
    
    # Extract technologies
    tech_match = re.search(r'technologies[:\s]+([^,]+)', command, re.IGNORECASE)
    if tech_match:
        project_data["technologies"] = [tech.strip() for tech in tech_match.group(1).split(',')]
    
    # Extract start date
    date_match = re.search(r'start[:\s]+(\d{4}-\d{2})', command, re.IGNORECASE)
    if date_match:
        project_data["start_date"] = date_match.group(1)
    
    return project_data if project_data else None

def extract_experience_data(command: str) -> Optional[Dict[str, Any]]:
    """Extract experience data from natural language command."""
    experience_data = {}
    
    # Extract company
    company_match = re.search(r'company[:\s]+([^,]+)', command, re.IGNORECASE)
    if company_match:
        experience_data["company"] = company_match.group(1).strip()
    
    # Extract role
    role_match = re.search(r'role[:\s]+([^,]+)', command, re.IGNORECASE)
    if role_match:
        experience_data["role"] = role_match.group(1).strip()
    
    # Extract description
    desc_match = re.search(r'description[:\s]+([^,]+)', command, re.IGNORECASE)
    if desc_match:
        experience_data["description"] = desc_match.group(1).strip()
    
    # Extract start date
    date_match = re.search(r'start[:\s]+(\d{4}-\d{2})', command, re.IGNORECASE)
    if date_match:
        experience_data["start_date"] = date_match.group(1)
    
    return experience_data if experience_data else None

def extract_skill_data(command: str) -> Optional[Dict[str, Any]]:
    """Extract skill data from natural language command."""
    skill_data = {}
    
    # Extract skill name
    name_match = re.search(r'skill[:\s]+([^,]+)', command, re.IGNORECASE)
    if name_match:
        skill_data["name"] = name_match.group(1).strip()
    
    # Extract category
    category_match = re.search(r'category[:\s]+([^,]+)', command, re.IGNORECASE)
    if category_match:
        skill_data["category"] = category_match.group(1).strip()
    
    # Extract level
    level_match = re.search(r'level[:\s]+(beginner|intermediate|advanced|expert)', command, re.IGNORECASE)
    if level_match:
        skill_data["level"] = level_match.group(1).lower()
    
    return skill_data if skill_data else None

def extract_personal_info_updates(command: str) -> Optional[Dict[str, Any]]:
    """Extract personal info updates from natural language command."""
    updates = {}
    
    # Extract email
    email_match = re.search(r'email[:\s]+([^\s]+@[^\s]+)', command, re.IGNORECASE)
    if email_match:
        updates["email"] = email_match.group(1)
    
    # Extract phone
    phone_match = re.search(r'phone[:\s]+([^,]+)', command, re.IGNORECASE)
    if phone_match:
        updates["phone"] = phone_match.group(1).strip()
    
    # Extract location
    location_match = re.search(r'location[:\s]+([^,]+)', command, re.IGNORECASE)
    if location_match:
        updates["location"] = location_match.group(1).strip()
    
    return updates if updates else None

def process_delete_command(tool_context: ToolContext, command: str) -> Dict[str, Any]:
    """Process delete commands."""
    command_lower = command.lower()
    
    if "project" in command_lower:
        # Extract project ID or name
        project_id_match = re.search(r'project[:\s]+([^,]+)', command, re.IGNORECASE)
        if project_id_match:
            project_id = project_id_match.group(1).strip()
            return delete_project_admin(tool_context, project_id)
    
    elif "experience" in command_lower:
        # Extract experience ID or company
        exp_id_match = re.search(r'experience[:\s]+([^,]+)', command, re.IGNORECASE)
        if exp_id_match:
            exp_id = exp_id_match.group(1).strip()
            return delete_experience_admin(tool_context, exp_id)
    
    elif "skill" in command_lower:
        # Extract skill ID or name
        skill_id_match = re.search(r'skill[:\s]+([^,]+)', command, re.IGNORECASE)
        if skill_id_match:
            skill_id = skill_id_match.group(1).strip()
            return delete_skill_admin(tool_context, skill_id)
    
    return {
        "status": "error",
        "message": "Could not identify what to delete. Please specify: project, experience, or skill"
    }

def get_portfolio_admin_summary(tool_context: ToolContext) -> Dict[str, Any]:
    """
    Gets a comprehensive admin summary of the portfolio state.
    
    Args:
        tool_context: Contexto de la herramienta que contiene el estado de la sesión
    
    Returns:
        Dict[str, Any]: Detailed portfolio summary for admin purposes.
    """
    print("Getting portfolio admin summary")
    
    try:
        # Access state through ToolContext
        state = tool_context.state
        
        # Handle ADK State object properly
        if hasattr(state, '__dict__'):
            state_dict = state.__dict__
            print("DEBUG: State is an object, accessing __dict__ in get_portfolio_admin_summary")
        else:
            state_dict = state
            print("DEBUG: State is already a dict in get_portfolio_admin_summary")
        
        # Get portfolio summary
        summary = get_portfolio_summary(state_dict)
        
        # Get detailed lists
        projects = state_dict.get("projects", [])
        experience = state_dict.get("experience", [])
        skills = state_dict.get("skills", [])
        personal_info = state_dict.get("personal_info", {})
        
        # Group skills by category
        skills_by_category = {}
        for skill in skills:
            category = skill.get("category", "other")
            if category not in skills_by_category:
                skills_by_category[category] = []
            skills_by_category[category].append(skill)
        
        return {
            "status": "success",
            "portfolio_summary": summary,
            "detailed_info": {
                "personal_info": personal_info,
                "projects": projects,
                "experience": experience,
                "skills_by_category": skills_by_category,
                "total_skills": len(skills)
            }
        }
        
    except Exception as e:
        print(f"DEBUG: Error in get_portfolio_admin_summary: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "status": "error",
            "message": f"Error retrieving portfolio admin summary: {str(e)}"
        }

# List of available portfolio admin tools
portfolio_admin_tools = [
    add_project_admin,
    update_project_admin,
    delete_project_admin,
    add_experience_admin,
    update_experience_admin,
    delete_experience_admin,
    add_skill_admin,
    update_skill_admin,
    delete_skill_admin,
    update_personal_info_admin,
    natural_language_update,
    get_portfolio_admin_summary
] 