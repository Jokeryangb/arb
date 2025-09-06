const express = require('express');
const propellerads = require('../api/propellerads');
const adsterra = require('../api/adsterra');
const path = require('path');

function setRoutes(app) {
    const router = express.Router();

    // 示例首页
    router.get('/', (req, res) => {
        res.json({ message: 'API is running.' });
    });

    // 支持前端请求广告活动列表
    router.get('/api/propellerads/campaigns', async (req, res) => {
        try {
            // 支持 id 参数为逗号分隔字符串或数组
            let ids = req.query.id;
            if (typeof ids === 'string') {
                ids = ids.split(',').map(id => id.trim());
            }
            if (!Array.isArray(ids)) ids = [];
            const data = await propellerads.getCampaigns(ids);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // 支持前端POST请求广告活动列表
    router.post('/api/propellerads/campaigns', async (req, res) => {
        try {
            const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
            const data = await propellerads.getCampaigns(ids);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // 获取单个 campaign 详情
    router.get('/api/propellerads/campaign/:id', async (req, res) => {
        try {
            const campaignId = req.params.id;
            const data = await propellerads.getCampaignInfo(campaignId);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // 批量获取 campaign 详情（前端只用 POST）
    router.post('/api/propellerads/campaigns/info', async (req, res) => {
        try {
            const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
            // 并发请求所有 campaign 详情
            const promises = ids.map(id =>
                propellerads.getCampaignInfo(id)
                    .catch(e => ({ id, error: e.message }))
            );
            const results = await Promise.all(promises);
            res.json(results);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // 获取广告活动统计数据
    router.post('/api/propellerads/statistics', async (req, res) => {
        try {
            const params = req.body;
            const data = await propellerads.getStatistics(params);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // 获取 Adsterra 统计数据
    router.get('/api/adsterra/stats', async (req, res) => {
        try {
            const data = await adsterra.getStats();
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    app.use('/', router);

    // 静态文件服务，假设 index.html 放在 src/public
    app.use(express.static(path.join(__dirname, 'public')));
}

module.exports = { setRoutes };