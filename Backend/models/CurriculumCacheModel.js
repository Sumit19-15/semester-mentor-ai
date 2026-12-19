import mongoose from "mongoose";

const curriculumCacheSchema = new mongoose.Schema(
  {
    hash: {
      type: String,
      required: true,
      unique: true, //  B-Tree formation now
    },
    subjects: {
      type: [
        {
          name: String,
          courseCode: String,
        },
      ],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const CurriculumCache = mongoose.model("CurriculumCache", curriculumCacheSchema);

export default CurriculumCache;
