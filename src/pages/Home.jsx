import { motion } from "framer-motion";
import { Link } from "react-router-dom";


export default function Home() {
return (
<section className="relative overflow-hidden">
<div className="max-w-7xl mx-auto px-6 py-24 text-center">
<motion.h1
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
className="text-5xl font-extrabold text-gray-800"
>
Find Your New <span className="text-sky-600">Best Friend</span>
</motion.h1>


<p className="mt-6 text-gray-600 max-w-2xl mx-auto">
Browse thousands of pets waiting for a loving home. Adopt today and save a life.
</p>


<Link
to="/pets"
className="inline-block mt-8 px-8 py-4 bg-sky-600 text-white rounded-full shadow hover:scale-105 transition"
>
Browse Pets
</Link>
</div>
</section>
);
}