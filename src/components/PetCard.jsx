import { Link } from "react-router-dom";
import { motion } from "framer-motion";


export default function PetCard({ pet }) {
return (
<motion.div
whileHover={{ scale: 1.05 }}
className="bg-white rounded-xl shadow overflow-hidden"
>
<img src={pet.image} alt={pet.name} className="h-56 w-full object-cover" />
<div className="p-5">
<h3 className="text-xl font-semibold">{pet.name}</h3>
<p className="text-gray-500">{pet.breed} • {pet.age} yrs</p>
<Link
to={`/pets/${pet.id}`}
className="inline-block mt-4 text-sky-600 font-medium"
>
View Details →
</Link>
</div>
</motion.div>
);
}