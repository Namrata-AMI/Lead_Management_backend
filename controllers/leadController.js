import Lead from "../models/lead.js";  // ✅ use import instead of require

export const create = async (req, res) => {
    try {
        const lead = new Lead(req.body);
        await lead.save();
        res.status(201).json(lead);
    } catch (e) {
        res.status(400).json({ e: e.message });
    }
};

export const get = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        res.json(leads);
    } catch (er) {
        res.status(400).json({ er: er.message });
    }
};
