const mongoose = require('mongoose');
const slugify = require('slugify'); // npm install slugify

const PostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: 150
  },
  slug: {
    type: String,
    unique: true // e.g., "my-first-blog-post" instead of an ID in the URL
  },
  content: {
    type: String, // This will store the rich text/HTML from your frontend editor
    required: [true, 'Please add content']
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  tags: {
    type: [String],
    index: true // Indexing tags makes search queries much faster
  },
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  }
}, { timestamps: true });

// Mongoose Middleware: Create SEO-friendly slug from the title before saving
PostSchema.pre('save', async function() {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
});

module.exports = mongoose.model('Post', PostSchema);