const mongoose = require('mongoose');

const DEFAULT_COLUMNS = ['To Do', 'Doing', 'Done'];

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    columns: {
      type: [String],
      default: DEFAULT_COLUMNS,
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: 'At least one column is required',
      },
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.methods.isValidStatus = function isValidStatus(status) {
  return this.columns.includes(status);
};

module.exports = mongoose.model('Project', projectSchema);
module.exports.DEFAULT_COLUMNS = DEFAULT_COLUMNS;
