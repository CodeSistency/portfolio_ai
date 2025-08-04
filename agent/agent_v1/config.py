"""
Configuration file for GNU Medical System
Centralized model selection and API key management.
"""

import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Set your API keys
os.environ["GOOGLE_API_KEY"] = os.environ.get("GOOGLE_API_KEY", "your-google-api-key")  # For Gemini models
os.environ["OPENAI_API_KEY"] = os.environ.get("OPENAI_API_KEY", "your-openai-api-key")  # For OpenAI models
os.environ["ANTHROPIC_API_KEY"] = os.environ.get("ANTHROPIC_API_KEY", "your-anthropic-api-key")  # For Claude models

# Define model constants for cleaner code
MODEL_GEMINI_PRO = "gemini-1.5-pro"
MODEL_GEMINI_FLASH = "gemini-2.0-flash"
MODEL_GPT_4O = "openai/gpt-4o"
MODEL_CLAUDE_SONNET = "anthropic/claude-3-sonnet-20240229"
MODEL_OLLAMA_MISTRAL = "ollama/mistral"
MODEL_OLLAMA_GEMMA3 = "ollama/gemma3"

# Model selection - change this to switch between models
DEFAULT_MODEL = MODEL_GEMINI_FLASH  # or MODEL_GEMINI_PRO, MODEL_GPT_4O, etc.

def get_model_config(model_name=None):
    """
    Get model configuration based on model name.
    Returns appropriate LLM configuration for the specified model.
    """
    if model_name is None:
        model_name = DEFAULT_MODEL
    
    # Conditional model configuration
    if "gemini" in model_name.lower():
        # Use Gemini model directly (no LiteLlm wrapper needed)
        print(f"Using Gemini model directly: {model_name}")
        return model_name
    else:
        # Use LiteLLM for other models (Ollama, OpenAI, etc.)
        api_base = "http://localhost:11434" if "ollama" in model_name.lower() else None
        
        # Determine API key based on model type
        if "gemini" in model_name.lower():
            api_key = os.environ.get("GOOGLE_API_KEY")
        elif "openai" in model_name.lower() or "gpt" in model_name.lower():
            api_key = os.environ.get("OPENAI_API_KEY")
        elif "anthropic" in model_name.lower() or "claude" in model_name.lower():
            api_key = os.environ.get("ANTHROPIC_API_KEY")
        else:
            api_key = None
        
        print(f"Using LiteLLM wrapper for: {model_name}")
        
        # Return configuration dict for LiteLLM
        return {
            "model": model_name,
            "api_base": api_base,
            "api_key": api_key
        }

def get_available_models():
    """
    Get list of available models with descriptions.
    """
    return {
        MODEL_GEMINI_PRO: "Google Gemini 1.5 Pro - High performance model",
        MODEL_GEMINI_FLASH: "Google Gemini 2.0 Flash - Fast and efficient model",
        MODEL_GPT_4O: "OpenAI GPT-4o - Latest OpenAI model",
        MODEL_CLAUDE_SONNET: "Anthropic Claude 3.5 Sonnet - Advanced reasoning",
        MODEL_OLLAMA_MISTRAL: "Ollama Mistral - Local open source model",
        MODEL_OLLAMA_GEMMA3: "Ollama Gemma 3 - Google's local model"
    }

def print_model_info():
    """
    Print information about available models and current selection.
    """
    print("=== GNU Medical System - Model Configuration ===")
    print(f"Current default model: {DEFAULT_MODEL}")
    print("\nAvailable models:")
    
    models = get_available_models()
    for model_id, description in models.items():
        status = " (DEFAULT)" if model_id == DEFAULT_MODEL else ""
        print(f"- {model_id}{status}")
        print(f"  {description}")
    
    print("\nTo change the model, update DEFAULT_MODEL in config.py")
    print("or pass model_name parameter to get_model_config()")

if __name__ == "__main__":
    print_model_info() 