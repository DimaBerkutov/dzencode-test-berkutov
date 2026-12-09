/**
 * @jest-environment node
 */
import { DELETE, GET } from './route';

function createContext(id: string) {
  return { params: Promise.resolve({ id }) };
}

const request = new Request('http://localhost/api/orders');

describe('/api/orders/:id', () => {
  it('returns one order', async () => {
    const response = await GET(request, createContext('1'));

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ id: 1 });
  });

  it('returns 400 for an invalid id and 404 for an unknown one', async () => {
    expect((await GET(request, createContext('abc'))).status).toBe(400);
    expect((await GET(request, createContext('999'))).status).toBe(404);
  });

  it('deletes an order once', async () => {
    expect((await DELETE(request, createContext('2'))).status).toBe(204);
    expect((await DELETE(request, createContext('2'))).status).toBe(404);
    expect((await GET(request, createContext('2'))).status).toBe(404);
  });
});
