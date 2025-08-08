const express = require('express');
const router = express.Router();

// Static template data
const templates = [
  {
    id: 'blog-template',
    name: 'Blog Template',
    description: 'A modern blog template with clean design and responsive layout',
    category: 'Blog',
    tags: ['blog', 'content', 'responsive'],
    demoUrl: 'https://blog-demo.uinest.com',
    githubUrl: 'https://github.com/uinest/blog-template',
    imageUrl: '/template-blog.jpg',
    features: [
      'Responsive design',
      'Dark/Light mode',
      'SEO optimized',
      'Fast loading',
      'Mobile friendly'
    ],
    customizationOptions: {
      appName: {
        type: 'text',
        label: 'App Name',
        placeholder: 'My Awesome Blog',
        required: true
      },
      theme: {
        type: 'select',
        label: 'Theme',
        options: ['light', 'dark', 'auto'],
        default: 'auto'
      },
      primaryColor: {
        type: 'color',
        label: 'Primary Color',
        default: '#3b82f6'
      },
      description: {
        type: 'textarea',
        label: 'Description',
        placeholder: 'A brief description of your blog'
      }
    }
  },
  {
    id: 'dashboard-template',
    name: 'Dashboard Template',
    description: 'Professional dashboard with charts, analytics, and user management',
    category: 'Dashboard',
    tags: ['dashboard', 'analytics', 'admin'],
    demoUrl: 'https://dashboard-demo.uinest.com',
    githubUrl: 'https://github.com/uinest/dashboard-template',
    imageUrl: '/template-dashboard.jpg',
    features: [
      'Interactive charts',
      'User management',
      'Real-time data',
      'Responsive design',
      'Dark theme'
    ],
    customizationOptions: {
      appName: {
        type: 'text',
        label: 'App Name',
        placeholder: 'My Dashboard',
        required: true
      },
      theme: {
        type: 'select',
        label: 'Theme',
        options: ['light', 'dark'],
        default: 'dark'
      },
      primaryColor: {
        type: 'color',
        label: 'Primary Color',
        default: '#6366f1'
      },
      features: {
        type: 'multiselect',
        label: 'Features',
        options: ['analytics', 'users', 'settings', 'notifications'],
        default: ['analytics', 'users']
      }
    }
  },
  {
    id: 'crm-template',
    name: 'CRM Template',
    description: 'Customer relationship management system with contact and deal tracking',
    category: 'Business',
    tags: ['crm', 'business', 'contacts'],
    demoUrl: 'https://crm-demo.uinest.com',
    githubUrl: 'https://github.com/uinest/crm-template',
    imageUrl: '/template-crm.jpg',
    features: [
      'Contact management',
      'Deal tracking',
      'Task management',
      'Email integration',
      'Reporting'
    ],
    customizationOptions: {
      appName: {
        type: 'text',
        label: 'App Name',
        placeholder: 'My CRM',
        required: true
      },
      theme: {
        type: 'select',
        label: 'Theme',
        options: ['light', 'dark'],
        default: 'light'
      },
      primaryColor: {
        type: 'color',
        label: 'Primary Color',
        default: '#10b981'
      },
      modules: {
        type: 'multiselect',
        label: 'Modules',
        options: ['contacts', 'deals', 'tasks', 'reports'],
        default: ['contacts', 'deals']
      }
    }
  }
];

// GET /api/templates - Get all templates
router.get('/', (req, res) => {
  try {
    const { category, search, tags } = req.query;
    let filteredTemplates = [...templates];

    // Filter by category
    if (category) {
      filteredTemplates = filteredTemplates.filter(
        template => template.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filteredTemplates = filteredTemplates.filter(
        template =>
          template.name.toLowerCase().includes(searchLower) ||
          template.description.toLowerCase().includes(searchLower) ||
          template.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Filter by tags
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
      filteredTemplates = filteredTemplates.filter(
        template => template.tags.some(tag => tagArray.includes(tag.toLowerCase()))
      );
    }

    res.json({
      success: true,
      data: filteredTemplates,
      total: filteredTemplates.length,
      filters: { category, search, tags }
    });
  } catch (error) {
    console.error('Error fetching templates:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch templates'
    });
  }
});

// GET /api/templates/:id - Get specific template
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const template = templates.find(t => t.id === id);

    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Template not found'
      });
    }

    res.json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('Error fetching template:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch template'
    });
  }
});

// GET /api/templates/categories - Get all categories
router.get('/categories', (req, res) => {
  try {
    const categories = [...new Set(templates.map(t => t.category))];
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

module.exports = router;

