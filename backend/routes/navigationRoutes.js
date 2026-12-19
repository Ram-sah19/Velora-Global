const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/authMiddleware');
const { readLocalDb, writeLocalDb, getIsConnected } = require('../db');
const SiteSetting = require('../models/SiteSetting');

const DEFAULT_ITEMS = [
  { id: 'home', label: 'Home', enabled: true, order: 1 },
  { id: 'services', label: 'Services', enabled: true, order: 2 },
  { id: 'company', label: 'Company', enabled: true, order: 3 },
  { id: 'internships', label: 'Explore Internships', enabled: true, order: 4 },
  { id: 'life', label: 'Life at Velora Global', enabled: true, order: 5 }
];
const ALLOWED_IDS = new Set(DEFAULT_ITEMS.map(item => item.id));
const DEFAULT_PAGES = [
  { id: 'home', label: 'Home', enabled: true },
  { id: 'services', label: 'Services', enabled: true },
  { id: 'about', label: 'About', enabled: true },
  { id: 'careers', label: 'Careers', enabled: true },
  { id: 'team', label: 'Team', enabled: true },
  { id: 'internships', label: 'Internships', enabled: true },
  { id: 'training', label: 'Training', enabled: true },
  { id: 'life', label: 'Life at Velora Global', enabled: true },
  { id: 'projects', label: 'Projects', enabled: true },
  { id: 'privacy', label: 'Privacy Policy', enabled: true },
  { id: 'terms', label: 'Terms & Conditions', enabled: true }
];
const ALLOWED_PAGE_IDS = new Set(DEFAULT_PAGES.map(page => page.id));

async function readNavigation() {
  try {
    if (getIsConnected()) {
      const setting = await SiteSetting.findOne({ key: 'public_navigation' }).lean();
      if (Array.isArray(setting?.value)) {
        return DEFAULT_ITEMS.map(defaultItem => ({
          ...defaultItem,
          enabled: setting.value.find(item => item.id === defaultItem.id)?.enabled !== false,
          order: DEFAULT_ITEMS.findIndex(item => item.id === defaultItem.id) + 1
        }));
      }
    }
  } catch (err) {}

  const saved = readLocalDb().navigation;
  if (!Array.isArray(saved)) return DEFAULT_ITEMS;
  return DEFAULT_ITEMS.map(defaultItem => ({
    ...defaultItem,
    enabled: saved.find(item => item.id === defaultItem.id)?.enabled !== false,
    order: DEFAULT_ITEMS.findIndex(item => item.id === defaultItem.id) + 1
  }));
}

router.get('/', async (req, res) => {
  const items = await readNavigation();
  let pages = readLocalDb().pageVisibility || DEFAULT_PAGES;
  let collegeCollaborationEnabled = readLocalDb().collegeCollaborationEnabled === true;
  try {
    if (getIsConnected()) {
      const setting = await SiteSetting.findOne({ key: 'public_page_visibility' }).lean();
      if (setting?.value) pages = setting.value;
      const collegeSetting = await SiteSetting.findOne({ key: 'public_college_collaboration' }).lean();
      if (typeof collegeSetting?.value?.enabled === 'boolean') {
        collegeCollaborationEnabled = collegeSetting.value.enabled;
      }
    }
  } catch (err) {}
  res.json({ items, pages, collegeCollaborationEnabled });
});

router.put('/', requireAdmin, async (req, res) => {
  const incoming = Array.isArray(req.body.items) ? req.body.items : null;
  const incomingPages = Array.isArray(req.body.pages) ? req.body.pages : null;
  if (!incoming) return res.status(400).json({ error: 'Navigation items are required.' });
  const incomingCollegeEnabled = typeof req.body.collegeCollaborationEnabled === 'boolean'
    ? req.body.collegeCollaborationEnabled
    : (readLocalDb().collegeCollaborationEnabled === true);

  const items = incoming
    .filter(item => ALLOWED_IDS.has(item.id))
    .map((item, index) => ({
      id: item.id,
      label: DEFAULT_ITEMS.find(defaultItem => defaultItem.id === item.id)?.label || item.label,
      enabled: Boolean(item.enabled),
      order: index + 1
    }));

  if (items.length !== DEFAULT_ITEMS.length) {
    return res.status(400).json({ error: 'Navigation items are incomplete.' });
  }

  const pages = incomingPages
    ? DEFAULT_PAGES.map(defaultPage => ({
        ...defaultPage,
        enabled: incomingPages.find(page => page.id === defaultPage.id)?.enabled !== false
      }))
    : (readLocalDb().pageVisibility || DEFAULT_PAGES);

  const db = readLocalDb();
  db.navigation = items;
  db.pageVisibility = pages;
  db.collegeCollaborationEnabled = incomingCollegeEnabled;
  writeLocalDb(db);

  try {
    if (getIsConnected()) {
      await SiteSetting.findOneAndUpdate(
        { key: 'public_navigation' },
        { key: 'public_navigation', value: items },
        { upsert: true, new: true }
      );
      await SiteSetting.findOneAndUpdate(
        { key: 'public_page_visibility' },
        { key: 'public_page_visibility', value: pages },
        { upsert: true, new: true }
      );
      await SiteSetting.findOneAndUpdate(
        { key: 'public_college_collaboration' },
        { key: 'public_college_collaboration', value: { enabled: incomingCollegeEnabled } },
        { upsert: true, new: true }
      );
    }
  } catch (err) {}

  res.json({ items, pages, collegeCollaborationEnabled: incomingCollegeEnabled });
});

module.exports = router;
