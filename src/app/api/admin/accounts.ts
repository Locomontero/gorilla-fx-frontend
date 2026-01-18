import { api } from "../../Axios";

export const receivePayment = (data: {
    accountId: string;
    originAmount: number;
    originCurrency: string;
    exchangeRate: number;
    partner: string;
}) => api.post(`/payments/in`, data);

export const getAccountById = (accountId: string) =>
    api.get(`/accounts/${accountId}`);
