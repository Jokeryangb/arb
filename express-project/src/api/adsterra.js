const request = require('../utils/request');

const BASE_URL = 'https://api3.adsterratools.com/publisher/stats.json';
// const TOKEN = 'fb6acab5fa2e0577f783cb6a9dcf0637';
const TOKEN = '600347636c2999d61620116ab0468247';


function formatDate(date) {
    // 格式化为 yyyy-MM-dd
    const pad = n => n < 10 ? '0' + n : n;
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

module.exports = {
    /**
     * 获取 Adsterra 统计数据
     * @param {Object} params - 查询参数
     * @returns {Promise<Object>}
     */
    async getStats(params = {}) {
        const now = new Date();
        const sevenDaysAgo = new Date(now);
        sevenDaysAgo.setDate(now.getDate() - 6); // 包含今天，共7天

        const {
            group_by = 'placement_sub_id',
            start_date = formatDate(sevenDaysAgo),
            finish_date = formatDate(now),
            ...rest
        } = params;

        const requestParams = {
            group_by,
            start_date,
            finish_date,
            ...rest
        };

        return await request({
            method: 'GET',
            url: BASE_URL,
            headers: {
                'X-API-Key': TOKEN
            },
            params: requestParams
        });
    }
};