import * as dotenv from 'dotenv';
import * as path from 'path';

// Load variables from the .env file at the project root (if it exists).
// If .env is missing, nothing is loaded and the default values below are used.
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

// URL of the application under test (Demo Web Shop)
export const BASE_URL = process.env.BASE_URL ?? 'https://demowebshop.tricentis.com';

// Base URL of the Mercado Libre web services
export const MELI_URL = process.env.MELI_URL ?? 'https://www.mercadolibre.com.ar';
