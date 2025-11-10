const express = require('express');

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const {
  projectIdParamValidation,
  taskIdParamValidation,
  createTaskValidation,
  updateTaskValidation,
} = require('../validators/taskValidators');

const router = express.Router();

router.use(authMiddleware);

router.get(
  '/:projectId/tasks',
  projectIdParamValidation,
  validationMiddleware,
  getTasks
);
router.post(
  '/:projectId/tasks',
  [...projectIdParamValidation, ...createTaskValidation],
  validationMiddleware,
  createTask
);
router.patch(
  '/:projectId/tasks/:taskId',
  [...projectIdParamValidation, ...taskIdParamValidation, ...updateTaskValidation],
  validationMiddleware,
  updateTask
);
router.delete(
  '/:projectId/tasks/:taskId',
  [...projectIdParamValidation, ...taskIdParamValidation],
  validationMiddleware,
  deleteTask
);

module.exports = router;
