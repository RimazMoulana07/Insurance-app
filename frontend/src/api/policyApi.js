import api from './axios';

export const getPolicies = async () => {
    const response = await api.get('/policies');
    return response.data;
};

export const createPolicy = async (policyData) => {
    const response = await api.post('/policies', policyData);
    return response.data;
};
