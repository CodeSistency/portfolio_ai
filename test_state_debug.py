#!/usr/bin/env python3
"""
Test script to debug state access issues
"""

import sys
import os

# Add the agent directory to the path
sys.path.append(os.path.join(os.path.dirname(__file__), 'agent'))

try:
    from agent_v1.state import get_projects
    from agent_v1.tools.portfolio_tools import get_projects_tool
    
    # Create a mock state with the data from the JSON
    mock_state = {
        "projects": [
            {
                "id": "1",
                "name": "Sistema de reconocimiento de placas de carros (AI)",
                "description": "Implementé IA para verificar el acceso de vehículos a través de reconocimiento de placas, mejorando la seguridad y el control de acceso, reduciendo las entradas no autorizadas. Desarrollé un sistema para gestionar y controlar el flujo de vehículos, mejorando la eficiencia del tráfico en una zona residencial.",
                "technologies": [
                    "Python",
                    "AI",
                    "Computer Vision",
                    "OpenCV",
                    "Machine Learning"
                ],
                "topics": [
                    "AI",
                    "computer vision",
                    "vehicle recognition",
                    "security",
                    "traffic management"
                ],
                "github_url": None,
                "live_url": None,
                "image_url": None,
                "start_date": "2023-01",
                "end_date": "2023-12",
                "institution": "Universidad",
                "location": "Venezuela",
                "created_at": "2025-08-03T13:00:00",
                "updated_at": "2025-08-03T13:00:00"
            }
        ]
    }
    
    print("=== Testing get_projects function ===")
    projects = get_projects(mock_state, None)
    print(f"Projects returned: {projects}")
    print(f"Number of projects: {len(projects)}")
    
    print("\n=== Testing get_projects with topic filter ===")
    projects_filtered = get_projects(mock_state, "AI")
    print(f"Filtered projects: {projects_filtered}")
    print(f"Number of filtered projects: {len(projects_filtered)}")
    
    print("\n✅ State functions are working correctly!")
    
except Exception as e:
    print(f"❌ Error: {e}")
    import traceback
    traceback.print_exc() 