#!/usr/bin/env python3
"""
Test script to verify agent module can be imported without errors
"""

try:
    from agent.agent_v1.agent import portfolio_root_agent
    print("✅ SUCCESS: Agent module imported successfully!")
    print(f"Agent name: {portfolio_root_agent.name}")
    print(f"Agent description: {portfolio_root_agent.description}")
    print(f"Number of tools: {len(portfolio_root_agent.tools)}")
except Exception as e:
    print(f"❌ ERROR: Failed to import agent module: {e}")
    import traceback
    traceback.print_exc() 