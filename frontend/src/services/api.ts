// URL base que cambia entre desarrollo y producción
//const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api';

// const API_BASE_URL =  'http://localhost:8081/api';

// // Cliente HTTP con autenticación
// export const apiClient = {
//   async get(url: string, token?: string) {
//     const headers: HeadersInit = {
//       'Content-Type': 'application/json',
//     };

//     if (token) {
//       headers['Authorization'] = `Bearer ${token}`;
//     }

//     const fullUrl = `${API_BASE_URL}${url}`;

//     console.log(`📡 GET Request to: ${fullUrl}`);

//     const response = await fetch(fullUrl, {
//       method: 'GET',
//       headers,
//       credentials: 'include',
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error(`❌ API Error ${response.status}:`, errorText);
//       throw new Error(errorText || 'Request failed');
//     }

//     return response.json();
//   },

//   async post(url: string, data: any, token?: string) {
//     const headers: HeadersInit = {
//       'Content-Type': 'application/json',
//     };

//     if (token) {
//       headers['Authorization'] = `Bearer ${token}`;
//     }

//     const fullUrl = `${API_BASE_URL}${url}`;

//     console.log(`📡 POST Request to: ${fullUrl}`, data);

//     const response = await fetch(fullUrl, {
//       method: 'POST',
//       headers,
//       body: JSON.stringify(data),
//       credentials: 'include',
//     });

//     console.log(`📡 POST Response status: ${response.status} for ${url}`);

//     if (!response.ok) {
//       try {
//         const errorData = await response.json();
//         throw new Error(errorData.message || `Request failed with status ${response.status}`);
//       } catch (jsonError) {
//         const errorText = await response.text();
//         throw new Error(errorText || `Request failed with status ${response.status}`);
//       }
//     }

//     // Manejar diferentes códigos de estado
//     if (response.status === 200 || response.status === 201) {
//       try {
//         return await response.json();
//       } catch (error) {
//         return { success: true, message: 'Operation completed successfully' };
//       }
//     }

//     return response.json();
//   },
// URL base que cambia entre desarrollo y producción
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Cliente HTTP con autenticación
export const apiClient = {
  async get(url: string, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fullUrl = `${API_BASE_URL}${url}`;

    console.log(`📡 GET Request to: ${fullUrl}`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 segundos

    const response = await fetch(fullUrl, {
      method: 'GET',
      headers,
      credentials: 'include', // Importante para cookies/auth en producción
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ API Error ${response.status}:`, errorText);
      throw new Error(errorText || 'Request failed');
    }

    return response.json();
  },

  async post(url: string, data: any, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fullUrl = `${API_BASE_URL}${url}`;

    console.log(`📡 POST Request to: ${fullUrl}`, data);

    const response = await fetch(fullUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
      credentials: 'include', // Importante para producción
    });

    console.log(`📡 POST Response status: ${response.status} for ${url}`);

    if (!response.ok) {
      try {
        const errorData = await response.json();
        throw new Error(errorData.message || `Request failed with status ${response.status}`);
      } catch (jsonError) {
        const errorText = await response.text();
        throw new Error(errorText || `Request failed with status ${response.status}`);
      }
    }

    // Para respuestas vacías (como DELETE exitoso)
    if (response.status === 200 || response.status === 201) {
      try {
        return await response.json();
      } catch (error) {
        // Si no hay JSON, retornar éxito
        return { success: true, message: 'Operation completed successfully' };
      }
    }

    return response.json();
  },

  async put(url: string, data: any, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fullUrl = `${API_BASE_URL}${url}`;

    const response = await fetch(fullUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
      credentials: 'include',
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

  async delete(url: string, token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fullUrl = `${API_BASE_URL}${url}`;

    console.log(`📡 DELETE Request to: ${fullUrl}`);

    const response = await fetch(fullUrl, {
      method: 'DELETE',
      headers,
      credentials: 'include',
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

  // Nuevo método para upload de archivos
  async upload(url: string, formData: FormData, token?: string) {
    const headers: HeadersInit = {};

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fullUrl = `${API_BASE_URL}${url}`;

    const response = await fetch(fullUrl, {
      method: 'POST',
      headers,
      body: formData,
      credentials: 'include',
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Upload failed');
    }

    return response.json();
  },
};

// Utilidad para debug
export const logApiConfig = () => {
  console.log('🔧 API Configuration:');
  console.log('   Base URL:', API_BASE_URL);
  console.log('   Environment:', import.meta.env.MODE);
  console.log('   VITE_API_URL:', import.meta.env.VITE_API_URL);
};