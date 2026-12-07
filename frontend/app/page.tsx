// // import Image from "next/image";

// // export default function Home() {
// //   return (
// //     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// //       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// //         <Image
// //           className="dark:invert"
// //           src="/next.svg"
// //           alt="Next.js logo"
// //           width={100}
// //           height={20}
// //           priority
// //         />
// //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// //             To get started, edit the page.tsx file.
// //           </h1>
// //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// //             Looking for a starting point or more instructions? Head over to{" "}
// //             <a
// //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //               className="font-medium text-zinc-950 dark:text-zinc-50"
// //             >
// //               Templates
// //             </a>{" "}
// //             or the{" "}
// //             <a
// //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //               className="font-medium text-zinc-950 dark:text-zinc-50"
// //             >
// //               Learning
// //             </a>{" "}
// //             center.
// //           </p>
// //         </div>
// //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// //           <a
// //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //           >
// //             <Image
// //               className="dark:invert"
// //               src="/vercel.svg"
// //               alt="Vercel logomark"
// //               width={16}
// //               height={16}
// //             />
// //             Deploy Now
// //           </a>
// //           <a
// //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //           >
// //             Documentation
// //           </a>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // }


// import axios from 'axios';
// import Link from 'next/link'; // Next.js built-in component for routing

// type Post = {
//   _id: string;
//   slug: string;
//   title: string;
//   author?: { name?: string };
//   createdAt: string;
// };

// // Fetch all published posts directly on the server
// async function getPosts(): Promise<Post[]> {
//   try {
//     // Hitting your Express backend endpoint for fetching all posts
//     const res = await axios.get('http://127.0.0.1:5001/api/posts');
//     return res.data.data;
//   } catch (error) {
//     return []; // Return an empty array if the server is down or empty
//   }
// }

// export default async function Home() {
//   const posts: Post[] = await getPosts();

//   return (
//     <main className="max-w-4xl mx-auto py-12 px-4">
//       <h1 className="text-4xl font-bold mb-10 text-gray-900">Latest Posts</h1>
      
//       <div className="grid gap-8">
//         {posts.length === 0 ? (
//           <p className="text-gray-500 text-lg">No posts published yet.</p>
//         ) : (
//           posts.map((post) => (
//             <article key={post._id} className="border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//               <h2 className="text-2xl font-bold mb-2">
//                 {/* This Link dynamically routes the user to the [slug] page we built earlier */}
//                 <Link href={`/blog/${post.slug}`} className="text-blue-600 hover:text-blue-800">
//                   {post.title}
//                 </Link>
//               </h2>
//               <div className="text-gray-500 text-sm mb-4">
//                 <span>By {post.author?.name}</span> 
//                 <span className="mx-2">•</span>
//                 <span>{new Date(post.createdAt).toLocaleDateString()}</span>
//               </div>
//             </article>
//           ))
//         )}
//       </div>
//     </main>
//   );
// }

import Link from 'next/link';

type Post = {
  _id: string;
  slug: string;
  title: string;
  content: string;
  author?: { name?: string };
  createdAt: string;
};

// 1. Fetch data directly on the server
async function getPosts(): Promise<Post[]> {
  try {
    // Next.js extends the native fetch API to allow caching options.
    // 'no-store' ensures it always fetches fresh data from your database.
    // const res = await fetch('http://127.0.0.1:5001/api/posts', {
    //   cache: 'no-store' 
    // });

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, { cache: 'no-store' });
    
    if (!res.ok) {
      throw new Error('Failed to fetch posts');
    }

    const json = await res.json();
    return json.data; 
  } catch (error) {
    console.error('Error loading feed:', error);
    return []; // Return an empty array if the server is down
  }
}

// 2. The main page component
export default async function Home() {
  // Wait for the posts to load before rendering the HTML
  const posts: Post[] = await getPosts();

  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-10 text-gray-900">Latest Posts</h1>
      
      <div className="grid gap-8">
        {posts.length === 0 ? (
          <p className="text-gray-500 text-lg">No posts published yet. Check back soon!</p>
        ) : (
          posts.map((post) => (
            <article 
              key={post._id} 
              className="border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow bg-white"
            >
              <h2 className="text-2xl font-bold mb-2">
                {/* 3. Dynamic Link to the [slug] route */}
                <Link href={`/blog/${post.slug}`} className="text-blue-600 hover:text-blue-800">
                  {post.title}
                </Link>
              </h2>
              
              <div className="flex items-center text-gray-500 text-sm mb-4">
                <span>By {post.author?.name || 'Unknown Author'}</span> 
                <span className="mx-2">•</span>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>

              {/* Optional: Render a short snippet of the content (strip HTML tags) */}
              <p className="text-gray-700 line-clamp-3">
                {post.content.replace(/<[^>]+>/g, '').substring(0, 150)}...
              </p>
            </article>
          ))
        )}
      </div>
    </main>
  );
}