import { APIRequestContext, APIResponse } from '@playwright/test';

// Client to interact with Mercado Libre web services
export class MercadoLibreClient {
  // Base URL of the service (single place to change it)
  private readonly baseUrl = 'https://www.mercadolibre.com.ar';

  // Playwright HTTP client, received from the test
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // GET /menu/departments
  async getDepartments(): Promise<APIResponse> {
    const response = await this.request.get(`${this.baseUrl}/menu/departments`);
    return response;
  }
}