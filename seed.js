const mongoose = require('mongoose');

// 1. Import your models
const User = require('./model/user');
const Post = require('./model/post');
const Comment = require('./model/comment');

// 2. Define your connection string
// Note: Using 127.0.0.1 is safer than 'localhost' in newer Node versions to avoid IPv6 errors
// const MONGO_URI = 'mongodb://127.0.0.1:27017/blogDB';
const MONGO_URI = 'mongodb://localhost:27017/blogDB';

const insertData = async () => {
  try {
    // 3. Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected successfully to', mongoose.connection.host);

    // Optional: Clear existing data to prevent duplicates during testing
    await User.deleteMany();
    await Post.deleteMany();
    await Comment.deleteMany();
    console.log('Cleared existing data.');

    // 4. Create a User
    const user = await User.create({
      name: 'Admin User',
      email: 'admin@blogplatform.com',
      password: 'supersecretpassword', // In production, this must be hashed
      role: 'admin'
    });
    console.log('User created:', user.name);

    // 5. Create a Post referencing the User's ID
    const post = await Post.create({
      title: 'Welcome to the New Blogging Platform',
      content: '<p>This is the first post on our highly scalable MERN stack blog!</p>',
      author: user._id, // Relational link to User
      tags: ['announcement', 'technology', 'mern'],
      status: 'published'
    });
    console.log('Post created:', post.title);

    // 6. Create a Comment referencing both the Post's ID and the User's ID
    const comment = await Comment.create({
      text: 'This architecture looks incredibly solid. Great work!',
      post: post._id,   // Relational link to Post
      author: user._id  // Relational link to User
    });
    console.log('Comment created:', comment.text);

    console.log('Data insertion complete! Exiting...');
    process.exit();

  } catch (error) {
    console.error('Error inserting data:', error);
    process.exit(1);
  }
};

// Execute the function
insertData();