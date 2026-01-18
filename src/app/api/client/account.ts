import api from "../../axios";

export const getAccount = (accountId: string) =>
    api.get(`/accounts/${accountId}`);

export const getBalance = (accountId: string) =>
    api.get(`/accounts/${accountId}/balance`);

export const getTransactions = (accountId: string) =>
    api.get(`/accounts/${accountId}/transactions`);
