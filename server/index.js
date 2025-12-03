const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config(); // load .env first

const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",                        // React dev
      "http://localhost:5173",                        // Vite dev
      "https://mern-job-portal-website.vercel.app"    // deployed frontend (fixed double https)
    ],
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.get('/', (req, res) => {
  res.send('Hello Developer');
});

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

// 👉 Use the URI directly from .env
const uri = process.env.MONGO_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const db = client.db("mernJobPortal");
    const jobsCollections = db.collection("demoJobs");

    // Posting a Job
    app.post("/post-job", async (req, res) => {
      const body = req.body;
      body.createAt = new Date();

      const result = await jobsCollections.insertOne(body);
      if (result.insertedId) {
        return res.status(200).send(result);
      } else {
        return res.status(404).send({
          message: "Failed to post job! Try again later",
          status: false,
        });
      }
    });

    // Get all jobs
    app.get("/all-jobs", async (req, res) => {
      const jobs = await jobsCollections.find({}).toArray();
      res.send(jobs);
    });

    // Get Single job using ID
    app.get("/all-jobs/:id", async (req, res) => {
      const id = req.params.id;
      const job = await jobsCollections.findOne({
        _id: new ObjectId(id),
      });
      res.send(job);
    });

    // Get Jobs by email
    app.get("/myJobs/:email", async (req, res) => {
      const jobs = await jobsCollections
        .find({ postedBy: req.params.email })
        .toArray();
      res.send(jobs);
    });

    // Delete a Job
    app.delete("/job/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const result = await jobsCollections.deleteOne(filter);
      res.send(result);
    });

    // Update a Job
    app.patch("/update-job/:id", async (req, res) => {
      const id = req.params.id;
      const jobData = req.body;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updateDoc = {
        $set: {
          ...jobData,
        },
      };

      const result = await jobsCollections.updateOne(
        filter,
        updateDoc,
        options
      );
      res.send(result);
    });

    // ❗ TEMP: Commented because JobApplication model is not defined anywhere
    /*
    app.post('/job/:id', async (req, res) => {
      const { jobId, resumeLink } = req.body;

      try {
        const newApplication = new JobApplication({ jobId, resumeLink });
        await newApplication.save();

        res.json({ message: 'Application submitted successfully!' });
        console.log('Application saved:', newApplication);
      } catch (error) {
        console.error('Error saving application:', error.message);
        res.status(500).json({ message: 'Server Error' });
      }
    });
    */

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // don't close client; keep server running
    // await client.close();
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
