const express = require("express");
const notesController = require("../controllers/notes.controller");

const router = express.Router();

//  creating notes using POST API
router.post("/create-notes", notesController.createNotes);

//  get all notes using GET API
router.get("/", notesController.getAllNotes);

// update the note using PUT API
router.put("/updatedNote/:id", notesController.updateNotes);

//  delete the note using DELETE API
router.delete("/deletedNote/:id", notesController.deletedNote)

module.exports = router;
