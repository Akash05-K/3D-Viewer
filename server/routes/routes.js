import express from "express";
import fs from "fs";
import path from "path";
import FileModel from "../models/model.js";
export const router = express.Router();
import multer from "multer";
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.get("/", async (req, res) => {
  return res.send("HELLO WORLD");
});

router.get("/getModel", async (req, res) => {
  try {
    let result = await FileModel.findOne().sort({ createdAt: -1 }).limit(1);
    if (result) {
      console.log(`✅ Sending model file: ${result.filename} (${result.data.length} bytes)`);
      res.set('Content-Type', result.mimeType || 'model/gltf-binary');
      res.set('Content-Disposition', `attachment; filename="${result.filename}"`);
      return res.status(200).send(result.data);
    }
    return res.status(400).json({ message: "No records found", result });
  } catch (error) {
    console.error("Error in getModel:", error);
    return res.status(500).json({ message: "Server Error" });
  }
});

router.get("/getModelInfo", async (req, res) => {
  try {
    let result = await FileModel.findOne().sort({ createdAt: -1 }).limit(1);
    if (result) {
      return res.status(200).json({
        name: result.filename,
        description: result.description,
        mimeType: result.mimeType,
      });
    }
    return res.status(400).json({ message: "No records found", result });
  } catch (error) {
    console.error("Error in getModelInfo:", error);
    return res.status(500).json({ message: "Server Error" });
  }
});

router.post("/saveModel", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("No file uploaded");
    }
    const file = req.file;

    const fileData = Buffer.from(file.buffer);

    const result = new FileModel({
      filename: req.body.name,
      mimeType: req.body.mimetype,
      data: fileData,
      description: req.body.description,
    });
    const saveFile = await result.save();
    if (saveFile) {
      console.log(`✅ File Saved: ${req.body.name} (${fileData.length} bytes)`);
      res.status(200).json({ message: "File saved successfully", data: saveFile });
    }
  } catch (error) {
    console.error("Failed to save data:", error);
    res.status(500).json({ message: "Error uploading file", error: error.message });
  }
});

router.delete("/deleteModel", async (req, res) => {
  try {
    let result = await FileModel.deleteMany({});
    if (result.deletedCount == 0) {
      res.status(404).json({ Message: "No records found to be deleted" });
    } else {
      res
        .status(200)
        .json({ message: `No. of Rows Deleted: ${result.deletedCount}` });
    }
  } catch (error) {
    res.status(500).send("Failed to delete records");
  }
});
