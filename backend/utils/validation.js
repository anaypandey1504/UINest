// Validation utilities for UINest backend

/**
 * Validate customization data
 * @param {Object} data - Customization data
 * @returns {Object} Validation result
 */
const validateCustomizationData = (data) => {
  const errors = [];

  if (!data.appName || typeof data.appName !== 'string' || data.appName.trim().length === 0) {
    errors.push('App name is required and must be a non-empty string');
  }

  if (data.appName && data.appName.length > 50) {
    errors.push('App name must be less than 50 characters');
  }

  if (data.theme && !['light', 'dark', 'auto'].includes(data.theme)) {
    errors.push('Theme must be one of: light, dark, auto');
  }

  if (data.primaryColor && !/^#[0-9A-F]{6}$/i.test(data.primaryColor)) {
    errors.push('Primary color must be a valid hex color (e.g., #3b82f6)');
  }

  if (data.description && data.description.length > 500) {
    errors.push('Description must be less than 500 characters');
  }

  if (data.features && !Array.isArray(data.features)) {
    errors.push('Features must be an array');
  }

  if (data.modules && !Array.isArray(data.modules)) {
    errors.push('Modules must be an array');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Sanitize app name for file system use
 * @param {string} appName - Original app name
 * @returns {string} Sanitized app name
 */
const sanitizeAppName = (appName) => {
  return appName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
};

/**
 * Generate slug from app name
 * @param {string} appName - App name
 * @returns {string} Slug
 */
const generateSlug = (appName) => {
  return sanitizeAppName(appName);
};

/**
 * Validate repository name
 * @param {string} repoName - Repository name
 * @returns {Object} Validation result
 */
const validateRepositoryName = (repoName) => {
  const errors = [];

  if (!repoName || typeof repoName !== 'string') {
    errors.push('Repository name is required');
    return { isValid: false, errors };
  }

  if (repoName.length < 1 || repoName.length > 100) {
    errors.push('Repository name must be between 1 and 100 characters');
  }

  if (!/^[a-z0-9-]+$/i.test(repoName)) {
    errors.push('Repository name can only contain letters, numbers, and hyphens');
  }

  if (repoName.startsWith('-') || repoName.endsWith('-')) {
    errors.push('Repository name cannot start or end with a hyphen');
  }

  // Check for reserved names
  const reservedNames = ['www', 'api', 'admin', 'test', 'dev', 'staging'];
  if (reservedNames.includes(repoName.toLowerCase())) {
    errors.push('Repository name cannot be a reserved name');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate template ID
 * @param {string} templateId - Template ID
 * @returns {Object} Validation result
 */
const validateTemplateId = (templateId) => {
  const validTemplates = ['blog-template', 'dashboard-template', 'crm-template'];
  
  if (!templateId || typeof templateId !== 'string') {
    return {
      isValid: false,
      errors: ['Template ID is required']
    };
  }

  if (!validTemplates.includes(templateId)) {
    return {
      isValid: false,
      errors: [`Invalid template ID. Must be one of: ${validTemplates.join(', ')}`]
    };
  }

  return {
    isValid: true,
    errors: []
  };
};

/**
 * Validate color hex code
 * @param {string} color - Color hex code
 * @returns {boolean} Is valid
 */
const isValidHexColor = (color) => {
  return /^#[0-9A-F]{6}$/i.test(color);
};

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} Is valid
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

module.exports = {
  validateCustomizationData,
  sanitizeAppName,
  generateSlug,
  validateRepositoryName,
  validateTemplateId,
  isValidHexColor,
  isValidEmail
};

