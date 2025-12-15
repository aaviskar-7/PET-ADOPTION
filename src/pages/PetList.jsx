import PetCard from "../components/PetCard";


const pets = [
{ id: 1, name: "Buddy", breed: "Labrador", age: 2, image: "https://placedog.net/500" },
{ id: 2, name: "Milo", breed: "Beagle", age: 1, image: "https://placedog.net/501" }
];


export default function PetList() {
return (
<div className="max-w-7xl mx-auto px-6 py-12">
<h2 className="text-3xl font-bold mb-8">Available Pets</h2>
<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
{pets.map(pet => (
<PetCard key={pet.id} pet={pet} />
))}
</div>
</div>
);
}