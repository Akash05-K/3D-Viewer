import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "No description provided",
    },
    data: {
      type: Buffer,
      required: true,
    },
  },
  { timestamps: true }
);

const FileModel = mongoose.model("File", fileSchema);

export default FileModel;
