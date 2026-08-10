import React from 'react';
import Title from './Title';
import { testimonials } from '../assets/assets';

const Testimonial = () => {
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-20 pb-30'>
      <Title
        title="What Our Guests Say"
        subTitle="Discover why discerning travelers consistently choose QuikStay for their exclusive and luxurious accommodations around the world."
      />
      <div className="flex flex-wrap items-center justify-center gap-6 mt-20 mb-10">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow ">
            <div className="flex items-center gap-3">
              <img
                className="w-12 h-12 rounded-full"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <p className="font-playfair text-xl">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              {Array(5).fill(0).map((_, index) => (
                <svg
                  key={index}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className={`w-4 h-4 ${
                    testimonial.rating > index ? 'fill-yellow-400' : 'fill-gray-300'
                  }`}
                >
                  <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.782 1.401 8.171L12 18.897l-7.335 3.867 1.401-8.171L.132 9.211l8.2-1.193z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-500 max-w-90 mt-4">"{testimonial.review}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;