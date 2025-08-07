<script setup>
import { onMounted, ref } from 'vue';
import { useConsent } from 'vue-gtag';

const showBanner = ref(false);
const showSettings = ref(false);
const { acceptAll, rejectAll, hasConsent } = useConsent();

const acceptCookies = () => {
    acceptAll();
    showBanner.value = false;
    showSettings.value = true;
};

const declineCookies = () => {
    if (hasConsent.value) rejectAll();
    showBanner.value = false;
    showSettings.value = true;
};

const openConsentDialog = () => {
    showBanner.value = true;
};

onMounted(() => {
    if (!hasConsent.value) {
        showBanner.value = true;
        showSettings.value = false;
    } else {
        showSettings.value = true;
    }
});
</script>

<template>
    <div v-if="showBanner" class="fixed bottom-4 right-4 max-w-[500px] bg-primary-800 text-white p-6 rounded-lg shadow-xl z-[1000] border border-slate-700">
        <div class="space-y-4">
            <h3 class="text-lg font-semibold text-white">Analytics Consent</h3>
            <p class="text-sm text-slate-200 leading-relaxed">We use Google Analytics to understand how visitors interact with our site and improve our services. This helps us make the site better for everyone.</p>
            <div class="flex gap-3 pt-2">
                <Button severity="secondary" @click="acceptCookies"> Allow Analytics </Button>
                <Button @click="declineCookies"> No Thanks </Button>
            </div>
        </div>
    </div>

    <div v-if="showSettings && !showBanner" class="fixed bottom-4 right-4 z-[1000]">
        <Button @click="openConsentDialog" severity="secondary" size="small" class="!p-2 !bg-slate-700 hover:!bg-slate-600 !border-slate-600" v-tooltip.left="hasConsent ? 'Analytics: Enabled' : 'Analytics: Disabled'">
            <i class="pi pi-cog text-white"></i>
        </Button>
    </div>
</template>
