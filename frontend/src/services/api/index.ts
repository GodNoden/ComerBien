// frontend/src/services/api/index.ts
const API_BASE_URL = 'http://localhost:8081/api';

// Cliente HTTP con autenticación
export const api = {
    async get(url: string, config?: { headers?: any; }) {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...config?.headers,
        };

        const response = await fetch(`${API_BASE_URL}${url}`, {
            method: 'GET',
            headers,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ API Error ${response.status}:`, errorText);
            throw new Error(errorText || 'Request failed');
        }

        return response.json();
    },

    async post(url: string, data: any, config?: { headers?: any; }) {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...config?.headers,
        };

        const response = await fetch(`${API_BASE_URL}${url}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data),
        });

        console.log(`📡 POST Response status: ${response.status} for ${url}`);

        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Request failed');
            } catch (jsonError) {
                const errorText = await response.text();
                throw new Error(errorText || 'Request failed');
            }
        }

        if (response.status === 200 || response.status === 201) {
            try {
                return await response.json();
            } catch (error) {
                return { success: true, message: 'Operation completed successfully' };
            }
        }

        return response.json();
    },

    async put(url: string, data: any, config?: { headers?: any; }) {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...config?.headers,
        };

        const response = await fetch(`${API_BASE_URL}${url}`, {
            method: 'PUT',
            headers,
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Request failed');
        }

        if (response.status === 200 || response.status === 204) {
            try {
                return await response.json();
            } catch (error) {
                return { success: true, message: 'Update completed successfully' };
            }
        }

        return response.json();
    },

    async delete(url: string, config?: { headers?: any; }) {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...config?.headers,
        };

        const response = await fetch(`${API_BASE_URL}${url}`, {
            method: 'DELETE',
            headers,
        });

        console.log(`📡 DELETE Response status: ${response.status} for ${url}`);

        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Request failed');
            } catch (jsonError) {
                const errorText = await response.text();
                throw new Error(errorText || 'Request failed');
            }
        }

        if (response.status === 200 || response.status === 204) {
            try {
                return await response.json();
            } catch (error) {
                return { success: true, message: 'Delete completed successfully' };
            }
        }

        return response.json();
    },
};

// También exportamos el cliente original por si acaso
export { api as default };