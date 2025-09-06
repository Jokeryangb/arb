const request = require('../utils/request');

const BASE_URL = 'https://ssp-api.propellerads.com/v5';
const TOKEN = '97f1899e63a65cd025c3e7c1098e1c1f468ae23b799a928d';

module.exports = {
    /**
     * 获取广告活动列表
     * @param {Array} ids - 活动ID数组
     * @returns {Promise<Object>}
     */
    async getCampaigns(ids = []) {
        const params = ids.length ? { id: ids } : {};
        return await request({
            method: 'GET',
            url: `${BASE_URL}/adv/campaigns`,
            headers: {
                'Authorization': `Bearer ${TOKEN}`
            },
            params
        });
    },

    /**
     * 获取单个广告活动详情
     * @param {string} campaignId - 活动ID
     * @returns {Promise<Object>}
     */
    async getCampaignInfo(campaignId) {
        const start = Date.now();
        try {
            const result = await request({
                method: 'GET',
                url: `${BASE_URL}/adv/campaigns/${campaignId}`,
                headers: {
                    'Authorization': `Bearer ${TOKEN}`
                }
            });
            const duration = Date.now() - start;
            return { ...result, responseTimeMs: duration };
        } catch (error) {
            const duration = Date.now() - start;
            return { id: campaignId, error: error.message, responseTimeMs: duration };
        }
    },

    /**
     * 获取广告活动统计数据
     * @param {Object} params - 查询参数
     * @param {Array} params.group_by - 分组字段
     * @param {string} params.day_from - 起始日期
     * @param {string} params.day_to - 结束日期
     * @param {string} params.campaign_id - 活动ID
     * @param {string} params.order_by - 排序字段
     * @param {string} params.order_dest - 排序方向
     * @returns {Promise<Object>}
     */
    async getStatistics({ group_by = ['zone_id'], day_from, day_to, campaign_id = [], order_by = 'spent', order_dest = 'desc' }) {
        const now = new Date();
        const sevenDaysAgo = new Date(now);
        sevenDaysAgo.setDate(now.getDate() - 6); // 包含今天，共7天

        // 默认时间范围
        day_from = day_from || `${sevenDaysAgo.getFullYear()}-${(sevenDaysAgo.getMonth()+1).toString().padStart(2, '0')}-${sevenDaysAgo.getDate().toString().padStart(2, '0')} 00:00:00`;
        day_to = day_to || `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} 23:59:59`;

        return await request({
            method: 'POST',
            url: `${BASE_URL}/adv/statistics`,
            headers: {
                'Authorization': `Bearer ${TOKEN}`,
                'Content-Type': 'application/json'
            },
            data: {
                group_by,
                day_from,
                day_to,
                campaign_id: Array.isArray(campaign_id) ? campaign_id : [campaign_id],
                order_by,
                order_dest
            }
        });
    }
};