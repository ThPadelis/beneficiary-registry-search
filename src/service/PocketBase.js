import PocketBase from 'pocketbase';

class PocketBaseService {
    constructor() {
        this.pb = new PocketBase('/pocketbase');
    }

    async getBeneficiaries(page = 1, limit = 10, sort = 'dypaId') {
        const beneficiaries = await this.pb.collection('beneficiaries').getList(page, limit, { sort });
        return beneficiaries;
    }

    async getBeneficiariesByCode(code, page = 1, limit = 10, sort = 'dypaId') {
        const beneficiaries = await this.pb.collection('beneficiaries').getList(page, limit, { sort, filter: `code = "${code}"` });
        return beneficiaries;
    }
}

export default new PocketBaseService();
