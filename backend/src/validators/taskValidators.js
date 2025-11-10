const { body, param } = require('express-validator');

const projectIdParamValidation = [
  param('projectId').isMongoId().withMessage('Invalid project id'),
];

const taskIdParamValidation = [
  param('taskId').isMongoId().withMessage('Invalid task id'),
];

const createTaskValidation = [
  body('title').trim().notEmpty().withMessage('Task title is required'),
  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description must be a string'),
  body('status')
    .optional({ nullable: true })
    .isString()
    .withMessage('Status must be a string'),
  body('order')
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage('Order must be a positive integer'),
  body('dueDate')
    .optional({ nullable: true })
    .isISO8601()
    .withMessage('Due date must be a valid date'),
];

const updateTaskValidation = [
  body('title')
    .optional({ nullable: true })
    .isString()
    .withMessage('Title must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty'),
  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description must be a string'),
  body('status')
    .optional({ nullable: true })
    .isString()
    .withMessage('Status must be a string'),
  body('order')
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage('Order must be a positive integer'),
  body('dueDate')
    .optional({ nullable: true })
    .isISO8601()
    .withMessage('Due date must be a valid date'),
];

module.exports = {
  projectIdParamValidation,
  taskIdParamValidation,
  createTaskValidation,
  updateTaskValidation,
};
