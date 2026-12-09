/**
 * @jest-environment node
 */
import { DELETE } from './route';

function createContext(id: string) {
  return { params: Promise.resolve({ id }) };
}

const request = new Request('http://localhost/api/products', { method: 'DELETE' });

describe('/api/products/:id', () => {
  it('deletes a product once', async () => {
    expect((await DELETE(request, createContext('1'))).status).toBe(204);
    expect((await DELETE(request, createContext('1'))).status).toBe(404);
  });

  it('returns 400 for an invalid id', async () => {
    expect((await DELETE(request, createContext('0'))).status).toBe(400);
  });
});
