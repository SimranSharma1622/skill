const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const demoUsers = [
  { name: 'Simran ', email: 'simran@example.com', password: 'password123', skill: 'React Development' },
  { name: 'Pallavi ', email: 'pallavi@example.com', password: 'password123', skill: 'UI/UX Design' },
  { name: 'Narandra Modi', email: 'narandra@example.com', password: 'password123', skill: 'Public Speaking' },
  { name: 'Pranav Mistry', email: 'pranav@example.com', password: 'password123', skill: 'Innovation & Tech' },
  { name: 'Vikas Khanna', email: 'vikas@example.com', password: 'password123', skill: 'Culinary Arts' },
  { name: 'Kavita Singh', email: 'kavita@example.com', password: 'password123', skill: 'Content Writing' },
  { name: 'Amit Shah', email: 'amit@example.com', password: 'password123', skill: 'Strategy' },
  { name: 'Sonia Gandhi', email: 'sonia@example.com', password: 'password123', skill: 'Management' },
  { name: 'Rahul Dravid', email: 'rahul@example.com', password: 'password123', skill: 'Team Building' },
  { name: 'Anushka Sharma', email: 'anushka@example.com', password: 'password123', skill: 'Acting & Branding' },
  { name: 'Virat Kohli', email: 'virat@example.com', password: 'password123', skill: 'Performance Fitness' },
  { name: 'Priyanka Chopra', email: 'priyanka@example.com', password: 'password123', skill: 'International Branding' },
  { name: 'Sundar Pichai', email: 'sundar@example.com', password: 'password123', skill: 'Software Engineering' },
  { name: 'Satya Nadella', email: 'satya@example.com', password: 'password123', skill: 'Cloud Computing' },
  { name: 'Ratan Tata', email: 'ratan@example.com', password: 'password123', skill: 'Philanthropy' },
  { name: 'Deepika Padukone', email: 'deepika@example.com', password: 'password123', skill: 'Mental Health Advocacy' },
  { name: 'Ranveer Singh', email: 'ranveer@example.com', password: 'password123', skill: 'Marketing & Energy' },
  { name: 'Alia Bhatt', email: 'alia@example.com', password: 'password123', skill: 'Social Media' },
  { name: 'Shah Rukh Khan', email: 'srk@example.com', password: 'password123', skill: 'Public Relations' },
  { name: 'Mahendra Singh Dhoni', email: 'dhoni@example.com', password: 'password123', skill: 'Leadership' }
];

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected.');

    console.log('Clearing existing users...');
    await User.deleteMany({});

    console.log('Inserting 20 demo users...');
    await User.insertMany(demoUsers);

    console.log('Successfully seeded 20 users!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding users:', err);
    process.exit(1);
  }
}

seed();
