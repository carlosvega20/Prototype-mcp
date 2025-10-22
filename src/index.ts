#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { mockFields, mockGames, mockPlayers } from './data/mockData.js';

const server = new Server(
  {
    name: 'pickleball-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'search_fields',
        description: 'Search for pickleball fields/courts by city, state, or name. Returns a list of available fields with details.',
        inputSchema: {
          type: 'object',
          properties: {
            city: {
              type: 'string',
              description: 'City to search for fields',
            },
            state: {
              type: 'string',
              description: 'State to search for fields',
            },
            indoor: {
              type: 'boolean',
              description: 'Filter by indoor/outdoor courts',
            },
          },
        },
      },
      {
        name: 'search_games',
        description: 'Search for available pickleball games by date, skill level, or field. Returns games with current availability.',
        inputSchema: {
          type: 'object',
          properties: {
            date: {
              type: 'string',
              description: 'Date to search for games (YYYY-MM-DD)',
            },
            skillLevel: {
              type: 'string',
              enum: ['beginner', 'intermediate', 'advanced', 'open'],
              description: 'Skill level filter',
            },
            fieldId: {
              type: 'string',
              description: 'Specific field ID to search games for',
            },
            status: {
              type: 'string',
              enum: ['open', 'full', 'cancelled', 'completed'],
              description: 'Game status filter',
            },
          },
        },
      },
      {
        name: 'get_field_details',
        description: 'Get detailed information about a specific pickleball field including amenities, surface type, and ratings.',
        inputSchema: {
          type: 'object',
          properties: {
            fieldId: {
              type: 'string',
              description: 'The ID of the field to get details for',
            },
          },
          required: ['fieldId'],
        },
      },
      {
        name: 'get_game_details',
        description: 'Get detailed information about a specific pickleball game including participants, time, and availability.',
        inputSchema: {
          type: 'object',
          properties: {
            gameId: {
              type: 'string',
              description: 'The ID of the game to get details for',
            },
          },
          required: ['gameId'],
        },
      },
      {
        name: 'find_players',
        description: 'Find players by skill level or name to connect with for games.',
        inputSchema: {
          type: 'object',
          properties: {
            skillLevel: {
              type: 'string',
              enum: ['beginner', 'intermediate', 'advanced'],
              description: 'Filter players by skill level',
            },
            name: {
              type: 'string',
              description: 'Search players by name',
            },
          },
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case 'search_fields': {
      let results = [...mockFields];

      if (args?.city) {
        results = results.filter((field) =>
          field.city.toLowerCase().includes((args.city as string).toLowerCase())
        );
      }

      if (args?.state) {
        results = results.filter((field) =>
          field.state.toLowerCase() === (args.state as string).toLowerCase()
        );
      }

      if (args?.indoor !== undefined) {
        results = results.filter((field) => field.indoor === args.indoor);
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(results, null, 2),
          },
        ],
      };
    }

    case 'search_games': {
      let results = [...mockGames];

      if (args?.date) {
        results = results.filter((game) => game.date === args.date);
      }

      if (args?.skillLevel) {
        results = results.filter((game) => game.skillLevel === args.skillLevel);
      }

      if (args?.fieldId) {
        results = results.filter((game) => game.fieldId === args.fieldId);
      }

      if (args?.status) {
        results = results.filter((game) => game.status === args.status);
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(results, null, 2),
          },
        ],
      };
    }

    case 'get_field_details': {
      const field = mockFields.find((f) => f.id === args?.fieldId);

      if (!field) {
        return {
          content: [
            {
              type: 'text',
              text: `Field with ID "${args?.fieldId}" not found`,
            },
          ],
          isError: true,
        };
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(field, null, 2),
          },
        ],
      };
    }

    case 'get_game_details': {
      const game = mockGames.find((g) => g.id === args?.gameId);

      if (!game) {
        return {
          content: [
            {
              type: 'text',
              text: `Game with ID "${args?.gameId}" not found`,
            },
          ],
          isError: true,
        };
      }

      const field = mockFields.find((f) => f.id === game.fieldId);

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ game, field }, null, 2),
          },
        ],
      };
    }

    case 'find_players': {
      let results = [...mockPlayers];

      if (args?.skillLevel) {
        results = results.filter((player) => player.skillLevel === args.skillLevel);
      }

      if (args?.name) {
        results = results.filter((player) =>
          player.name.toLowerCase().includes((args.name as string).toLowerCase())
        );
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(results, null, 2),
          },
        ],
      };
    }

    default:
      return {
        content: [
          {
            type: 'text',
            text: `Unknown tool: ${name}`,
          },
        ],
        isError: true,
      };
  }
});

// List available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: 'pickleball://fields',
        name: 'All Pickleball Fields',
        description: 'Complete list of all pickleball fields/courts',
        mimeType: 'application/json',
      },
      {
        uri: 'pickleball://games',
        name: 'All Pickleball Games',
        description: 'Complete list of all pickleball games',
        mimeType: 'application/json',
      },
      {
        uri: 'pickleball://players',
        name: 'All Players',
        description: 'Complete list of all registered players',
        mimeType: 'application/json',
      },
    ],
  };
});

// Handle resource reads
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  switch (uri) {
    case 'pickleball://fields':
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(mockFields, null, 2),
          },
        ],
      };

    case 'pickleball://games':
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(mockGames, null, 2),
          },
        ],
      };

    case 'pickleball://players':
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(mockPlayers, null, 2),
          },
        ],
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Pickleball MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
