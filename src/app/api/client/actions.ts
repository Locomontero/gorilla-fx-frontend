import api from "../../axios";

export const transfer = (data: {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
}) => api.post(`/accounts/transfer`, data);

export const sendPayment = (data: {
    accountId: string;
    targetAmount: number;
    targetCurrency: string;
    exchangeRate: number;
    partner: string;
}) => api.post(`/payments/out`, data);

export const convertCurrency = (accountId: string, data: {
    fromCurrency: string;
    toCurrency: string;
    amount: number;
    exchangeRate: number;
}) => api.post(`/accounts/${accountId}/convert`, data);
