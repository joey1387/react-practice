import React from 'react'
import Card from './Card'

const people = [
  {
    name: "John Doe",
    id: 1,
    age: 28,
    jobTitle: "Software Developer",
    description: "Passionate about building web applications and solving real-world problems with code.",
    hobby: "Gaming",
    image: "src/assets/john.jpg"
  },
  {
    name: "Sarah Williams",
    age: 32,
    id: 2,
    jobTitle: "Graphic Designer",
    description: "Creative designer with a strong eye for branding and visual storytelling.",
    hobby: "Photography",
    image: "src/assets/sarah.jpg"
  },
  {
    name: "Joseph Forghe",
    age: 20,
    id: 3,
    jobTitle: "Mechanical Engineer",
    description: "Focused on innovative machine designs and sustainable engineering solutions.",
    hobby: "Dancing",
    image: "src/assets/joey.jpeg"
  },
  {
    name: "Emily Brown",
    age: 30,
    id: 4,
    jobTitle: "Content Writer",
    description: "Writes engaging articles and marketing content for digital platforms.",
    hobby: "Reading",
   image: "src/assets/emily.jpg"
  }
]


const App = () => {
  

  return (
     <div className="min-h-screen bg-gray-100 flex flex-wrap gap-6 justify-center items-center p-10">
      {people.map((person) => (
        <Card key={person.id} person={person} />
      ))}
    </div>
  )
}

export default App