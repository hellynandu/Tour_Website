import React from "react";

export default function Demos() {
  const demoData = [
    { title: "Home 1", description: "", url: "https://cdn.prod.website-files.com/62b01487555313003b71f4f1/62c6b41c2f05fa668816fe23_Stepi%201.jpg" },
    { title: "Home 2", description:"",url:"https://cdn.prod.website-files.com/62b01487555313003b71f4f1/62c6b41e120db92a02a1a261_Stepi%202.jpg" },
     { title: "Home 3", description: "",url:"https://cdn.prod.website-files.com/62b01487555313003b71f4f1/62c6b41c120db90a31a1a25f_Stepi%203.jpg"},
  ];

  return (

   <div className="spacer h-20 mt-10">
    <section className="base-container ">
      <div className="section-title-wrapper mb-12 text-center">
        <h2 className="section-title text-3xl sm:text-4xl font-bold">3 PRE-BUILT READY DEMOS</h2>
        <p className="section-title-description text-gray-600 mt-4 text-lg sm:text-xl">
          Each of our demos is unique and has different elements that are interchangeable between demos
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {demoData.map((demo, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{demo.title}</h3>
            <p className="text-gray-700">{demo.description}</p>
            <img src={demo.url} alt={demo.title} />
          </div>

        ))}
      </div>
    </section>
    </div>
  );
}
