import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { 
  ListToolsRequestSchema,
  CallToolRequestSchema
} from '@modelcontextprotocol/sdk/types.js';
import { 
  getProjects, 
  getExperience, 
  getSkills, 
  getPersonalInfo, 
  downloadCV, 
  summarizeProject, 
  showCodeSnippet, 
  askRecruiterQuestion,
  toolHandlers 
} from './tools.js';

// Create MCP server
const server = new Server({
  name: 'portfolio-mcp-server',
  version: '1.0.0',
});

// Register all tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      getProjects,
      getExperience,
      getSkills,
      getPersonalInfo,
      downloadCV,
      summarizeProject,
      showCodeSnippet,
      askRecruiterQuestion
    ]
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  try {
    const handler = toolHandlers[name as keyof typeof toolHandlers];
    
    if (!handler) {
      throw new Error(`Tool '${name}' not found`);
    }
    
    const result = await handler(args || {});
    
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }, null, 2)
        }
      ]
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Portfolio MCP server started');
}

main().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
}); 