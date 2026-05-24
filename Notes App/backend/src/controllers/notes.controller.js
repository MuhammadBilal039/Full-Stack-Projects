const notesModel = require("../models/notes.model");

const createNotes = async (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(500).json({
      status: false,
      message: "Sorry! All fields are required...",
    });
  }

  const note = await notesModel.create({
    title,
    description,
  });

  res.status(200).json({
    status: true,
    message: "Note Created Successfully!",
    note,
  });
};

const getAllNotes = async (req, res) => {
  const allNotes = await notesModel.find();
  res.status(200).json({
    status: true,
    message: "Notes Fetched Successfully!",
    allNotes,
  });
};

const updateNotes = async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;

  const note = await notesModel.findByIdAndUpdate(
    {
      _id: id,
    },
    {
      title: title,
      description: description,
    },
  );

  res.status(200).json({
    status: true,
    message: "Note updated successfully!",
  });
};

const deletedNote = async (req, res) => {
  const id = req.params.id;

  const deletedNote = await notesModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    status: true,
    message: "Note Deleted successfully!",
    deletedNote,
  });
};

module.exports = {
  createNotes,
  getAllNotes,
  updateNotes,
  deletedNote
};
