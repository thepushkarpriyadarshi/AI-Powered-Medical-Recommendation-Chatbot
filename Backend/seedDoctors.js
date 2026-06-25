const mongoose = require("mongoose");
require("dotenv").config();
const Doctor = require("./models/Doctor");

const doctors = [
  { name: "Dr. Kalyan Kumar", specialization: "General Physician", experience: 12, rating: 4.7, location: "Brahmananda Narayana Multispeciality Hospital, Jamshedpur", availability: true },
  { name: "Dr. Mullah Layaque Ali", specialization: "General Physician", experience: 18, rating: 4.8, location: "Brahmananda Narayana Multispeciality Hospital, Jamshedpur", availability: true },
  { name: "Dr. A P Patra", specialization: "General Physician", experience: 35, rating: 4.7, location: "Sonari, Jamshedpur", availability: true },
  { name: "Dr. P K Hota", specialization: "General Physician", experience: 15, rating: 4.4, location: "Jamshedpur", availability: true },
  { name: "Dr. Parwez Alam", specialization: "General Physician", experience: 12, rating: 4.3, location: "Jamshedpur", availability: true },
  { name: "Dr. Narendra Jha", specialization: "General Physician", experience: 14, rating: 4.3, location: "Dr. Jha Clinic, Jamshedpur", availability: true },
  { name: "Dr. M M Agrawal", specialization: "General Physician", experience: 18, rating: 4.4, location: "Jamshedpur", availability: true },
  { name: "Dr. Vijay Shankar Prasad", specialization: "General Physician", experience: 16, rating: 4.3, location: "Jamshedpur", availability: true },
  { name: "Dr. Divya Prakash", specialization: "General Physician", experience: 10, rating: 4.2, location: "Jamshedpur", availability: true },
  { name: "Dr. N K Sinha", specialization: "General Physician", experience: 11, rating: 5.0, location: "Sonari, Jamshedpur", availability: true },

  { name: "Dr. Ajay Kumar Agarwal", specialization: "Cardiologist", experience: 16, rating: 4.8, location: "Mango, Jamshedpur", availability: true },
  { name: "Dr. N K Das", specialization: "Cardiologist", experience: 20, rating: 3.8, location: "Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Mandar Shah", specialization: "Cardiologist", experience: 14, rating: 4.3, location: "Tata Main Hospital, Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Debnath Mukherjee", specialization: "Cardiologist", experience: 18, rating: 4.6, location: "Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Akhlaque Ahmed", specialization: "Cardiologist", experience: 15, rating: 4.9, location: "Brahmananda Narayana Multispeciality Hospital, Mango, Jamshedpur", availability: true },
  { name: "Dr. Binayendu Prakash", specialization: "Cardiologist", experience: 12, rating: 4.0, location: "Tata Main Hospital, Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Varun Kumar", specialization: "Cardiologist", experience: 13, rating: 4.7, location: "Jamshedpur", availability: true },

  { name: "Dr. Rohit Anand", specialization: "Neurologist", experience: 14, rating: 4.9, location: "Sakchi / Tata Main Hospital, Jamshedpur", availability: true },
  { name: "Dr. Reyaz Ahmad", specialization: "Neurologist", experience: 8, rating: 3.5, location: "Tata Main Hospital, Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Arun Kumar", specialization: "Neurologist", experience: 12, rating: 4.2, location: "Brahmananda Narayana Multispeciality Hospital, Mango, Jamshedpur", availability: true },
  { name: "Dr. S Narayan", specialization: "Neurologist", experience: 15, rating: 4.3, location: "Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Bob Daripa", specialization: "Neurologist", experience: 16, rating: 4.9, location: "Steel City Hospital, Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Fateh Bahadur Singh", specialization: "Neurologist", experience: 13, rating: 4.1, location: "Kantilal Gandhi Memorial Hospital, Bistupur, Jamshedpur", availability: true },
  { name: "Dr. M N Singh", specialization: "Neurologist", experience: 18, rating: 4.2, location: "Sakchi, Jamshedpur", availability: true },

  { name: "Dr. Esther Nimisha", specialization: "Dermatologist", experience: 11, rating: 4.8, location: "Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Amarendra Narayan Jha", specialization: "Dermatologist", experience: 18, rating: 4.2, location: "Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Deep Anurag", specialization: "Dermatologist", experience: 10, rating: 4.7, location: "Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Banashree Majumdar", specialization: "Dermatologist", experience: 12, rating: 4.6, location: "Adityapur / Jamshedpur", availability: true },
  { name: "Dr. Pallawi", specialization: "Dermatologist", experience: 12, rating: 4.7, location: "Bistupur, Jamshedpur", availability: true },
  { name: "Dr. R Kumar", specialization: "Dermatologist", experience: 14, rating: 4.3, location: "Bistupur, Jamshedpur", availability: true },

  { name: "Dr. Prashant Arya", specialization: "Orthopedic", experience: 12, rating: 4.6, location: "Brahmananda Narayana Multispeciality Hospital, Jamshedpur", availability: true },
  { name: "Dr. Rajesh Singh", specialization: "Orthopedic", experience: 13, rating: 4.5, location: "Brahmananda Narayana Multispeciality Hospital, Jamshedpur", availability: true },
  { name: "Dr. Varun Chandra", specialization: "Orthopedic", experience: 14, rating: 4.4, location: "Brahmananda Narayana / KGMH, Jamshedpur", availability: true },
  { name: "Dr. J K Laik", specialization: "Orthopedic", experience: 20, rating: 5.0, location: "Tata Main Hospital, Jamshedpur", availability: true },
  { name: "Dr. Rohit Kumar", specialization: "Orthopedic", experience: 17, rating: 3.8, location: "Kaavya Orthopaedic Clinic, Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Sanjay Panda", specialization: "Orthopedic", experience: 15, rating: 4.3, location: "Jamshedpur", availability: true },
  { name: "Dr. G S Baraik", specialization: "Orthopedic", experience: 16, rating: 3.8, location: "Jamshedpur", availability: true },
  { name: "Dr. Nishant Kumar Niraj", specialization: "Orthopedic", experience: 12, rating: 4.1, location: "Tata Main Hospital, Jamshedpur", availability: true },

  { name: "Dr. Ajay Gupta", specialization: "ENT Specialist", experience: 14, rating: 4.7, location: "Mango, Jamshedpur", availability: true },
  { name: "Dr. Subhendu Mandal", specialization: "ENT Specialist", experience: 12, rating: 4.6, location: "Golmuri, Jamshedpur", availability: true },
  { name: "Dr. Santu Maji", specialization: "ENT Specialist", experience: 10, rating: 4.5, location: "Maa ENT Clinic, Jamshedpur", availability: true },
  { name: "Dr. Lal Kumar Mishra", specialization: "ENT Specialist", experience: 11, rating: 4.9, location: "Jugsalai, Jamshedpur", availability: true },
  { name: "Dr. A N Prasad", specialization: "ENT Specialist", experience: 13, rating: 3.8, location: "Sakchi, Jamshedpur", availability: true },
  { name: "Dr. Rohit Kumar Jha", specialization: "ENT Specialist", experience: 9, rating: 4.3, location: "Sakchi, Jamshedpur", availability: true },

  { name: "Dr. Ashish Ranjan", specialization: "Pulmonologist", experience: 12, rating: 4.8, location: "Brahmananda Narayana Multispeciality Hospital, Mango, Jamshedpur", availability: true },
  { name: "Dr. A K Prusty", specialization: "Pulmonologist", experience: 15, rating: 4.1, location: "Kadma, Jamshedpur", availability: true },
  { name: "Dr. Ashok Kumar", specialization: "Pulmonologist", experience: 13, rating: 3.9, location: "Adityapur / Jamshedpur", availability: true },
  { name: "Dr. Loveleen Sharma", specialization: "Pulmonologist", experience: 13, rating: 3.9, location: "Meditrina Hospital, Adityapur / Jamshedpur", availability: true },
  { name: "Dr. Tapan Kumar Mohanty", specialization: "Pulmonologist", experience: 15, rating: 4.9, location: "Meditrina Hospital, Adityapur / Jamshedpur", availability: true },
  { name: "Dr. Rudra Prasad Samanta", specialization: "Pulmonologist", experience: 14, rating: 5.0, location: "Tata Main Hospital, Bistupur, Jamshedpur", availability: true },

  { name: "Dr. Mozahir Hussain Saba", specialization: "Gastroenterologist", experience: 29, rating: 4.3, location: "Mango, Jamshedpur", availability: true },
  { name: "Dr. H R Khan", specialization: "Gastroenterologist", experience: 23, rating: 4.5, location: "Jawaharnagar Mango, Jamshedpur", availability: true },
  { name: "Dr. Shashi Shekhar Singh", specialization: "Gastroenterologist", experience: 16, rating: 4.5, location: "Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Kundan Kumar", specialization: "Gastroenterologist", experience: 12, rating: 4.4, location: "Gastro Clinic, Adityapur / Jamshedpur", availability: true },
  { name: "Dr. Ajit Kumar Singh", specialization: "Gastroenterologist", experience: 15, rating: 4.3, location: "Sonari, Jamshedpur", availability: true },
  { name: "Dr. Gupta S C", specialization: "Gastroenterologist", experience: 18, rating: 3.0, location: "Tata Main Hospital, Bistupur, Jamshedpur", availability: true },
  { name: "Dr. Amiya Ranjan", specialization: "Gastroenterologist", experience: 14, rating: 4.2, location: "Tata Main Hospital, Jamshedpur", availability: true },
  { name: "Dr. Arup Ratan Basu", specialization: "Gastroenterologist", experience: 16, rating: 4.2, location: "Jamshedpur", availability: true }
];

async function seedDoctors() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Doctor.deleteMany({});
    await Doctor.insertMany(doctors);
    console.log(`Inserted ${doctors.length} doctors successfully`);
    process.exit();
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
}

seedDoctors();