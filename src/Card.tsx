import React from 'react'


type peopleperson = 
 { person: {
    id: number,
    name: string,
    age: number,
    jobTitle: string,
    description: string,
    hobby: string,
    image: string,
  }
}
;
 const Card = ( {person}: peopleperson) => {
  return (
    <div className="w-[290px] bg-white rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.08)] overflow-hidden">

      <div className="h-[110px] bg-gradient-to-r from-[#4f7cff] to-[#3a66f7] relative flex justify-center">

        <div className="absolute top-[60px]">
          <img
            src={person.image}
            alt={person.name}
            className="w-[96px] h-[96px] rounded-full border-[5px] border-white border-b-blue-500 object-cover shadow-sm"
          />
        </div>
      </div>

      <div className="pt-[55px] pb-5 px-6 text-center">
        <h2 className="text-[16px] font-bold text-gray-800">
          {person.name}
        </h2>

        <p className="text-[12px] text-gray-900 mt-1">
          Age: {person.age}
        </p>

        <p className="text-[12px] text-gray-900 mt-1">
        Job Title:  {person.jobTitle}
        </p>

        <p className="text-[12px] text-gray-900 mt-1">
         Description:  {person.description}
        </p>

        <p className="text-[12px] text-gray-900 mt-1">
          Hobby: {person.hobby}
        </p>
      </div>
    </div>
  );
};

export default Card

