import { Proveedor } from '@/types/proveedor.type';
import api from '@/utils/axiosInstance';

async function graphqlRequest(query: string, variables: Record<string, any> = {}) {
    const response = await api.post('', {
      query,
      variables
    });
       console.log(response);
    if (response.data.errors) {
        throw new Error(response.data.errors.map((err: any) => err.message).join(', '));
    }

    return response.data.data;
}

export const getProveedores = async (page: number, limit: number) => {
    const query = `
      query {
        proveedoresPaginados(page: ${page}, limit: ${limit}) {
            items {
            id
            nombre
            razonSocial
            direccion
          },
          pageInfo {
            hasNextPage
            hasPreviousPage
            totalPages
            currentPage
            totalItems
            itemsPerPage
          }
      }
    }
    `;

    const data = await graphqlRequest(query);
 
    
    return data.proveedoresPaginados;
};

export const agregarProveedor = async (proveedor: Proveedor) => {
    const mutation = `
      mutation ($nombre: String!, $razonSocial: String!, $direccion: String!) {
        agregarProveedor(nombre: $nombre, razonSocial: $razonSocial, direccion: $direccion) {
          id
          nombre
          razonSocial
          direccion
        }
      }
    `;

    const data = await graphqlRequest(mutation, proveedor);

    return data.agregarProveedor;
};

export const editarProveedor = async (id: string, proveedor: { nombre?: string; razonSocial?: string; direccion?: string; }) => {
    const mutation = `
      mutation ($id: ID!, $nombre: String!, $razonSocial: String!, $direccion: String!) {
        editarProveedor(id: $id, nombre: $nombre, razonSocial: $razonSocial, direccion: $direccion) {
          id
          nombre
          razonSocial
          direccion
        }
      }
    `;

    const data = await graphqlRequest(mutation, { id, ...proveedor });
    return data.editarProveedor;
};

export const eliminarProveedor = async (id: string) => {
    const mutation = `
      mutation ($id: ID!) {
        eliminarProveedor(id: $id)
      }
    `;
    const data = await graphqlRequest(mutation, { id });
    return data.eliminarProveedor;
};
