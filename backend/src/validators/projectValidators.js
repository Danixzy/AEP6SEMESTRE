const { body, param } = require('express-validator');

const projectIdParamValidation = [param('id').isMongoId().withMessage('Invalid project id')];

const createProjectValidation = [
  body('name').trim().notEmpty().withMessage('Project name is required'),
  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description must be a string'),
  body('columns')
    .optional({ nullable: true })
    .isArray({ min: 1 })
    .withMessage('Columns must be an array with at least one value'),
  body('columns.*')
    .optional({ nullable: true })
    .isString()
    .withMessage('Each column must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Column names cannot be empty'),
];

const updateProjectValidation = [
  body('name')
    .optional({ nullable: true })
    .isString()
    .withMessage('Name must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Name cannot be empty'),
  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description must be a string'),
  body('columns')
    .optional({ nullable: true })
    .isArray({ min: 1 })
    .withMessage('Columns must be an array with at least one value'),
  body('columns.*')
    .optional({ nullable: true })
    .isString()
    .withMessage('Each column must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Column names cannot be empty'),
];

module.exports = {
  projectIdParamValidation,
  createProjectValidation,
  updateProjectValidation,
};
