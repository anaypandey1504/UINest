const express = require('express');
const router = express.Router();

// Mock GitHub deployment for development
const mockGitHubDeploy = async (customizationData) => {
  const { appName, description } = customizationData;
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Generate mock repository URL
  const repoName = appName.toLowerCase().replace(/\s+/g, '-');
  const mockRepoUrl = `https://github.com/uinest/${repoName}`;
  const mockDeployUrl = `https://${repoName}.vercel.app`;
  
  return {
    success: true,
    repository: {
      name: repoName,
      full_name: `uinest/${repoName}`,
      html_url: mockRepoUrl,
      clone_url: `https://github.com/uinest/${repoName}.git`,
      description: description || `${appName} - Generated with UINest`
    },
    deployment: {
      url: mockDeployUrl,
      status: 'success',
      environment: 'production'
    }
  };
};

// POST /api/deploy-github - Deploy template to GitHub (mocked for development)
router.post('/', async (req, res) => {
  try {
    const { templateId, customizationData } = req.body;

    if (!templateId || !customizationData) {
      return res.status(400).json({
        success: false,
        error: 'Template ID and customization data are required'
      });
    }

    // Validate customization data
    if (!customizationData.appName) {
      return res.status(400).json({
        success: false,
        error: 'App name is required'
      });
    }

    console.log(`🚀 Starting deployment for template: ${templateId}`);
    console.log(`📝 Customization data:`, customizationData);

    // Mock the deployment process
    const result = await mockGitHubDeploy(customizationData);

    console.log(`✅ Deployment completed for: ${customizationData.appName}`);
    console.log(`🔗 Repository: ${result.repository.html_url}`);
    console.log(`🌐 Live URL: ${result.deployment.url}`);

    res.json({
      success: true,
      message: 'Template deployed successfully!',
      data: result,
      note: 'This is a mock deployment for development. In production, this would create a real GitHub repository.'
    });

  } catch (error) {
    console.error('Error deploying template:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to deploy template'
    });
  }
});

module.exports = router;

