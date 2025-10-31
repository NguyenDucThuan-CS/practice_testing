// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Mock fetch API for tests
global.fetch = jest.fn();

// In-memory storage for mock API
let mockTodos = [];
let mockFilter = 'all';
let todoIdCounter = 1;

// Reset mock API state
export const resetMockAPI = () => {
  mockTodos = [];
  mockFilter = 'all';
  todoIdCounter = 1;
};

// Setup fetch mock responses
beforeEach(() => {
  fetch.mockImplementation((url, options) => {
    const apiUrl = url.toString();
    const method = options?.method || 'GET';
    
    // GET /todos/filter - get filter
    if (apiUrl.includes('/todos/filter') && method === 'GET') {
      return Promise.resolve({
        ok: true,
        json: async () => ({ filter: mockFilter }),
      });
    }
    
    // GET /todos - fetch all todos
    if (apiUrl.includes('/todos') && !apiUrl.includes('/filter') && !apiUrl.includes('/toggle') && method === 'GET') {
      // Extract ID if present (for single todo fetch, though we don't use it)
      return Promise.resolve({
        ok: true,
        json: async () => [...mockTodos],
      });
    }
    
    // POST /todos - create todo
    if (apiUrl.includes('/todos') && !apiUrl.includes('/filter') && !apiUrl.includes('/toggle') && method === 'POST') {
      const body = JSON.parse(options.body);
      const newTodo = {
        id: (Date.now() + todoIdCounter++).toString(),
        text: body.text,
        completed: false,
      };
      mockTodos.push(newTodo);
      return Promise.resolve({
        ok: true,
        json: async () => newTodo,
      });
    }
    
    // Helper function to extract ID from URL
    const extractId = (url, pattern) => {
      const match = url.match(pattern);
      return match ? match[1].split('/')[0].split('?')[0] : null;
    };
    
    // PATCH /todos/:id/toggle - toggle todo
    if (apiUrl.includes('/todos') && apiUrl.includes('/toggle') && method === 'PATCH') {
      const id = extractId(apiUrl, /\/todos\/([^/]+)\/toggle/);
      const todo = mockTodos.find(t => t.id === id);
      if (!todo) {
        return Promise.resolve({
          ok: false,
          status: 404,
        });
      }
      todo.completed = !todo.completed;
      return Promise.resolve({
        ok: true,
        json: async () => ({ ...todo }),
      });
    }
    
    // PATCH /todos/:id - update todo
    if (apiUrl.includes('/todos') && !apiUrl.includes('/toggle') && !apiUrl.includes('/filter') && method === 'PATCH') {
      const id = extractId(apiUrl, /\/todos\/([^/]+)/);
      const todo = mockTodos.find(t => t.id === id);
      if (!todo) {
        return Promise.resolve({
          ok: false,
          status: 404,
        });
      }
      const body = JSON.parse(options.body);
      if (body.text !== undefined) {
        todo.text = body.text;
      }
      if (body.completed !== undefined) {
        todo.completed = body.completed;
      }
      return Promise.resolve({
        ok: true,
        json: async () => ({ ...todo }),
      });
    }
    
    // DELETE /todos/:id - delete todo
    if (apiUrl.includes('/todos') && !apiUrl.includes('/filter') && !apiUrl.includes('/toggle') && method === 'DELETE') {
      const id = extractId(apiUrl, /\/todos\/([^/]+)/);
      const index = mockTodos.findIndex(t => t.id === id);
      if (index === -1) {
        return Promise.resolve({
          ok: false,
          status: 404,
        });
      }
      mockTodos.splice(index, 1);
      return Promise.resolve({
        ok: true,
        status: 204,
      });
    }
    
    // PUT /todos/filter - set filter
    if (apiUrl.includes('/todos/filter') && method === 'PUT') {
      const body = JSON.parse(options.body);
      mockFilter = body.filter;
      return Promise.resolve({
        ok: true,
        json: async () => ({ filter: mockFilter }),
      });
    }
    
    // Default - not found
    return Promise.resolve({
      ok: false,
      status: 404,
    });
  });
  
  resetMockAPI();
});

afterEach(() => {
  fetch.mockClear();
  resetMockAPI();
});

