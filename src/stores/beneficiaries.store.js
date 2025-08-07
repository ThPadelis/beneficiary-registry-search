import PocketBaseService from '@/service/PocketBase.js';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useBeneficiariesStore = defineStore(
    'beneficiaries',
    () => {
        const beneficiaries = ref([]);
        const loading = ref(false);
        const error = ref(null);

        const currentPage = ref(1);
        const perPage = ref(50);
        const totalItems = ref(0);
        const totalPages = ref(0);

        const hasNextPage = computed(() => currentPage.value < totalPages.value);
        const hasPreviousPage = computed(() => currentPage.value > 1);
        const isEmpty = computed(() => beneficiaries.value.length === 0);

        const fetchBeneficiaries = async (page = 1, limit = perPage.value) => {
            loading.value = true;
            error.value = null;

            try {
                const response = await PocketBaseService.getBeneficiaries(page, limit);

                beneficiaries.value = response.items;
                currentPage.value = response.page;
                perPage.value = response.perPage;
                totalItems.value = response.totalItems;
                totalPages.value = response.totalPages;
            } catch (err) {
                error.value = err.message || 'Failed to fetch beneficiaries';
                console.error('Error fetching beneficiaries:', err);
                beneficiaries.value = [];
                resetPagination();
            } finally {
                loading.value = false;
            }
        };

        const fetchBeneficiariesByCode = async (code, page = 1, limit = perPage.value) => {
            loading.value = true;
            error.value = null;

            try {
                const response = await PocketBaseService.getBeneficiariesByCode(code, page, limit);
                beneficiaries.value = response.items;
                currentPage.value = response.page;
                perPage.value = response.perPage;
                totalItems.value = response.totalItems;
                totalPages.value = response.totalPages;
            } catch (err) {
                error.value = err.message || 'Failed to fetch beneficiaries by code';
                console.error('Error fetching beneficiaries by code:', err);
                beneficiaries.value = [];
                resetPagination();
            } finally {
                loading.value = false;
            }
        };

        const goToPage = async (page) => {
            if (page >= 1 && page <= totalPages.value) {
                await fetchBeneficiaries(page, perPage.value);
            }
        };

        const nextPage = async () => {
            if (hasNextPage.value) {
                await fetchBeneficiaries(currentPage.value + 1, perPage.value);
            }
        };

        const previousPage = async () => {
            if (hasPreviousPage.value) {
                await fetchBeneficiaries(currentPage.value - 1, perPage.value);
            }
        };

        const changePerPage = async (newPerPage) => {
            perPage.value = newPerPage;
            await fetchBeneficiaries(1, newPerPage);
        };

        const refreshBeneficiaries = async () => {
            await fetchBeneficiaries(currentPage.value, perPage.value);
        };

        const getBeneficiaryById = (id) => {
            return beneficiaries.value.find((beneficiary) => beneficiary.id === id);
        };

        const clearError = () => {
            error.value = null;
        };

        const resetPagination = () => {
            currentPage.value = 1;
            perPage.value = 50;
            totalItems.value = 0;
            totalPages.value = 0;
        };

        return {
            beneficiaries,
            loading,
            error,
            currentPage,
            perPage,
            totalItems,
            totalPages,

            hasNextPage,
            hasPreviousPage,
            isEmpty,

            fetchBeneficiaries,
            fetchBeneficiariesByCode,
            goToPage,
            nextPage,
            previousPage,
            changePerPage,
            refreshBeneficiaries,
            getBeneficiaryById,
            clearError,
            resetPagination
        };
    },
    {
        persist: true
    }
);
