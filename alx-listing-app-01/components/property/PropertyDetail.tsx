import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";
import { PropertyProps } from "@/interfaces";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Column */}
      <div className="flex-1">
        <h1 className="text-4xl font-bold">{property.name}</h1>
        <div className="flex items-center space-x-2 mt-2 text-gray-600">
          <span className="text-yellow-500 font-semibold">{property.rating}★</span>
          <span>{property.address.city}, {property.address.country}</span>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <img src={property.image} alt={property.name} className="col-span-2 h-96 w-full object-cover rounded-lg" />
          {property.images?.map((img, idx) => (
            <img key={idx} src={img} alt={`${property.name}-${idx}`} className="w-full h-48 object-cover rounded-lg" />
          ))}
        </div>

        {/* Tabs */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">Description</h2>
          <p>{property.description}</p>
        </div>

        {/* Amenities */}
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">What this place offers</h2>
          <ul className="flex flex-wrap gap-2">
            {property.category.map((amenity, index) => (
              <li key={index} className="bg-gray-200 px-3 py-1 rounded-full text-sm">{amenity}</li>
            ))}
          </ul>
        </div>

        {/* Reviews */}
        <ReviewSection reviews={property.reviews} />
      </div>

      {/* Right Column - Booking */}
      <div className="w-full lg:w-96">
        <BookingSection price={property.price} />
      </div>
    </div>
  );
};

export default PropertyDetail;
