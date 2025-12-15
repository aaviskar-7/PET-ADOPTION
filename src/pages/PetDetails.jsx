import { useParams } from "react-router-dom";


export default function PetDetails() {
const { id } = useParams();


return (
<div className="max-w-4xl mx-auto px-6 py-12">
<img
src="https://placedog.net/800"
className="rounded-xl mb-6"
/>
<h2 className="text-3xl font-bold">Pet #{id}</h2>
<p className="mt-4 text-gray-600">
Friendly, vaccinated, and ready for adoption.
</p>
<button className="mt-6 px-6 py-3 bg-sky-600 text-white rounded-full">
Apply for Adoption
</button>
</div>
);
}