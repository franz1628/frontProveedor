import api from '@/utils/axiosInstance';

async function graphqlRequest(query: string, variables: Record<string, any> = {}) {
    const response = await api.post('', {
      query,
      variables
    });

    if (response.data.errors) {
        throw new Error(response.data.errors.map((err: any) => err.message).join(', '));
    }

    return response.data.data;
}

export const getVersion = async () => {
    const query = `
      query {
        version {
            version
        }
      }
    `;
    const data = await graphqlRequest(query);
    return data.version;
};
