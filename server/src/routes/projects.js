import { Router } from 'express';
import { portfolioData } from '../data/content.js';

const router = Router();

// GET /api/projects
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: portfolioData.projects
  });
});

// GET /api/projects/:slug
router.get('/:slug', (req, res) => {
  const project = portfolioData.projects.find(p => p.slug === req.params.slug);
  if (!project) {
    return res.status(404).json({
      success: false,
      error: 'Project not found at current depth sounding'
    });
  }
  res.json({
    success: true,
    data: project
  });
});

export default router;
