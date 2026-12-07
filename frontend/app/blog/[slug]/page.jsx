import axios from 'axios';

// Fetch data directly on the server for SEO!
async function getPost(slug) {
  try {
    // Hitting the Express backend running locally on 5001
    // const res = await axios.get(`http://127.0.0.1:5001/api/posts/${slug}`);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, { cache: 'no-store' });
    return res.data.data;
  } catch (error) {
    return null;
  }
}

// The component receives the URL parameters
export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);

  if (!post) {
    return <div className="text-center mt-20 text-2xl">Post not found</div>;
  }

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      
      <div className="flex items-center text-gray-500 mb-8">
        <span className="mr-4">By {post.author?.name}</span> 
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      
      {/* Render the HTML saved from React Quill */}
      <div 
        className="prose lg:prose-xl"
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />
    </main>
  );
}