const Project = require('../models/Project');
const Task = require('../models/Task');

const findAuthorizedProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    return null;
  }

  if (project.owner.toString() !== userId.toString()) {
    return 'forbidden';
  }

  return project;
};

const getTasks = async (req, res) => {
  const project = await findAuthorizedProject(req.params.projectId, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  const tasks = await Task.find({ project: project._id }).sort({ order: 1, createdAt: -1 }).lean();
  res.status(200).json({ tasks, columns: project.columns });
};

const createTask = async (req, res) => {
  const project = await findAuthorizedProject(req.params.projectId, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  const { title, description, status, dueDate, order } = req.body;
  const targetStatus = status && project.isValidStatus(status) ? status : project.columns[0];

  if (status && !project.isValidStatus(status)) {
    res.status(400);
    throw new Error('Status is not valid for this project');
  }

  const nextOrder =
    typeof order === 'number'
      ? order
      : await Task.countDocuments({ project: project._id, status: targetStatus });

  const task = await Task.create({
    project: project._id,
    title,
    description,
    status: targetStatus,
    dueDate,
    order: nextOrder,
  });

  res.status(201).json(task);
};

const updateTask = async (req, res) => {
  const project = await findAuthorizedProject(req.params.projectId, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  const task = await Task.findOne({ _id: req.params.taskId, project: project._id });
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  const { title, description, status, dueDate, order } = req.body;

  if (title !== undefined) {
    task.title = title;
  }

  if (description !== undefined) {
    task.description = description;
  }

  if (status !== undefined) {
    if (!project.isValidStatus(status)) {
      res.status(400);
      throw new Error('Status is not valid for this project');
    }
    task.status = status;
  }

  if (dueDate !== undefined) {
    task.dueDate = dueDate;
  }

  if (order !== undefined) {
    task.order = order;
  }

  await task.save();

  res.status(200).json(task);
};

const deleteTask = async (req, res) => {
  const project = await findAuthorizedProject(req.params.projectId, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  const task = await Task.findOne({ _id: req.params.taskId, project: project._id });
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  await task.deleteOne();

  res.status(200).json({ message: 'Task deleted successfully' });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
