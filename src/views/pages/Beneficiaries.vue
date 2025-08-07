<script setup>
import { useBeneficiariesStore } from '@/stores/beneficiaries.store.js';
import { storeToRefs } from 'pinia';
import { useToast } from 'primevue/usetoast';
import { computed, onMounted, ref } from 'vue';

const beneficiariesStore = useBeneficiariesStore();
const toast = useToast();

const { beneficiaries, loading, error, currentPage, perPage, totalItems, totalPages, hasNextPage, hasPreviousPage, isEmpty } = storeToRefs(beneficiariesStore);

const dt = ref();
const search = ref('');

const rowsPerPageOptions = ref([50, 100, 250, 500, 750, 1000]);

const currentPageReportTemplate = computed(() => `Showing ${(currentPage.value - 1) * perPage.value + 1} to ${Math.min(currentPage.value * perPage.value, totalItems.value)} of ${totalItems.value} beneficiaries`);

onMounted(async () => {
    await loadBeneficiaries();
});

async function loadBeneficiaries() {
    try {
        await beneficiariesStore.fetchBeneficiaries(currentPage.value, perPage.value);
        if (error.value) {
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: error,
                life: 5000
            });
        }
    } catch (err) {
        console.error('Failed to load beneficiaries:', err);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to load beneficiaries',
            life: 5000
        });
    }
}

async function onRowsPerPageChange(event) {
    await beneficiariesStore.changePerPage(event.rows);
}

function exportCSV() {
    dt.value.exportCSV();
}

function getStatusSeverity(status) {
    switch (status) {
        case 'Accepted':
            return 'success';
        case 'Pending':
            return 'warn';
        case 'Rejected':
            return 'danger';
        default:
            return 'info';
    }
}

async function refreshData() {
    search.value = '';
    await beneficiariesStore.refreshBeneficiaries();
    toast.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Data refreshed',
        life: 3000
    });
}

async function loadBeneficiariesByCode() {
    await beneficiariesStore.fetchBeneficiariesByCode(search.value);
}
</script>

<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="Refresh" icon="pi pi-refresh" severity="secondary" :loading="loading" @click="refreshData" />
                </template>

                <template #end>
                    <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template>
            </Toolbar>

            <Message v-if="error" severity="error" class="mb-4">
                {{ error }}
                <Button icon="pi pi-times" text @click="beneficiariesStore.clearError()" class="ml-2" />
            </Message>

            <DataTable ref="dt" :value="beneficiaries" dataKey="id" :paginator="false" :loading="loading" stripedRows showGridlines>
                <template #header>
                    <div class="flex gap-2 items-center justify-between">
                        <h4 class="m-0">Beneficiaries</h4>
                        <IconField class="w-[200px] md:w-[300px]">
                            <InputIcon class="pi pi-search" />
                            <InputText v-model="search" fluid placeholder="Search by KAYAS code..." @keyup.enter="loadBeneficiariesByCode" />
                            <InputIcon v-if="!!search?.length" class="pi pi-times cursor-pointer" @click="refreshData()" />
                        </IconField>
                    </div>
                </template>

                <template #empty>
                    <div class="flex flex-col items-center justify-center h-full">
                        <div class="text-2xl font-medium">No beneficiaries found</div>
                        <div class="text-muted-color">Please try again with a different search</div>
                    </div>
                </template>

                <Column field="code" header="Code" style="min-width: 50%">
                    <template #body="slotProps">
                        <span>{{ slotProps.data.code }}</span>
                    </template>
                </Column>
                <Column field="dypaId" header="DYPA ID" style="min-width: 25%">
                    <template #body="slotProps">
                        <span>{{ slotProps.data.dypaId }}</span>
                    </template>
                </Column>
                <Column field="acceptanceStatus" header="Status" style="min-width: 25%">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.acceptanceStatus" :severity="getStatusSeverity(slotProps.data.acceptanceStatus)" />
                    </template>
                </Column>
            </DataTable>

            <div class="flex md:flex-row flex-col gap-4 items-center justify-between mt-4 p-4 border-t" v-if="!isEmpty">
                <div class="flex items-center gap-4">
                    <span>
                        {{ currentPageReportTemplate }}
                    </span>
                    <Select v-model="perPage" :options="rowsPerPageOptions" @change="onRowsPerPageChange({ rows: perPage })" />
                    <span>per page</span>
                </div>

                <div class="flex items-center gap-2">
                    <Button
                        icon="pi pi-angle-double-left"
                        severity="secondary"
                        :disabled="currentPage === 1 || loading"
                        @click="
                            () => {
                                beneficiariesStore.goToPage(1);
                            }
                        "
                    />
                    <Button
                        icon="pi pi-angle-left"
                        severity="secondary"
                        :disabled="!hasPreviousPage || loading"
                        @click="
                            () => {
                                beneficiariesStore.previousPage();
                            }
                        "
                    />
                    <span class="px-4 text-sm"> Page {{ currentPage }} of {{ totalPages }} </span>
                    <Button
                        icon="pi pi-angle-right"
                        severity="secondary"
                        :disabled="!hasNextPage || loading"
                        @click="
                            () => {
                                beneficiariesStore.nextPage();
                            }
                        "
                    />
                    <Button
                        icon="pi pi-angle-double-right"
                        severity="secondary"
                        :disabled="currentPage === totalPages || loading"
                        @click="
                            () => {
                                beneficiariesStore.goToPage(totalPages);
                            }
                        "
                    />
                </div>
            </div>
        </div>
    </div>
</template>
