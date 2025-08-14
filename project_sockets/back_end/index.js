import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cors from "cors"
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import http from 'http';
import { Server as socketIo } from 'socket.io';

import userschema from './models/users.js'
import patientSchema from './models/patiences.js'
import nurseSchema from './models/nurse.js'
import doctorSchema from './models/doctors.js'
import articleSchema from './models/articles.js';
import diagnoseSchema from'./models/diagnoses.js';
import notificationSchema from './models/notifications.js'


const app = express();
dotenv.config();
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true, 
  }));
  const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename)
  app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
 
 
  // (en temp reel)
  const server = http.createServer(app);
  const io = new socketIo(server);

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);
  
    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
 

const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL;


// Setup multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });


app.post("/signup", upload.single("image") ,async (req, res) => {
    console.log(req.body)
    const { email, password, role, name, family_name, birthday, category, phone, address } = req.body;


    // Check if all required fields are provided
    if (!email || !password || !role || !name || !family_name || !birthday || !category || !phone || !address) {
        return res.status(400).json({ message: "All fields are required." });
    }
 


    // Check if the user already exists
    const existingUser = await userschema.findOne({ email });
    if (existingUser) {
        return res.status(409).json({ message: "User already exists." });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userschema.create({
        email,
        password: hashedPassword, 
        role
    });


    if (role === "Doctor") {
    
        
        const newDoctor = await doctorSchema.create({
            user_id: newUser._id, 
            name,
            family_name,
            birthday,
            category,  
            phone,
            address,
            image_path : "uploads/doctor.png"
        });
    } else if (role === "Nurse") {

        const newNurse = await nurseSchema.create({
            user_id: newUser._id,  
            name,
            family_name,
            birthday, 
           category,  
            phone,
            address,
            image_path : "uploads/nurse.png"

        });
    } else if (role === "Patient") {

        const newPatient = await patientSchema.create({
            user_id: newUser._id,  // Link to the same user ID
            name,
            family_name,
            birthday,
            category,  
            phone,
            address,
            image_path : "uploads/patient.png"
        });
    }

    res.status(201).json({ message: "User created successfully" });
});


app.post("/signin", async (req, res) => {
    const { email, password } = req.body;

    const user = await userschema.findOne({ email });
    if (!user) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1w" });

    res.status(200).json({ message: "Login successful", token });
});

import { verifyToken } from "./middleware/auth.js"; 

app.get("/profile", verifyToken, async (req, res) => {
    try {
        
        const user = await userschema.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Fetch additional user details based on the role
        let additionalInfo = null;
        if (user.role === "Doctor") {
            additionalInfo = await doctorSchema.findOne({ user_id: user._id });
        } else if (user.role === "Nurse") {
            additionalInfo = await nurseSchema.findOne({ user_id: user._id });

        } else if (user.role === "Patient") {
            additionalInfo = await patientSchema.findOne({ user_id: user._id });
        }

        res.status(200).json({
            user: {
                ...user._doc,
                ...additionalInfo?._doc,  // Merges the additional info (doctor, nurse, or patient)
            },
        });
    } catch (error) {
        console.error("Error fetching profile data:", error);
        res.status(500).json({ message: "Server error" });
    }
});



app.get('/patients/count', async (req, res) => {
    try {
      const count = await patientSchema.countDocuments();
      res.status(200).json({ count });
    } catch (err) {
      console.error('Error counting patients:', err);
      res.status(500).json({ message: 'Failed to count patients' });
    }
  });

app.get('/doctors/count', async (req, res) => {
  try {
    const count = await doctorSchema.countDocuments();
    res.status(200).json({ count });
  } catch (err) {
    console.error('Error counting doctors:', err);
    res.status(500).json({ message: 'Failed to count doctors' });
  }
});











 
app.post("/articles", upload.single("image"), async (req, res) => {
    const { title, body, author } = req.body;
    const image = req.file ? req.file.path : null;

    if (!title || !body) {
        return res.status(400).json({ message: "Title and body are required." });
    }

    try {
        const newArticle = await articleSchema.create({title,image, body,author });

        res.status(201).json({ message: "Article created successfully", article: newArticle });
    } catch (error) {
        res.status(500).json({ message: "Failed to create article", error });
    }
});

app.get("/articles", async (req, res) => {
    const { search } = req.query;

    try {
        let query = {};

        if (search) {
            query.title = { $regex: search, $options: "i" }; // case-insensitive search
        }

        const articles = await articleSchema.find(query).sort({ date: -1 });
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch articles", error });
    }
});


app.get('/article/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid article ID' });
      }
      const article = await articleSchema.findById(id);
      if (!article) {
        return res.status(404).json({ message: 'Article not found' });
      }
      res.json(article);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server Error' });
    }
  });

// DIAGNOSESSS ////////////////


app.post("/diagnoses",verifyToken, async (req, res) => {



    const { id_patient, heart_rate, temperature, o2_saturation } = req.body;
    const pat_info = await patientSchema.findById(id_patient);

    const nurse_info = await nurseSchema.findOne({user_id : req.user.id})


    try {
      const newDiagnose = await diagnoseSchema.create({
        id_patient,
        heart_rate,
        temperature,
        o2_saturation,
      });
  
      if (
        (temperature < 36 || temperature > 38 ||
        heart_rate < 60 || heart_rate > 110 ||
        o2_saturation < 95)&&(pat_info.category === nurse_info.category)
    ){
        io.emit("notification", {
          patientId: id_patient,
          patName:pat_info.name,
          category:pat_info.category,
          patFamilyName:pat_info.family_name,
          message: `Critical values detected!`,
          details: {
            heart_rate,
            temperature,
            o2_saturation
          },
        });
        const reslt = await notificationSchema.create({
             patient_id:id_patient ,  
                name:pat_info.name ,
                family_name:pat_info.family_name ,
                body:'HR :'+heart_rate +" T : "+temperature + ' O2 : '+o2_saturation,
                category:pat_info.category ,
        })
        ;}
      res.status(201).json({ message: "Diagnosis recorded", diagnose: newDiagnose });
    } catch (error) {
      res.status(500).json({ message: "Failed to create diagnosis", error });
    }
  });


app.get("/notifications",verifyToken, async(req,res)=>{
    
    try{  
          console.log(req.user.id)


    const doc_info = await doctorSchema.findOne({user_id : req.user.id})
    const result = await notificationSchema.find({category: doc_info.category}).sort({ date: -1 });

    res.status(200).json(result)

    } catch(error){
        res.status(500).json({message : 'error in fetching notifications ',error})

    }

})




app.get("/diagnoses/:id_patient", async (req, res) => {
    const { id_patient } = req.params;
    try {
        const diagnoses = await diagnoseSchema.find({ id_patient: id_patient })
            .populate("id_patient", "name family_name").sort({date: -1 });
        
        if (diagnoses.length === 0) {
            return res.status(404).json({ message: "No diagnoses found for this patient." });
        }

        res.status(200).json({ diagnoses, patient: diagnoses[0].id_patient });
    } catch (error) {
        res.status(500).json({ message: "Failed to get diagnoses", error });
    }
});

app.post("/profil_pic", upload.single('image'), async (req, res) => {
    const { role, userId } = req.body;
    const image = req.file ? req.file.path : null;

    try {
        if (!image || !userId || !role) {
            return res.status(400).json({ message: "Missing required data" });
        }

        if (role === 'Doctor') {
            await doctorSchema.findByIdAndUpdate(userId, { $set: { image_path: image } });
        } else if (role === 'Nurse') {
            await nurseSchema.findByIdAndUpdate( userId,{ $set:{ image_path: image }},{new:true})
        } else if (role === 'Patient') {
            await patientSchema.findByIdAndUpdate(userId, { $set: { image_path: image } });
        } else {
            return res.status(400).json({ message: "Invalid role" });
        }

        console.log(await nurseSchema.findById(userId))

        res.status(201).json({ message: "The profile picture is updated", imagePath: image });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Could not update the profile picture" });
    }
});



mongoose.connect(MONGO_URL).then(()=>{
    console.log("databasr connected")
    server.listen(PORT , ()=>{
        console.log('server is running http://localhost:'+PORT)
    })
}).catch((Error)=>console.log(Error))